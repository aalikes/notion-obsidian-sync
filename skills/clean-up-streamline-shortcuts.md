---
title: "Skill Set — Clean Up & Streamline Shortcuts"
notion_id: "4632c52c-4b61-4fa5-a776-b39c9bedb469"
synced_at: "2026-05-24T12:14:41Z"
source: "notion"
---

## Overview
This document covers the skills needed to execute the shortcut cleanup and automation project, the skills you'll build by doing it, how-to references for each skill, and a progress tracker.
---
## 1. Skills Needed to Execute
| Skill | Why It's Needed |
| --- | --- |
| Shortcut auditing | Identify what exists across desktop and phone |
| Workflow analysis | Evaluate which shortcuts actually serve your system |
| iPhone Shortcuts app | Build automations and location-based triggers |
| Location trigger setup | Required for the Expansive walk-in automation (2.6) |
| NFC programming | Backup method for 2.6 if location trigger is unreliable |
| Home screen design | Organize phone layout for speed and clarity |
| Desktop workflow setup | Keyboard shortcuts, dock, and launcher configuration |
| Focus Mode configuration | Context-switching automation on iPhone |
---
## 2. Skills You'll Build by Doing This
- **Automation thinking** — spotting repetitive manual actions and replacing them with triggers
- **Environment design** — shaping your tools so the right thing is always one tap away
- **iPhone Shortcuts fluency** — building multi-step automations with conditions and actions
- **Friction awareness** — noticing what slows you down and removing it deliberately
- **Systems consolidation** — reducing sprawl by merging related workflows into fewer, smarter ones
---
## 3. How-To References
### How to Audit Shortcuts — Desktop
- Open your dock and taskbar — list every item
- Open your launcher (Spotlight, Alfred, etc.) — note saved workflows
- Review browser bookmarks bar
- Note keyboard shortcuts you actually use vs. ones you forgot exist
- Rate each: **Daily / Occasional / Rarely / Never**
### How to Audit Shortcuts — Phone
- Swipe through every home screen page — list all apps and widgets
- Open **Settings > Accessibility > Touch > Back Tap** — note assigned actions
- Open the **Shortcuts app** — review all shortcuts and automations
- Check Lock Screen and Control Center widgets
- Rate each: **Daily / Occasional / Rarely / Never**
### How to Consolidate Shortcuts
- Group related shortcuts into one iPhone Shortcut with a menu prompt
  - Example: A "MetroPrints" shortcut that asks: Open SOP / Log Client / Check Walk-In
- On desktop, group apps by workflow zone in the dock or a launcher folder
- Remove anything you haven't used in 30+ days
### How to Build a Location Trigger in iPhone Shortcuts (2.6)
1. Open the **Shortcuts app**
1. Tap **Automation** at the bottom > **+** > **New Automation**
1. Choose **Arrive**
1. Set location to the Expansive address
1. Set the radius (start at ~100m)
1. Add the action: Open URL / Send HTTP request / Open App (depending on how the walk-in fires)
1. Toggle off **Ask Before Running** so it fires automatically
1. Save and test on your next visit
### How to Program an NFC Tag (Backup for 2.6)
1. Get a blank NFC sticker (cheap, available online)
1. Open **Shortcuts app** > **Automation** > **New Automation** > **NFC**
1. Tap **Scan** and hold your phone to the tag
1. Assign the walk-in action
1. Place the tag at the Expansive entrance
### How to Design a Clean Home Screen
- **Page 1:** Only your top 5–6 daily apps + one widget stack
- **Page 2:** Work tools (MetroPrints, Notion, Email, Calendar)
- **Page 3:** Everything else — or use App Library instead
- Remove apps you haven't opened in 30 days from the home screen entirely
---
## 4. Progress Tracker
| Phase | Task | Status |
| --- | --- | --- |
| Phase 1 | List all desktop shortcuts | Not started |
| Phase 1 | List all phone shortcuts | Not started |
| Phase 1 | Rate each by frequency of use | Not started |
| Phase 2 | Remove Never/Rarely rated shortcuts | Not started |
| Phase 2 | Consolidate overlapping shortcuts | Not started |
| Phase 2 | Clean up dock and home screen | Not started |
| Phase 3 | Reorganize desktop by workflow zone | Not started |
| Phase 3 | Redesign phone home screen layout | Not started |
| Phase 3 | Set up widget stack | Not started |
| Phase 3 | Build or refine iPhone Shortcuts | Not started |
| Phase 4 | Identify MetroPrints walk-in trigger method | Not started |
| Phase 4 | Build location automation for Expansive (2.6) | Not started |
| Phase 4 | Set up other location or time-based automations | Not started |
| Phase 4 | Test all automations | Not started |
| Phase 5 | Live-test setup across a full workday | Not started |
| Phase 5 | Document final shortcut layout in Notion | Not started |
| Phase 5 | Set 30-day review reminder | Not started |
