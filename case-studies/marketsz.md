# Marketsz: USA Package Forwarding & Freight

**Live:** https://marketsz.com · **Portfolio id:** 12 · **Images:** `public/assets/images/marketsz/`

## Snapshot

| | |
|---|---|
| Industry | Logistics, cross-border ecommerce, package forwarding |
| Company | Marketsz Inc. (Wilmington, Delaware), with a warehouse in Doral, Florida |
| Main markets | Caribbean and Latin America; ships worldwide (200+ countries in the calculator) |
| Platforms | Website, customer dashboard, iOS app, Android app, "Marketsz Business" portal |
| Stack (confirmed) | Laravel (XSRF-TOKEN and `marketsz_session` cookies, CSRF meta tag), Tailwind CSS, vanilla JS animations (`whale-animate.js`), Font Awesome, GTranslate widget, GA4, Meta Pixel, AdRoll |
| Your role | **To confirm** (portfolio says: Full Stack Developer) |
| Timeline / team | **To confirm** |

## The problem

Shoppers outside the US face three blockers: many US stores won't ship internationally, international shipping is expensive, and stores often reject foreign cards. Island customers in the Caribbean have it worst.

## The product

Every member gets a **tax-free US address with a personal suite number**, for example `2900 NW 112th Ave, Unit D2, Doral, FL`. They shop at any store, the package lands in the Marketsz warehouse and is photographed, and the member then consolidates and ships it home.

### Customer journey
1. Sign up and get a US address straight away
2. Shop at any online store (Amazon, Nike, Home Depot, Zappos, eBay, H&M, Macy's, Walmart, SHEIN…)
3. The warehouse receives the package, adds a photo to the suite, and stores it free for 30 days
4. Consolidate several packages into one shipment
5. Pay from the wallet (card, PayPal, bank transfer)
6. Ship by **air freight** (DHL / FedEx / UPS, 2–4 days) or **sea freight** (5–7 days, for large items)
7. Track live to the door

### Key modules / pages
- **Homepage:** animated illustrated hero (cities → ship → house), rotating "We ship to {country}" line, app promo with phone mockups (suite address, warehouse list, shipment timeline, wallet), 4-step "How it works", embedded cost calculator, partner store logos, free benefits, comparison table against competitors
- **Cost calculator:** origin (US), destination country, dimensions (cm/in), weight (kg/lb), air or sea → price estimate. Rule: linear dimensions over 72 in / 183 cm switch to dimensional pricing
- **How It Works**, **About** (story plus stats: free US address, 2–4 days air, 5–7 days sea, 24/7 support), **Blog** (shipping guides such as "How to Ship from the USA to the Caribbean"), **FAQs** (Getting Started, Payments, Receiving & Storage, Shipping & Consolidation, Restricted Merchandise, Shopping US Stores)
- **Contact:** WhatsApp, phone, email, live chat
- **Giveaway / sweepstake:** "Win an iPhone 18 Pro + 1 year free membership", with a countdown bar and a ballot system where each action earns entries
- **Login / Register:** split layout with a benefits list
- **Wallet & loyalty:** prepaid balance, invoices, loyalty points, membership benefits
- **Marketsz Store:** returns 403 to anonymous visitors (members only)

### Customer dashboard (from the app mockups and copy)
Suite address card · in-warehouse package list with weight and photo-ready status · consolidation · shipment timeline (Received in Doral → Consolidated → Departed Miami → Out for delivery → Delivered) · wallet balance, add funds, history · invoice upload

## Technical talking points for the case study
- Rate engine: destination × freight mode × actual vs dimensional weight
- Package lifecycle state machine: received → photographed → stored → consolidated → shipped → delivered
- Wallet ledger: top-ups, shipment charges, invoices, loyalty points
- One Laravel backend serving the web dashboard and the mobile apps (REST API)
- Growth features: sweepstake ballots, referral and loyalty, ad pixels (Meta, AdRoll, Google Ads), multi-language via GTranslate
- SEO: unique title and meta on every page, blog content strategy

## Screenshots in the portfolio
`main` hero · `1` mobile app section · `2` how it works · `3` calculator (home) · `4` calculator page · `5` about · `6` partner stores and benefits · `7` how-it-works page · `8` FAQs

## To confirm (fill in before publishing)
- [ ] Your exact scope: web app, dashboard, admin, API, mobile apps?
- [ ] Database (MySQL?), hosting, payment provider(s), courier API integrations
- [ ] Admin / warehouse-staff panel features (receiving, photo upload, consolidation)
- [ ] Results: member count, shipments per month, conversion, any performance or SEO gains
