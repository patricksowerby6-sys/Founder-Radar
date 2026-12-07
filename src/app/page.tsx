import Link from "next/link";
import { FreeRange, NowStatus } from "@/components/ExitBits";
import { PageTitle, Score, a, tbl, nameLink, more } from "@/components/ui";
import { NOW_CHECKED, formatMonth, getExits } from "@/lib/exits";
import { formatDate } from "@/lib/dates";
import { RADAR_WEIGHTS, type RadarFounder, getRadarFounders } from "@/lib/radar";

const SHOW_FIRST = 10;

// Radar (home): real founders from startup sales, ranked by who to meet first.
export default function RadarPage() {
  const founders = getRadarFounders();
  const freeNow = founders.filter((f) => f.window.status === "open").length;
  const checked = founders.filter((f) => f.now).length;
  const started = founders.filter((f) => f.now?.status === "started").length;

  return (
    <div>
      <PageTitle title="Radar">
        {founders.length} founders from {getExits().length} Australian startup sales (2021–25), ranked by who to meet
        first. {freeNow} are likely free to start again now. {checked} checked by hand on {formatDate(NOW_CHECKED)}: {started} have already started new
        companies.
      </PageTitle>

      <FounderTable founders={founders.slice(0, SHOW_FIRST)} />
      <details className="mt-2">
        <summary className={more}>
          Show all {founders.length}
        </summary>
        <FounderTable founders={founders.slice(SHOW_FIRST)} />
      </details>

      <p className="mt-8 text-xs leading-relaxed text-gray-500">
        Score out of 100: timing {RADAR_WEIGHTS.timing}, low-profile sale {RADAR_WEIGHTS.quiet}, left the buyer{" "}
        {RADAR_WEIGHTS.stay}, track record {RADAR_WEIGHTS.record}. Equal scores share a rank. Free dates are estimates. Small, hand-checked
        dataset.{" "}
        <Link href="/about" className={a}>
          About
        </Link>
      </p>
    </div>
  );
}

function FounderTable({ founders }: { founders: RadarFounder[] }) {
  return (
    <table className={tbl.table}>
      <thead>
        <tr>
          <th className={`${tbl.th} w-8`}>#</th>
          <th className={tbl.th}>Founder</th>
          <th className={`${tbl.th} hidden sm:table-cell`}>Sold</th>
          <th className={`${tbl.th} hidden md:table-cell`}>Likely free</th>
          <th className={tbl.th}>Now</th>
          <th className={`${tbl.th} hidden lg:table-cell`}>Next step</th>
          <th className={`${tbl.th} text-right`}>Score</th>
        </tr>
      </thead>
      <tbody>
        {founders.map((f) => (
          <tr key={`${f.exit.id}-${f.id}`} className="hover:bg-blue-50/40">
            <td className={`${tbl.td} whitespace-nowrap text-gray-400 tabular-nums`}>
              {f.tied ? "=" : ""}
              {f.rank}
            </td>
            <td className={tbl.td}>
              <Link href={`/exits/${f.exit.id}/${f.id}`} className={nameLink}>
                {f.name}
              </Link>
              <span className="block text-xs text-gray-500 sm:hidden">
                {f.exit.company} → {f.exit.acquirer}
              </span>
            </td>
            <td className={`${tbl.td} hidden text-gray-600 sm:table-cell`}>
              {f.exit.company} → {f.exit.acquirer}, {formatMonth(f.exit.announced)}
            </td>
            <td className={`${tbl.td} hidden text-gray-600 md:table-cell`}>
              <FreeRange window={f.window} />
            </td>
            <td className={tbl.td}>
              <NowStatus now={f.now} />
            </td>
            <td className={`${tbl.td} hidden text-gray-600 lg:table-cell`}>{f.action.label}</td>
            <td className={`${tbl.td} text-right`}>
              <Score score={f.score} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
