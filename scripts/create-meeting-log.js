#!/usr/bin/env node

/**
 * Creates the Meeting Log database in a Notion page.
 *
 * Usage:
 *   NOTION_API_KEY=secret_xxx NOTION_PARENT_PAGE_ID=<page-id> node scripts/create-meeting-log.js
 *
 * The parent page ID is the Notion page where the database will live.
 * After creation, copy the database ID into your .env as NOTION_MEETING_LOG_DB_ID.
 */

import "dotenv/config";
import { Client } from "@notionhq/client";

const NOTION_API_KEY = process.env.NOTION_API_KEY;
const PARENT_PAGE_ID = process.env.NOTION_PARENT_PAGE_ID;

if (!NOTION_API_KEY || !PARENT_PAGE_ID) {
  console.error("Required env vars: NOTION_API_KEY, NOTION_PARENT_PAGE_ID");
  console.error("NOTION_PARENT_PAGE_ID = the page where the Meeting Log database will be created.");
  process.exit(1);
}

const notion = new Client({ auth: NOTION_API_KEY });

async function createMeetingLog() {
  console.log("Creating Meeting Log database...");

  const db = await notion.databases.create({
    parent: { type: "page_id", page_id: PARENT_PAGE_ID },
    title: [{ type: "text", text: { content: "Meeting Log" } }],
    properties: {
      Meeting: { title: {} },
      Date: { date: {} },
      Club: {
        select: {
          options: [
            { name: "CEO Toastmasters", color: "blue" },
            { name: "BTGT", color: "green" },
            { name: "NMB", color: "orange" },
          ],
        },
      },
      "My Role": {
        select: {
          options: [
            { name: "Speaker", color: "red" },
            { name: "Evaluator", color: "purple" },
            { name: "Toastmaster", color: "blue" },
            { name: "Table Topics Master", color: "yellow" },
            { name: "Timer", color: "green" },
            { name: "Grammarian", color: "orange" },
            { name: "Ah-Counter", color: "pink" },
            { name: "General Evaluator", color: "brown" },
            { name: "SAA", color: "gray" },
            { name: "Attendee", color: "default" },
          ],
        },
      },
      Theme: { rich_text: {} },
      "Word of the Day": { rich_text: {} },
      "Agenda (Drive)": { url: {} },
      Attendance: { checkbox: {} },
      Notes: { rich_text: {} },
      "Platform Status": {
        select: {
          options: [
            { name: "Confirmed", color: "green" },
            { name: "Pending", color: "yellow" },
            { name: "Completed", color: "blue" },
            { name: "Cancelled", color: "red" },
          ],
        },
      },
      Source: {
        select: {
          options: [
            { name: "EZSpeak", color: "blue" },
            { name: "FreeToast Host", color: "green" },
            { name: "Manual", color: "default" },
          ],
        },
      },
    },
  });

  console.log("\nMeeting Log created!");
  console.log(`Database ID: ${db.id}`);
  console.log(`URL: ${db.url}`);
  console.log("\nAdd this to your .env:");
  console.log(`NOTION_MEETING_LOG_DB_ID=${db.id}`);
}

createMeetingLog().catch((err) => {
  console.error("Failed to create database:", err.message);
  process.exit(1);
});
