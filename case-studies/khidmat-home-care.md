# Khidmat Home Care: Home Physiotherapy in Lahore

**Live:** https://www.khidmathomecare.com (Urdu: /ur/) · **Portfolio id:** 16 · **Images:** `public/assets/images/khidmat/`
**Source:** `D:\usama-dev\khidmat-care` (GitHub: usama216/khidmat-care) · PRD: `khidmat-care-PRD.md`

## Snapshot

| | |
|---|---|
| Industry | Healthcare / home-services marketplace |
| Market | Lahore, Pakistan, plus overseas Pakistanis booking care for their parents |
| Tagline | "Expert physiotherapy, at home in Lahore." |
| Stack (confirmed from source) | **Web:** Next.js (App Router), React, TypeScript, Tailwind CSS, Zod, pnpm monorepo. **API:** FastAPI, Python 3.14, PostgreSQL 18, SQLAlchemy 2 (async, asyncpg), Alembic, Pydantic v2, PyJWT, Argon2, boto3 (file storage), httpx for the **Meta WhatsApp Cloud API**, structlog. Infra: Docker Compose, Vercel |
| Your role | Founder / full-stack developer (**confirm wording**) |

## The problem
Families in Lahore find home physiotherapists through phone calls and WhatsApp groups, with no idea who is coming, no fixed price ("bargaining at the door"), no option to ask for a female physio, and no record of progress. Overseas children can't oversee their parents' care.

## The solution: trust built into the product
- **Verified in person:** degree and CNIC checked, the physio is met face to face, patient feedback after every visit
- **Price confirmed before the visit**, paid in cash at the visit
- **Female physio on request**
- **Progress you can see:** notes and pain score after each session, shared with family (including abroad)
- **Replacement guarantee** if a physio can't come
- **Emergency notice:** "Call 1122" (planned care only)

## Patient flow
1. Tell us the problem (WhatsApp, or a form that opens WhatsApp with a pre-filled message; "this website doesn't save your details")
2. We match a verified physio by area, problem and gender preference, and the family sees the profile and price
3. Treatment at home, with session notes and pain score after each visit

The **Find a physio** directory (`/physiotherapists/`) lets patients compare experience, fees and ratings, filter by specialization, area, home-visit availability and gender, and pick a free slot from the physio's calendar, or send an open request that nearby physios respond to.

## Physiotherapist side (supply)
- Apply in 4 steps: phone sign-up → profile and documents (photo, CNIC front and back, degree) → in-person meeting → top up and accept orders
- **Earning model:** the patient pays the physio in cash. Khidmat's commission comes from a **prepaid balance**, like ride-hailing apps. The physio keeps **90%**, with no joining fee. Commission is deducted only after a completed session. A minimum balance of Rs 500 is needed to receive orders. Top-ups via **JazzCash, Easypaisa or bank transfer**. Every deduction is shown in the dashboard
- Privacy: the physio sees the area and condition first, and gets the full address only after accepting

## Services (each has its own SEO page)
Post-surgery rehab · Stroke rehab · Back & neck pain · Knee & joint pain · Elderly mobility · Sports injuries

## Coverage
Allama Iqbal Town, Askari, Bahria Town, Cantt, DHA, EME, Faisal Town, Garden Town, Gulberg, Gulshan-e-Ravi, Johar Town, Lake City, Model Town, Samanabad, Shadman, Township, Valencia, Wapda Town

## Technical talking points
- **Bilingual EN/UR with full RTL:** all copy lives in `src/content/en.ts` and `ur.ts`; route groups `(en)` and `(ur)/ur/`
- **Phased rollout:** Phase 0 was a static landing page with WhatsApp booking and manual assignment. It then grew into the physio directory, slot booking, physio dashboard and wallet, and admin dashboard
- **FastAPI backend:** async SQLAlchemy, Alembic migrations, seed scripts (areas, services), `/healthz` and `/readyz`, API docs turned off in production, admin created through a CLI with a hidden password prompt
- **WhatsApp Cloud API** for confirmations and session updates
- **Security:** Argon2 password hashing, JWT, minimal patient-data retention
- **SEO:** service × area pages, Urdu metadata, structured content

## Screenshots in the portfolio
`main` hero (session progress and pain-score card) · `1` what we treat · `2` why Khidmat (verification) · `3` families abroad (WhatsApp chat mock) · `4` booking form · `5` find a physio directory · `6` Urdu RTL homepage · `7` for physiotherapists

## To confirm / add
- [ ] Launch date, number of verified physios, bookings so far, repeat rate
- [ ] Hosting for the API (Render? VPS?), and the database host
- [ ] Your design process (you designed the UI?) and the PRD decisions worth telling
