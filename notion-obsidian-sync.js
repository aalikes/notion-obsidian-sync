#!/usr/bin/env node

/**
 * Notion → Obsidian Sync
 *
 * Reads the "Obsidian Sync Map" database in Notion and syncs every
 * row where Active === true into corresponding Markdown files in
 * your Obsidian vault.
 *
 * Environment variables (see .env.example):
 *   NOTION_API_KEY              – Notion internal integration token
 *   OBSIDIAN_VAULT_PATH         – absolute path to the Obsidian vault root
 *   OBSIDIAN_SYNC_MAP_DATABASE_ID – the Notion database ID for "Obsidian Sync Map"
 */

import "dotenv/config";
import { Client } from "@notionhq/client";
import fs from "node:fs";
import path from "node:path";

// ── Config ──────────────────────────────────────────────────────────
const {
  NOTION_API_KEY,
  OBSIDIAN_VAULT_PATH,
  OBSIDIAN_SYNC_MAP_DATABASE_ID,
} = process.env;

if (!NOTION_API_KEY || !OBSIDIAN_VAULT_PATH || !OBSIDIAN_SYNC_MAP_DATABASE_ID) {
  console.error(
    "Missing required env vars. Copy .env.example → .env and fill in the values."
  );
  process.exit(1);
}

const notion = new Client({ auth: NOTION_API_KEY });

// ── Helpers ─────────────────────────────────────────────────────────

/** Extracts plain text from a Notion rich-text array. */
function richTextToPlain(richTextArray) {
  if (!richTextArray) return "";
  return richTextArray.map((t) => t.plain_text).join("");
}

/** Recursively fetches all children blocks of a Notion page/block. */
async function fetchAllChildren(blockId) {
  const blocks = [];
  let cursor;
  do {
    const res = await notion.blocks.children.list({
      block_id: blockId,
      start_cursor: cursor,
      page_size: 100,
    });
    blocks.push(...res.results);
    cursor = res.has_more ? res.next_cursor : undefined;
  } while (cursor);
  return blocks;
}

/** Converts a flat list of Notion blocks into Markdown. */
function blocksToMarkdown(blocks) {
  const lines = [];

  for (const block of blocks) {
    switch (block.type) {
      case "paragraph":
        lines.push(richTextToPlain(block.paragraph.rich_text));
        break;
      case "heading_1":
        lines.push(`# ${richTextToPlain(block.heading_1.rich_text)}`);
        break;
      case "heading_2":
        lines.push(`## ${richTextToPlain(block.heading_2.rich_text)}`);
        break;
      case "heading_3":
        lines.push(`### ${richTextToPlain(block.heading_3.rich_text)}`);
        break;
      case "bulleted_list_item":
        lines.push(`- ${richTextToPlain(block.bulleted_list_item.rich_text)}`);
        break;
      case "numbered_list_item":
        lines.push(`1. ${richTextToPlain(block.numbered_list_item.rich_text)}`);
        break;
      case "to_do": {
        const checked = block.to_do.checked ? "x" : " ";
        lines.push(`- [${checked}] ${richTextToPlain(block.to_do.rich_text)}`);
        break;
      }
      case "toggle":
        lines.push(`> ${richTextToPlain(block.toggle.rich_text)}`);
        break;
      case "quote":
        lines.push(`> ${richTextToPlain(block.quote.rich_text)}`);
        break;
      case "code":
        lines.push(
          `\`\`\`${block.code.language || ""}\n${richTextToPlain(
            block.code.rich_text
          )}\n\`\`\``
        );
        break;
      case "divider":
        lines.push("---");
        break;
      case "callout":
        lines.push(`> 💡 ${richTextToPlain(block.callout.rich_text)}`);
        break;
      case "image": {
        const url =
          block.image.type === "external"
            ? block.image.external.url
            : block.image.file.url;
        const caption = richTextToPlain(block.image.caption);
        lines.push(`![${caption}](${url})`);
        break;
      }
      case "bookmark":
        lines.push(`[${block.bookmark.url}](${block.bookmark.url})`);
        break;
      default:
        // Unsupported block type — skip silently
        break;
    }
  }

  return lines.join("\n\n");
}

/** Ensures intermediate directories exist, then writes the file. */
function writeMarkdown(relativePath, content) {
  const fullPath = path.resolve(OBSIDIAN_VAULT_PATH, relativePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, "utf-8");
  return fullPath;
}

// ── Main ────────────────────────────────────────────────────────────

async function main() {
  console.log("🔄  Querying Obsidian Sync Map …");

  // Paginate through the database, filtering for Active === true
  const rows = [];
  let startCursor;
  do {
    const res = await notion.databases.query({
      database_id: OBSIDIAN_SYNC_MAP_DATABASE_ID,
      filter: { property: "Active", checkbox: { equals: true } },
      start_cursor: startCursor,
      page_size: 100,
    });
    rows.push(...res.results);
    startCursor = res.has_more ? res.next_cursor : undefined;
  } while (startCursor);

  console.log(`   Found ${rows.length} active row(s).`);

  let synced = 0;
  let skipped = 0;

  for (const row of rows) {
    const props = row.properties;

    // Expected columns: "Name" (title), "Vault Path" (rich_text), "Active" (checkbox)
    const name = richTextToPlain(props.Name?.title);
    const vaultPath = richTextToPlain(props["Vault Path"]?.rich_text);

    if (!name || !vaultPath) {
      console.warn(`⚠️  Skipping row ${row.id} — missing Name or Vault Path.`);
      skipped++;
      continue;
    }

    try {
      const blocks = await fetchAllChildren(row.id);
      const md = blocksToMarkdown(blocks);

      // Build frontmatter
      const frontmatter = [
        "---",
        `title: "${name}"`,
        `notion_id: "${row.id}"`,
        `synced_at: "${new Date().toISOString()}"`,
        "---",
      ].join("\n");

      const fullContent = `${frontmatter}\n\n${md}\n`;
      const dest = writeMarkdown(vaultPath, fullContent);
      console.log(`✅  ${name} → ${dest}`);
      synced++;
    } catch (err) {
      console.error(`❌  Error syncing "${name}":`, err.message);
      skipped++;
    }
  }

  console.log(`\n🏁  Done. Synced: ${synced}, Skipped: ${skipped}`);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
