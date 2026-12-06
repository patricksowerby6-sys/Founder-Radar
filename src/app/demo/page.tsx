import type { Metadata } from "next";
import Link from "next/link";
import { ACTION_ORDER, ActionBadge, Avatar, Eyebrow, ScoreRing, SegmentTag } from "@/components/Badges";
import { AS_OF, SIGNAL_LABELS, formatDate, getFounders, relativeDate } from "@/lib/scoring";

export const metadata: Metadata = { title: "Demo · Founder Radar" };

// Demo: the original signal-based Radar on sample founders. It shows how the
// ranking would work with live job-change signals, which we don't scrape.
export default function DemoPage() {
  const founders = getFounders();
  const actNow = founders.filter((f) => f.action.key === "priority" || f.action.key === "coffee").length;
  const warm = founders.filter((f) => f.warmPath).length;

  // One example of each action, in urgency order, for the legend.
  const legend = ACTION_ORDER.map((key) => founders.find((f) => f.action.key === key)?.action).filter(
    (a) => a !== undefined,
  );

  const stats = [
    { label: "Founders tracked", value: founders.length },
    { label: "Act this week", value: actNow },
    { label: "With a warm path", value: warm },
  ];

  return (
    <div className="space-y-10">
      {/* Title */}
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>As of {formatDate(AS_OF)}</Eyebrow>
          <h1 className="mt-2 font-display text-5xl tracking-tight text-stone-900">Demo: signal Radar</h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-stone-500">
            <span className="font-medium text-stone-700">Sample data.</span> These people and signals are made up. This
            shows how the Radar would rank founders if we had live signals like job changes, domains and hiring. The
            real sources for those mostly need scraping, which we don&apos;t do.
          </p>
        </div>
        <Link
          href="/scoring"
          className="text-[13px] text-stone-500 underline decoration-stone-300 underline-offset-4 transition-colors hover:text-stone-900"
        >
          How scoring works
        </Link>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 divide-x divide-stone-200/70 rounded-2xl border border-stone-200/80 bg-white shadow-card">
        {stats.map((s) => (
          <div key={s.label} className="px-6 py-5">
            <p className="font-display text-4xl tabular-nums">{s.value}</p>
            <p className="mt-1 text-[13px] text-stone-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Feed */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Eyebrow>Priority feed</Eyebrow>
          <div className="flex flex-wrap gap-1.5">
            {legend.map((a) => (
              <ActionBadge key={a.key} action={a.key} label={a.label} />
            ))}
          </div>
        </div>

        <ol className="divide-y divide-stone-100 overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-card">
          {founders.map((f, i) => (
            <li key={f.id}>
              <Link
                href={`/founder/${f.id}`}
                className="group flex items-center gap-5 px-6 py-5 transition-colors hover:bg-stone-50/80"
              >
                <span className="hidden w-5 text-right text-xs text-stone-300 tabular-nums sm:block">{i + 1}</span>
                <Avatar name={f.name} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-[15px] font-medium text-stone-900">{f.name}</span>
                    <span className="text-[13px] text-stone-500">
                      ex-{f.formerCompany} · {f.role}
                    </span>
                    <SegmentTag segment={f.segment} />
                  </div>
                  <p className="mt-1 truncate text-[13px] text-stone-600">
                    <span className="text-stone-400">{SIGNAL_LABELS[f.latestSignal.type]} · </span>
                    {f.latestSignal.detail}
                    <span className="text-stone-400"> · {relativeDate(f.latestSignal.date)}</span>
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
    </div>
  );
}
