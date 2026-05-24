# Notion → Obsidian Sync

Automatically syncs pages from a **Notion "Obsidian Sync Map" database** into your local **Obsidian vault** as Markdown files.

Only rows where **Active = ✅** are synced. Each row maps a Notion page to a file path inside your vault.

---

## Prerequisites

| Requirement | Details |
|---|---|
| **Node.js** | v18 + |
| **Notion Integration** | Create one at [notion.so/my-integrations](https://www.notion.so/my-integrations) and share the database with it |
| **Obsidian Vault** | A local folder that Obsidian reads from |

## Notion Database Schema

Create a database called **Obsidian Sync Map** with these columns:

| Column | Type | Purpose |
|---|---|---|
| `Name` | Title | Display name of the synced page |
| `Vault Path` | Text | Relative path inside the vault, e.g. `Notes/Meeting Notes.md` |
| `Active` | Checkbox | Only checked rows are synced |

> **Tip:** Add the page content directly inside each database row (as the page body). The script reads the child blocks of each row and converts them to Markdown.

## Setup

```bash
# 1. Clone
git clone https://github.com/aalikes/notion-obsidian-sync.git
cd notion-obsidian-sync

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env
# Edit .env with your values
```

### Finding Your Database ID

Open the database as a **full page** in Notion. The URL looks like:

```
https://www.notion.so/<workspace>/<DATABASE_ID>?v=...
```

Copy the `DATABASE_ID` part (32 hex characters) into your `.env`.

### Connecting the Integration

1. Go to **Settings → Connections** in Notion.
2. Find your integration and click **Connect**.
3. Share the "Obsidian Sync Map" database with the integration.

## Usage

```bash
# Run once
npm run sync

# Or directly
node notion-obsidian-sync.js
```

### Automate with Cron

Run every 15 minutes:

```bash
crontab -e
```

Add this line (adjust the path):

```cron
*/15 * * * * cd /path/to/notion-obsidian-sync && /usr/local/bin/node notion-obsidian-sync.js >> /tmp/notion-obsidian-sync.log 2>&1
```

### Automate with launchd (macOS)

Create `~/Library/LaunchAgents/com.shah.notion-obsidian-sync.plist`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN"
  "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>com.shah.notion-obsidian-sync</string>
  <key>ProgramArguments</key>
  <array>
    <string>/usr/local/bin/node</string>
    <string>/path/to/notion-obsidian-sync/notion-obsidian-sync.js</string>
  </array>
  <key>StartInterval</key>
  <integer>900</integer>
  <key>WorkingDirectory</key>
  <string>/path/to/notion-obsidian-sync</string>
  <key>StandardOutPath</key>
  <string>/tmp/notion-obsidian-sync.log</string>
  <key>StandardErrorPath</key>
  <string>/tmp/notion-obsidian-sync.log</string>
</dict>
</plist>
```

Then load it:

```bash
launchctl load ~/Library/LaunchAgents/com.shah.notion-obsidian-sync.plist
```

## What Gets Synced

Each active row produces a Markdown file with:

- **YAML frontmatter** — title, Notion page ID, sync timestamp
- **Page body** — headings, paragraphs, lists, code blocks, quotes, images, etc.

## License

MIT
