import type { Metadata } from "next";
import Link from "next/link";
import { ExitTier, FreeRange } from "@/components/ExitBits";
import { H2, PageTitle, a, tbl, nameLink, more } from "@/components/ui";
import { STAY_MONTHS, type FounderRow, formatMonth, getExitFounders, getExits, quarterOf } from "@/lib/exits";
import { slugify } from "@/lib/radar";

export const metadata: Metadata = { title: "Exits · Founder Radar" };

// Exits: the startup sales behind the Radar, and when each founder is likely free.
export default function ExitsPage() {
  const exits = getExits();
  const founders = getExitFounders();

  const groups: { title: string; list: FounderRow[] }[] = [
    { title: "Likely free now", list: founders.filter((f) => f.window.status === "open") },
  ];
  const upcoming = founders
    .filter((f) => f.window.status === "upcoming")
    .sort((x, y) => x.window.early.localeCompare(y.window.early));
  for (const f of upcoming) {
    const title = `From ${quarterOf(f.window.early)}`;
    const g = groups.find((x) => x.title === title);
    if (g) g.list.push(f);
    else groups.push({ title, list: [f] });
  }
  groups.push({ title: "Probably free already", list: founders.filter((f) => f.window.status === "free") });

  return (
    <div className="space-y-10">
      <PageTitle title="Exits">
        {exits.length} Australian startup sales, 2021–25, from public news. Founders usually stay with the buyer{" "}
        {STAY_MONTHS.unknown.early / 12}–{STAY_MONTHS.unknown.late / 12} years ({STAY_MONTHS.stayed.early / 12}–
        {STAY_MONTHS.stayed.late / 12} if the news says they stayed on), so free dates are estimates.
      </PageTitle>

      <section>
        <H2>When founders are likely free</H2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {groups
            .filter((g) => g.list.length > 0)
            .map((g) => (
              <div key={g.title} className="border border-gray-300 bg-white px-2.5 pb-2">
                <p className="-mx-2.5 mb-1 border-b border-gray-300 bg-gray-100 px-2.5 py-1.5 text-[11px] font-semibold tracking-wide text-gray-600 uppercase">
                  {g.title} · {g.list.length}
                </p>
                <NameList list={g.list.slice(0, 6)} />
                {g.list.length > 6 && (
                  <details>
                    <summary className={more}>
                      {g.list.length - 6} more
                    </summary>
                    <NameList list={g.list.slice(6)} />
                  </details>
                )}
              </div>
            ))}
        </div>
      </section>

      <section>
        <H2>All sales</H2>
        <div className="overflow-x-auto">
          <table className={`${tbl.table} min-w-[760px]`}>
            <thead>
              <tr>
                {["Company", "Buyer", "Date", "Founders", "Type", "Likely free", "Profile", "Source"].map((h) => (
                  <th key={h} className={tbl.th}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {exits.map((e) => (
                <tr key={e.id} className="hover:bg-blue-50/40">
                  <td className={tbl.td}>
                    <Link href={`/exits/${e.id}`} className={nameLink}>
                      {e.company}
                    </Link>
                  </td>
                  <td className={tbl.td}>{e.acquirer}</td>
                  <td className={`${tbl.td} whitespace-nowrap`}>{formatMonth(e.announced)}</td>
                  <td className={`${tbl.td} text-gray-600`}>{e.founders.map((f) => f.name).join(", ")}</td>
                  <td className={`${tbl.td} whitespace-nowrap capitalize`}>{e.dealType}</td>
                  <td className={tbl.td}>
                    <FreeRange window={e.window} />
                  </td>
                  <td className={tbl.td}>
                    <ExitTier tier={e.tier} />
                  </td>
                  <td className={tbl.td}>
                    <a href={e.sources[0].url} target="_blank" rel="noopener noreferrer" className={a}>
                      {e.sources[0].publisher}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-gray-500">
          High profile: over $50M or national press. Low profile: everything else, listed first.
        </p>
      </section>
    </div>
  );
}

function NameList({ list }: { list: FounderRow[] }) {
  return (
    <ul className="mt-1 space-y-0.5">
      {list.map((f) => (
        <li key={`${f.exit.id}-${f.name}`} className="truncate">
          <Link href={`/exits/${f.exit.id}/${slugify(f.name)}`} className={nameLink}>
            {f.name}
          </Link>
          <span className="text-gray-400"> · {f.exit.company}</span>
        </li>
      ))}
    </ul>
  );
}
