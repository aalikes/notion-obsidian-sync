/**
 * Speech Registry → Obsidian Sync
 *
 * Queries the Notion Speech Registry database and writes each speech
 * as a Markdown file under Toastmasters/Speeches/ in the vault.
 *
 * Only speeches with "Obsidian Sync" checked (or all if SYNC_ALL_SPEECHES=true)
 * are synced. Each file includes full frontmatter for Dataview queries.
 */

import { richTextToPlain, fetchAllChildren, blocksToMarkdown, writeMarkdown } from "./lib.js";

const SPEECH_REGISTRY_DB_ID = process.env.NOTION_SPEECH_REGISTRY_DB_ID;
const SYNC_ALL_SPEECHES = process.env.SYNC_ALL_SPEECHES === "true";
const SPEECH_VAULT_DIR = process.env.SPEECH_VAULT_DIR || "Toastmasters/Speeches";

function isConfigured() {
  return !!SPEECH_REGISTRY_DB_ID;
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

function buildSpeechFrontmatter(props, notionId) {
  const title = getPropText(props, "Title");
  const pathway = getPropText(props, "Pathway");
  const level = getPropText(props, "Level");
  const project = getPropText(props, "Project");
  const status = getPropText(props, "Status");
  const club = getPropText(props, "Club");
  const deliveryDate = getPropText(props, "Delivery Date");
  const duration = getPropText(props, "Duration");
  const humorTone = getPropText(props, "Humor Tone");
  const evaluator = getPropText(props, "Evaluator");
  const hook = getPropText(props, "Hook");
  const wod = getPropText(props, "Word of the Day");
  const languages = getPropText(props, "Languages");
  const driveLink = getPropText(props, "Google Drive Link");
  const generated = getPropText(props, "Voxaartisan Generated");
  const confirmed = getPropText(props, "EZSpeak Confirmed");

  const lines = [
    "---",
    `title: "${title}"`,
    `pathway: "${pathway}"`,
    `level: ${level || "0"}`,
    `project: "${project}"`,
    `status: "${status}"`,
    `club: "${club}"`,
  ];
  if (deliveryDate) lines.push(`delivery_date: ${deliveryDate}`);
  if (duration) lines.push(`duration: ${duration}`);
  if (humorTone) lines.push(`humor_tone: "${humorTone}"`);
  if (evaluator) lines.push(`evaluator: "${evaluator}"`);
  if (hook) lines.push(`hook: "${hook}"`);
  if (wod) lines.push(`word_of_the_day: "${wod}"`);
  if (languages) lines.push(`languages: [${languages.split(", ").map((l) => `"${l}"`).join(", ")}]`);
  if (driveLink) lines.push(`drive_link: "${driveLink}"`);
  lines.push(`voxaartisan_generated: ${generated}`);
  lines.push(`ezspeak_confirmed: ${confirmed}`);
  lines.push(`notion_id: "${notionId}"`);
  lines.push(`synced_at: "${new Date().toISOString()}"`);
  lines.push("---");

  return lines.join("\n");
}

export async function syncSpeeches(notion) {
  if (!isConfigured()) {
    console.log("   Speech Registry sync skipped (NOTION_SPEECH_REGISTRY_DB_ID not set).");
    return { synced: 0, skipped: 0 };
  }

  console.log("🎤  Syncing Speech Registry …");

  const filter = SYNC_ALL_SPEECHES
    ? undefined
    : { property: "Obsidian Sync", checkbox: { equals: true } };

  const rows = [];
  let startCursor;
  do {
    const res = await notion.databases.query({
      database_id: SPEECH_REGISTRY_DB_ID,
      filter,
      start_cursor: startCursor,
      page_size: 100,
    });
    rows.push(...res.results);
    startCursor = res.has_more ? res.next_cursor : undefined;
  } while (startCursor);

  console.log(`   Found ${rows.length} speech(es) to sync.`);

  let synced = 0;
  let skipped = 0;

  for (const row of rows) {
    const props = row.properties;
    const title = getPropText(props, "Title");

    if (!title) {
      console.warn(`   Skipping speech ${row.id} — missing title.`);
      skipped++;
      continue;
    }

    try {
      const frontmatter = buildSpeechFrontmatter(props, row.id);
      const blocks = await fetchAllChildren(notion, row.id);
      const body = blocksToMarkdown(blocks);

      const club = getPropText(props, "Club") || "General";
      const pathway = getPropText(props, "Pathway") || "General";
      const filename = sanitizeFilename(title);
      const relativePath = `${SPEECH_VAULT_DIR}/${club}/${pathway}/${filename}.md`;

      const content = `${frontmatter}\n\n# ${title}\n\n${body}\n`;
      const dest = writeMarkdown(relativePath, content);
      console.log(`   ✅  ${title} → ${dest}`);
      synced++;
    } catch (err) {
      console.error(`   ❌  Error syncing "${title}":`, err.message);
      skipped++;
    }
  }

  return { synced, skipped };
}
