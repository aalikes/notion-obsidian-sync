/**
 * Meeting Log → Obsidian Sync
 *
 * Queries the Notion Meeting Log database and writes each meeting
 * as a Markdown file under Toastmasters/Meetings/ in the vault.
 *
 * Files are named by date and club for easy chronological browsing.
 */

import { richTextToPlain, writeMarkdown } from "./lib.js";

const MEETING_LOG_DB_ID = process.env.NOTION_MEETING_LOG_DB_ID;
const MEETING_VAULT_DIR = process.env.MEETING_VAULT_DIR || "Toastmasters/Meetings";

function isConfigured() {
  return !!MEETING_LOG_DB_ID;
}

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

function sanitizeFilename(name) {
  return name.replace(/[/\\:*?"<>|]/g, "-").trim();
}

function buildMeetingFrontmatter(props, notionId) {
  const meeting = getPropText(props, "Meeting");
  const date = getPropText(props, "Date");
  const club = getPropText(props, "Club");
  const role = getPropText(props, "My Role");
  const theme = getPropText(props, "Theme");
  const wod = getPropText(props, "Word of the Day");
  const agendaUrl = getPropText(props, "Agenda (Drive)");
  const attendance = getPropText(props, "Attendance");
  const status = getPropText(props, "Platform Status");
  const source = getPropText(props, "Source");

  const lines = [
    "---",
    `title: "${meeting}"`,
    `date: ${date || "unknown"}`,
    `club: "${club}"`,
    `my_role: "${role}"`,
  ];
  if (theme) lines.push(`theme: "${theme}"`);
  if (wod) lines.push(`word_of_the_day: "${wod}"`);
  if (agendaUrl) lines.push(`agenda_drive: "${agendaUrl}"`);
  lines.push(`attendance: ${attendance}`);
  lines.push(`platform_status: "${status}"`);
  lines.push(`source: "${source}"`);
  lines.push(`notion_id: "${notionId}"`);
  lines.push(`synced_at: "${new Date().toISOString()}"`);
  lines.push("---");

  return lines.join("\n");
}

function buildMeetingBody(props) {
  const meeting = getPropText(props, "Meeting");
  const date = getPropText(props, "Date");
  const club = getPropText(props, "Club");
  const role = getPropText(props, "My Role");
  const theme = getPropText(props, "Theme");
  const wod = getPropText(props, "Word of the Day");
  const agendaUrl = getPropText(props, "Agenda (Drive)");
  const notes = getPropText(props, "Notes");
  const status = getPropText(props, "Platform Status");

  const lines = [`# ${meeting}`, ""];
  lines.push(`| Field | Value |`);
  lines.push(`|-------|-------|`);
  lines.push(`| Date | ${date} |`);
  lines.push(`| Club | ${club} |`);
  lines.push(`| My Role | ${role} |`);
  if (theme) lines.push(`| Theme | ${theme} |`);
  if (wod) lines.push(`| Word of the Day | ${wod} |`);
  lines.push(`| Status | ${status} |`);
  if (agendaUrl) {
    lines.push("");
    lines.push(`[View Agenda on Drive](${agendaUrl})`);
  }
  if (notes) {
    lines.push("");
    lines.push("## Notes");
    lines.push("");
    lines.push(notes);
  }

  return lines.join("\n");
}

export async function syncMeetings(notion) {
  if (!isConfigured()) {
    console.log("   Meeting Log sync skipped (NOTION_MEETING_LOG_DB_ID not set).");
    return { synced: 0, skipped: 0 };
  }

  console.log("📅  Syncing Meeting Log …");

  const rows = [];
  let startCursor;
  do {
    const res = await notion.databases.query({
      database_id: MEETING_LOG_DB_ID,
      sorts: [{ property: "Date", direction: "descending" }],
      start_cursor: startCursor,
      page_size: 100,
    });
    rows.push(...res.results);
    startCursor = res.has_more ? res.next_cursor : undefined;
  } while (startCursor);

  console.log(`   Found ${rows.length} meeting(s) to sync.`);

  let synced = 0;
  let skipped = 0;

  for (const row of rows) {
    const props = row.properties;
    const meeting = getPropText(props, "Meeting");
    const date = getPropText(props, "Date");
    const club = getPropText(props, "Club");

    if (!meeting && !date) {
      console.warn(`   Skipping meeting ${row.id} — missing title and date.`);
      skipped++;
      continue;
    }

    try {
      const frontmatter = buildMeetingFrontmatter(props, row.id);
      const body = buildMeetingBody(props);

      const dateStr = date || "undated";
      const clubStr = club || "General";
      const label = meeting || `${clubStr} Meeting`;
      const filename = sanitizeFilename(`${dateStr} - ${label}`);
      const relativePath = `${MEETING_VAULT_DIR}/${clubStr}/${filename}.md`;

      const content = `${frontmatter}\n\n${body}\n`;
      const dest = writeMarkdown(relativePath, content);
      console.log(`   ✅  ${filename} → ${dest}`);
      synced++;
    } catch (err) {
      console.error(`   ❌  Error syncing meeting "${meeting}":`, err.message);
      skipped++;
    }
  }

  return { synced, skipped };
}
