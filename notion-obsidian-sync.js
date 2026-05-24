#!/usr/bin/env node

/**
 * Notion → Obsidian Sync
 *
 * Syncs Notion databases into Markdown files in your Obsidian vault:
 *   1. Obsidian Sync Map — arbitrary pages mapped to vault paths
 *   2. Speech Registry   — Toastmasters speeches (from Voxaartisan)
 *   3. Meeting Log       — Toastmasters meeting records
 *   4. Pathways Dashboard — auto-generated rollup with Dataview queries
 *
 * Environment variables (see .env.example):
 *   NOTION_API_KEY                – Notion internal integration token
 *   OBSIDIAN_VAULT_PATH           – absolute path to the Obsidian vault root
 *   OBSIDIAN_SYNC_MAP_DATABASE_ID – the Notion database ID for "Obsidian Sync Map"
 *   NOTION_SPEECH_REGISTRY_DB_ID  – (optional) Speech Registry database ID
 *   NOTION_MEETING_LOG_DB_ID      – (optional) Meeting Log database ID
 *   SYNC_ALL_SPEECHES             – (optional) "true" to sync all speeches, not just checked ones
 */

import "dotenv/config";
import { Client } from "@notionhq/client";

import { richTextToPlain, fetchAllChildren, blocksToMarkdown, writeMarkdown } from "./lib.js";
import { syncSpeeches } from "./sync-speech-registry.js";
import { syncMeetings } from "./sync-meeting-log.js";
import { syncDashboard } from "./sync-dashboard.js";

// ── Config ──────────────────────────────────────────────────────────
const {
  NOTION_API_KEY,
  OBSIDIAN_VAULT_PATH,
  OBSIDIAN_SYNC_MAP_DATABASE_ID,
} = process.env;

if (!NOTION_API_KEY || !OBSIDIAN_VAULT_PATH) {
  console.error(
    "Missing required env vars: NOTION_API_KEY and OBSIDIAN_VAULT_PATH. Copy .env.example → .env and fill in the values."
  );
  process.exit(1);
}

const notion = new Client({ auth: NOTION_API_KEY });

// ── Sync Map (original behavior) ───────────────────────────────────

async function syncSyncMap() {
  if (!OBSIDIAN_SYNC_MAP_DATABASE_ID) {
    console.log("   Sync Map skipped (OBSIDIAN_SYNC_MAP_DATABASE_ID not set).");
    return { synced: 0, skipped: 0 };
  }

  console.log("🗺️   Syncing Obsidian Sync Map …");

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
    const name = richTextToPlain(props.Name?.title);
    const vaultPath = richTextToPlain(props["Vault Path"]?.rich_text);

    if (!name || !vaultPath) {
      console.warn(`   Skipping row ${row.id} — missing Name or Vault Path.`);
      skipped++;
      continue;
    }

    try {
      const blocks = await fetchAllChildren(notion, row.id);
      const md = blocksToMarkdown(blocks);

      const frontmatter = [
        "---",
        `title: "${name}"`,
        `notion_id: "${row.id}"`,
        `synced_at: "${new Date().toISOString()}"`,
        "---",
      ].join("\n");

      const fullContent = `${frontmatter}\n\n${md}\n`;
      const dest = writeMarkdown(vaultPath, fullContent);
      console.log(`   ✅  ${name} → ${dest}`);
      synced++;
    } catch (err) {
      console.error(`   ❌  Error syncing "${name}":`, err.message);
      skipped++;
    }
  }

  return { synced, skipped };
}

// ── Main ────────────────────────────────────────────────────────────

async function main() {
  console.log("Notion → Obsidian Sync");
  console.log("=".repeat(50));
  console.log("");

  const results = {};

  // 1. Original Sync Map
  results.syncMap = await syncSyncMap();

  // 2. Speech Registry
  results.speeches = await syncSpeeches(notion);

  // 3. Meeting Log
  results.meetings = await syncMeetings(notion);

  // 4. Pathways Dashboard
  results.dashboard = await syncDashboard(notion);

  // Summary
  console.log("");
  console.log("=".repeat(50));
  console.log("Summary:");
  console.log(`  Sync Map:  ${results.syncMap.synced} synced, ${results.syncMap.skipped} skipped`);
  console.log(`  Speeches:  ${results.speeches.synced} synced, ${results.speeches.skipped} skipped`);
  console.log(`  Meetings:  ${results.meetings.synced} synced, ${results.meetings.skipped} skipped`);
  console.log(`  Dashboard: ${results.dashboard ? "generated" : "skipped"}`);
  console.log("");
  console.log("Done.");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
