# SpendSail: Expense & Travel Management SaaS

**Live:** https://spendsail.com · **Portfolio id:** 13 · **Images:** `public/assets/images/spendsail/`

## Snapshot

| | |
|---|---|
| Industry | B2B fintech / spend management |
| Audience | Finance, accounting, FP&A, controllers, procurement, IT (mid-market and enterprise) |
| Positioning | "Modern Expense & Travel Management Built for Scale" / "Enterprise spend intelligence for modern finance teams" |
| Stack (confirmed) | Next.js (App Router, Turbopack build: `_next/static/chunks/turbopack-*`), React, Tailwind-style utility classes, GA4 with a consent-based cookie banner |
| Your role | **To confirm** (portfolio says: Full Stack Developer) |
| Timeline / team | **To confirm** |

## The problem
Expense reports are manual, receipts get lost, policy violations are caught only after reimbursement, and finance teams re-key data into the ERP at month-end.

## Product: 4-step flow
1. **Capture:** mobile app (camera with auto-crop/deskew), email forwarding (an inbound address per user or department), bulk upload, corporate card feeds
2. **Approve:** configurable multi-level routing, delegation, SLA visibility; the policy engine flags spend before approval
3. **Sync:** approved transactions go to the ERP with GL codes and dimensions preserved
4. **Analyze:** live dashboards (spend by category, department, vendor), audits

### Feature catalogue (from /features)
Expense Capture · AI & Automation (extraction, category/GL suggestions, anomaly and duplicate detection) · Policy & Controls · Approvals & Workflows · Corporate Cards & Matching · Travel Management (in-policy booking, preferred rates, flight + hotel in one itinerary) · Reconciliation & Close · Reporting & Analytics · Integrations & APIs · Security, Compliance & Admin

### Integrations (from /integrations)
- **ERP:** Microsoft Dynamics 365 Business Central (native, bi-directional), SAP S/4HANA, Oracle NetSuite
- **Accounting exports:** CSV / Excel, chart-of-accounts mapping, multi-entity
- **Identity:** SAML 2.0, OIDC (Azure AD, Okta, Google Workspace), SCIM provisioning
- **Card data feeds**
- **REST API + webhooks** (OAuth 2.0, API keys, optional mTLS)

### Security
RBAC with least-privilege defaults · immutable audit logs · encryption at rest and in transit · SOC 2, GDPR, regional hosting (marketing claims)

### Pricing (from /pricing)
| Plan | Price | Includes |
|---|---|---|
| Standard | from $9.99 / user / month | Expense reports & receipts, basic approvals, accounting export, email support, 14-day trial |
| Enterprise Expense | Custom | + ERP sync, policy engine & audit, SSO & SCIM, dedicated support |
| Enterprise Travel + Expense | Custom | + travel booking, card feeds, advanced reporting, SLA |

Billing counts active users (people who submit or approve expenses in the period).

### Site map
Home · Product · Features · Solutions (Finance, FP&A, Controllers, Procurement, IT) · Integrations · Pricing · Resources · Blog · Company · Contact (demo and trial variants via `?type=`) · Legal (Privacy, Terms, Cookies, Manage cookies)

## Design notes
Light, airy enterprise look: white and blue (#0a84c6-ish) gradient glows, rounded cards, live-looking UI mockups in the hero ("Spend Overview: $3.9M total spend, 97% policy compliance, 31 pending approvals, 1,058 active users"), animated pipeline diagrams (Capture → Extract → Normalize → Validate → Policy → Map to GL → Sync to ERP), logo marquee.

## Technical talking points
- Next.js App Router with server-rendered, SEO-tuned pages and per-page metadata
- Interactive product visuals built as components, not static images
- Searchable, filterable feature catalogue
- Contact form that handles demo and trial requests through query params
- Consent-mode analytics (Accept all / Reject non-essential)

## Screenshots in the portfolio
`main` hero · `1` enterprise features · `2` how it works · `3` product page · `4` features catalogue · `5` integrations · `6` pricing · `7` solutions

## To confirm
- [ ] Did you build only the marketing site, or the app as well (expense capture, approvals, ERP sync)?
- [ ] Backend stack, database, AI/OCR provider, the actual Business Central integration
- [ ] Results: launch date, demo requests, performance (Lighthouse) numbers
