---
title: "Club Onboarding — AI Skill & Instructions"
notion_id: "b724c5d3-bd97-47bc-9945-e475f45d0a48"
synced_at: "2026-05-24T12:14:34Z"
source: "notion"
---

This is the canonical AI skill for creating and building out Toastmasters club records in the Clubs DB (`collection://bd2dd0bf-73a8-40a3-92c1-2b1704671aec`). Reference this any time a new or visited club is mentioned.
---
## Trigger phrases
Activate this skill when the user says:
- "I visited [club]"
- "I joined [club]"
- "Add [club] to my clubs"
- "Build out [club]'s info"
- "I spoke at [club]" (and club doesn't exist in DB)
---
## Step 1 — Search first
```javascript
Search Toastmaster Clubs DB (collection://bd2dd0bf-73a8-40a3-92c1-2b1704671aec) by club name
├── Match found → go to Step 3 (update / fill gaps)
└── No match   → go to Step 2 (create new record)
```
Also check for partial name matches (e.g. "Daybreak" vs "Daybreak Toastmasters").
---
## Step 2 — Create new club record
Minimum viable fields to set on creation:
| Field | Value |
| --- | --- |
| Club Name | Full official TI name |
| Status | Active |
| Category | `Official club` (member/officer) or `Visited club` |
| Meeting Schedule | Day, time, frequency |
| Meeting Location | Address or Zoom |
| Abbreviation | Short code (CEO, NMB, BTGT, MDT, etc.) |
Then proceed to Step 3 to fill all remaining fields.
---
## Step 3 — Build out full club profile
Use the TI Dashboard URL and/or web search to populate:
### Club Details block
```javascript
Club Number: [#]
District: [#]
Division: [letter]
Area: [#]
Charter Date: [YYYY-MM-DD]
Language: [if non-English]
```
### Fields to populate
| Field | Source |
| --- | --- |
| Club Details | TI dashboard / TI website |
| TI Dashboard URL | `https://dashboards.toastmasters.org/ClubReport.aspx?id=[club#]` |
| Meeting Schedule | TI listing or club website |
| Meeting Location | TI listing |
| Zoom Link | Club website or TI listing |
| Members (Base) | TI dashboard |
| Members Count | TI dashboard (current) |
| DCP Goals Met | TI dashboard |
| DCP Recognition Level | TI dashboard |
| My Officer Role(s) | Ask user if unclear |
| My Officer Status | Active / Pending / None |
| Additional Notes | Any non-standard info (SAA/Votemaster split, language, etc.) |
| Playbook Description | 2–3 sentence summary for AI context |
---
## Step 4 — Write Playbook Description
This is the most important field for AI context. Format:
> [Meeting day/time] club [location context]. [Cultural/membership notes]. Use this club page to track [relevant activities — attendance, roles, officer duties, evaluations].
Example:
> Online Tuesday morning club (8–9 AM ET) based in East Orlando (UCF area). Friendly, business-growth oriented. Use this as your baseline club for consistent weekly reps + officer execution (Treasurer), logging meetings, roles, and evaluations.
---
## Step 5 — Set category correctly
| Category | When to use |
| --- | --- |
| `Official club` | You are a paid member or hold an officer role |
| `Visited club` | You attended as a guest; not a paid member |
If status is unclear, ask the user.
---
## Step 6 — Link to Weekly Meetings DB
If this is an official club, check if a `Weekly Meetings` view/filter exists for it. If not, note it for setup.
---
## Step 7 — Communicate outcome
```javascript
[Club Name] — Profile built ✅
├── Category: Official / Visited
├── District: [#] | Area: [#]
├── Members: [count]
├── DCP: [recognition level]
├── Officer role: [role or None]
└── Next step: [log first meeting / confirm officer status / none]
```
---
## Official clubs (current)
| Club | Abbr | Officer Role |
| --- | --- | --- |
| CEO Toastmasters | CEO | Treasurer |
| NMB Toastmasters | NMB | VPM (pending) |
| BTGT | BTGT | SAA |
---
## Obsidian sync
This skill is mirrored in your Obsidian vault at:
`/Toastmasters/Skills/club-onboarding.md`
**Frontmatter:**
```yaml
---
title: Club Onboarding — AI Skill & Instructions
tags: [toastmasters, skill, club, workflow]
last-updated: 2026-05-19
---
```
