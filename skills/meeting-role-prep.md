---
title: "Meeting Role Prep — AI Skill & Instructions"
notion_id: "62852792-3fcd-4a40-80d6-18ad4d35abbc"
synced_at: "2026-05-24T12:13:47Z"
source: "notion"
---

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
