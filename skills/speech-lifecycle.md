---
title: "Speech Lifecycle — AI Skill & Instructions"
notion_id: "0daf0594-a4bf-4ee5-aa63-12b93200440a"
synced_at: "2026-05-24T12:14:37Z"
source: "notion"
---

This is the canonical AI skill for logging, tracking, and closing out speeches across all Toastmasters clubs. Reference this any time a speech is mentioned.
---
## Trigger phrases
Activate this skill when the user says:
- "I gave a speech" / "I delivered [title]"
- "Log my speech" / "Update my speech record"
- "I spoke at [club]"
- "[Title] — [Club], [Date]"
---
## Step 1 — Search first
```javascript
Search Speeches DB (collection://341485e3-b341-46c0-a3b3-342caaf69ad7) by speech title
├── Match found → go to Step 2 (update)
└── No match   → go to Step 3 (create)
```
---
## Step 2 — Update existing row
- Populate the next available delivery date field (`Delivered`, `Delivered 2`, `Delivered 3`) in order — never skip one
- Set `Status` = **Completed**
- Add club to `Club` relation (multi-select)
- Check the relevant club checkbox (`CEO`, `NMB`, `BTGT`, `MDT`) if applicable
- Append to `Notes`: `"Delivered at [Club] on [Date]"`
---
## Step 3 — Create new speech row
| Field | Value |
| --- | --- |
| Speech Title | Title of the speech |
| Status | Completed |
| Level | Current pathway level (ask if unknown) |
| Pathway | Link to active pathway row |
| Club | Relation to club(s) where delivered |
| Club checkbox | CEO / NMB / BTGT / MDT (if applicable) |
| date:Delivered:start | Date of first delivery (ISO format) |
| Notes | Summary: clubs, dates, context |
---
## Step 4 — Log in Interactions & Learning
Create a row in **Interactions & Learning** (`collection://61d0fa87-7c70-44cd-a5d9-16254e777166`):
- **Type:** Speech delivered
- **Club:** club name
- **Date:** delivery date
- **Link:** relate to Speeches row
---
## Step 5 — Check Pathways
- Does this speech satisfy a Pathways project?
- If yes → update the **Pathways** row (`collection://9f2a971d-8218-4cf6-8c65-4b2331da5bf3`): mark project complete, update level progress
- If Base Camp credit needed → note in `Notes`
---
## Step 6 — Evaluation follow-up
- Set `Evaluator(s)` if known
- Once received → check `[Club] Eval Completed` = ✅
- Log feedback in `Feedback Score` and `Notes`
---
## Step 7 — Communicate outcome
```javascript
[Speech Title] — Logged ✅
├── Delivered: [Date(s)] at [Club(s)]
├── Pathway: [Name] → [Level]
├── Eval pending: Yes / No
└── Next step: [log eval / Base Camp credit / next speech slot]
```
---
## Delivery date field order
| Field | Use |
| --- | --- |
| `date:Delivered:start` | First delivery |
| `date:Delivered 2:start` | Second delivery |
| `date:Delivered 3:start` | Third delivery |
Always fill in order. Never skip a field.
---
## Club meeting schedule (for date inference)
| Club | Abbr | Day | Time (ET) |
| --- | --- | --- | --- |
| CEO Toastmasters | CEO | Tuesday | 8–9 AM |
| NMB Toastmasters | NMB | Tuesday | 6:30–7:30 PM |
| BTGT | BTGT | Sunday | 9–10:30 AM |
| Miami Dade Toastmasters | MDT | Wednesday | 12:00 PM |
| Bold Communicators | BCC | 1st Monday | Evening |
| Daybreak Toastmasters | — | 2nd & 4th Wednesday | 6:45 PM |
| Cervantes | — | Monday | 1:00 PM |
Use this table to infer delivery dates when the user says "last week" without a specific date.
---
## Obsidian sync
This skill is mirrored in your Obsidian vault at:
`/Toastmasters/Skills/speech-lifecycle.md`
**Frontmatter:**
```yaml
---
title: Speech Lifecycle — AI Skill & Instructions
tags: [toastmasters, skill, speech, workflow]
last-updated: 2026-05-19
---
```
Sync cadence: update Obsidian whenever this page is modified. Copy the full markdown content.
