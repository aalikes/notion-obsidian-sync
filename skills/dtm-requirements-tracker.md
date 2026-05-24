---
title: "DTM Requirements Tracker — AI Skill & Instructions"
notion_id: "f76e23ca-bdc8-4590-bdf3-925045620066"
synced_at: "2026-05-24T12:14:25Z"
source: "notion"
---

Canonical AI skill for tracking Distinguished Toastmaster (DTM) requirements across all active pathways and leadership roles.
---
## Trigger phrases
- "DTM status"
- "How far am I from DTM?"
- "What do I still need for DTM?"
- "Check my DTM progress"
- Runs as part of Monthly KPI Summary (Step 5 optional)
---
## DTM Requirements Overview
To earn the DTM, Shah must complete **all of the following**:
### Pathway Requirements
| # | Requirement | Details |
| --- | --- | --- |
| 1 | Complete 2 Pathways | Both must reach Level 5 (Mastery) |
| 2 | Serve as Club Officer for 12 months | Any officer role |
| 3 | Serve as Club Officer for 12 months (2nd role or term) | Can be same or different club |
| 4 | Serve in a District role OR mentor a club officer | See TI requirements |
| 5 | Complete High Performance Leadership (HPL) project | Leads a team project outside club |
| 6 | Complete the Toastmasters Leadership Institute (TLI) | Officer training (2 sessions) |
| 7 | Mentor a new Toastmaster for 3+ months | Formal mentoring role |
### Pathway Completion Detail
Shah's 4 active pathways:
| Pathway | Level | Status | Notes |
| --- | --- | --- | --- |
| Strategic Relationships | Level 5 | ✅ Completed | 100% — DTM pathway #1 done |
| Engaging Humor | Level 2 | In Progress | 60% |
| Visionary Communication | Level 1 | In Progress | 80% |
| Persuasive Influence | Level 1 | In Progress | 40% |
Only **2 pathways** need to reach Level 5 for DTM. The other 2 are bonus.
---
## Step 1 — Pull Pathway progress
Query Pathways DB (`collection://9f2a971d-8218-4cf6-8c65-4b2331da5bf3`) for all rows:
- `Progress %` per pathway
- `Current Level` per pathway
- `Status` (In Progress / Completed)
- `Club` associated
For each pathway, calculate:
- Levels completed vs. Level 5
- Number of speech projects remaining to Level 5
- Estimated completion date at current pace
---
## Step 2 — Check officer service hours
Query Toastmaster Clubs DB (`collection://bd2dd0bf-73a8-40a3-92c1-2b1704671aec`) and EC Meetings DB (`collection://5517faf2-eb3f-4305-9226-1d4d2bc55d12`) for officer history:
- Shah's current officer roles: **Treasurer at CEO**, **SAA at BTGT**
- Term start dates → calculate months served so far
- Flag when 12-month thresholds are crossed
| Club | Role | Term Start | Months Served | DTM Credit? |
| --- | --- | --- | --- | --- |
| CEO | Treasurer | ? | ? | Toward req #2 |
| BTGT | SAA | ? | ? | Toward req #3 |
---
## Step 3 — Check TLI completion
- Has Shah attended TLI (officer training) in the current program year?
- TLI is required twice: once in the first half (July–Dec) and once in the second half (Jan–June)
- Source: Interactions & Learning (Type = Workshop, Notes contain "TLI" or "officer training")
---
## Step 4 — Check HPL status
- Has an HPL project been started or completed?
- HPL requires leading a team project, documenting it, and presenting outcomes
- Source: Playbook (search for "HPL" entries) or Interactions & Learning
---
## Step 5 — Check mentoring
- Is Shah formally mentoring a new Toastmaster?
- Mentoring must last 3+ months
- Source: Interactions & Learning (Type = Mentoring) or Playbook
---
## Step 6 — Communicate outcome
```javascript
DTM Progress — [Date]
├── Pathways: [X]/2 at Level 5
│   ├── Engaging Humor: Level [X] ([Y]% complete)
│   ├── Persuasive Influence: Level [X] ([Y]% complete)
│   ├── Strategic Relationships: Level [X] ([Y]% complete)
│   └── Visionary Communication: Level [X] ([Y]% complete)
├── Officer Service:
│   ├── CEO Treasurer: [X] months / 12 needed
│   └── BTGT SAA: [X] months / 12 needed
├── TLI: [✅ done / ⚠️ pending this half-year]
├── HPL: [✅ done / ⚠️ not started]
├── Mentoring: [✅ active / ⚠️ not started]
└── Est. DTM: [earliest possible date]
```
**Flag immediately if:**
- A pathway has stalled (no new speeches in 30+ days)
- Officer term ends before 12-month threshold
- TLI deadline approaching (end of program half-year) with no attendance logged
- HPL or mentoring not started within 6 months of Level 5 pathway completion
---
## DTM Fastest Path (strategy note)
- Prioritize **Engaging Humor** and **Persuasive Influence** for Level 5 completion (most speech projects likely done)
- Treasurer role at CEO likely covers req #2 — confirm term start date
- SAA at BTGT likely covers req #3 — confirm term start date
- Start mentoring ASAP — 3-month minimum means it needs to begin early
- HPL can be done anytime but requires external project coordination — plan 6 months out
---
## Obsidian sync
Mirror path: `/Toastmasters/Skills/dtm-tracker.md`
```yaml
---
title: DTM Requirements Tracker — AI Skill & Instructions
tags: [toastmasters, skill, dtm, tracker, pathways]
last-updated: 2026-05-19
---
```
