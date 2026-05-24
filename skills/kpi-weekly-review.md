---
title: "KPI Weekly Review — AI Skill & Instructions"
notion_id: "86211fc4-2dd5-4482-b719-f38145644de6"
synced_at: "2026-05-24T12:14:23Z"
source: "notion"
---

Canonical AI skill for the Sunday 5-minute weekly KPI check. Run every Sunday evening without fail.
---
## Trigger phrases
- "Weekly KPI review"
- "Sunday review"
- "How am I doing this month?"
- "KPI check"
- Automatic: every Sunday PM
---
## Step 1 — Pull KPI numbers from Interactions & Learning
Query `collection://61d0fa87-7c70-44cd-a5d9-16254e777166` for the current calendar month:
| KPI | How to count | Target |
| --- | --- | --- |
| Meetings attended | Type = "Meeting attended" | ≥ 6 |
| Roles taken | Type = "Role" | ≥ 4 |
| Evaluations (total) | Type = "Evaluation given" — counts BOTH scenarios below | ≥ 6 |
| Speeches completed | Check Speeches DB — Status = Completed, Delivered this month | ≥ 1 |
| DCP movement | Check [dashboards.toastmasters.org](http://dashboards.toastmasters.org/) for each official club | Forward |
### Evaluation logging — two scenarios (both use Type = "Evaluation given")
**Scenario A — Shah is the speaker:** Log one entry per speech delivery per club. Notes field: "Evaluation sought — awaiting from [Club]. Speech: [Title]." Set Follow-up needed = ✅ until the evaluation is actually received, then uncheck it and check the corresponding eval checkbox on the Speech row.
**Scenario B — Shah is the evaluator:** Shah evaluates another member's speech. Log one entry per evaluation given. Notes field: "Evaluated [Speaker name]'s speech at [Club]." Follow-up needed = unchecked (action is complete at time of logging).
---
## Step 2 — Check upcoming speech due dates
Query Speeches DB (`collection://341485e3-b341-46c0-a3b3-342caaf69ad7`):
- Filter: `date:Due Date:start` within next 14 days AND Status ≠ Completed
- Surface any overdue or at-risk speeches
---
## Step 3 — Confirm all roles and visits logged
- Any meetings attended this week not yet in Interactions & Learning? → log them
- Any roles taken not yet logged? → log them
- Any evaluations given not yet logged? → log them
---
## Step 4 — Confirm eval links + checkboxes for speeches delivered this week
Query Speeches DB for rows where `date:Delivered:start` = this week:
- Is `Evaluation 1` / `Evaluation 2` populated? If not → flag as pending
- Is `[Club] Eval Completed` checked? If not → flag
---
## Step 5 — Check DCP for official clubs
For each official club (CEO, NMB, BTGT):
- Visit `dashboards.toastmasters.org`
- Note current DCP goals met vs. target
- Flag any club that has stalled (no new goals met in 2+ weeks)
---
## Step 6 — Check 26-Activities for post-meeting deliverables
- Any open tasks with Do Date ≤ today? → surface them
- Any Toastmasters-related tasks overdue? → flag
---
## Step 7 — Communicate outcome
```javascript
Weekly KPI Check — [Date]
├── Meetings: [X] / 6 target
├── Roles: [X] / 4 target
├── Evaluations: [X] / 6 target
├── Speeches: [X] / 1 target
├── DCP: [status per club]
├── Gaps: [anything below target]
└── Next actions: [1–2 items to close gaps before Sunday]
```
**Flag immediately if:**
- Any KPI is >30% below target mid-month
- A speech is due within 7 days and Status ≠ In Progress
- DCP has not moved in 2+ weeks for an official club
---
## Obsidian sync
Mirror path: `/Toastmasters/Skills/kpi-weekly-review.md`
```yaml
---
title: KPI Weekly Review — AI Skill & Instructions
tags: [toastmasters, skill, kpi, review, weekly]
last-updated: 2026-05-19
---
```
