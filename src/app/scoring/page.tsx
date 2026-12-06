import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow } from "@/components/Badges";
import {
  FRESHNESS_HALF_LIFE_DAYS,
  FULL_EXPERIENCE_YEARS,
  SIGNAL_LABELS,
  STAGE_POINTS,
  WEIGHTS,
} from "@/lib/scoring";
import type { SignalType } from "@/lib/types";

export const metadata: Metadata = { title: "Demo scoring · Founder Radar" };

const card = "rounded-2xl border border-stone-200/80 bg-white p-6 shadow-card";

// Every number on this page comes from src/lib/scoring.ts, so it always
// matches what the Radar actually does.
const PARTS = [
  {
    label: "Stage",
    max: WEIGHTS.stage,
    what: "How far along the founder is, judged by their most advanced signal.",
    why: "Someone hiring their first engineer is committed. Someone who has just left might be on holiday.",
  },
  {
    label: "Freshness",
    max: WEIGHTS.freshness,
    what: `Full points on the day they reach that stage, halving every ${FRESHNESS_HALF_LIFE_DAYS} days after.`,
    why: "A seed fund's window is short. A smooth curve avoids cliffs where one day changes a rank.",
  },
  {
    label: "Corroboration",
    max: WEIGHTS.corroboration,
    what: `Half points for 2 kinds of building signal, full points for 3 or more.`,
    why: "Any one signal can be noise. A domain, a waitlist and a job ad together rarely are.",
  },
  {
    label: "Operator experience",
    max: WEIGHTS.experience,
    what: `Years at the scale-up, reaching full points at ${FULL_EXPERIENCE_YEARS}.`,
    why: "Long stints mean they've seen a company scale. Capped, so it can't outweigh what they're doing now.",
  },
  {
    label: "Warm path",
    max: WEIGHTS.warmPath,
    what: "Someone in our network can introduce us.",
    why: "It makes a founder easier to act on, not a better founder, so it's worth the least.",
  },
];

const STAGES = (Object.keys(STAGE_POINTS) as SignalType[]).sort((a, b) => STAGE_POINTS[b] - STAGE_POINTS[a]);

export default function ScoringPage() {
  return (
    <div className="max-w-3xl space-y-10">
      <div>
        <Eyebrow>Demo · sample data</Eyebrow>
        <h1 className="mt-2 font-display text-5xl tracking-tight text-stone-900">How the demo scoring works</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-stone-500">
          Every founder gets a score out of 100, made of five parts. Each profile shows its own breakdown, so you can
          see exactly why someone ranks where they do, and disagree with it.
        </p>
      </div>

      {/* The five parts */}
      <section className={card}>
        <Eyebrow>Five parts, 100 points</Eyebrow>
        <ul className="mt-5 divide-y divide-stone-100">
          {PARTS.map((p) => (
            <li key={p.label} className="grid gap-x-6 gap-y-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[10rem_1fr]">
              <div className="flex items-baseline justify-between sm:block">
                <p className="text-sm font-medium text-stone-900">{p.label}</p>
                <p className="font-display text-2xl text-accent-ink tabular-nums sm:mt-1">{p.max}</p>
              </div>
              <div className="text-[14px] leading-relaxed">
                <p className="text-stone-700">{p.what}</p>
                <p className="mt-1 text-stone-500">{p.why}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Stage points */}
      <section className={card}>
        <Eyebrow>Stage points</Eyebrow>
        <dl className="mt-5 space-y-3">
          {STAGES.map((t) => (
            <div key={t} className="grid grid-cols-[10rem_1fr_2.5rem] items-center gap-4">
              <dt className="text-sm text-stone-700">{SIGNAL_LABELS[t]}</dt>
              <span className="h-1.5 overflow-hidden rounded-full bg-stone-100" aria-hidden>
                <span
                  className="block h-full rounded-full bg-accent"
                  style={{ width: `${(STAGE_POINTS[t] / WEIGHTS.stage) * 100}%` }}
                />
              </span>
              <dd className="text-right text-sm text-stone-900 tabular-nums">{STAGE_POINTS[t]}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-[13px] leading-relaxed text-stone-500">
          Raised funding scores low on purpose. Once someone has raised, our seed window has mostly passed, so the
          action becomes &ldquo;log the round&rdquo; rather than &ldquo;meet now&rdquo;.
        </p>
      </section>

      {/* Judgement calls */}
      <section className="grid gap-6 sm:grid-cols-2">
        <div className={card}>
          <Eyebrow>Deliberately left out</Eyebrow>
          <ul className="mt-4 list-disc space-y-2 pl-4 text-[14px] leading-relaxed text-stone-700 marker:text-stone-300">
            <li>Age, gender, ethnicity, or anything standing in for them.</li>
            <li>University or school. Pedigree predicts who gets funded, not who succeeds.</li>
            <li>Follower counts and other popularity measures.</li>
          </ul>
        </div>
        <div className={card}>
          <Eyebrow>What the score is for</Eyebrow>
          <p className="mt-4 text-[14px] leading-relaxed text-stone-700">
            It decides who a partner looks at first, not who gets funded. The recommended action comes from the
            founder&apos;s stage, and a person always makes the call.
          </p>
        </div>
      </section>

      <Link
        href="/demo"
        className="inline-flex items-center gap-1.5 text-[13px] text-stone-500 transition-colors hover:text-stone-900"
      >
        <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5">
          <path d="M10 4 6 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        Back to Demo
      </Link>
    </div>
  );
}
