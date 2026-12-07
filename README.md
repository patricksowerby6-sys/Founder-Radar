# Founder Radar

A prototype I built for my application to Side Stage Ventures' Investment Engineer role. It's not affiliated with or endorsed by Side Stage Ventures.

It finds people who sold an Australian startup, estimates when they're likely free to start again, and ranks who a seed fund should talk to first, explaining every score. **Everything in it is real data.** I chose a small real sample over a large made-up one.

**This is an intro build with a deliberately limited dataset.** To keep it simple and every fact checkable, it uses 21 hand-checked startup sales from 2021–2025, the 39 founders named in their coverage, and one two-week window of new ASIC companies. It's a starting point, not the whole market. Scaling it up is the obvious next step.

## The pages

- **Radar (home):** the 39 founders named in coverage of 21 Australian startup sales (2021–2025), ranked by who to talk to first. Each founder has a page with their score breakdown, sources, what to watch for, a pipeline stage and notes.
- **Exits:** the 21 sales themselves, with a timeline of when founders are likely free, a table and a page per deal.
- **Thesis:** three groups of people I think make great founders, and how much real data the app has for each today:
  - **Repeat founders after a low-profile sale:** tracked, on the Radar.
  - **Industry veterans using AI:** partly tracked. New ASIC companies that pair an industry word with AI are flagged. Linking them to people needs paid director records.
  - **Ex-scale-up operators:** not tracked yet. It needs job-change data, which mostly means LinkedIn, and I don't scrape it.
- **New companies:** tech-sounding Australian companies registered in the last 14 days, from ASIC.
- **About:** the problem, the idea, the choices I made and what I'd do next. Written for reviewers.
- **Pipeline:** a board for moving Radar founders from Watching to Invested. Saved in your browser.

## Where the data comes from

- **Exits and founders:** public news (Startup Daily, SmartCompany, Business News Australia, Forbes Australia and others). Facts are stored in my own words with a link to the source, never article text. Only people named in that coverage are listed. No contact details or social profiles.
- **New companies:** ASIC's public [Company Dataset](https://data.gov.au/data/dataset/asic-companies) (CC BY 3.0 AU).
- **Estimates are labelled.** No deal stated an earn-out, so "likely free" assumes founders stay 2–4 years after the sale, or 4–5 years if coverage says they stayed on (based on a small check of earlier founders, on the About page). If coverage says a founder left at the deal, they count as free from that date.

## How the Radar score works

| Part | Max | How it's worked out |
|---|---|---|
| Timing | 50 | Full inside the likely-free window. 4 points off per month until it opens; once passed, 30 points falling by 1 a month (minimum 10) |
| Low profile | 20 | 20 for a low-profile sale, 5 for a high-profile one (over $50M or national press) |
| After the deal | 15 | 15 if coverage says they left, 10 if it doesn't say, 5 if it says they stayed on |
| Track record | 15 | Trade sale 10, merger 7, acqui-hire 5, plus 5 for a disclosed price of $10M or more |

Deliberately left out: age, gender, schooling, and anything not in the public coverage. The score decides who to look at first, not who to back.

## Run it

```bash
npm install          # first time only
npm run dev          # then open http://localhost:3000
npm run import:asic  # refresh the New companies list from ASIC
npm test             # check the date maths, scores and data (also runs on GitHub)
```

## Where things live

| File | What it does |
|---|---|
| `src/data/exits.json` | Startup exits 2021–2025: facts, founders and sources |
| `src/lib/exits.ts` | Free-date estimates and Headline/Quiet rules |
| `src/lib/radar.ts` | The Radar score and next-step rules |
| `src/app/page.tsx` | Radar (home) |
| `src/app/exits/` | Exits list, deal pages and founder pages |
| `src/lib/segments.ts` | The thesis segments |
| `src/app/thesis/page.tsx` | Thesis page |
| `scripts/import-asic.mjs` | Pulls new company registrations from ASIC |
| `src/app/companies/page.tsx` | New companies |
| `src/app/pipeline/page.tsx` | Pipeline board |
| `src/lib/store.ts` | Saves pipeline stages and notes in your browser |
| `src/lib/links.ts` | GitHub link, and the video link once it's recorded |
| `tests/` | Tests for the date maths, scores and data |
