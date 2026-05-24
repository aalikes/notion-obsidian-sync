/**
 * Shared helpers for Notion → Obsidian sync modules.
 */

import fs from "node:fs";
import path from "node:path";

const OBSIDIAN_VAULT_PATH = process.env.OBSIDIAN_VAULT_PATH;

/** Extracts plain text from a Notion rich-text array. */
export function richTextToPlain(richTextArray) {
  if (!richTextArray) return "";
  return richTextArray.map((t) => t.plain_text).join("");
}

/** Recursively fetches all children blocks of a Notion page/block. */
export async function fetchAllChildren(notion, blockId) {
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
export function blocksToMarkdown(blocks) {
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
        lines.push(`> ${richTextToPlain(block.callout.rich_text)}`);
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
        break;
    }
  }

  return lines.join("\n\n");
}

/** Ensures intermediate directories exist, then writes the file. */
export function writeMarkdown(relativePath, content) {
  if (!OBSIDIAN_VAULT_PATH) {
    throw new Error("OBSIDIAN_VAULT_PATH not set");
  }
  const fullPath = path.resolve(OBSIDIAN_VAULT_PATH, relativePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, "utf-8");
  return fullPath;
}
