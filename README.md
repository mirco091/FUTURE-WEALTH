# FUTURE WEALTH 2.0 — Business First

A mobile-first Japanese financial-future entertainment diagnosis built with Next.js 14, React, TypeScript, TailwindCSS, Framer Motion and Recharts.

## Run locally

1. Install Node.js 20+
2. `npm install`
3. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL`
4. `npm run dev`
5. Open http://localhost:3000

## Deploy

Push the project to GitHub, import the repository into Vercel, set the environment variables from `.env.example`, then deploy. Replace `https://your-domain.com` with the actual production domain.

## Included

- Five-step diagnosis with slider + numeric input
- 65-year-old future asset estimate, avatar rank, FIRE progress, security score
- Monthly +10,000 JPY scenario and NISA continuation scenario
- Asset-to-lifestyle comparisons (watch, Porsche, Pokémon card, Hawaii trip)
- X share and PNG share card
- Consent-gated event tracking abstraction (diagnosis amounts are never sent)
- Optional AdSense slots, affiliate card and SEO guide page
- Sitemap, robots, privacy page and PWA manifest

## Monetization setup

**Ads:** Only configure AdSense after approval and after creating real ad units. Set `NEXT_PUBLIC_ADSENSE_CLIENT`, `NEXT_PUBLIC_ADSENSE_REPORT_SLOT`, and `NEXT_PUBLIC_ADSENSE_GUIDE_SLOT`. The slots remain hidden if values are blank.

**Affiliate:** Set `NEXT_PUBLIC_PARTNER_URL` only to an approved, real partner URL. The UI marks partner content and discloses possible affiliate compensation. Do not add financial-product recommendations without reviewing the partner terms and applicable advertising rules.

**Premium:** Payment is not implemented. A real premium checkout requires a server-side payment integration, webhook verification, order storage and entitlement checks. Never put secret payment keys in `NEXT_PUBLIC_*` variables.

**Analytics:** `trackEvent` sends events only after consent. Set `NEXT_PUBLIC_GA_ID` to load GA4 only after consent. Diagnosis amounts are never included in event parameters.

## Core KPI events

- `landing_view` (includes referral source only)
- `diagnosis_start`
- `diagnosis_complete`
- `report_view`
- `share_x`
- `share_image`
- `affiliate_click`
- `premium_click` (reserved)

Track funnel conversion: diagnosis starts / landing views; completions / starts; shares / completions; referred sessions / all sessions; revenue / active users.

## Calculation assumptions

Monthly expenses must exclude the separate NISA contribution. Monthly non-NISA surplus is calculated as income / 12 - monthly expenses - NISA contribution. Positive surplus and the NISA contribution are modeled at a constant 3% annual return to age 65. The model does not include taxes, inflation, pension, retirement benefits, fees, market volatility, changing income/expenses or withdrawals. Negative surplus is floored at zero. This is entertainment only, not financial advice.

The avatar score is an internal entertainment score, not a national percentile. Do not claim nationwide rankings until comparable, reliable statistical data is integrated.

## Production checklist

- [ ] Set actual domain and update OGP image
- [ ] Add operator name, contact route and complete legal/privacy disclosures
- [ ] Test mobile Safari / Chrome and desktop browsers
- [ ] Validate calculations against independent test cases
- [ ] Obtain ad network approval before enabling ads
- [ ] Use only approved affiliate links and display disclosures
- [ ] Add server-side payment + webhook verification before selling premium reports
- [ ] Add real analytics tag and test consent behavior
