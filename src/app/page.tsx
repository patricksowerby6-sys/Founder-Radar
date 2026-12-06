import Link from "next/link";
import { ActionBadge, Avatar, Eyebrow, ScoreRing } from "@/components/Badges";
import { ExitTier, FreeRange } from "@/components/ExitBits";
import { formatMonth } from "@/lib/exits";
import { RADAR_WEIGHTS, getRadarFounders } from "@/lib/radar";
import { AS_OF, formatDate } from "@/lib/scoring";

// The whole app in four steps, so each page's job is clear.
const FLOW = [
  {
    title: "Decide who to look for",
    body: "Three kinds of people we think make great founders. This Radar covers repeat founders, using real data.",
    links: [{ href: "/thesis", label: "Thesis" }],
  },
  {
    title: "Find them",
    body: "Australian startup sales from 2021 to 2025, from public news, with an estimate of when each founder is free.",
    links: [{ href: "/exits", label: "Exit Radar" }],
  },
  {
    title: "Rank who to call first",
    body: "This page. Every real founder, scored on facts from the coverage, with the reasons shown.",
    links: [],
  },
  {
    title: "Check if they've started",
    body: "A new company is the clearest sign. New ASIC registrations are the place to look.",
    links: [{ href: "/companies", label: "New companies" }],
  },
];

const PARTS = [
  {
    label: "Timing",
    max: RADAR_WEIGHTS.timing,
    what: "Full points inside the likely-free window. Fewer the further away it is, or the longer it's passed.",
  },
  {
    label: "Under the radar",
    max: RADAR_WEIGHTS.quiet,
    what: "Quiet exits score higher, because fewer funds are watching.",
  },
  {
    label: "After the deal",
    max: RADAR_WEIGHTS.stay,
    what: "Higher if coverage says they left, lower if it says they stayed on.",
  },
  {
    label: "Track record",
    max: RADAR_WEIGHTS.record,
    what: "A trade sale beats a merger or acqui-hire, plus 5 for a disclosed price of $10M or more.",
  },
];

// Radar (home): real founders from Exit Radar, ranked by who to talk to first.
export default function RadarPage() {
  const founders = getRadarFounders();
  const openNow = founders.filter((f) => f.window.status === "open").length;
  const soon = founders.filter((f) => f.action.key === "coffee").length;
  const quiet = founders.filter((f) => f.exit.tier === "Quiet").length;

  const stats = [
    { label: "Real founders ranked", value: founders.length },
    { label: "Likely free now", value: openNow },
    { label: "Free within six months", value: soon },
    { label: "From quiet exits", value: quiet },
  ];

  return (
    <div className="space-y-10">
      <div>
        <Eyebrow>Estimates as of {formatDate(AS_OF)}</Eyebrow>
        <h1 className="mt-2 font-display text-5xl tracking-tight text-stone-900">Radar</h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-stone-500">
          Real founders who sold an Australian startup between 2021 and 2025, ranked by who to talk to first. Every
          score uses only facts from public news and an estimate of when they&apos;re free. Nothing about them is made
          up.
        </p>
      </div>

      <section className="rounded-2xl border border-accent-line/70 bg-accent-soft/60 p-6">
        <Eyebrow>How it fits together</Eyebrow>
        <ol className="mt-4 grid gap-5 text-[14px] leading-relaxed text-stone-700 md:grid-cols-4">
          {FLOW.map((step, i) => (
            <li key={step.title}>
              <p className="font-medium text-stone-900">
                <span className="mr-1.5 text-accent-ink tabular-nums">{i + 1}.</span>
                {step.title}
              </p>
              <p className="mt-1">{step.body}</p>
              {step.links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="mt-1.5 inline-block text-accent-ink underline decoration-accent-line underline-offset-4 hover:decoration-accent"
                >
                  {l.label}
                </Link>
              ))}
            </li>
          ))}
        </ol>
      </section>

      <div className="grid grid-cols-2 divide-stone-200/70 rounded-2xl border border-stone-200/80 bg-white shadow-card sm:grid-cols-4 sm:divide-x">
        {stats.map((s) => (
          <div key={s.label} className="px-6 py-5">
            <p className="font-display text-4xl tabular-nums">{s.value}</p>
            <p className="mt-1 text-[13px] text-stone-500">{s.label}</p>
          </div>
        ))}
      </div>

      <section>
        <Eyebrow>Priority list</Eyebrow>
        <ol className="mt-4 divide-y divide-stone-100 overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-card">
          {founders.map((f, i) => (
            <li key={`${f.exit.id}-${f.id}`}>
              <Link
                href={`/exits/${f.exit.id}/${f.id}`}
                className="group flex items-center gap-5 px-6 py-5 transition-colors hover:bg-stone-50/80"
              >
                <span className="hidden w-5 text-right text-xs text-stone-300 tabular-nums sm:block">{i + 1}</span>
                <Avatar name={f.name} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-[15px] font-medium text-stone-900">{f.name}</span>
                    <span className="text-[13px] text-stone-500">
                      {f.exit.company} → {f.exit.acquirer}, {formatMonth(f.exit.announced)}
                    </span>
                    <ExitTier tier={f.exit.tier} />
                  </div>
                  <p className="mt-1 text-[13px] text-stone-600">
                    <span className="text-stone-400">Likely free: </span>
                    <FreeRange window={f.window} />
                  </p>
                </div>
                <div className="hidden shrink-0 md:block">
                  <ActionBadge action={f.action.key} label={f.action.label} />
                </div>
                <ScoreRing score={f.score} />
                <svg
                  aria-hidden
                  viewBox="0 0 16 16"
                  className="h-4 w-4 shrink-0 text-stone-300 transition-transform group-hover:translate-x-0.5 group-hover:text-stone-500"
                >
                  <path d="M6 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-card">
        <Eyebrow>How the score works</Eyebrow>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PARTS.map((p) => (
            <div key={p.label}>
              <p className="text-[14px] font-medium text-stone-900">
                {p.label} <span className="font-normal text-stone-400">· up to {p.max}</span>
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-stone-600">{p.what}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-[13px] leading-relaxed text-stone-500">
          What it leaves out on purpose: age, gender, schooling, and anything not in the public coverage. It decides who
          to look at first, not who to back. Want to see how live signals like hiring would be scored?{" "}
          <Link href="/demo" className="text-accent-ink underline decoration-accent-line underline-offset-4">
            See the demo
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
