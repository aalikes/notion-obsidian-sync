---
title: "Toastmasters Operations (Skill)"
notion_id: "56f5e6a8-8d29-448e-871d-88c6b85adbba"
synced_at: "2026-05-24T12:13:37Z"
source: "notion"
---

> 🤖 **Purpose:** This file is the canonical Toastmasters AI skill reference. It is designed to be synced to Obsidian as a skill/instruction file. Keep it current as phases are completed and workflows evolve.
**Sync path (Obsidian):** `skills/toastmasters-operations.md`
**Last updated:** May 2026
---
# Toastmasters Operations — AI Skill File
## Identity
- **Operator:** Shah Saint-Cyr (Shah Financial Sapeur)
- **Role:** Multi-club Toastmaster pursuing DTM; Treasurer at CEO Toastmasters; SAA at BTGT
- **Clubs (6 active):**
| Club | Day/Time | Notes |
| --- | --- | --- |
| CEO Toastmasters | Tue 8–9 AM ET | Zoom + hybrid (2nd/4th Tue, UCF Incubator) |
| NMB Toastmasters | Wed |  |
| BTGT | Sat | Bilingual EN/FR; SAA role |
| Miami Dade TM | Wed |  |
| Cervantes | TBD |  |
| Bold Communicators | 1st Mon |  |
---
## Databases (13 total — all in Toastmasters HQ)
```javascript
Toastmasters Playbook     → SOPs, scripts, templates (collection://7c18cef5-f6c4-4544-a448-5090c1a5aca4)
Weekly Meetings           → Meeting log for all clubs (collection://1e67e609-c30d-4383-b2b6-8b7547f8f406)
Speeches                  → Full speech lifecycle (collection://341485e3-b341-46c0-a3b3-342caaf69ad7)
Pathways                  → Pathway progress (collection://9f2a971d-8218-4cf6-8c65-4b2331da5bf3)
Interactions & Learning   → KPI source log (collection://61d0fa87-7c70-44cd-a5d9-16254e777166)
EC Meetings               → EC minutes + decisions (collection://5517faf2-eb3f-4305-9226-1d4d2bc55d12)
Correspondence            → All club communications (collection://bc377c8f-7279-46a0-8ccd-18614d84be13)
Toastmaster Clubs         → Club registry (collection://bd2dd0bf-73a8-40a3-92c1-2b1704671aec)
Speaker Evaluations       → Evaluations received (collection://dd123c5f-02c9-41db-a71b-7d0f4dc7324a)
Achievements              → Awards + completions (collection://e2efe37a-26d7-411a-b0ce-750c0653133a)
Dues & Expenses           → Club financials (collection://5851f061-7a30-4980-b2b2-90d7f9e200ef)
Training + Practice Log   → Practice sessions (collection://a904c1f0-5cf4-4d8a-9b70-36f36cfc7a4e)
Functionary Roles         → Role assignment history (collection://d68ed8fc-21ed-47b5-8c7c-b0726f484ecf)
```
---
## Playbook — Skill Library
All operational skills live in the **Toastmasters Playbook** database. Query by Category:
### Cadence (recurring workflow SOPs)
- `SOP — Post-Meeting Logging Checklist (All Clubs)`
- `SOP — Speech Preparation Workflow` ← Stages 1–6, full lifecycle
- `SOP — Pathways Project Close-Out` ← Level completion + pathway completion
- `Monthly KPI Review SOP` ← 10-min ritual, last Sunday of month
- `Monthly KPI Summary — [Month Year]` ← Template (asTemplate = true)
### Roles (ready-to-use scripts)
- `General Evaluator Script`
- `Evaluator Script — CRC Framework (All Clubs)`
- `Toastmaster of the Day (TMOD) — Run of Show Template`
- `Topicsmaster — Prompt Bank`
- `Ah-Counter Script`
- `Grammarian Script`
- `SAA Script — CEO Toastmasters`
- `SAA Script — BTGT` (bilingual, existing)
### Templates
- `EC Meeting Template` ← use for every EC meeting row
- `New Speech — [Title Here]` ← use for every speech row
- `Correspondence Entry Template` ← use for every correspondence row
---
## Core Workflows
### Post-Meeting Logging (5 steps, every meeting)
```javascript
1. Weekly Meetings DB → new row: Club, Date, My Role, Theme/WOD, Notes
2. Interactions & Learning → log: Type (Meeting attended / Role / Evaluation given), Date
3. Speeches DB → if speech delivered: Delivered date, eval link, Eval Completed checkbox
4. Correspondence DB → if any emails/comms: Direction, Tags, Date
5. 26-Activities → any deliverables: Do Date set
```
### Speech Lifecycle
```javascript
Slot confirmed
  → Create Speeches row (Title, Status=Not Started, Pathways Project, Level, Club, Due Date)
  → Attach Google Doc to Speech URL field
  → Fill Objectives from Base Camp
  → Fill AI Summary + Speech Intro (for TMOD)
  → Set Competencies
  → Practice 3x (log duration + notes)
  → Send Speech Intro to TMOD 24h before
  → Deliver → set Delivered date, club checkbox
  → Paste eval link → check Eval Completed
  → Enter Feedback Score
  → Mark project complete on Base Camp
  → Update Pathways row (Progress %, Current Level)
  → If level complete → run Pathways Close-Out SOP
```
### KPI Review Cadence
```javascript
Every Sunday PM (5 min)
  ├── Check upcoming Due speeches
  ├── Confirm all roles/visits/workshops logged
  ├── Check Count by Type chart
  ├── Confirm eval links + checkboxes for any speech this week
  ├── Check DCP at dashboards.toastmasters.org
  └── Check 26-Activities for post-meeting deliverables

Last Sunday of month (10 min)
  ├── Pull 5 KPI numbers (see Monthly KPI Review SOP)
  ├── Write 3 observations
  ├── Set 2 next actions → log in 26-Activities
  └── Create KPI Summary page from template
```
### EC Operations
```javascript
Before EC meeting
  → Create EC Meetings row using EC Meeting Template
  → Fill: Meeting, Date, Club, Tags
  → Prep agenda items (Treasurer items: dues status, expense review)

After EC meeting
  → Fill Notes: decisions, owners, due dates
  → Convert decisions to 26-Activities rows
  → File minutes/emails in Correspondence (Tags = EC)
  → Link Correspondence rows to EC Meeting row
  → Check DCP items for action
```
---
## KPI Targets
| KPI | Monthly Target | Source |
| --- | --- | --- |
| Meetings attended | ≥ 6 (1+ per club) | Interactions & Learning |
| Roles taken | ≥ 4 | Interactions & Learning |
| Evaluations (total) | ≥ 6 — counts both: evaluations sought (Shah as speaker) + evaluations given (Shah as evaluator) | Interactions & Learning |
| Speeches completed | ≥ 1 | Speeches DB |
| DCP movement | Forward | [dashboards.toastmasters.org](http://dashboards.toastmasters.org/) |
---
## Phase Status (Phased Setup Plan)
| Phase | Focus | Status |
| --- | --- | --- |
| 1 | Foundation Audit | ✅ Complete (2026-05-19) |
| 2 | Cadence Wiring | ✅ Complete |
| 3 | Role Script Library | ✅ Complete |
| 4 | Speech & Pathways System | ✅ Complete |
| 5 | KPI & Reporting | ✅ Complete |
| 6 | EC & Leadership | ✅ Complete |
| 7 | DTM Track | ✅ Complete |
---
## Speech Lifecycle Skill
The canonical speech logging workflow is documented in:
<!-- link_to_page block -->
Obsidian mirror path: `/Toastmasters/Skills/speech-lifecycle.md`
Key rules:
- Search Speeches DB before creating a new row
- Fill delivery date fields in order: `Delivered` → `Delivered 2` → `Delivered 3`
- Log each delivery in Interactions & Learning (Type = Speech delivered)
- Check Pathways for project satisfaction after every delivery
- Follow up on evaluations: set `[Club] Eval Completed` once received
---
## Club Onboarding Skill
The canonical club profile buildout workflow is documented in:
[Club Onboarding — AI Skill & Instructions](https://www.notion.so/b724c5d3bd9747bc9945e475f45d0a48)
Obsidian mirror path: `/Toastmasters/Skills/club-onboarding.md`
Key rules:
- Search Clubs DB before creating — check partial name matches
- Category: `Official club` (paid member/officer) vs `Visited club` (guest)
- Always populate Club Details block, TI Dashboard URL, and Playbook Description
- Pull missing data from TI dashboard (`dashboards.toastmasters.org`) or web
- Playbook Description is the most important field — it's the AI context summary
---
## Meeting Role Prep Skill
The canonical pre-meeting role preparation workflow is documented in:
[Meeting Role Prep — AI Skill & Instructions](https://www.notion.so/628527923fcd4a4080d618ad4d35abbc)
Obsidian mirror path: `/Toastmasters/Skills/meeting-role-prep.md`
Key rules:
- Activate before every scheduled club meeting
- Role-specific checklists: Speaker (eval form + intro), Grammarian (WOD), TMOD (theme + script)
- **Official clubs only (CEO, NMB, BTGT):** must accept a role for the NEXT meeting before the current meeting ends
- Log role in Functionary Roles DB + add follow-up task in 26-Activities
---
## KPI Weekly Review Skill
The canonical Sunday 5-min KPI check workflow:
[KPI Weekly Review — AI Skill & Instructions](https://www.notion.so/86211fc42dd54482b719f38145644de6)
Obsidian mirror path: `/Toastmasters/Skills/kpi-weekly-review.md`
Key rules:
- Run every Sunday PM without exception
- Pull from Interactions & Learning + Speeches DB
- Flag if any KPI >30% below target mid-month or DCP stalled 2+ weeks
- **Evaluation logging — two scenarios (both use Type = "Evaluation given"):**
  - Scenario A (Shah speaks): log one entry per delivery per club — Notes: "Evaluation sought — awaiting from [Club]. Speech: [Title]." Follow-up needed = ✅ until received
  - Scenario B (Shah evaluates): log one entry per eval given — Notes: "Evaluated [Name]'s speech at [Club]." Follow-up needed = unchecked
---
## Monthly KPI Summary Skill
The canonical last-Sunday-of-month 10-min review + summary page creation:
[Monthly KPI Summary — AI Skill & Instructions](https://www.notion.so/8bea0cc0317d410c9cc7d9ff5159cf39)
Obsidian mirror path: `/Toastmasters/Skills/monthly-kpi-summary.md`
Key rules:
- Pull 5 KPI numbers by club breakdown
- Write 3 observations + set 2 next actions
- Create summary page from Playbook template
- Log next actions in 26-Activities
---
## DCP Tracking & Flag Skill
The canonical DCP monitoring and risk-flagging workflow:
[DCP Tracking & Flag — AI Skill & Instructions](https://www.notion.so/a3ca2f9ef4774df187ac9e4726bd170b)
Obsidian mirror path: `/Toastmasters/Skills/dcp-tracking.md`
Key rules:
- Track CEO, NMB, BTGT only (official clubs)
- Flag: stalled 2+ weeks, within 2 goals of next level, membership drop, stale data (>14 days)
- Update Clubs DB after every check (DCP Goals Met, Recognition Level, Members, Dashboard As Of)
---
## DTM Requirements Tracker Skill
The canonical DTM progress check and requirements tracker:
[DTM Requirements Tracker — AI Skill & Instructions](https://www.notion.so/f76e23cabdc84590bdf3925045620066)
Obsidian mirror path: `/Toastmasters/Skills/dtm-tracker.md`
Key rules:
- 7 requirements total: 2 pathways to Level 5, 2x 12-month officer terms, District role OR club officer mentoring, HPL project, TLI (2 sessions), 3+ month mentoring
- Shah's fastest path: Engaging Humor + Persuasive Influence to Level 5 first
- Flag: pathway stalled 30+ days, TLI deadline approaching, HPL/mentoring not started within 6 months of 2nd pathway L5
- Officer terms: Treasurer @ CEO (req #2), SAA @ BTGT (req #3)
---
## Pathway Close-Out Skill
The canonical workflow for closing out a completed Pathways level or full pathway:
[Pathway Close-Out — AI Skill & Instructions](https://www.notion.so/93e2d46252c2420d8f728f261e7ae714)
Obsidian mirror path: `/Toastmasters/Skills/pathway-close-out.md`
Key rules:
- Confirm Base Camp completion BEFORE logging anything
- Update Speeches DB → Pathways DB → Interactions & Learning (Level 5 only) → Achievements DB (Level 5 only)
- After every close-out: run quick DTM check (is this the 1st or 2nd pathway at L5?)
- If 2nd pathway at L5: escalate to full DTM checklist immediately
---
## Operating Rules
1. **Search before creating** — check by club + date before adding new rows
1. **Log with dates** — every entry needs Date populated
1. **Link records** — speech ↔ pathway, meeting ↔ correspondence, EC meeting ↔ 26-Activities
1. **Check Playbook first** — before writing a script or SOP, search the Playbook
1. **Surface KPI gaps proactively** — if anything is below target, flag it unprompted
1. **Never duplicate** — one row per meeting, per speech, per eval
---
## Obsidian Sync Note
This file should be mirrored at: `skills/toastmasters-operations.md` in your Obsidian vault.
The instruction version lives on the `My Notion AI` page in Notion under the **Toastmasters Operations** section.
