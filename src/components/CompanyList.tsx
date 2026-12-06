"use client";

// The filterable list on the New companies page. Runs in the browser so the
// filter buttons respond instantly; the data itself is baked in at build time.

import { useState } from "react";
import { abnLookupUrl, displayName, formatAcn, industryOf, type NewCompany } from "@/lib/companies";
import { formatDate } from "@/lib/dates";

// Special filter: tech companies whose names also name a traditional industry.
const THESIS = "thesis-match";

export function CompanyList({ companies, rules }: { companies: NewCompany[]; rules: string[] }) {
  const [rule, setRule] = useState<string | null>(null);
  const matches = (c: NewCompany, r: string) => (r === THESIS ? industryOf(c.name) !== null : c.matched.includes(r));
  const shown = rule ? companies.filter((c) => matches(c, rule)) : companies;
  const count = (r: string) => companies.filter((c) => matches(c, r)).length;

  const chip = (active: boolean) =>
    `rounded px-2 py-0.5 text-xs ${active ? "bg-stone-900 text-white" : "text-stone-600 hover:bg-stone-100"}`;

  return (
    <section>
      <div className="mb-3 flex flex-wrap gap-1" role="group" aria-label="Filter by why a company matched">
        <button type="button" className={chip(rule === null)} aria-pressed={rule === null} onClick={() => setRule(null)}>
          All {companies.length}
        </button>
        <button
          type="button"
          className={chip(rule === THESIS)}
          aria-pressed={rule === THESIS}
          onClick={() => setRule(THESIS)}
          title="Tech companies whose name also names a traditional industry"
        >
          Industry + tech {count(THESIS)}
        </button>
        {rules.map((r) => (
          <button key={r} type="button" className={chip(rule === r)} aria-pressed={rule === r} onClick={() => setRule(r)}>
            {r} {count(r)}
          </button>
        ))}
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border-b border-stone-200 py-2 pr-4 text-left text-xs font-normal text-stone-500">Company</th>
            <th className="hidden border-b border-stone-200 py-2 pr-4 text-left text-xs font-normal text-stone-500 sm:table-cell">
              Matched
            </th>
            <th className="border-b border-stone-200 py-2 pr-4 text-left text-xs font-normal text-stone-500">Registered</th>
            <th className="hidden border-b border-stone-200 py-2 text-left text-xs font-normal text-stone-500 sm:table-cell">
              ABN
            </th>
          </tr>
        </thead>
        <tbody>
          {shown.map((c) => (
            <tr key={c.acn} className="hover:bg-stone-50">
              <td className="border-b border-stone-100 py-2 pr-4" title={c.name}>
                {displayName(c.name)}
                <span className="ml-2 text-xs text-stone-400 tabular-nums">ACN {formatAcn(c.acn)}</span>
              </td>
              <td className="hidden border-b border-stone-100 py-2 pr-4 text-stone-500 sm:table-cell">
                {[industryOf(c.name), ...c.matched].filter(Boolean).join(", ")}
              </td>
              <td className="border-b border-stone-100 py-2 pr-4 whitespace-nowrap text-stone-500 tabular-nums">
                {formatDate(c.registered)}
              </td>
              <td className="hidden border-b border-stone-100 py-2 text-stone-500 sm:table-cell">
                {c.abn ? (
                  <a
                    href={abnLookupUrl(c.abn)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-stone-300 underline-offset-2 hover:decoration-stone-900"
                  >
                    Lookup
                  </a>
                ) : (
                  "None yet"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
