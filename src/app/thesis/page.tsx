import type { Metadata } from "next";
import Link from "next/link";
import { ActionBadge, Avatar, Eyebrow, ScoreRing } from "@/components/Badges";
import { getFounders } from "@/lib/scoring";
import { getExitFounders, getExits } from "@/lib/exits";
import { SEGMENTS } from "@/lib/segments";

export const metadata: Metadata = { title: "Thesis · Founder Radar" };

const card = "rounded-2xl border border-stone-200/80 bg-white p-6 shadow-card";

// Thesis: the founder segments we watch, why we think they work, and who we're
// tracking in each.
export default function ThesisPage() {
  const founders = getFounders();
  const exitFounders = getExitFounders();
  const openNow = exitFounders.filter((f) => f.window.status === "open").length;

  return (
    <div className="space-y-12">
      <div>
        <Eyebrow>Where great founders come from</Eyebrow>
        <h1 className="mt-2 font-display text-5xl tracking-tight text-stone-900">Thesis</h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-stone-500">
          Outlier founders aren&apos;t spread evenly. Some backgrounds give people an unfair head start. These are the
          segments we watch, why we think they work, and where we think they break. They&apos;re hypotheses to test,
          not settled truths.
        </p>
      </div>

      {SEGMENTS.map((seg, i) => {
        const inSegment = founders.filter((f) => f.segment === seg.key);
        const isRepeat = seg.key === "repeat-founder";
        const tracked = isRepeat ? exitFounders.length : inSegment.length;
        const actNow = isRepeat
          ? openNow
          : inSegment.filter((f) => f.action.key === "priority" || f.action.key === "coffee").length;
        const columns = [
          { title: "Why it works", items: seg.why },
          { title: "What strong looks like", items: seg.signals },
          { title: "Where it breaks", items: seg.risks },
        ];

        return (
          <section key={seg.key} id={seg.key} className="scroll-mt-24 space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4 border-t border-stone-200 pt-8">
              <div className="max-w-2xl">
                <Eyebrow>Segment {i + 1}</Eyebrow>
                <h2 className="mt-2 font-display text-4xl tracking-tight text-stone-900">{seg.name}</h2>
                <p className="mt-3 text-[16px] leading-relaxed text-stone-700">{seg.thesis}</p>
              </div>
              <div className="flex gap-6 text-right">
                <div>
                  <p className="font-display text-3xl tabular-nums">{tracked}</p>
                  <p className="text-[12px] text-stone-500">Tracked</p>
                </div>
                <div>
                  <p className="font-display text-3xl tabular-nums">{actNow}</p>
                  <p className="text-[12px] text-stone-500">{isRepeat ? "Likely free now" : "Act this week"}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {columns.map((col) => (
                <div key={col.title} className={card}>
                  <Eyebrow>{col.title}</Eyebrow>
                  <ul className="mt-4 list-disc space-y-2.5 pl-4 text-[14px] leading-relaxed text-stone-700 marker:text-stone-300">
                    {col.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="rounded-xl bg-accent-soft/60 px-5 py-3.5 text-[14px] leading-relaxed text-stone-700">
              <span className="font-medium text-accent-ink">How we spot them: </span>
              {seg.howWeSpot}
              {seg.source && (
                <>
                  {" "}
                  <Link href={seg.source.href} className="text-accent-ink underline decoration-accent-line underline-offset-4">
                    {seg.source.label}
                  </Link>
                </>
              )}
            </p>

            {inSegment.length === 0 && seg.key === "repeat-founder" && (
              <Link
                href="/"
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200/80 bg-white px-6 py-5 shadow-card transition-colors hover:bg-stone-50/80"
              >
                <span className="text-[14px] text-stone-700">
                  <span className="font-medium text-stone-900">{exitFounders.length} real founders</span> from{" "}
                  {getExits().length} startup sales, <span className="font-medium text-stone-900">{openNow} likely free now</span>.
                </span>
                <span className="text-[13px] text-accent-ink">Ranked on the Radar →</span>
              </Link>
            )}

            {inSegment.length > 0 && (
            <p className="text-[12px] text-stone-500">
              Sample founders, to show how this segment would be tracked.{" "}
              <Link href="/demo" className="underline decoration-stone-300 underline-offset-4">
                See the demo
              </Link>
            </p>
            )}
            {inSegment.length > 0 && (
            <ol className="divide-y divide-stone-100 overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-card">
              {inSegment.map((f) => (
                <li key={f.id}>
                  <Link
                    href={`/founder/${f.id}`}
                    className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-stone-50/80"
                  >
                    <Avatar name={f.name} size="sm" />
                    <div className="min-w-0 flex-1">
                      <span className="text-[14px] font-medium text-stone-900">{f.name}</span>
                      <span className="ml-2 text-[13px] text-stone-500">
                        ex-{f.formerCompany} · {f.tenureYears} yrs
                      </span>
                    </div>
                    <div className="hidden shrink-0 sm:block">
                      <ActionBadge action={f.action.key} label={f.action.short} />
                    </div>
                    <ScoreRing score={f.score} />
                  </Link>
                </li>
              ))}
            </ol>
            )}
          </section>
        );
      })}
    </div>
  );
}
