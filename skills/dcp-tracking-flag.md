---
title: "DCP Tracking & Flag — AI Skill & Instructions"
notion_id: "a3ca2f9e-f477-4df1-87ac-9e4726bd170b"
synced_at: "2026-05-24T12:14:32Z"
source: "notion"
---

Canonical AI skill for monitoring Distinguished Club Program (DCP) progress across official clubs and flagging stalls or risks.
---
## Trigger phrases
- "Check DCP"
- "How is [club] doing on DCP?"
- "DCP status"
- "Are we on track for Distinguished?"
- Runs automatically as part of Weekly KPI Review and Monthly KPI Summary
---
## Official clubs to track
| Club | Current DCP Level | TI Dashboard |
| --- | --- | --- |
| CEO Toastmasters | Not Distinguished | [Dashboard](https://dashboards.toastmasters.org/ClubReport.aspx?id=04926540) |
| NMB Toastmasters | President's Distinguished | [Dashboard](https://dashboards.toastmasters.org/ClubReport.aspx?id=00003840) |
| BTGT | Select Distinguished | [Dashboard](https://dashboards.toastmasters.org/ClubReport.aspx?id=07957091) |
---
## DCP Recognition Levels (reference)
| Level | Goals Required |
| --- | --- |
| Distinguished | 5 goals |
| Select Distinguished | 7 goals |
| President's Distinguished | 9 goals |
Note: Membership growth requirements also apply at each level.
---
## Step 1 — Pull current DCP data
For each official club, check the TI dashboard:
- Goals Met (current count)
- Goals Needed (for next level)
- Membership: Base, Current, Net Growth
- Recognition Level
- Dashboard As Of date (note when data was last pulled)
Update the Toastmaster Clubs DB (`collection://bd2dd0bf-73a8-40a3-92c1-2b1704671aec`) if data has changed:
- `DCP Goals Met`
- `DCP Recognition Level`
- `Members Count`
- `Members (Net Growth)`
- `date:Dashboard As Of:start` = today
---
## Step 2 — Flag conditions
Flag immediately if any of the following are true:
| Condition | Flag |
| --- | --- |
| DCP Goals Met has not increased in 2+ weeks | ⚠️ Stalled |
| Club is within 2 goals of next level | 🎯 Opportunity |
| Club has lost members (Net Growth < 0) | ⚠️ Membership risk |
| DCP Recognition Level dropped | 🚨 Urgent |
| Dashboard As Of is > 14 days old | 🔄 Data stale — refresh |
---
## Step 3 — Identify what Shah can influence
DCP goals that are directly tied to member activity (including Shah's):
| Goal Type | How Shah contributes |
| --- | --- |
| CC / Pathway completions | Complete speech projects → credit to club |
| CL / Leadership completions | Complete leadership projects |
| Member retention | Stay active, encourage other members |
| Officer training | Attend officer training (Treasurer at CEO, SAA at BTGT) |
| New member sponsorship | Refer/sponsor new members |
---
## Step 4 — Communicate outcome
```javascript
DCP Status — [Date]
├── CEO: [X]/10 goals → [Level] [flag if any]
├── NMB: [X]/10 goals → [Level] [flag if any]
├── BTGT: [X]/10 goals → [Level] [flag if any]
├── Opportunities: [clubs close to next level]
├── Risks: [stalls, membership drops]
└── Actions: [what Shah can do to move the needle]
```
---
## Obsidian sync
Mirror path: `/Toastmasters/Skills/dcp-tracking.md`
```yaml
---
title: DCP Tracking & Flag — AI Skill & Instructions
tags: [toastmasters, skill, dcp, tracking, kpi]
last-updated: 2026-05-19
---
```
