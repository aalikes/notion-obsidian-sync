/**
 * Pathways Dashboard Generator
 *
 * Reads the Speech Registry and Meeting Log from Notion and generates
 * a Markdown dashboard file with rollup statistics for Dataview.
 */

import { richTextToPlain, writeMarkdown } from "./lib.js";

const SPEECH_REGISTRY_DB_ID = process.env.NOTION_SPEECH_REGISTRY_DB_ID;
const MEETING_LOG_DB_ID = process.env.NOTION_MEETING_LOG_DB_ID;
const DASHBOARD_PATH = process.env.DASHBOARD_VAULT_PATH || "Toastmasters/Pathways Dashboard.md";

function getPropText(props, name) {
  const p = props[name];
  if (!p) return "";
  if (p.type === "title") return richTextToPlain(p.title);
  if (p.type === "rich_text") return richTextToPlain(p.rich_text);
  if (p.type === "select") return p.select?.name || "";
  if (p.type === "multi_select") return p.multi_select?.map((s) => s.name).join(", ") || "";
  if (p.type === "number") return p.number != null ? String(p.number) : "";
  if (p.type === "checkbox") return p.checkbox ? "true" : "false";
  if (p.type === "date") return p.date?.start || "";
  if (p.type === "url") return p.url || "";
  return "";
}

async function fetchAllRows(notion, dbId, sorts) {
  const rows = [];
  let startCursor;
  do {
    const res = await notion.databases.query({
      database_id: dbId,
      sorts,
      start_cursor: startCursor,
      page_size: 100,
    });
    rows.push(...res.results);
    startCursor = res.has_more ? res.next_cursor : undefined;
  } while (startCursor);
  return rows;
}

function buildSpeechStats(speeches) {
  const byClub = {};
  const byPathway = {};
  const byStatus = {};
  let total = 0;

  for (const row of speeches) {
    const props = row.properties;
    const club = getPropText(props, "Club") || "Unknown";
    const pathway = getPropText(props, "Pathway") || "Unknown";
    const status = getPropText(props, "Status") || "Unknown";
    const level = getPropText(props, "Level") || "?";

    total++;
    byClub[club] = (byClub[club] || 0) + 1;
    byStatus[status] = (byStatus[status] || 0) + 1;

    if (!byPathway[pathway]) byPathway[pathway] = {};
    if (!byPathway[pathway][level]) byPathway[pathway][level] = [];
    byPathway[pathway][level].push({
      title: getPropText(props, "Title"),
      status,
      club,
      date: getPropText(props, "Delivery Date"),
    });
  }

  return { total, byClub, byPathway, byStatus };
}

function buildMeetingStats(meetings) {
  const byClub = {};
  const roles = {};
  let total = 0;

  for (const row of meetings) {
    const props = row.properties;
    const club = getPropText(props, "Club") || "Unknown";
    const role = getPropText(props, "My Role") || "Attendee";

    total++;
    byClub[club] = (byClub[club] || 0) + 1;
    roles[role] = (roles[role] || 0) + 1;
  }

  return { total, byClub, roles };
}

function generateDashboard(speechStats, meetingStats) {
  const lines = [];

  lines.push("---");
  lines.push(`title: "Pathways Dashboard"`);
  lines.push(`synced_at: "${new Date().toISOString()}"`);
  lines.push("---");
  lines.push("");
  lines.push("# Toastmasters Pathways Dashboard");
  lines.push("");

  // Speech overview
  lines.push("## Speech Overview");
  lines.push("");
  lines.push(`**Total Speeches:** ${speechStats.total}`);
  lines.push("");

  lines.push("### By Status");
  lines.push("");
  lines.push("| Status | Count |");
  lines.push("|--------|-------|");
  const statusOrder = ["Draft", "Scheduled", "Generated", "Delivered", "Evaluated"];
  for (const s of statusOrder) {
    if (speechStats.byStatus[s]) {
      lines.push(`| ${s} | ${speechStats.byStatus[s]} |`);
    }
  }
  for (const [s, c] of Object.entries(speechStats.byStatus)) {
    if (!statusOrder.includes(s)) lines.push(`| ${s} | ${c} |`);
  }
  lines.push("");

  lines.push("### By Club");
  lines.push("");
  lines.push("| Club | Speeches |");
  lines.push("|------|----------|");
  for (const [club, count] of Object.entries(speechStats.byClub)) {
    lines.push(`| ${club} | ${count} |`);
  }
  lines.push("");

  // Pathway breakdown
  lines.push("### Pathway Progress");
  lines.push("");
  for (const [pathway, levels] of Object.entries(speechStats.byPathway).sort()) {
    lines.push(`#### ${pathway}`);
    lines.push("");
    lines.push("| Level | Speech | Status | Club | Date |");
    lines.push("|-------|--------|--------|------|------|");
    const sortedLevels = Object.keys(levels).sort((a, b) => Number(a) - Number(b));
    for (const level of sortedLevels) {
      for (const speech of levels[level]) {
        const link = `[[${speech.title}]]`;
        lines.push(`| ${level} | ${link} | ${speech.status} | ${speech.club} | ${speech.date || "—"} |`);
      }
    }
    lines.push("");
  }

  // Meeting overview
  lines.push("## Meeting Overview");
  lines.push("");
  lines.push(`**Total Meetings:** ${meetingStats.total}`);
  lines.push("");

  lines.push("### By Club");
  lines.push("");
  lines.push("| Club | Meetings |");
  lines.push("|------|----------|");
  for (const [club, count] of Object.entries(meetingStats.byClub)) {
    lines.push(`| ${club} | ${count} |`);
  }
  lines.push("");

  lines.push("### Role Distribution");
  lines.push("");
  lines.push("| Role | Count |");
  lines.push("|------|-------|");
  for (const [role, count] of Object.entries(meetingStats.roles).sort((a, b) => b[1] - a[1])) {
    lines.push(`| ${role} | ${count} |`);
  }
  lines.push("");

  // Dataview queries for live vault
  lines.push("## Dataview Queries");
  lines.push("");
  lines.push("Use these in Obsidian with the Dataview plugin:");
  lines.push("");
  lines.push("### Upcoming Speeches");
  lines.push("````dataview");
  lines.push('TABLE delivery_date, club, status, pathway');
  lines.push('FROM "Toastmasters/Speeches"');
  lines.push('WHERE status = "Scheduled" OR status = "Generated"');
  lines.push("SORT delivery_date ASC");
  lines.push("````");
  lines.push("");
  lines.push("### Recent Meetings");
  lines.push("````dataview");
  lines.push('TABLE date, club, my_role, theme');
  lines.push('FROM "Toastmasters/Meetings"');
  lines.push("SORT date DESC");
  lines.push("LIMIT 10");
  lines.push("````");
  lines.push("");
  lines.push("### Speech Pipeline");
  lines.push("````dataview");
  lines.push('TABLE pathway, level, status, club');
  lines.push('FROM "Toastmasters/Speeches"');
  lines.push("SORT pathway ASC, level ASC");
  lines.push("````");

  return lines.join("\n") + "\n";
}

export async function syncDashboard(notion) {
  if (!SPEECH_REGISTRY_DB_ID && !MEETING_LOG_DB_ID) {
    console.log("   Dashboard sync skipped (no database IDs configured).");
    return false;
  }

  console.log("📊  Generating Pathways Dashboard …");

  let speeches = [];
  let meetings = [];

  if (SPEECH_REGISTRY_DB_ID) {
    speeches = await fetchAllRows(notion, SPEECH_REGISTRY_DB_ID);
  }
  if (MEETING_LOG_DB_ID) {
    meetings = await fetchAllRows(notion, MEETING_LOG_DB_ID, [
      { property: "Date", direction: "descending" },
    ]);
  }

  const speechStats = buildSpeechStats(speeches);
  const meetingStats = buildMeetingStats(meetings);
  const content = generateDashboard(speechStats, meetingStats);

  const dest = writeMarkdown(DASHBOARD_PATH, content);
  console.log(`   ✅  Dashboard → ${dest}`);
  return true;
}
