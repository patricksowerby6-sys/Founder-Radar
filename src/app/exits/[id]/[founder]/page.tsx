import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionBadge, Avatar, Eyebrow, ScoreRing } from "@/components/Badges";
import { ExitTier, FreeRange } from "@/components/ExitBits";
import { NotesField, StageSelect } from "@/components/FounderControls";
import { DEFAULT_STAY_MONTHS, formatMonth } from "@/lib/exits";
import { getRadarFounder, getRadarFounders } from "@/lib/radar";

export function generateStaticParams() {
  return getRadarFounders().map((f) => ({ id: f.exit.id, founder: f.id }));
}

export async function generateMetadata({ params }: PageProps<"/exits/[id]/[founder]">) {
  const { id, founder } = await params;
  const f = getRadarFounder(id, founder);
  return { title: f ? `${f.name} · Founder Radar` : "Not found" };
}

const card = "rounded-2xl border border-stone-200/80 bg-white p-6 shadow-card";
const link = "text-accent-ink underline decoration-accent-line underline-offset-4 hover:decoration-accent";

export default function RadarFounderPage({ params }: PageProps<"/exits/[id]/[founder]">) {
  return (
    <div className="space-y-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-[13px] text-stone-500 transition-colors hover:text-stone-900"
      >
        <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5">
          <path d="M10 4 6 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        Radar
      </Link>
      <Suspense fallback={<div className={`${card} h-96 animate-pulse`} aria-hidden />}>
        <FounderDetail params={params} />
      </Suspense>
    </div>
  );
}

async function FounderDetail({ params }: { params: Promise<{ id: string; founder: string }> }) {
  const { id, founder } = await params;
  const f = getRadarFounder(id, founder);
  if (!f) notFound();
  const e = f.exit;

  const watch = [
    {
      title: "A new company",
      body: "The clearest sign they've started again. ASIC's free list doesn't name directors, so check new registrations for names that fit their space.",
      href: "/companies",
      label: "New companies",
    },
    {
      title: `Leaving ${e.acquirer}`,
      body: "News or a public post that they've moved on from the buyer.",
    },
    {
      title: "Early hires or a co-founder",
      body: "Former teammates joining them is a strong sign it's real.",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <Avatar name={f.name} size="lg" />
          <div>
            <h1 className="font-display text-5xl tracking-tight text-stone-900">{f.name}</h1>
            <p className="mt-1.5 flex flex-wrap items-center gap-2 text-[15px] text-stone-500">
              Co-founder of{" "}
              <Link href={`/exits/${e.id}`} className={link}>
                {e.company}
              </Link>
              , sold to {e.acquirer} in {formatMonth(e.announced)}
              <ExitTier tier={e.tier} />
            </p>
          </div>
        </div>
        <ScoreRing score={f.score} size="lg" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className={card}>
            <Eyebrow>Next step</Eyebrow>
            <div className="mt-3">
              <ActionBadge action={f.action.key} label={f.action.label} />
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-stone-700">{f.action.why}</p>
          </section>

          <section className={card}>
            <Eyebrow>Why {f.score}</Eyebrow>
            <ul className="mt-4 space-y-4">
              {f.breakdown.map((p) => (
                <li key={p.key}>
                  <div className="flex items-baseline justify-between text-[14px]">
                    <span className="font-medium text-stone-900">{p.label}</span>
                    <span className="text-stone-500 tabular-nums">
                      {p.points} / {p.max}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-stone-100">
                    <div className="h-full rounded-full bg-accent" style={{ width: `${(p.points / p.max) * 100}%` }} />
                  </div>
                  <p className="mt-1.5 text-[13px] text-stone-500">{p.reason}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className={card}>
            <Eyebrow>Your notes</Eyebrow>
            <div className="mt-3">
              <NotesField id={`${e.id}/${f.id}`} />
            </div>
          </section>

          <section className={card}>
            <Eyebrow>What to watch for</Eyebrow>
            <ul className="mt-4 space-y-4">
              {watch.map((w) => (
                <li key={w.title} className="text-[14px] leading-relaxed">
                  <p className="font-medium text-stone-900">{w.title}</p>
                  <p className="text-stone-600">
                    {w.body}{" "}
                    {w.href && (
                      <Link href={w.href} className={link}>
                        {w.label}
                      </Link>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-6">
          <section className={card}>
            <Eyebrow>Pipeline stage</Eyebrow>
            <div className="mt-3">
              <StageSelect id={`${e.id}/${f.id}`} defaultStage="watching" />
            </div>
          </section>

          <section className={card}>
            <Eyebrow>Likely free</Eyebrow>
            <p className="mt-3 text-[16px]">
              <FreeRange window={f.window} />
            </p>
            <p className="mt-2 text-[12px] leading-relaxed text-stone-500">
              {f.window.basis === "left"
                ? "Coverage says they left at the deal."
                : `An estimate. No earn-out was stated, so we assume founders stay ${DEFAULT_STAY_MONTHS.early}–${DEFAULT_STAY_MONTHS.late} months.`}
            </p>
            {f.note && <p className="mt-3 text-[13px] text-stone-700">{f.note}</p>}
          </section>

          <section className={card}>
            <Eyebrow>Sources</Eyebrow>
            <ul className="mt-3 space-y-2.5 text-[13px]">
              {e.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className={link}>
                    {s.title}
                  </a>
                  <p className="text-[12px] text-stone-500">{s.publisher}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-dashed border-stone-300 p-6 text-[13px] leading-relaxed text-stone-500">
            Facts only, from public coverage that names this person. No contact details or social profiles are stored.
          </section>
        </aside>
      </div>
    </div>
  );
}
