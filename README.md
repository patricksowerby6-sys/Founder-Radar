# Founder Radar

Internal tool for Side Stage Ventures. It spots founders leaving top Australian scale-ups and recommends the next action. **All data is SAMPLE DATA. Every founder is fictional.**

## Run it

```bash
npm install     # first time only
npm run dev     # then open http://localhost:3000
```

## Where things live

| File | What it does |
|---|---|
| `src/data/founders.json` | The founders. Edit this to add or change people. |
| `src/lib/scoring.ts` | Priority score and recommended-action rules |
| `src/lib/store.ts` | Saves notes and pipeline moves in your browser (localStorage) |
| `src/app/page.tsx` | Radar feed (home) |
| `src/app/founder/[id]/page.tsx` | Founder profile |
| `src/app/pipeline/page.tsx` | Pipeline board |

## Scoring

Score = stage + recency + tenure + warm path (max 100)

- **Stage** (the most advanced signal): hiring 85, waitlist 70, domain 50, exploring 45, raised 35, left 25
- **Recency** (the newest signal): +10 if under 14 days, +6 under 30 days, +3 under 90 days
- **Tenure:** +8 for 5+ years, +5 for 3+ years
- **Warm path:** +5

"Days ago" is measured from the `asOf` date in `founders.json`.
