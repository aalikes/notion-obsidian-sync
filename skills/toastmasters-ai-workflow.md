---
title: "Toastmasters AI Workflow Skill Set"
notion_id: "b585c2c3-cee5-4430-ab44-6e62192a6eb3"
synced_at: "2026-05-24T12:14:15Z"
source: "notion"
---

> 🧠 **Purpose of this document**
This is the canonical skill set and operating guide for AI-assisted work within the Toastmasters database system. It consolidates all SOPs, cadences, databases, role scripts, and agent capabilities into one master reference — so every future AI interaction starts with full context and zero ramp-up time.
---
## 🗺️ 1. System Map — What Exists & What It Does
### Clubs (6 active)
| **Club** | **Day / Time (ET)** | **Notes** |
| --- | --- | --- |
| CEO Toastmasters | Tuesday 7:45–9:00 PM | Primary club; EC role held |
| NMB Toastmasters | Tuesday 6:30–7:45 PM | North Miami Beach |
| Bilingual Toastmasters du Grand Toronto (BTGT) | Sunday 9:00 AM–11:30 AM | Bilingual EN/FR; SAA role held |
| Miami Dade Toastmasters | TBD | Active member |
| Cervantes Toastmasters | TBD | Active member |
| Bold Communicators Club | Friday (Blaze) | Active member |
### Active Pathways (4)
- **Engaging Humor**
- **Persuasive Influence**
- **Strategic Relationships** — integrated into 26 - Projects
- **Visionary Communication**
### Core Databases & Their Jobs
| **Database** | **Purpose** | **Log trigger** |
| --- | --- | --- |
| 📅 Weekly Meetings | Performance + training tracker per meeting attended | After every meeting |
| 🎤 Speeches | Track all speeches across clubs and Pathways | When a speech is assigned or delivered |
| 🗺️ Pathways | Track level progress across all 4 pathways | When a level or project is completed |
| 📝 Speaker Evaluations | Store evaluations received and given | After giving or receiving an evaluation |
| 📨 Toastmasters Correspondence | File all emails, agendas, minutes, and attachments | When any email or doc is received/sent |
| 💳 Dues & Expenses | Track membership fees and costs per club | When dues are paid or expenses incurred |
| 🗳️ EC Meetings | Executive Committee meeting records | After each EC meeting |
| 🏆 Achievements | Log completed milestones, awards, and recognitions | When a milestone is earned |
| 🤝 Interactions & Learning | Log meeting attendance, roles, club visits, workshops, 1:1s, evaluations given | After every interaction |
| 🏋️ Training + Practice Log | Track practice sessions per speech cycle | After each practice session |
| 👥 Club Members | Directory of members across clubs | When member status changes |
| 🏛️ Toastmaster Clubs | Club-level info, DCP stats, dashboard comparison | Maintained by the Club Dashboard Agent |
---
## 📅 2. Weekly Operating Cadence
### Before the meeting (24–48 hrs prior)
- [ ] Confirm role(s) via Easy-Speak (CEO) or equivalent
- [ ] Pull role script from [Timer](https://www.notion.so/33f89d07dc618162906fe493730b5679), [Sergeant at Arms (SAA) — BTGT Script](https://www.notion.so/caf41fcb80c744b7b0d990e4996837c4), or the relevant functionary page
- [ ] If giving a speech: run through the practice log and update Next Practice Date
- [ ] If evaluating: review the speaker's Pathways project objectives
### During the meeting
- [ ] Execute role duties per script
- [ ] Take notes on theme, WOD, speakers, evaluations given/received
### After the meeting (same day or next morning)
1. **Log in Weekly Meetings** — Meeting Date, Club, Theme/WOD, My Role(s), speakers, notes
1. **Link correspondence** — attach agenda + minutes email from 📨 Toastmasters Correspondence to the Weekly Meetings row
1. **Create deliverables** — any follow-ups become 26-Activities (linked back to correspondence)
1. **Log in Interactions & Learning** — one entry per action type (Role, Meeting attended, Evaluation given, Club visit, Workshop, 1:1)
1. **Update Speeches** — mark status changes (In Progress → Done), paste evaluation links
1. **Log in Base Camp** — mark official project completions on [toastmasters.org](http://toastmasters.org/) (this workspace does NOT replace Base Camp)
> **Key rule:** Weekly Meetings = performance tracker. 26-Activities = deliverables/tasks. These are distinct — never use one as the other.
---
## 🎙️ 3. Role Execution Workflows
### Timer
- Script source: [Timer](https://www.notion.so/33f89d07dc618162906fe493730b5679)
- Announce at the start: Table Topics (1–2 min), speeches (5–7 min), evaluations (2–3 min)
- Signal: Green = min, Yellow = mid, Red = max
- Report: state each speaker's name, role, time, and whether in/out of range
- Log role in **Interactions & Learning** (`Type = Role`, Notes = "Timer")
### Sergeant at Arms (SAA) — BTGT
- Script source: [Sergeant at Arms (SAA) — BTGT Script](https://www.notion.so/caf41fcb80c744b7b0d990e4996837c4) (bilingual FR/EN)
- Arrive 30 min early (calendar block: BTGT SAA Duties)
- Open Zoom room, welcome members, manage attendance, record guest names
- Deliver opening announcement in French first, then English
- At break: transition using the post-break script
- Log role in **Interactions & Learning**
### General Evaluator
- Script source: Weekly Meetings row for the relevant meeting date
- Evaluate: WOD usage, Timer, Ah-Counter, SAA, Grammarian, and overall meeting flow
- Deliver evaluation after all speech evaluators have reported
- Log in **Interactions & Learning** (`Type = Role`, Notes = "General Evaluator")
### Evaluator (speech)
- Review speaker's Pathways project objectives before the meeting
- Evaluate using the CRC method (Commend, Recommend, Commend)
- Paste evaluation link into the speaker's row in **Speeches** if a digital form is used
- Log in **Interactions & Learning** (`Type = Role`, Notes = "Evaluator")
### Toastmaster of the Day (TMOD)
- Prepare meeting theme, Word of the Day, speaker introductions
- Coordinate all functionaries in advance
- Follow the meeting agenda order
- Log in **Interactions & Learning**
### Topicsmaster (Table Topics)
- Prepare 8–12 prompts aligned to the meeting theme
- Call on members and guests who are not otherwise assigned roles
- Keep each response to 1–2 minutes
- Log in **Interactions & Learning**
---
## 🗣️ 4. Speech Pipeline (Assign → Practice → Deliver → Evaluate → Log)
```javascript
Assign speech → Create row in Speeches database
      ↓
Set Due date + Pathways project + Club
      ↓
Log practice sessions in Training + Practice Log
      ↓
Deliver speech at meeting
      ↓
Set Status = Done in Speeches
      ↓
Paste evaluation link(s) in Speeches row
      ↓
Mark eval completion checkboxes (CEO / NMB / BTGT)
      ↓
Log official completion in Base Camp (Toastmasters.org)
```
**Contest / Major Speech prep:** Follow the [Contest / major speech prep workflow](https://www.notion.so/7fca8b4ea1a34158a2418467eacc7a00) in the Playbook. Key additions: additional practice sessions, mentor feedback, competition entry confirmation.
**Humorous Speech construction:** Reference [Humorous Speeches Construction Framework](https://www.notion.so/6ca24a5785c44668ac3bf345b6550fd3).
---
## 📊 5. KPI Tracking (Weekly Review)
KPI dashboard: [Toastmasters KPIs](https://www.notion.so/19d9942d29ef46f39b2ec5c15044deb6)
### Monthly KPI targets
| **KPI** | **Target** | **Source log** |
| --- | --- | --- |
| Meetings attended | All scheduled meetings | Interactions & Learning (Type = Meeting attended) |
| Roles taken | ≥1/week across clubs | Interactions & Learning (Type = Role) |
| Speeches completed | ≥1–2/month | Speeches (Status = Done) |
| Evaluations given | ≥6/month (≥2 per club) | Interactions & Learning (Type = Role + Evaluator) |
| Evaluations received | Match speeches delivered | Speeches (eval link + checkbox) |
| Workshops attended | ≥1/quarter | Interactions & Learning (Type = Workshop) |
| 1:1s with members | TBD monthly target | Interactions & Learning (Type = 1:1) |
### Weekly review checklist
- [ ] Review upcoming **Due** speeches and update Next Practice Date
- [ ] Check **Interactions & Learning** — confirm all roles, visits, and evaluations are logged
- [ ] Review **KPI counts** in the Count by Type chart view
- [ ] Check DCP dashboard at [dashboards.toastmasters.org](http://dashboards.toastmasters.org/) — reference: [DCP overview + where to check](https://www.notion.so/9d255c9a031147748481b37f783c97a3)
---
## 🌐 Platform Add-on: Toast Host / FreeToastHost (FTH)
**Definition:** Toast Host (often called **FreeToastHost / FTH**) is a free Toastmasters club website + meeting management platform (agendas, role signups, guest list capture, and meeting reports).
### When it enters the workflow
For **NMB Toastmasters**, Toast Host is the **agenda + role roster system** (who is speaking, what speech is committed, and which roles are filled each week).
Use Toast Host when you need to:
- Build the weekly agenda and confirm **roles + speakers are filled**
- Confirm what **speech/project** you committed to for a given meeting
- Pull meeting reports (roles/speeches/attendance) to reconcile Base Camp entries
- (Optional) Maintain/refresh the club’s public-facing website (club info + links) if NMB uses it for that
- (Optional) Maintain a guest list for follow-up invites/open houses
### Access + ownership rule
- **Do not assume credentials.** Identify who holds the login each year (often VPPR / VPE) or recover via District guidance.
- Store credential location in **Credentials Bank** (if available) rather than in page body.
### Output rule (so Notion stays the system of record)
- Toast Host is **operational tooling**.
- Notion remains the **single source of truth for Shah’s tracking** (Weekly Meetings / Speeches / 26-Activities), and Base Camp remains the **official credit**.
- If Toast Host provides reports, link the report/export URL or notes back into the relevant Notion entry.
---
## 🌐 Platform Add-on: EasySpeak
**Definition:** EasySpeak is a web-based Toastmasters meeting management platform used by many clubs (especially in Europe) to automate meeting planning and track member development.
### What it’s used for (operationally)
- Meeting planning + agenda building
- Member sign-ups for **roles** and **speeches**
- Attendance / role history / meeting reporting
- (In some implementations) Pathways/project descriptions + progress context
### Workflow integration rule (for this workspace)
- **EasySpeak (or Toast Host) = agenda/roster system** (what you committed to + what roles are filled).
- **Notion = your personal single source of truth** (Speeches / Weekly Meetings / 26-Activities).
- **Base Camp = official credit**.
### Output rule
When EasySpeak is the platform:
- Pull the meeting’s agenda commitments (speech + role)
- Log/confirm them in Notion (Weekly Meetings + Speeches + any 26-Activities follow-ups)
---
## ✅ People Tagging Rule (No more mis-tags)
**Rule:** When creating a Toastmasters task (26-Activities) or correspondence entry, **do not guess the person**. Always resolve the person from a reliable source, then tag that exact person.
### Resolution order (use in this order)
1. **Toastmasters Correspondence entry** (preferred): copy the person’s email/name exactly as shown (e.g., *Karolyn/Carolyn Campbell*).
1. **Existing contact/person page** in the Toastmasters People area (if it exists).
1. **If still ambiguous:** create the task without tagging a person and add a short note: “Person unresolved — need email/confirmation.”
### Minimum data to tag a person
- Email address (preferred) **or** full name + club context.
### Common failure cases (must prevent)
- Similar first names (Carolyn vs Karolyn)
- Nicknames vs legal names
- Same last name across clubs
### Required step (every time)
Before saving the task: **verify the tagged person’s email matches the intended recipient**.
---
## 📨 6. Correspondence & Deliverables Workflow
SOP reference: [SOP — Correspondence → 26 Meetings → 26 Activities](https://www.notion.so/066003650a8a434d9db8acbf5642cdea) and [SOP — Deliverables placement (Correspondence vs Activities vs Projects)](https://www.notion.so/60495ddf22c94b4d82f48828af458f24)
```javascript
Receive email / agenda / minutes
      ↓
Create entry in 📨 Toastmasters Correspondence
(Subject, Item type, Date, Club, Tags, Notes)
      ↓
Link to 26 - Meetings row (if tied to a meeting)
      ↓
For each follow-up action:
  → Create row in 26-Activities
  → Link back to Correspondence entry
```
**Tags to use in Correspondence:** EC / Finance / Dues / Pathways / Contests / Announcements / Admin
**What goes where:**
- Correspondence = the paper trail (emails, docs, agendas)
- Weekly Meetings = performance log (what happened at the meeting)
- 26-Activities = tasks and deliverables
- 26-Projects = only when a deliverable belongs to a larger initiative
---
## 🏛️ 7. Executive Committee (EC) Responsibilities
EC Playbook: [Executive Committee (EC) playbook](https://www.notion.so/902a6b7f29804609bce1376e5749b8da)
Shah holds or has held EC roles at CEO Toastmasters. EC responsibilities include:
- Attend monthly EC meetings and log in **EC Meetings** database
- Track officer election cycles (current: new officers effective 7/01/26)
- File EC correspondence in 📨 Toastmasters Correspondence with Tag = EC
- Create follow-up items as 26-Activities
- Monitor club health via DCP dashboard
- Coordinate role acceptance and meeting structure improvements
---
## 🤖 8. Agent Capabilities
### Club Dashboard Agent
- **What it does:** Pulls Toastmasters club dashboard stats, compares clubs, and generates weekly performance reports in Notion
- **When to invoke:** Weekly or after DCP data updates; use to get a cross-club performance snapshot
- **Output:** Populates the Toastmaster Clubs database and dashboard comparison view
### Notion AI (this agent)
**Can assist with:**
- Drafting role scripts or adapting scripts to a specific club/theme
- Logging meeting entries and filling Weekly Meetings rows from notes
- Writing speech outlines, evaluation frameworks, Table Topics prompts
- Creating 26-Activities from a list of action items
- Querying the Speeches or Interactions & Learning databases for KPI counts
- Drafting correspondence (emails to members, EC updates, contest announcements)
- Updating Pathways progress notes
- Generating contest speech prep timelines
- Drafting the weekly KPI review summary
**Prompt patterns that work well:**
- *"Log today's CEO meeting — my role was Timer, theme was X, WOD was Y"*
- *"Create a speech entry for [title] in the Engaging Humor pathway, due [date]"*
- *"Draft an evaluator's CRC feedback for [speaker] whose speech was about [topic]"*
- *"List all speeches I have completed this month"*
- *"Create activities from these EC follow-ups: [paste list]"*
- *"Draft the SAA opening script for BTGT in French and English for a meeting on [theme]"*
---
## 🏆 9. DTM (Distinguished Toastmaster) Track
DTM page: [Distinguished Toastmaster (DTM)](https://www.notion.so/faeebb1bd38244d08b65e1761b4d37ea)
Active DTM research tasks (in 26-Activities):
- Watch/read DTM requirements
- Create DTM requirements database (Notebook + Notion)
- Create DTM infographic (requirements map)
- Record a voice memo/podcast on DTM plan
- Talk to Marsha about plan + requirements
- Draft message to Dr. Francis François re: youth program
**AI can assist with:** mapping completed Pathways levels to DTM requirements, drafting the DTM application narrative, building a DTM tracker database.
---
## 🔑 10. Multi-Club Management Principles
1. **One entry per club per meeting** — each club's weekly meeting gets its own row in Weekly Meetings
1. **Roles are club-specific** — log the club in every Interactions & Learning entry
1. **Speeches belong to a Pathway, not just a club** — always link the speech to its Pathway and level
1. **Evaluations: target 2 per club per month** — this is the minimum KPI floor
1. **Dues tracking is per-club** — log each payment in Dues & Expenses with the Club field set
1. **Base Camp is official; Notion is your personal tracker** — always log in both after completing a project
1. **Correspondence is filed once** — do not duplicate across club pages; use the Club tag instead
---
## 📋 11. Quick-Reference Cheat Sheet
| **Task** | **Where to go** |
| --- | --- |
| Log a meeting attended | Weekly Meetings + Interactions & Learning |
| Log a role performed | Interactions & Learning (Type = Role) |
| Track a speech | Speeches database |
| Log practice session | Training + Practice Log |
| File an email / agenda | 📨 Toastmasters Correspondence |
| Create a task / follow-up | 26-Activities (linked to Correspondence) |
| Log a club visit | Interactions & Learning (Type = Club visit) |
| Log a 1:1 with a member | Interactions & Learning (Type = 1:1) |
| Check DCP / club health | [dashboards.toastmasters.org](http://dashboards.toastmasters.org/)  • Club Dashboard Agent |
| Check KPIs | Toastmasters KPIs page |
| Log official completion | Base Camp ([toastmasters.org](http://toastmasters.org/)) — NOT just this workspace |
| Get a role script | Toastmasters Playbook → Standard Templates / Role Scripts |
| Contest prep | Contest / major speech prep workflow page |
### 📄 Speech Lifecycle — AI Skill & Instructions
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
### 📄 Club Onboarding — AI Skill & Instructions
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
### 📄 Meeting Role Prep — AI Skill & Instructions
This is the canonical AI skill for pre-meeting role preparation and in-meeting role follow-through across all Toastmasters clubs. Activate this before any scheduled meeting.
---
## Trigger phrases
Activate this skill when:
- "I have a meeting [today / tomorrow / this week]"
- "What's my role [at / for] [club]?"
- "Prep me for [club] meeting"
- "Meeting prep"
- A calendar event for a Toastmasters club meeting is upcoming
---
## Step 1 — Identify upcoming meeting
```javascript
Check Weekly Meetings DB (collection://1e67e609-c30d-4383-b2b6-8b7547f8f406) for the next meeting row
├── Filter: Club = [relevant club], Date ≥ today
├── Sort: Date ASC, take first result
└── If no row exists → ask user to confirm club + date, then create the row
```
Also check Functionary Roles DB (`collection://d68ed8fc-21ed-47b5-8c7c-b0726f484ecf`) and the meeting row's `My Role` field for the confirmed role.
---
## Step 2 — Pull role and run the matching prep checklist
Once role is confirmed, execute the relevant section below.
> ✅ **Rule (all roles):** For any role you select in **My Role** on the Weekly Meetings row, the matching **club-specific script + logs** must be embedded in the meeting page under **Role scripts** (not just linked).

**Bilingual formatting rule:** For any BTGT officer + functionary script, **French and English must be side-by-side** (two-column layout).

**BTGT pending script:** Ah-Counter (under discussion — treat as pending for now).

**Roles that do not get scripts:** Evaluator, Joke Master, Speaker
---
## Role: Speaker 🎤
### Pre-meeting checklist
- [ ] Confirm speech title and Pathways project it satisfies
- [ ] Locate the evaluation form for the project (Base Camp or club standard form)
- [ ] **Send evaluation form to your evaluator** with:
  - Your name
  - Speech title
  - Pathways project + level
  - Objectives (from Base Camp)
  - Date + club
- [ ] **Send speech introduction to your introducer** with:
  - Speech title
  - Your name (as you want to be introduced)
  - Your role/background (1–2 sentences)
  - Purpose of the speech (1 sentence)
  - Standard sign-off line: *"[Name], your Toastmaster."*
- [ ] Confirm speech duration requirement for the project
- [ ] Finalize speech outline or manuscript
- [ ] Do at least one timed run-through before the meeting
### Key outputs to prepare
```javascript
To evaluator:
  Subject: Evaluation Form — [Speech Title] — [Date] — [Club]
  Body: Hi [Evaluator name], I'll be speaking at [Club] on [Date].
  Speech: "[Title]"
  Project: [Pathways Project], Level [#], [Pathway Name]
  Objectives: [paste from Base Camp]
  Duration: [X–Y minutes]
  Please use the attached/linked evaluation form. Thank you!

To introducer:
  Subject: Speech Introduction — [Speech Title] — [Date]
  Body: Hi [Introducer name], here's my introduction for [Date]:
  ---
  [Speaker's name] has been a member of [Club] since [year/recently].
  [1 sentence bio relevant to speech topic.]
  Today, [he/she/they] will deliver a speech titled "[Speech Title]."
  [Name], your Toastmaster.
  ---
```
### Post-meeting
- Log delivery in Speeches DB: set `date:Delivered:start`, club checkbox
- Paste evaluator's comments link in `Evaluation 1` / `Evaluation 2`
- Set `[Club] Eval Completed` = ✅ once received
- Enter `Feedback Score`
- Update Pathways row if project is satisfied
---
## Role: Grammarian 📖
### Pre-meeting checklist
- [ ] **Select a Word of the Day (WOD)**
  - Choose a word that is: uncommon but usable, positive or neutral in tone, relevant to the meeting theme if possible
  - Prepare: word, part of speech, definition, example sentence
- [ ] Set **My Role** to include *Grammarian*
- [ ] Confirm the **Grammarian script + logs** are embedded in the Weekly Meeting page under **Role scripts** (club-specific first)
- [ ] Prepare your opening announcement script:
```javascript
"Fellow Toastmasters and welcome guests. As your Grammarian today,
my role is to track language use throughout the meeting.
I will note strong word choices, grammatical highlights, and any filler words.

Our Word of the Day is: [WORD]
[Part of speech] — Definition: [definition]
Example: [example sentence]
I encourage everyone to use [WORD] naturally during the meeting.
Back to you, [TMOD name]."
```
- [ ] During the meeting: track filler words (um, uh, so, like, you know), strong vocabulary, grammar errors
- [ ] Prepare a 1–2 min Grammarian report for end of meeting
### WOD selection tips
- Avoid overly obscure words — aim for words members could realistically use
- For bilingual clubs (BTGT, Cervantes): consider offering both EN + FR/ES version
- Log the WOD used in the Weekly Meetings row under `Theme/WOD`
---
## Role: Toastmaster of the Day (TMOD) / Toastmaster of the Evening (TMOE) 🎯
### Pre-meeting checklist
- [ ] **Select a theme for the meeting (required)**
  - Theme should be: inspiring, timely, or thought-provoking
  - Prepare: theme name + 2–3 sentences explaining what inspires it and why it’s relevant today
- [ ] **BTGT rule:** If Club = **BTGT**, prepare the theme + explanation in **English and French** (side-by-side or clearly separated).
- [ ] **Rule:** Every time you (or anyone) serves as TMOD for a Weekly Meeting, the meeting must have a **Theme** (club-specific) captured in the Weekly Meetings row (`Theme/WOD`) and announced during opening remarks.
- [ ] **NMB naming:** In NMB Toastmasters, this role is typically called **TMOE (Toastmaster of the Evening)**. Treat it as the same role as TMOD in the workflow and scripts.
- [ ] Pull the TMOD Run of Show script from the Playbook (club-specific first)
- [ ] **Ensure the script is readable inside the Weekly Meeting entry**
  - In the Weekly Meetings row, set **My Role** to include *Toastmaster*
  - Confirm the meeting page has the **Role scripts** section populated for the selected role(s)
  - Rule: **Club-specific script overrides generic** (e.g., NMB-specific TMOD script)
- [ ] Contact all role-holders 24–48h before meeting to confirm they are prepared
- [ ] Confirm agenda: speakers, topics, timings, Table Topics master
- [ ] Prepare theme-linked opening (use theme to frame the entire meeting arc)
### Theme announcement script
```javascript
"Good [morning/evening], fellow Toastmasters and most welcome guests.
I'm [Your Name], and it is my privilege to serve as your Toastmaster today.

Our theme today is: [THEME]

[2–3 sentences: what inspired this theme and why it matters right now.]

I invite you to keep this theme in mind as we move through today’s agenda.
Let’s make it a great meeting!"
```
### Post-meeting
- Log theme in Weekly Meetings DB under `Theme/WOD`
- Note any standout moments or member shoutouts in `Notes`
---
## Role: Ah-Counter ✅
### Pre-meeting checklist
- [ ] Confirm the meeting row exists in **Weekly Meetings** and the Club is correct
- [ ] Set **My Role** to include *Ah-Counter*
- [ ] Confirm the **Ah-Counter script + log table** is embedded in the meeting page under **Role scripts** (club-specific first)
  - Example: NMB Ah-Counter script embedded in the NMB weekly meeting entry
### During the meeting
- [ ] Track filler words + repeated phrases using the log table
### Post-meeting
- [ ] Give a brief Ah-Counter report (totals per speaker + notable repeats)
---
## Role: Timer ✅
### Pre-meeting checklist
- [ ] Confirm the meeting row exists in **Weekly Meetings** and the Club is correct
- [ ] Set **My Role** to include *Timer*
- [ ] Confirm the **Timer script + timer log tables** are embedded in the meeting page under **Role scripts** (club-specific first)
### During the meeting
- [ ] Time Table Topics, speeches, and evaluations; give clear signals (green/yellow/red)
### Post-meeting
- [ ] Give the Timer’s report (name + time + within time Y/N)
---
## Role: Topicsmaster ✅
### Pre-meeting checklist
- [ ] Confirm the meeting row exists in **Weekly Meetings** and the Club is correct
- [ ] Set **My Role** to include *Topicsmaster*
- [ ] Confirm the **Topicsmaster script + Table Topics Log** is embedded in the meeting page under **Role scripts** (club-specific first)
### During the meeting
- [ ] Run Table Topics; track each prompt + speaker in the log table
### Post-meeting
- [ ] Return control cleanly to TMOD / Toastmaster
---
## In-Meeting Rule: Accept Next Meeting Role (Official Clubs Only)
> ⚠️ **This rule applies to official clubs only: CEO Toastmasters, NMB Toastmasters, BTGT.**
Do not apply to visited clubs (Daybreak, MDT, Cervantes, Bold Communicators, etc.).
---
## Weekly officer workflow (BTGT) — Sergeant at Arms (SAA)
> 🔨 This is an **official club officer** workflow (not a meeting functionary role).

For BTGT, treat **SAA** as part of the weekly cadence.
### Weekly checklist
- [ ] Confirm upcoming BTGT meeting details (time, format, Zoom/location) and share any access details as needed
- [ ] Ensure meeting room setup is ready (Zoom settings / waiting room / recording expectations / chat norms per BTGT)
- [ ] Confirm the **BTGT SAA script is visible inside the Weekly Meeting page** under **Role scripts** (embed, not just link): [Sergeant at Arms (SAA) — BTGT Script](https://www.notion.so/caf41fcb80c744b7b0d990e4996837c4)
- [ ] Post-meeting: note any operational issues (late start, tech issues, missing materials) in the Weekly Meetings entry
### Rule
Before the meeting ends, **select and accept a role for the following meeting.**
### Steps
1. Review the next meeting’s agenda (Easy-Speak for CEO; club signup for NMB; BTGT coordinator)
1. Identify an open role that fits your development goals:
  - Prioritize roles you haven’t done recently (check Functionary Roles DB `collection://d68ed8fc-21ed-47b5-8c7c-b0726f484ecf`)
  - Aim for variety: don’t take the same role two meetings in a row
1. Sign up / confirm with the VP Education or TMOD before leaving
1. Log the accepted role in **Functionary Roles DB** (`collection://d68ed8fc-21ed-47b5-8c7c-b0726f484ecf`):
  - Club, Date (next meeting), Role, Status = Confirmed
1. Add a follow-up task in **26-Activities** with Do Date = day before the next meeting
### Role priority guide
| Role | Take when... |
| --- | --- |
| General Evaluator | Haven’t done it this month |
| TMOD | Feeling ready to run the full meeting |
| Evaluator | Speaker needs a strong evaluator |
| Topicsmaster | Want Table Topics practice |
| Grammarian / Ah-Counter | Quick light role; good for busy weeks |
| Timer | Lowest prep; take if schedule is packed |
---
## Step 3 — Log in Interactions & Learning
After every meeting, log in **Interactions & Learning** (`collection://61d0fa87-7c70-44cd-a5d9-16254e777166`):
- Type: Role taken (specify which role)
- Club: [club name]
- Date: meeting date
> 📌 **Tracking rule (functionary roles):** Every time your Weekly Meeting entry has **My Role** populated with one or more functionary roles, you must create matching **Interactions & Learning** rows (Type = **Role**) — one row per role — so role history is always complete.
---
## Step 4 — Communicate outcome
```javascript
[Club] Meeting Prep — [Date]
├── Your role: [Role]
├── Action items: [checklist items that need doing NOW]
├── Outputs to send: [eval form / intro / WOD / theme]
└── Next meeting role: [accepted role or “pending” if official club]
```
---
## Club schedule reference
| Club | Type | Day | Time (ET) |
| --- | --- | --- | --- |
| CEO Toastmasters | Official | Tuesday | 8–9 AM |
| NMB Toastmasters | Official | Tuesday | 6:30–7:30 PM |
| BTGT | Official | Sunday | 9–10:30 AM |
| Miami Dade TM | Visited | Wednesday | 12:00 PM |
| Daybreak | Visited | 2nd & 4th Wed | 6:45 PM |
| Bold Communicators | Visited | 1st Monday | Evening |
| Cervantes | Visited | Monday | 1:00 PM |
---
## Obsidian sync
Mirror path: `/Toastmasters/Skills/meeting-role-prep.md`
```yaml
---
title: Meeting Role Prep — AI Skill & Instructions
tags: [toastmasters, skill, meeting, roles, prep]
last-updated: 2026-05-19
---
```
### 📄 DCP Tracking & Flag — AI Skill & Instructions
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
### 📄 Monthly KPI Summary — AI Skill & Instructions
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
### 📄 KPI Weekly Review — AI Skill & Instructions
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
### 📄 Pathway Close-Out — AI Skill & Instructions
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
### 📄 DTM Requirements Tracker — AI Skill & Instructions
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
