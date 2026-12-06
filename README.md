# Founder Radar

A prototype I built for my application to Side Stage Ventures' Investment Engineer role. It's not affiliated with or endorsed by Side Stage Ventures.

It spots promising founders early, ranks them by how soon a seed fund should act, and explains every score. It watches three founder segments, set out on the Thesis page:

- **Ex-scale-up operators:** people leaving Australia's top scale-ups (Canva, Atlassian, Airwallex and others).
- **Industry veterans using AI:** people with 10+ years in a traditional industry (construction, insurance, agriculture, mining) building AI tools for the work they know.
- **Repeat founders after a quiet exit:** people who sold a startup and are nearing the end of their stay with the buyer. Found on Exit Radar.

The **Radar** (home page) ranks the real founders from Exit Radar by who to talk to first, using only facts from public coverage plus the labelled free-date estimate. Each founder has a page showing why they scored what they did. The original signal-based ranking (leaving a job, domain, waitlist, hiring) is kept as a **Demo** tab on sample founders, because those signals mostly need scraping.

## What's real and what's sample

- **The Demo and Pipeline founders are fictional sample data.** Every person in `src/data/founders.json` is made up. Real companies (Canva, Atlassian and so on) appear only as their former employers.
- **New companies are real.** The New companies page lists tech-sounding Australian companies registered in the last 14 days, from ASIC's public [Company Dataset](https://data.gov.au/data/dataset/asic-companies) (CC BY 3.0 AU).
- **Exit Radar is real.** 21 Australian startup sales from 2021–2025, taken from public news coverage. We store facts in our own words with a link to each source, and list only founders named in that coverage. "Likely free" dates are estimates: the stated earn-out if there is one, otherwise 24–36 months after the sale.

Every page says which kind of data it shows, so the two never blur.

## Run it

```bash
npm install          # first time only
npm run dev          # then open http://localhost:3000
npm run import:asic  # refresh the New companies list from ASIC
```

The ASIC import queries data.gov.au in place, so it never downloads the 400 MB register. The free register lists companies, not directors, so the app doesn't link companies to founders automatically. That stays a human judgement.

## How scoring works

Each founder gets a score out of 100, made of five parts. Each profile shows its own breakdown, and the app's "How scoring works" page explains each part.

| Part | Max | How it's worked out |
|---|---|---|
| Stage | 50 | How far along their most advanced signal is: hiring 50, waitlist 35, domain 25, exploring 20, raised 15, left 10 |
| Freshness | 25 | Full on the day they reach that stage, halving every 30 days |
| Corroboration | 10 | Half points for 2 kinds of building signal, full points for 3 or more |
| Operator experience | 10 | Years at the scale-up, full points at 6 |
| Warm path | 5 | Someone in our network can introduce us |

Deliberately left out: age, gender, school or university, and popularity measures. The score decides who a partner looks at first, not who gets funded.

"Days ago" is measured from the `asOf` date in `founders.json`.

## Where things live

| File | What it does |
|---|---|
| `src/data/founders.json` | The sample founders |
| `src/lib/scoring.ts` | The scoring model and recommended-action rules |
| `src/lib/store.ts` | Saves notes and pipeline moves in your browser |
| `scripts/import-asic.mjs` | Pulls new company registrations from ASIC |
| `src/app/page.tsx` | Radar feed (home) |
| `src/app/founder/[id]/page.tsx` | Founder profile with score breakdown |
| `src/app/pipeline/page.tsx` | Pipeline board |
| `src/app/companies/page.tsx` | New companies from ASIC |
| `src/data/exits.json` | Startup exits 2021–2025, facts and sources |
| `src/lib/exits.ts` | Free-date estimates and Headline/Quiet rules |
| `src/app/exits/` | Exit Radar: timeline, table and deal pages |
| `src/app/scoring/page.tsx` | How scoring works |
| `src/lib/segments.ts` | The founder segments: thesis, signals and risks |
| `src/app/thesis/page.tsx` | Thesis page |
