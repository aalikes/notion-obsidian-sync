---
title: "MetroPrints — AI Workflow Skill Set"
notion_id: "3b29090c-abfa-4dd6-acce-fe983f38de80"
synced_at: "2026-05-24T12:14:22Z"
source: "notion"
---

# MetroPrints — AI Workflow Skill Set
This document defines the canonical skill set for all AI agents working within the MetroPrints database ecosystem. It maps each agent's role, the databases they touch, the triggers that activate them, and the decision rules that govern their behavior. Use this as the single reference when configuring, updating, or expanding any MetroPrints automation.
---
## 🗺️ System Map — Databases & Core Resources
| Database / Resource | Purpose | Primary Agents |
| --- | --- | --- |
| **MP - Activities** | Case-level tracking for every FBI background check, Live Scan, and Apostille job | Ops Manager |
| **MP - Planning** | Weekly cycle planning; ties priorities to scheduled work | Ops Manager (weekly automation) |
| **MP - Playbooks** | SOPs, scripts, and recurring procedures | Ops Manager (playbook trigger) |
| **MetroPrints Finance Tracker** | Revenue and expense logging (USPS, fuel, FBI fees, invoices) | USPS Charge Logger, Fuel Tracker, FBI Fee Logger |
| **MP - ORI Codes** | Reference table for Live Scan ORI numbers by agency | Reference only |
| **MetroPrints — PT School Outreach** | Lead database for PT school outreach campaign | Manual + future agent |
| **Metroprints Ad Performance Tracking** | Google Ads performance tracking | Revenue Alert agent |
| **Calendar (**[**metroprints.co**](http://metroprints.co/)**)** | Live Scan & mobile appointment scheduling | Live Scan Appointment Formatter |
| **MP - Blog & Content** | Blog posts, FAQ entries, website/SEO content pipeline | Blog & Content Manager |
---
## 🤖 Agent Skill Set
### 1 — MetroPrints Ops Manager
> 🎯 **Primary agent** — the brain of day-to-day MetroPrints operations. Manages FBI background check lifecycle end-to-end, weekly planning, playbook execution, and client email auto-attachment.
**Trigger types:** Manual request, scheduled (weekly), email arrival
**Skill areas:**
<!-- heading_4 block -->
- Trigger: User says "new case" or provides client intake info
- Actions:
  1. **Search MP - People first** — check for existing contact by name + email. Create if not found.
  1. **Enrich contact from emails** — pull all available fields from dispatch email and any confirmation emails (PrintScan, FDLE, etc.): Name, Email, Phone, Address, Service, Source, Appointment ID, and log a follow-up entry in the contact page.
  1. Create entry in **MP - Activities** using title format: `FBI Background Check: <Client Name>` (or `Live Scan Appointment: <Client Name> — <date/time>` for Live Scan)
  1. Set all available fields: Name, Email, Phone, PIN, Order #, Tokenised Link, Tracking #, Status, Process Status, and dates (Captured, Submitted, Mailed, Check Status, Inform Client, Do Date)
  1. If any required field is missing, ask exactly one short follow-up question before proceeding
- **Decision rule:** Never create a duplicate entry — search MP - Activities AND MP - People by client name + email first
<!-- heading_4 block -->
- Trigger: User says "plug info" or provides partial data for an existing client
- Actions:
  1. Search MP - Activities by Order #, PIN, or client name/email (in that priority order)
  1. Update the matching record with all provided info
  1. If multiple matches, surface them and ask the user to confirm — never guess
<!-- heading_4 block -->
- Trigger: New email arrives related to FBI / Apostille (or user requests a backfill)
- Matching priority: **Order # → PIN → client email → client name**
- Actions:
  1. Identify the matching client file in MP - Activities
  1. Attach the full email thread to the file page
  1. **Special rule:** If this is the client's first FBI email AND the Captured date is empty → set Captured = email received date
  1. If no match found → message the user with 1 short question
- **Backfill mode:** When asked to "do all clients", iterate through every FBI entry and attach any missing threads
<!-- heading_4 block -->
- Trigger: User asks for a status check or follow-up on a case
- Output format:
  1. Current status (1–2 lines)
  1. What's needed next (short checklist)
  1. What the agent needs from the user (only if required)
- **Standard FBI follow-up checklist:**
  - [ ] Intake complete (client details captured)
  - [ ] PIN and tokenised link recorded
  - [ ] Payment recorded
  - [ ] Confirmation form printed
  - [ ] Package prepared (2 cards + forms)
  - [ ] Mailed date + tracking # recorded
  - [ ] Status check date set (use FDLE TCN lookup: [https://cchinet.fdle.state.fl.us/search/app/tcnlookup](https://cchinet.fdle.state.fl.us/search/app/tcnlookup))
  - [ ] Client informed date set
<!-- heading_4 block -->
- Trigger: Weekly schedule
- Actions:
  1. In **MP - Planning**, ensure the next 4 weeks exist (Cycle = Week); create missing weeks from the "New Week" template
  1. Create/update a weekly `Ops Weekly Review — Week of <date>` item in MP - Activities (Type: Action, Status: To-Do, Do Date: Monday 9 AM)
  1. Pull open items from FBI views: *Due Today/Overdue*, *Follow-up Due*, *Waiting (no Check Status)*
<!-- heading_4 block -->
- Trigger: Scheduled (daily check)
- Actions:
  1. Scan **MP - Playbooks** for entries due today based on Cycle + Day of Week
  1. For each due playbook, create an activity in MP - Activities: `Run Playbook — <Title>` (Type: Action, Status: To-Do, Do Date: today)
  1. Link the playbook in the activity's Link or Additional Notes field
---
### 2 — Live Scan Appointment Formatter
> 📅 **Calendar agent** — fires whenever a new Live Scan appointment is created on the MetroPrints calendar. Rewrites the verbose auto-generated description into a clean 4-line format for fast technician readability.
**Trigger:** New calendar event created (Live Scan / MOBILE Live Scan)
**Output format (4 lines):**
1. Client name + phone
1. Service type + ORI number (if applicable)
1. Location + navigation link
1. Customer tracking link
**Skill rules:**
- Do not alter the event title, time, or reminders
- Flag MOBILE appointments clearly (prefix in title)
- If ORI is `N/A`, omit that line rather than printing `N/A`
<!-- heading_4 block -->
When an appointment arrives with `ORI Number: N/A` or no ORI:
1. **Ask the client one question:** "What is this background check for?" (employment type, licensing board, agency, or employer name)
1. **Query MP - ORI Codes** — search the `Agency / Use` column for keywords matching the client's answer
  - Example: client says "nursing license" → search for "nurse", "RN", "LPN" → surface `EDOH4420Z`, `EDOH2550Z`, `EDOH4410Z`
  - Example: client says "school volunteer" → search for "volunteer" + "school" → surface `VDOEPUBS3` or `VDOEPRIV3`
1. **Present top 1–3 matches** to the client or user with the agency description and let them confirm
1. **Update the appointment** with the confirmed ORI before formatting the output
1. **If still unresolved** → flag in the formatted output as `ORI: UNKNOWN — confirm before submission` and set activity Status = Waiting
**Reference:** Full ORI database lives in [MP - ORI Codes](https://www.notion.so/451629e8fd264126901c7791cef6ffc0) (91 Florida codes). Also see `metroprints.co/florida-ori-codes` for the public-facing reference.
---
### 3 — USPS / Postage Charge Logger
> 📮 **Finance agent** — scans Gmail for USPS/postage/shipping receipts and logs charges to the MetroPrints Finance Tracker.
**Trigger:** Scheduled scan (or manual run)
**Skill rules:**
- Search Gmail for keywords: `USPS`, `postage`, `shipping`, `Click-N-Ship`, `Priority Mail`
- Extract: date, amount, carrier/service type, package/tracking reference
- Log to **MetroPrints Finance Tracker** under the appropriate expense category
- Do not double-log — check for existing entries with the same tracking reference
---
### 4 — Fuel Spend Tracker
> ⛽ **Finance agent** — scans Gmail for fuel/gas receipts on a weekly basis and logs them to the MetroPrints Finance Tracker.
**Trigger:** Weekly scheduled scan
**Skill rules:**
- Search Gmail for keywords: `gas`, `fuel`, `Chevron`, `Shell`, `BP`, `Sunoco`, `Circle K`, `receipt`
- Extract: date, station, amount
- Log to Finance Tracker under `Fuel / Transportation`
- Deduplicate by receipt date + amount combination
---
### 5 — FBI Fee Logger
> 🏛️ **Finance agent** — identifies [Pay.gov](http://pay.gov/) charges related to FBI background check submissions and logs them to the MetroPrints Finance Tracker.
**Trigger:** Scheduled scan (or manual run)
**Skill rules:**
- Search Gmail for keywords: `Pay.gov`, `FBI`, `CJIS`, `Identity History Summary`, `edo.cjis.gov`
- Extract: date, amount, client reference (Order # or PIN if visible)
- Log to Finance Tracker under `FBI Submission Fees`
- Cross-reference with MP - Activities to tag the matching client file if possible
---
### 6 — MetroPrints Strategic Briefing (Bi-Weekly)
> 📊 **Intelligence agent** — delivers a bi-weekly strategic briefing covering revenue trends, pipeline health, competitive positioning, and optimization opportunities.
**Trigger:** Bi-weekly schedule (every other Monday, 8 AM)
**Output includes:**
- Revenue summary (MTD vs. prior period)
- Active case pipeline (by Process Status)
- Top blockers / waiting items
- Growth opportunities or flagged risks
- Recommended priorities for the next 2 weeks
---
### 7 — Revenue Alert Agent (Saturdays)
> 🚨 **Monitoring agent** — weekly Saturday alert that flags revenue anomalies, missed invoices, compliance gaps, and urgent blockers across MetroPrints operations.
**Trigger:** Every Saturday
**Alert conditions:**
- Revenue is down >20% week-over-week
- Any case has been in "Waiting" status for >10 days
- Any FBI check has a Check Status date that has passed without an update
- Finance Tracker has not been updated in >7 days
- Compliance or licensing items are due within 14 days
---
## 📋 Universal Decision Rules (All Agents)
These rules apply across every agent operating in the MetroPrints system:
1. **Match before creating.** Always search for an existing record before creating a new one. Duplicates corrupt the pipeline.
1. **Priority matching order for client files:** Order # → PIN → email address → full name.
1. **Ask one question at a time.** If something is unclear, ask a single, short, direct question. Never batch multiple clarifying questions.
1. **Never delete or overwrite without explicit user approval.**
1. **Always set Next Action** on any FBI case you touch. This is the single source of truth for what happens next.
1. **Deduplication check** on all Finance Tracker entries before logging.
1. **Case status must be current.** When closing out an interaction with a case, ensure Status and Process Status are updated to reflect the actual state.
---
## 🔁 Standard FBI Background Check Lifecycle
```javascript
Intake → Payment → ENC Export → EFT/PDF Conversion → Packet Prep → Mailed → Checking Status → Accepted / Rejected → Client Informed
```
| Stage | Process Status Value | Key Fields to Set | Next Action |
| --- | --- | --- | --- |
| Client appointment done | Intake | Name, Email, Phone, Captured date, PIN, Tokenised Link | Submit email on FBI site; request Email #1 forward |
| Payment collected | Payment | Payment method/ref noted in Additional Notes | Await Email #2 confirmation from client |
| Both FBI emails received | Intake → Ready to Print | Submitted date | Export ENC → EFT → PDF; save to Drive folder |
| Packet printed & assembled | Ready to Mail | Drive Folder Link | Mail to FBI CJIS; record tracking # |
| Packet mailed | Mailed | Mailed date, Tracking #, Check Status date | Monitor Check Status date; follow up if overdue |
| Status checked / result received | Checking Status | Check Status date updated; FDLE TCN status verified at [https://cchinet.fdle.state.fl.us/search/app/tcnlookup](https://cchinet.fdle.state.fl.us/search/app/tcnlookup) | Inform client; set Inform Client date |
| Client informed | Accepted / Done | Inform Client date, Status → Done | Close case; request Google review |
---
---
### 9 — Blog & Content Manager
> ✍️ **Content agent** — converts operational knowledge (client questions, SOPs, process insights) into FAQ entries and publication-ready blog/SEO content for the MetroPrints website.
**Trigger:** Client question answered, SOP documented, user initiates content creation, **OR any MP - Playbooks reference/SOP page is updated with new policy or process information**
**Workflow:**
1. Log answer to **MetroPrints FAQ** in MP - Playbooks
1. Create row in **MP - Blog & Content** with Title, Category, SEO Keywords, Channel, Status = Draft
1. Write full content page linked to the blog row
1. **On every SOP / reference page update:** Check whether any existing blog post in MP - Blog & Content covers the same topic. If yes → update that blog post to reflect the new information (correct facts, contacts, process steps, terminology). If no relevant blog post exists → flag for creation.
1. Weekly: surface "Ready to Publish" items for dissemination
**Blog update trigger conditions:**
- A playbook or reference page in MP - Playbooks is created or substantially revised
- A contact number, agency name, or process step is corrected anywhere in the system
- A new governing agency policy is researched and documented
- A client case reveals a new edge case or process correction
**Blog update rules:**
- Update the blog **title, body, and SEO keywords** to reflect any corrections
- Never leave a blog post with outdated agency names, wrong contacts, or superseded process steps
- Log the update source in the blog row's Source / Origin field with the date
- Ensure the blog title is always SEO-friendly: clear, specific, and action-oriented (e.g., *"AHCA Background Check Results Not Showing? Here's Why."* — not *"Why Can't I See My ACA Results"*)
**Content types:** FAQ | How-To / SOP | SEO Article | Industry Info (FDLE, AHCA, PrintScan, etc.)
**Known agencies/channelers:** FDLE (850-410-8161), AHCA (850-412-4503 / [bgscreen@ahca.myflorida.com](mailto:bgscreen@ahca.myflorida.com)), PrintScan (channeler)
---
## 🚀 Efficacy Improvement Priorities
Based on the current agent workload and workflow audit, these are the highest-leverage improvements to implement next:
1. **Standardize "Next Action" usage** — Every active FBI case should always have a Next Action filled in. Make this a hard rule for the Ops Manager agent on every interaction.
1. **Finance Tracker cadence** — The three finance agents (USPS, Fuel, FBI Fee) should run on a coordinated schedule so the tracker is never more than 7 days stale.
1. **Drive Folder Link discipline** — Every case file in MP - Activities should have a Drive Folder Link set before the packet is printed. The Ops Manager should flag cases missing this field during weekly review.
1. **Live Scan → MP-Activities linkage** — When a Live Scan appointment is completed, a corresponding entry should be auto-created or matched in MP - Activities. This closes the loop between calendar and case tracking.
1. **Apostille parallel track** — Apostille cases share the intake flow with FBI but diverge at mailing. A dedicated Apostille checklist view in MP - Activities would reduce errors.
1. **Weekly review ritual** — The Ops Manager's Weekly Planning automation should produce a single "this week's FBI queue" digest delivered at Monday 9 AM so the day starts with full visibility.
