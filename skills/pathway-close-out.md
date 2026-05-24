---
title: "Pathway Close-Out — AI Skill & Instructions"
notion_id: "93e2d462-52c2-420d-8f72-8f261e7ae714"
synced_at: "2026-05-24T12:14:27Z"
source: "notion"
---

Canonical AI skill for closing out a completed Pathways level or full pathway. Run whenever a speech project is marked complete and a level or pathway threshold is reached.
---
## Trigger phrases
- "Close out [pathway name] Level [X]"
- "I just finished Level [X]"
- "My pathway is done"
- "Log pathway completion"
- Runs automatically after speech Status = Completed triggers a level check
---
## When to run
Run this skill when:
- A speech project is marked Status = Completed in Speeches DB AND
- The completed project was the **last required project** for the current Pathways level OR
- The pathway has reached **Level 5** (full pathway completion)
---
## Step 1 — Confirm completion in Base Camp
Before logging anything:
- Verify the project is marked complete on **Toastmasters Base Camp** ([basecamp.toastmasters.org](http://basecamp.toastmasters.org/))
- All required projects for the level must be checked off
- Level completion certificate must be available (or pending TI processing)
If Base Camp does not show completion → do NOT proceed. Flag as pending.
---
## Step 2 — Update Speeches DB
For the speech that completed the level:
- Confirm `Status` = Completed
- Confirm `date:Delivered:start` is set
- Confirm evaluation link(s) populated
- Confirm `[Club] Eval Completed` checkbox checked
- Set `Pathways Credit` = Yes (if this field exists)
---
## Step 3 — Update Pathways DB
Query Pathways DB (`collection://9f2a971d-8218-4cf6-8c65-4b2331da5bf3`) for the relevant pathway row:
- Increment `Current Level` by 1 (or set to `Complete` if Level 5 done)
- Update `Progress %` to reflect new level
- Set `Last Updated` = today
- If Level 5 complete: set `Status` = Completed
---
## Step 4 — Log in Interactions & Learning (if Level 5)
If this is a **full pathway completion** (Level 5 done):
- Create a row in Interactions & Learning (`collection://61d0fa87-7c70-44cd-a5d9-16254e777166`):
  - `Type` = Achievement
  - `Notes` = "[Pathway Name] — Level 5 complete"
  - `Date` = today
  - `Club` = club where last speech was delivered
---
## Step 5 — Log in Achievements DB (if Level 5)
If full pathway completion:
- Create a row in Achievements DB (`collection://e2efe37a-26d7-411a-b0ce-750c0653133a`):
  - `Achievement` = "[Pathway Name] Pathway — Complete"
  - `Date` = today
  - `Club` = club where completed
  - `Pathway` = pathway name
  - `Notes` = any context (e.g. which clubs contributed speeches)
---
## Step 6 — Check DTM progress
After every pathway level close-out, run a quick DTM check:
- Is this the 1st pathway to reach Level 5? → Log milestone, check remaining requirements
- Is this the 2nd pathway to reach Level 5? → Flag: **pathway DTM requirement met**, escalate to full DTM checklist
Cross-reference with DTM Tracker skill for full status.
---
## Step 7 — Communicate outcome
### Level close-out:
```javascript
[Pathway Name] — Level [X] Complete ✅
├── Speeches completed this level: [list]
├── New level: [X+1]
├── Next required projects: [list first 2 projects of next level]
└── Updated Pathways DB: ✅
```
### Full pathway close-out (Level 5):
```javascript
🎉 [Pathway Name] — PATHWAY COMPLETE ✅
├── All 5 levels done
├── Logged in Achievements DB
├── Logged in Interactions & Learning
├── DTM pathway count: [X]/2
└── Next action: [if 2nd pathway done → full DTM checklist | else → continue other pathways]
```
---
## Pathway reference (Shah's 4 active)
| Pathway | Level Count | Projects per Level | Notes |
| --- | --- | --- | --- |
| Engaging Humor | 5 levels | 2–3 projects each | Humor-focused |
| Persuasive Influence | 5 levels | 2–3 projects each | Persuasion-focused |
| Strategic Relationships | 5 levels | 2–3 projects each | Relationship-focused |
| Visionary Communication | 5 levels | 2–3 projects each | Leadership-focused |
All pathways follow the same 5-level structure. Level 5 always includes a "Reflect on Your Path" project.
---
## Obsidian sync
Mirror path: `/Toastmasters/Skills/pathway-close-out.md`
```yaml
---
title: Pathway Close-Out — AI Skill & Instructions
tags: [toastmasters, skill, pathways, dtm, close-out]
last-updated: 2026-05-19
---
```
