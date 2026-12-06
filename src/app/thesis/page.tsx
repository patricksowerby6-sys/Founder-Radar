import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow } from "@/components/Badges";
import { ASIC, industryOf } from "@/lib/companies";
import { getExitFounders } from "@/lib/exits";
import { SEGMENTS } from "@/lib/segments";
import type { SegmentKey } from "@/lib/types";

export const metadata: Metadata = { title: "Thesis · Founder Radar" };

const card = "rounded-2xl border border-stone-200/80 bg-white p-6 shadow-card";

// Thesis: the founder segments we believe in, and what real data we track for
// each today. No made-up people.
export default function ThesisPage() {
  const exitFounders = getExitFounders();
  const openNow = exitFounders.filter((f) => f.window.status === "open").length;
  const thesisCompanies = ASIC.companies.filter((c) => industryOf(c.name)).length;

  const tracking: Record<SegmentKey, { stats: { value: number | string; label: string }[]; status: string }> = {
    "repeat-founder": {
      stats: [
        { value: exitFounders.length, label: "Real founders" },
        { value: openNow, label: "Likely free now" },
      ],
      status: "Tracked with real data",
    },
    "industry-veteran": {
      stats: [{ value: thesisCompanies, label: "Possible new companies" }],
      status: "Partly tracked: companies, not yet people",
    },
    "scale-up": {
      stats: [{ value: "—", label: "Not tracked yet" }],
      status: "Not tracked: needs job-change data",
    },
  };

  return (
    <div className="space-y-12">
      <div>
        <Eyebrow>Where great founders come from</Eyebrow>
        <h1 className="mt-2 font-display text-5xl tracking-tight text-stone-900">Thesis</h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-stone-500">
          Outlier founders aren&apos;t spread evenly. Some backgrounds give people an unfair head start. These are the
          three groups we think are worth watching, why, and where we think we&apos;re wrong. Each one says honestly how
          much real data we have for it today. This intro build keeps the data deliberately small and simple.
        </p>
      </div>

      {SEGMENTS.map((seg, i) => {
        const t = tracking[seg.key];
        const columns = [
          { title: "Why it works", items: seg.why },
          { title: "What strong looks like", items: seg.signals },
          { title: "Where it breaks", items: seg.risks },
        ];

        return (
          <section key={seg.key} id={seg.key} className="scroll-mt-24 space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4 border-t border-stone-200 pt-8">
              <div className="max-w-2xl">
                <Eyebrow>
                  Segment {i + 1} · {t.status}
                </Eyebrow>
                <h2 className="mt-2 font-display text-4xl tracking-tight text-stone-900">{seg.name}</h2>
                <p className="mt-3 text-[16px] leading-relaxed text-stone-700">{seg.thesis}</p>
              </div>
              <div className="flex gap-6 text-right">
                {t.stats.map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-3xl tabular-nums">{s.value}</p>
                    <p className="text-[12px] text-stone-500">{s.label}</p>
                  </div>
                ))}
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
              {seg.key === "repeat-founder" && (
                <>
                  {" · "}
                  <Link href="/" className="text-accent-ink underline decoration-accent-line underline-offset-4">
                    See the Radar
                  </Link>
                </>
              )}
            </p>
          </section>
        );
      })}
    </div>
  );
}
