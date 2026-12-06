"use client";

// The filterable list on the New companies page. Runs in the browser so the
// filter buttons respond instantly; the data itself is baked in at build time.

import { useState } from "react";
import { abnLookupUrl, displayName, formatAcn, industryOf, type NewCompany } from "@/lib/companies";
import { formatDate } from "@/lib/scoring";

// Special filter: tech companies whose names also name a traditional industry.
const THESIS = "thesis-match";

export function CompanyList({ companies, rules }: { companies: NewCompany[]; rules: string[] }) {
  const [rule, setRule] = useState<string | null>(null);
  const matches = (c: NewCompany, r: string) => (r === THESIS ? industryOf(c.name) !== null : c.matched.includes(r));
  const shown = rule ? companies.filter((c) => matches(c, rule)) : companies;
  const count = (r: string) => companies.filter((c) => matches(c, r)).length;

  const chip = (active: boolean) =>
    `rounded-full px-3 py-1 text-[12px] font-medium ring-1 ring-inset transition-colors ${
      active
        ? "bg-accent text-white ring-accent"
        : "bg-white text-stone-600 ring-stone-200 hover:text-stone-900 hover:ring-stone-300"
    }`;

  return (
    <section>
      <div className="mb-4 flex flex-wrap gap-1.5" role="group" aria-label="Filter by why a company matched">
        <button type="button" className={chip(rule === null)} aria-pressed={rule === null} onClick={() => setRule(null)}>
          All <span className="tabular-nums opacity-70">{companies.length}</span>
        </button>
        <button
          type="button"
          className={chip(rule === THESIS)}
          aria-pressed={rule === THESIS}
          onClick={() => setRule(THESIS)}
          title="Tech companies whose name also names a traditional industry: possible industry veterans using AI"
        >
          ★ Thesis match <span className="tabular-nums opacity-70">{count(THESIS)}</span>
        </button>
        <span className="mx-1 w-px self-stretch bg-stone-200" aria-hidden />
        {rules.map((r) => (
          <button key={r} type="button" className={chip(rule === r)} aria-pressed={rule === r} onClick={() => setRule(r)}>
            {r} <span className="tabular-nums opacity-70">{count(r)}</span>
          </button>
        ))}
      </div>

      <ul className="divide-y divide-stone-100 overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-card">
        {shown.map((c) => (
          <li key={c.acn} className="flex flex-wrap items-center gap-x-5 gap-y-2 px-6 py-4">
            <div className="min-w-0 flex-1 basis-64">
              <p className="truncate text-[15px] font-medium text-stone-900" title={c.name}>
                {displayName(c.name)}
              </p>
              <p className="mt-0.5 text-[12px] text-stone-400 tabular-nums">
                ACN {formatAcn(c.acn)}
                {c.type === "Public" && " · Public company"}
              </p>
            </div>
            <div className="flex flex-wrap gap-1">
              {industryOf(c.name) && (
                <span className="rounded-md bg-accent-soft px-1.5 py-0.5 text-[11px] font-medium text-accent-ink">
                  ★ {industryOf(c.name)}
                </span>
              )}
              {c.matched.map((m) => (
                <span key={m} className="rounded-md bg-stone-100 px-1.5 py-0.5 text-[11px] font-medium text-stone-600">
                  {m}
                </span>
              ))}
            </div>
            <p className="w-24 text-right text-[13px] text-stone-500 tabular-nums">{formatDate(c.registered)}</p>
            <div className="w-28 text-right text-[13px]">
              {c.abn ? (
                <a
                  href={abnLookupUrl(c.abn)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-ink underline decoration-accent-line underline-offset-4 hover:decoration-accent"
                >
                  ABN Lookup ↗
                </a>
              ) : (
                <span className="text-stone-400">No ABN yet</span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
