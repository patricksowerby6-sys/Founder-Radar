"use client";

// The filterable list on the New companies page. Runs in the browser so the
// filter buttons respond instantly; the data itself is baked in at build time.

import { a, tbl } from "@/components/ui";
import { useState } from "react";
import { abnLookupUrl, displayName, formatAcn, industryOf, type NewCompany } from "@/lib/companies";
import { formatDate } from "@/lib/dates";

// Special filter: tech companies whose names also name a traditional industry.
const THESIS = "thesis-match";

export function CompanyList({ companies, rules }: { companies: NewCompany[]; rules: string[] }) {
  // Start on the thesis matches: the short list worth a look. "All" is one click away.
  const [rule, setRule] = useState<string | null>(THESIS);
  const matches = (c: NewCompany, r: string) => (r === THESIS ? industryOf(c.name) !== null : c.matched.includes(r));
  const shown = rule ? companies.filter((c) => matches(c, rule)) : companies;
  const count = (r: string) => companies.filter((c) => matches(c, r)).length;

  const chip = (active: boolean) =>
    `rounded-sm border px-2 py-0.5 text-xs ${active ? "border-accent bg-accent text-white" : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"}`;

  return (
    <section>
      <div className="mb-3 flex flex-wrap gap-1" role="group" aria-label="Filter by why a company matched">
        <button
          type="button"
          className={chip(rule === THESIS)}
          aria-pressed={rule === THESIS}
          onClick={() => setRule(THESIS)}
          title="Tech companies whose name also names a traditional industry"
        >
          Industry + tech {count(THESIS)}
        </button>
        <button type="button" className={chip(rule === null)} aria-pressed={rule === null} onClick={() => setRule(null)}>
          All {companies.length}
        </button>
        {rules.map((r) => (
          <button key={r} type="button" className={chip(rule === r)} aria-pressed={rule === r} onClick={() => setRule(r)}>
            {r} {count(r)}
          </button>
        ))}
      </div>

      <table className={tbl.table}>
        <thead>
          <tr>
            <th className={`${tbl.th}`}>Company</th>
            <th className={`${tbl.th} hidden sm:table-cell`}>
              Matched
            </th>
            <th className={`${tbl.th}`}>Registered</th>
            <th className={`${tbl.th} hidden sm:table-cell`}>
              ABN
            </th>
          </tr>
        </thead>
        <tbody>
          {shown.map((c) => (
            <tr key={c.acn} className="hover:bg-blue-50/40">
              <td className={`${tbl.td}`} title={c.name}>
                {displayName(c.name)}
                <span className="ml-2 text-xs text-gray-400 tabular-nums">ACN {formatAcn(c.acn)}</span>
              </td>
              <td className={`${tbl.td} text-gray-500 hidden sm:table-cell`}>
                {[industryOf(c.name), ...c.matched].filter(Boolean).join(", ")}
              </td>
              <td className={`${tbl.td} whitespace-nowrap text-gray-500 tabular-nums`}>
                {formatDate(c.registered)}
              </td>
              <td className={`${tbl.td} text-gray-500 hidden sm:table-cell`}>
                {c.abn ? (
                  <a
                    href={abnLookupUrl(c.abn)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={a}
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
