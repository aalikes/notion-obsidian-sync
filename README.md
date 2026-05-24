# Notion → Obsidian Sync

Syncs Notion databases into your local **Obsidian vault** as Markdown files.

Supports four sync targets:
1. **Obsidian Sync Map** — arbitrary pages mapped to vault paths (original)
2. **Speech Registry** — Toastmasters speeches from Voxaartisan → `Toastmasters/Speeches/`
3. **Meeting Log** — meeting records from EZSpeak/FTH → `Toastmasters/Meetings/`
4. **Pathways Dashboard** — auto-generated rollup with Dataview queries

Each target is optional — configure whichever database IDs you need.

---

## Prerequisites

| Requirement | Details |
|---|---|
| **Node.js** | v18 + |
| **Notion Integration** | Create one at [notion.so/my-integrations](https://www.notion.so/my-integrations) and share the databases with it |
| **Obsidian Vault** | A local folder that Obsidian reads from |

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

### Environment Variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `NOTION_API_KEY` | Yes | Notion integration token |
| `OBSIDIAN_VAULT_PATH` | Yes | Absolute path to vault root |
| `OBSIDIAN_SYNC_MAP_DATABASE_ID` | No | Sync Map database (original) |
| `NOTION_SPEECH_REGISTRY_DB_ID` | No | Speech Registry database |
| `NOTION_MEETING_LOG_DB_ID` | No | Meeting Log database |
| `SYNC_ALL_SPEECHES` | No | `true` to sync all speeches (default: only checked "Obsidian Sync") |
| `SPEECH_VAULT_DIR` | No | Override speech output dir (default: `Toastmasters/Speeches`) |
| `MEETING_VAULT_DIR` | No | Override meeting output dir (default: `Toastmasters/Meetings`) |
| `DASHBOARD_VAULT_PATH` | No | Override dashboard path (default: `Toastmasters/Pathways Dashboard.md`) |

### Finding Your Database ID

Open the database as a **full page** in Notion. The URL looks like:

```
https://www.notion.so/<workspace>/<DATABASE_ID>?v=...
```

Copy the `DATABASE_ID` part (32 hex characters) into your `.env`.

### Connecting the Integration

1. Go to **Settings → Connections** in Notion.
2. Find your integration and click **Connect**.
3. Share each database (Sync Map, Speech Registry, Meeting Log) with the integration.

## Database Schemas

### Obsidian Sync Map

| Column | Type | Purpose |
|---|---|---|
| `Name` | Title | Display name of the synced page |
| `Vault Path` | Text | Relative path inside the vault, e.g. `Notes/Meeting Notes.md` |
| `Active` | Checkbox | Only checked rows are synced |

### Speech Registry

Created by Voxaartisan's `scripts/create-speech-registry.js` or manually:

| Property | Type | Synced to Frontmatter |
|----------|------|----------------------|
| Title | Title | `title` |
| Pathway | Select | `pathway` |
| Level | Number | `level` |
| Project | Rich Text | `project` |
| Status | Select | `status` (Draft → Scheduled → Generated → Delivered → Evaluated) |
| Club | Select | `club` |
| Delivery Date | Date | `delivery_date` |
| Duration | Number | `duration` |
| Humor Tone | Select | `humor_tone` |
| Evaluator | Rich Text | `evaluator` |
| Hook | Rich Text | `hook` |
| Word of the Day | Rich Text | `word_of_the_day` |
| Languages | Multi-select | `languages` |
| Google Drive Link | URL | `drive_link` |
| Voxaartisan Generated | Checkbox | `voxaartisan_generated` |
| EZSpeak Confirmed | Checkbox | `ezspeak_confirmed` |
| Obsidian Sync | Checkbox | Controls whether this speech is synced (unless `SYNC_ALL_SPEECHES=true`) |

### Meeting Log

Create with the script or manually:

```bash
NOTION_API_KEY=secret_xxx NOTION_PARENT_PAGE_ID=<page-id> npm run create-meeting-log
```

| Property | Type | Synced to Frontmatter |
|----------|------|----------------------|
| Meeting | Title | `title` |
| Date | Date | `date` |
| Club | Select | `club` |
| My Role | Select | `my_role` |
| Theme | Rich Text | `theme` |
| Word of the Day | Rich Text | `word_of_the_day` |
| Agenda (Drive) | URL | `agenda_drive` |
| Attendance | Checkbox | `attendance` |
| Notes | Rich Text | (rendered in body) |
| Platform Status | Select | `platform_status` |
| Source | Select | `source` |

## Usage

```bash
# Run all configured sync targets
npm run sync

# Or directly
node notion-obsidian-sync.js
```

### Output Structure

```
Your Vault/
├── Toastmasters/
│   ├── Speeches/
│   │   ├── CEO Toastmasters/
│   │   │   └── Engaging Humor/
│   │   │       └── My First Speech.md
│   │   └── BTGT/
│   │       └── Dynamic Leadership/
│   │           └── Leading Your Team.md
│   ├── Meetings/
│   │   ├── CEO Toastmasters/
│   │   │   └── 2026-05-24 - CEO Toastmasters Meeting.md
│   │   └── BTGT/
│   │       └── 2026-05-28 - BTGT Meeting.md
│   └── Pathways Dashboard.md
└── (other vault files)
```

### Example Speech File

```markdown
---
title: "The Art of Timing"
pathway: "Engaging Humor"
level: 3
project: "Make Them Laugh"
status: "Delivered"
club: "CEO Toastmasters"
delivery_date: 2026-05-20
duration: 7
humor_tone: "Deadpan"
evaluator: "Jane Doe"
word_of_the_day: "Perspicacious"
languages: ["English", "French"]
drive_link: "https://drive.google.com/file/d/..."
voxaartisan_generated: true
ezspeak_confirmed: true
notion_id: "abc123..."
synced_at: "2026-05-24T12:00:00.000Z"
---

# The Art of Timing

(speech content from Notion page body)
```

### Pathways Dashboard

The dashboard auto-generates:
- Speech counts by status, club, and pathway
- Pathway progress tables with Obsidian `[[wikilinks]]` to speech files
- Meeting counts by club and role distribution
- Ready-to-use **Dataview queries** for live vault dashboards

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

## Architecture

```
Notion Databases                    Obsidian Vault
─────────────────                   ──────────────
Obsidian Sync Map  ──────────────→  {Vault Path}.md
Speech Registry    ──────────────→  Toastmasters/Speeches/{Club}/{Pathway}/{Title}.md
Meeting Log        ──────────────→  Toastmasters/Meetings/{Club}/{Date} - {Meeting}.md
Speech + Meeting   ──── rollup ──→  Toastmasters/Pathways Dashboard.md
```

Google Drive remains the primary storage for speech content and agenda documents. Notion captures metadata and Drive links. Obsidian provides the local Markdown mirror for offline access and Dataview queries.

## License

MIT
