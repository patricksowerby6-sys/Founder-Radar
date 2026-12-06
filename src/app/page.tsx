import Link from "next/link";
import { FreeRange } from "@/components/ExitBits";
import { PageTitle, Score, a, tbl } from "@/components/ui";
import { formatMonth, getExits } from "@/lib/exits";
import { RADAR_WEIGHTS, type RadarFounder, getRadarFounders } from "@/lib/radar";

const SHOW_FIRST = 10;

// Radar (home): real founders from startup sales, ranked by who to meet first.
export default function RadarPage() {
  const founders = getRadarFounders();
  const freeNow = founders.filter((f) => f.window.status === "open").length;

  return (
    <div>
      <PageTitle title="Radar">
        {founders.length} founders from {getExits().length} Australian startup sales (2021–25), ranked by who to meet
        first. {freeNow} are likely free to start again now.
      </PageTitle>

      <FounderTable founders={founders.slice(0, SHOW_FIRST)} start={1} />
      <details className="mt-2">
        <summary className="cursor-pointer text-stone-500 hover:text-stone-900">
          Show all {founders.length}
        </summary>
        <FounderTable founders={founders.slice(SHOW_FIRST)} start={SHOW_FIRST + 1} />
      </details>

      <p className="mt-8 text-xs leading-relaxed text-stone-500">
        Score out of 100: timing {RADAR_WEIGHTS.timing}, low-profile sale {RADAR_WEIGHTS.quiet}, left the buyer{" "}
        {RADAR_WEIGHTS.stay}, track record {RADAR_WEIGHTS.record}. Free dates are estimates. Small, hand-checked
        dataset.{" "}
        <Link href="/about" className={a}>
          About
        </Link>
      </p>
    </div>
  );
}

function FounderTable({ founders, start }: { founders: RadarFounder[]; start: number }) {
  return (
    <table className={tbl.table}>
      <thead>
        <tr>
          <th className={`${tbl.th} w-8`}>#</th>
          <th className={tbl.th}>Founder</th>
          <th className={`${tbl.th} hidden sm:table-cell`}>Sold</th>
          <th className={`${tbl.th} hidden md:table-cell`}>Likely free</th>
          <th className={`${tbl.th} hidden lg:table-cell`}>Next step</th>
          <th className={`${tbl.th} text-right`}>Score</th>
        </tr>
      </thead>
      <tbody>
        {founders.map((f, i) => (
          <tr key={`${f.exit.id}-${f.id}`} className="hover:bg-stone-50">
            <td className={`${tbl.td} text-stone-400 tabular-nums`}>{start + i}</td>
            <td className={tbl.td}>
              <Link href={`/exits/${f.exit.id}/${f.id}`} className="font-medium hover:underline">
                {f.name}
              </Link>
              <span className="block text-xs text-stone-500 sm:hidden">
                {f.exit.company} → {f.exit.acquirer}
              </span>
            </td>
            <td className={`${tbl.td} hidden text-stone-600 sm:table-cell`}>
              {f.exit.company} → {f.exit.acquirer}, {formatMonth(f.exit.announced)}
            </td>
            <td className={`${tbl.td} hidden text-stone-600 md:table-cell`}>
              <FreeRange window={f.window} />
            </td>
            <td className={`${tbl.td} hidden text-stone-600 lg:table-cell`}>{f.action.label}</td>
            <td className={`${tbl.td} text-right`}>
              <Score score={f.score} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
