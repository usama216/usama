# MyDocUploads: Secure Client Document Workflow

**Live:** https://mydocuploads.com · **Portfolio id:** 14 · **Images:** `public/assets/images/mydocuploads/`

## Snapshot

| | |
|---|---|
| Industry | B2B SaaS: document collection, client portals, compliance |
| Audience | MSPs & IT providers, healthcare & dental, law firms, accounting & tax, agencies, consultants |
| Tagline | "Files. Conversations. Credentials. Decisions." |
| Stack (confirmed, marketing site) | WordPress + Elementor (Hello Elementor theme), jQuery, Burst analytics, GA4, nginx. **The app's stack is not visible: to confirm** |
| Your role | **To confirm** (portfolio says: Web Developer) |

## The problem
Businesses chase documents, passwords and signatures from clients over email. Files get lost, credentials sit in inboxes forever, and nobody knows which version was approved.

## Product: 5 modules, one workspace per client
| Module | Job | Highlights |
|---|---|---|
| **Core** | Manage documents | Client workspaces, folders, members and permissions, browser viewing, file requests (checklist, expiry date, password), activity record, malware scan on upload |
| **Conversations** | Discuss a file | Comments attached to the document, **Mark Approved** locks the thread with who and when |
| **Secure Drop** | Send a password | A self-destructing secret: viewed once, then gone; nothing left in email |
| **Flow** | Collect answers | Intake forms with PIN protection, a template library by industry, answers saved in the client workspace |
| **Sign** | Get it signed | PDF e-signatures; the signed copy is filed back into the workspace |

**The client never needs an account.** They open a branded link, see a checklist of what is missing ("2 of 4 done"), and finish on their phone.

### Worked example used across the site
Harbor Point IT (an MSP) onboards Northbridge Family Dental: 6 onboarding documents requested, the link expires Nov 20 and is password protected. Files arrive from a phone and are scanned and filed. A change request (CR-0142) is approved on the file, admin credentials go via Secure Drop, the intake form is submitted, and the MSA is signed at 2:14 PM.

### Industry × job matrix
Each industry has its own page showing the same five jobs in its own terms. For example, Accounting: W-2s, 1099s and K-1s → "wrong year" sorted on the 1099 → IRS IP PINs → tax intake → engagement letters.

### Security
Encryption in transit and at rest · malware scan · expiring links, passwords and PINs · per-person, per-workspace permissions · audit trail of uploads, views, comments and approvals · **HIPAA BAA on request**

### Pricing
Every module is on every plan; plans differ only by size.
| Starter | Professional | Business |
|---|---|---|
| $29/mo, 1 seat, 50 active clients | $99/mo, 5 seats, 250 active clients | $299/mo, 20 seats, unlimited clients |

Clients are free; you pay only for team members who log in. 14-day free trial.

### Site map
Home · Product (Core, Conversations, Secure Drop, Flow, Sign, How it works) · Solutions (/for/msps, /for/healthcare, law, accounting, agencies, consultants) · Templates · Pricing · Help Center · 2-minute Tour · What's New · Video (1:30)

## Design notes
Bold editorial typography (huge black headline), navy and electric-blue palette, an announcement bar, an interactive "What do you need to do today?" switcher in the hero, animated "each step plays on a loop" product demos, dark-navy security and pricing band.

## Screenshots in the portfolio
`main` hero · `1` Core ("Core holds everything") · `2` client view ("never need an account") · `3` security + pricing · `4` Core product page · `5` Secure Drop page · `6` Flow templates · `7` healthcare industry page

## To confirm
- [ ] Your scope: marketing site only (WordPress/Elementor) or the web app (modules, client portal)?
- [ ] App stack, storage (S3?), e-sign implementation, malware-scanning service
- [ ] Results: trials, SEO rankings for the industry pages, page speed
