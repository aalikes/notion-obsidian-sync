---
title: "Monthly KPI Summary — AI Skill & Instructions"
notion_id: "8bea0cc0-317d-410c-9cc7-d9ff5159cf39"
synced_at: "2026-05-24T12:14:29Z"
source: "notion"
---

Canonical AI skill for the last-Sunday-of-month 10-minute KPI review. Produces a Monthly KPI Summary page from the template.
---
## Trigger phrases
- "Monthly KPI review"
- "End of month review"
- "Create KPI summary for [month]"
- Automatic: last Sunday of each month
---
## Step 1 — Pull the 5 core KPI numbers
Query `collection://61d0fa87-7c70-44cd-a5d9-16254e777166` for the full calendar month just completed:
| # | KPI | Source | Target |
| --- | --- | --- | --- |
| 1 | Meetings attended | Interactions & Learning | ≥ 6 |
| 2 | Roles taken | Interactions & Learning | ≥ 4 |
| 3 | Evaluations given | Interactions & Learning | ≥ 6 |
| 4 | Speeches completed | Speeches DB (Delivered this month) | ≥ 1 |
| 5 | DCP goals moved | TI dashboard (official clubs) | Forward |
Break down meetings and roles **by club** for context.
---
## Step 2 — Write 3 observations
Based on the numbers, write 3 honest observations:
- What went well?
- What was below target and why?
- What pattern is emerging (positive or negative)?
Keep each to 1–2 sentences. No fluff.
---
## Step 3 — Set 2 next actions
Identify the 2 highest-leverage actions for next month:
- Must be specific and time-bound
- Examples: "Book speech slot at CEO for week of [date]", "Sign up for GE role at NMB in [month]"
---
## Step 4 — Create Monthly KPI Summary page
1. Locate the `Monthly KPI Summary — [Month Year]` template in the Toastmasters Playbook (`collection://7c18cef5-f6c4-4544-a448-5090c1a5aca4`)
1. Create a new page from the template
1. Fill in:
  - All 5 KPI numbers
  - Club-by-club breakdown
  - 3 observations
  - 2 next actions
  - Date stamp
---
## Step 5 — Log next actions in 26-Activities
For each of the 2 next actions:
- Create a row in 26-Activities
- Set Do Date to the relevant date in the coming month
- Tag: Toastmasters
---
## Step 6 — Communicate outcome
```javascript
Monthly KPI Summary — [Month Year]
├── Meetings: [X] / 6 ← [✅ met / ⚠️ missed]
├── Roles: [X] / 4 ← [✅ / ⚠️]
├── Evaluations: [X] / 6 ← [✅ / ⚠️]
├── Speeches: [X] / 1 ← [✅ / ⚠️]
├── DCP: [summary per club]
├── Observations: [3 bullets]
└── Next actions: [2 items logged to 26-Activities]
```
---
## Monthly KPI targets (reference)
| KPI | Target | Notes |
| --- | --- | --- |
| Meetings attended | ≥ 6 | At least 1 per official club |
| Roles taken | ≥ 4 | Variety — don't repeat same role |
| Evaluations given | ≥ 6 | ~2 per official club |
| Speeches completed | ≥ 1 | Any club counts |
| DCP movement | Forward | Check all 3 official clubs |
---
## Obsidian sync
Mirror path: `/Toastmasters/Skills/monthly-kpi-summary.md`
```yaml
---
title: Monthly KPI Summary — AI Skill & Instructions
tags: [toastmasters, skill, kpi, monthly, summary]
last-updated: 2026-05-19
---
```
