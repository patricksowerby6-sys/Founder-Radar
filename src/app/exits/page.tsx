import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow } from "@/components/Badges";
import { ExitTier, FreeRange } from "@/components/ExitBits";
import {
  DEFAULT_STAY_MONTHS,
  HEADLINE_DEAL_M,
  type FounderRow,
  formatMonth,
  getExitFounders,
  getExits,
  quarterOf,
} from "@/lib/exits";
import { slugify } from "@/lib/radar";
import { formatDate, AS_OF } from "@/lib/scoring";

export const metadata: Metadata = { title: "Exit Radar · Founder Radar" };

const card = "rounded-2xl border border-stone-200/80 bg-white p-6 shadow-card";
const link = "text-accent-ink underline decoration-accent-line underline-offset-4 hover:decoration-accent";

// Exit Radar: founders who sold a startup in 2021–2025, and when they're likely
// free to start again.
export default function ExitsPage() {
  const exits = getExits();
  const founders = getExitFounders();

  const open = founders.filter((f) => f.window.status === "open");
  const free = founders.filter((f) => f.window.status === "free");
  const upcoming = founders.filter((f) => f.window.status === "upcoming");
  const byQuarter = new Map<string, FounderRow[]>();
  for (const f of [...upcoming].sort((a, b) => a.window.early.localeCompare(b.window.early))) {
    const q = quarterOf(f.window.early);
    byQuarter.set(q, [...(byQuarter.get(q) ?? []), f]);
  }

  const stats = [
    { label: "Exits tracked (2021–2025)", value: exits.length },
    { label: "Founders named in coverage", value: founders.length },
    { label: "Likely free right now", value: open.length },
    { label: "Quiet exits", value: exits.filter((e) => e.tier === "Quiet").length },
  ];

  return (
    <div className="space-y-12">
      <div>
        <Eyebrow>Repeat founders, before they raise</Eyebrow>
        <h1 className="mt-2 font-display text-5xl tracking-tight text-stone-900">Exit Radar</h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-stone-500">
          People who have sold a startup often start another once they&apos;re free of the buyer. This page tracks
          Australian startup sales from 2021 to 2025 and estimates when each founder is likely free. Quiet exits come
          first: those are the founders fewer funds are watching.
        </p>
        <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-stone-500">
          This is where the{" "}
          <Link href="/thesis#repeat-founder" className={link}>
            repeat-founder
          </Link>{" "}
          part of our thesis comes from. This page shows the deals. The{" "}
          <Link href="/" className={link}>
            Radar
          </Link>{" "}
          ranks every founder named here by who to talk to first.
        </p>
      </div>

      <div className="grid grid-cols-2 divide-stone-200/70 rounded-2xl border border-stone-200/80 bg-white shadow-card sm:grid-cols-4 sm:divide-x">
        {stats.map((s) => (
          <div key={s.label} className="px-6 py-5">
            <p className="font-display text-4xl tabular-nums">{s.value}</p>
            <p className="mt-1 text-[13px] text-stone-500">{s.label}</p>
          </div>
        ))}
      </div>

      <section className="rounded-2xl border border-accent-line/70 bg-accent-soft/60 p-6 text-[14px] leading-relaxed text-stone-700">
        <Eyebrow>How this works</Eyebrow>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          <p>
            <span className="font-medium text-stone-900">Facts, with sources. </span>
            Each deal comes from public news coverage. We store the facts in our own words and link the article. Only
            people named in that coverage are listed.
          </p>
          <p>
            <span className="font-medium text-stone-900">Free dates are estimates. </span>
            If coverage states an earn-out, we use its length. None of these did, so we assume founders stay{" "}
            {DEFAULT_STAY_MONTHS.early}–{DEFAULT_STAY_MONTHS.late} months after the sale. If coverage says a founder
            left at the deal, they count as free from that date.
          </p>
          <p>
            <span className="font-medium text-stone-900">Headline or Quiet. </span>
            Headline means a deal over ${HEADLINE_DEAL_M}M or coverage by national media in our sources. Everything
            else is Quiet. Estimates as at {formatDate(AS_OF)}.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="space-y-5">
        <div>
          <Eyebrow>Timeline</Eyebrow>
          <h2 className="mt-2 font-display text-3xl tracking-tight text-stone-900">When founders are likely free</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <TimelineGroup
            title="Window open now"
            hint="Inside the estimated 2–3 year stay. The best time to reach out."
            founders={open}
            highlight
          />
          {[...byQuarter.entries()].map(([q, list]) => (
            <TimelineGroup key={q} title={`Estimated from ${q}`} hint="Earliest estimated free date" founders={list} />
          ))}
          <TimelineGroup
            title="Probably free already"
            hint="Past the estimated stay, or left at the deal. May have started again."
            founders={free}
          />
        </div>
      </section>

      {/* Table */}
      <section className="space-y-5">
        <div>
          <Eyebrow>All exits</Eyebrow>
          <h2 className="mt-2 font-display text-3xl tracking-tight text-stone-900">Quiet first</h2>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-stone-200/80 bg-white shadow-card">
          <table className="w-full min-w-[960px] text-left text-[13px]">
            <thead className="border-b border-stone-200/80 text-[11px] tracking-[0.12em] text-stone-500 uppercase">
              <tr>
                {["Company", "Acquirer", "Announced", "Founders", "Type", "Likely free (est.)", "", "Source"].map(
                  (h, i) => (
                    <th key={i} className="px-4 py-3 font-medium">
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {exits.map((e) => (
                <tr key={e.id} className="align-top hover:bg-stone-50/70">
                  <td className="px-4 py-3">
                    <Link href={`/exits/${e.id}`} className="font-medium text-stone-900 hover:text-accent-ink">
                      {e.company}
                    </Link>
                    <p className="text-[12px] text-stone-500">{e.what}</p>
                  </td>
                  <td className="px-4 py-3 text-stone-700">{e.acquirer}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-stone-700">{formatMonth(e.announced)}</td>
                  <td className="px-4 py-3 text-stone-700">{e.founders.map((f) => f.name).join(", ")}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-stone-700 capitalize">{e.dealType}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <FreeRange window={e.window} />
                  </td>
                  <td className="px-4 py-3">
                    <ExitTier tier={e.tier} />
                  </td>
                  <td className="px-4 py-3">
                    <a href={e.sources[0].url} target="_blank" rel="noopener noreferrer" className={link}>
                      {e.sources[0].publisher}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[12px] text-stone-500">
          Not a complete list: a starting set of {exits.length} deals from Startup Daily, SmartCompany, Business News
          Australia and others.
        </p>
      </section>
    </div>
  );
}

function TimelineGroup({
  title,
  hint,
  founders,
  highlight,
}: {
  title: string;
  hint: string;
  founders: FounderRow[];
  highlight?: boolean;
}) {
  if (founders.length === 0) return null;
  return (
    <div className={`${card} ${highlight ? "border-accent-line ring-1 ring-accent-line/60" : ""}`}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[15px] font-semibold text-stone-900">{title}</h3>
        <span className="font-display text-2xl tabular-nums">{founders.length}</span>
      </div>
      <p className="mt-1 text-[12px] text-stone-500">{hint}</p>
      <ul className="mt-4 space-y-2.5">
        {founders.map((f) => (
          <li key={`${f.exit.id}-${f.name}`} className="flex items-start justify-between gap-3 text-[13px]">
            <div>
              <Link href={`/exits/${f.exit.id}/${slugify(f.name)}`} className="font-medium text-stone-900 hover:text-accent-ink">
                {f.name}
              </Link>
              <Link href={`/exits/${f.exit.id}`} className="block text-[12px] text-stone-500 hover:text-accent-ink">
                {f.exit.company} → {f.exit.acquirer}
              </Link>
            </div>
            <ExitTier tier={f.exit.tier} />
          </li>
        ))}
      </ul>
    </div>
  );
}
