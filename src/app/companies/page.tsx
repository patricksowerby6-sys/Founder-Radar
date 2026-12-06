import type { Metadata } from "next";
import { Eyebrow } from "@/components/Badges";
import { CompanyList } from "@/components/CompanyList";
import { ASIC, industryOf } from "@/lib/companies";
import { formatDate } from "@/lib/scoring";

export const metadata: Metadata = { title: "New companies · Founder Radar" };

// New companies: real registrations from ASIC, filtered to tech-looking names.
export default function CompaniesPage() {
  const { companies, window, totalRegistered, rules, source } = ASIC;
  const thesisMatches = companies.filter((c) => industryOf(c.name)).length;

  const stats = [
    { label: "New companies registered", value: totalRegistered.toLocaleString("en-AU") },
    { label: "Look like tech startups", value: companies.length },
    { label: "Match our industry-veteran thesis", value: thesisMatches },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>
            Registered {formatDate(window.from)} – {formatDate(window.to)}
          </Eyebrow>
          <h1 className="mt-2 font-display text-5xl tracking-tight text-stone-900">New companies</h1>
          <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-stone-500">
            Every Australian company registered in the last {window.days} days whose name suggests tech. A new company
            is often the first public sign that someone has started something.
          </p>
        </div>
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

      {/* Where this comes from, and what it can't tell us */}
      <section className="rounded-2xl border border-accent-line/70 bg-accent-soft/60 p-6 text-[14px] leading-relaxed text-stone-700">
        <Eyebrow>About this data</Eyebrow>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <p>
            <span className="font-medium text-stone-900">Real data. </span>
            From the{" "}
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-ink underline decoration-accent-line underline-offset-4 hover:decoration-accent"
            >
              {source.name}
            </a>
            , which ASIC publishes weekly. Licensed {source.licence}. Refreshed with{" "}
            <code className="rounded bg-white/70 px-1 py-0.5 font-mono text-[12px]">npm run import:asic</code>.
          </p>
          <p>
            <span className="font-medium text-stone-900">Companies, not people. </span>
            The free register doesn&apos;t name directors, so a company isn&apos;t linked to a founder automatically.
            Matching is by name only ({rules.join(", ")}), so expect some noise.
          </p>
        </div>
      </section>

      <CompanyList companies={companies} rules={rules} />
    </div>
  );
}
