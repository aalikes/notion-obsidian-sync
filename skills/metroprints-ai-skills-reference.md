---
title: "Metroprints AI Skills — Notion Reference"
notion_id: "36389d07-dc61-8027-bde4-d7d3d007af18"
synced_at: "2026-05-24T12:14:38Z"
source: "notion"
---

```markdown
# Metroprints AI Skills — Notion Reference

> Port this file into Notion as a database or master reference page.
> Each skill corresponds to a Claude Code skill file stored in the Obsidian vault at `skills/active/*/SKILL.md`.

---

## 1. Ops Manager — Primary Agent

| Field | Value |
|-------|-------|
| **Name** | mp-ops-manager |
| **Role** | Primary operations brain — day-to-day MetroPrints management |
| **Trigger** | User says "new case", "plug info", or provides client intake data |
| **Frequency** | On-demand |
| **Tools** | Read, Bash, Edit |

### Responsibilities

| Skill | Description |
|-------|-------------|
| 1a — New Case Creation | Never create duplicates — search MP - Activities by client name + email first. Create case with all provided info. |
| 1b — Plug Info / Record Update | Update existing records with new information provided by the user |
| 1c — Email Auto-Attachment | Attach files to emails automatically based on case data |
| 1d — Follow-ups | Check on cases in "Waiting" status, send reminders |
| 1e — Weekly Planning | Review upcoming week's priorities, cases due, deadlines |
| 1f — Playbook Execution | Run predefined playbooks for standard workflows |

### Key Databases
- MP - Activities
- MP - Cases / FBI Cases
- MP - Finance Tracker
- MP - People (contact list — create/update on every new client intake)

---

## 2. Products & Catalog

| Field | Value |
|-------|-------|
| **Name** | metroprints-products |
| **Role** | Product catalog domain expert — data model and API |
| **Trigger** | Building or modifying product endpoints, variants, materials, finishes, or pricing tiers |
| **Frequency** | On-demand (development) |
| **Tools** | Read, Bash, Edit |

### Key Models
| Model | Fields |
|-------|--------|
| PrintProduct | name, category, description, is_active |
| Variant | product_id, name, width_mm, height_mm, page_count, is_active |
| Material | variant_id, name, description, finishes (JSON array), is_active |
| PricingTier | material_id, min_qty, max_qty, unit_price_cents, setup_cents, is_active |

### Key Endpoints
| Method | Path | Description |
|--------|------|-------------|
| GET | /api/products | List products (filter by category, activeOnly) |
| POST | /api/products | Create product |
| GET | /api/products/:id | Get product with variants/materials/tiers |
| POST | /api/products/:id/variants | Create variant |
| POST | /api/pricing/quote | Calculate price for material + quantity |

---

## 3. FBI Fee Logger

| Field | Value |
|-------|-------|
| **Name** | mp-fbi-fee-logger |
| **Role** | Finance agent — logs FBI background check fees |
| **Trigger** | Scheduled scan or manual run; discussing FBI fees, Pay.gov charges |
| **Frequency** | Weekly (scheduled) |
| **Tools** | Read, Bash, Edit |

### Search Keywords
Pay.gov, FBI, CJIS, Identity History Summary, edo.cjis.gov

### Data to Extract
| Field | Description |
|-------|-------------|
| Date | Transaction date |
| Amount | Fee amount |
| Client Reference | Order # or PIN if visible |

### Target
MetroPrints Finance Tracker

---

## 4. Fuel Spend Tracker

| Field | Value |
|-------|-------|
| **Name** | mp-fuel-tracker |
| **Role** | Finance agent — logs fuel/gas receipts |
| **Trigger** | Scheduled scan; discussing fuel expenses, gas receipts |
| **Frequency** | Weekly (scheduled) |
| **Tools** | Read, Bash, Edit |

### Search Keywords
gas, fuel, Chevron, Shell, BP, Sunoco, Circle K, receipt

### Data to Extract
| Field | Description |
|-------|-------------|
| Date | Purchase date |
| Station | Station name / location |
| Amount | Dollar amount |

### Target
MetroPrints Finance Tracker

---

## 5. USPS / Postage Logger

| Field | Value |
|-------|-------|
| **Name** | mp-usps-logger |
| **Role** | Finance agent — logs USPS/shipping charges |
| **Trigger** | Scheduled scan; discussing postage, shipping expenses |
| **Frequency** | Weekly (scheduled) |
| **Tools** | Read, Bash, Edit |

### Search Keywords
USPS, postage, shipping, Click-N-Ship, Priority Mail

### Data to Extract
| Field | Description |
|-------|-------------|
| Date | Transaction date |
| Amount | Postage/shipping cost |
| Carrier/Service | USPS, Priority Mail, etc. |
| Tracking Ref | Package tracking number |

### Target
MetroPrints Finance Tracker

---

## 6. Live Scan Formatter

| Field | Value |
|-------|-------|
| **Name** | mp-live-scan-formatter |
| **Role** | Calendar agent — formats Live Scan appointments |
| **Trigger** | New calendar event created for Live Scan / MOBILE Live Scan |
| **Frequency** | Event-driven |
| **Tools** | Read, Bash, Edit |

### Output Format (4 lines)
```
1. Client name + phone number
1. Service type + ORI number (if applicable)
1. Location + navigation link
1. Customer tracking link
```javascript

### Rules
- Rewrite descriptions into clean 4-line format
- Optimize for technician readability
- Keep all essential information, remove clutter

---

## 7. Revenue Alert Agent

| Field | Value |
|-------|-------|
| **Name** | mp-revenue-alert |
| **Role** | Monitoring agent — weekly Saturday health check |
| **Trigger** | Weekly Saturday schedule |
| **Frequency** | Weekly (Saturday) |
| **Tools** | Read, Bash, Edit |

### Alert Conditions
| Condition | Threshold | Action |
|-----------|-----------|--------|
| Revenue drop | > 20% week-over-week | Alert |
| Stalled cases | "Waiting" status > 10 days | Alert with list |
| FBI check overdue | Check Status date passed without update | Alert |
| Finance Tracker stale | Not updated > 7 days | Alert |
| Compliance items due | Within 14 days | Alert with details |

---

## 8. Strategic Briefing Agent

| Field | Value |
|-------|-------|
| **Name** | mp-strategic-briefing |
| **Role** | Intelligence agent — bi-weekly strategic report |
| **Trigger** | Every other Monday, 8 AM |
| **Frequency** | Bi-weekly |
| **Tools** | Read, Bash, Edit |

### Report Contents
- Revenue summary (month-to-date vs. prior period)
- Active case pipeline by Process Status
- Top blockers / waiting items
- Growth opportunities or flagged risks
- Recommended priorities for next 2 weeks

---

## 9. Blog & Content Manager

| Field | Value |
|-------|-------|
| **Name** | mp-blog-content-manager |
| **Role** | Content agent — logs FAQ entries, creates blog/SEO content from operational insights |
| **Trigger** | Client question answered, new SOP created, or user says "log to FAQ" / "create blog entry" |
| **Frequency** | On-demand |
| **Tools** | Read, Edit |

### Workflow
| Step | Action |
|------|--------|
| 1 | Log answer to FAQ page in MP - Playbooks (MetroPrints FAQ — Client & Process Questions) |
| 2 | Create row in MP - Blog & Content (Title, Category, SEO Keywords, Channel, Status = Draft) |
| 3 | Write full publication-ready content page linked to the blog row |
| 4 | Weekly: surface "Ready to Publish" items for dissemination |

### Content Categories
| Category | When |
|----------|------|
| FAQ | Client asks a repeatable question |
| How-To / SOP | Internal process useful for public education |
| SEO Article | Proactive keyword-targeted content |
| Industry Info | Agency/channeler process explanations (FDLE, ACHA, PrintScan, etc.) |

### Key Databases
- MP - Playbooks (FAQ entries)
- MP - Blog & Content

---

## Skill Quick Reference

| # | Skill | Type | Frequency | Primary Data Source |
|---|-------|------|-----------|-------------------|
| 1 | mp-ops-manager | Operations | On-demand | MP - Activities, MP - Cases |
| 2 | metroprints-products | Catalog | On-demand | REST API database |
| 3 | mp-fbi-fee-logger | Finance | Weekly | Gmail → Finance Tracker |
| 4 | mp-fuel-tracker | Finance | Weekly | Gmail → Finance Tracker |
| 5 | mp-usps-logger | Finance | Weekly | Gmail → Finance Tracker |
| 6 | mp-live-scan-formatter | Calendar | Event-driven | Calendar |
| 7 | mp-revenue-alert | Monitoring | Weekly (Sat) | Finance Tracker, Cases |
| 8 | mp-strategic-briefing | Intelligence | Bi-weekly (Mon) | Finance Tracker, Cases |
| 9 | mp-blog-content-manager | Content | On-demand | MP - Blog & Content, MP - Playbooks |

## Skill Hierarchy

```
mp-ops-manager (Primary — orchestrator)
├── Delegates to finance agents:
│   ├── mp-fbi-fee-logger
│   ├── mp-fuel-tracker
│   └── mp-usps-logger
├── Uses catalog knowledge from:
│   └── metroprints-products
├── Reads calendar output from:
│   └── mp-live-scan-formatter
├── Monitored by:
│   └── mp-revenue-alert
├── Summarized by:
│   └── mp-strategic-briefing
└── Content/SEO pipeline:
└── mp-blog-content-manager
```markdown

---

*Last updated: 2026-05-18*
*Source vault: Skills/skills/active/*/

```
