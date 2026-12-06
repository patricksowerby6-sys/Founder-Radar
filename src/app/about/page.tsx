import type { Metadata } from "next";
import Link from "next/link";
import { H2, PageTitle, a, tbl } from "@/components/ui";
import { getExitFounders, getExits } from "@/lib/exits";
import { GITHUB_URL, VIDEO_URL } from "@/lib/links";
import { RADAR_WEIGHTS } from "@/lib/radar";

export const metadata: Metadata = { title: "About · Founder Radar" };

// About: the application in one short page.
export default function AboutPage() {
  const deals = getExits().length;
  const founders = getExitFounders().length;

  const score = [
    ["Timing", RADAR_WEIGHTS.timing, "Highest when they're likely free now"],
    ["Low-profile sale", RADAR_WEIGHTS.quiet, "Small or undisclosed sales: fewer funds watching"],
    ["Left the buyer", RADAR_WEIGHTS.stay, "Higher if the news says they left, lower if they stayed"],
    ["Track record", RADAR_WEIGHTS.record, "Trade sale over merger or acqui-hire; +5 for a $10M+ price"],
  ] as const;

  return (
    <div className="max-w-2xl space-y-8">
      <PageTitle title="About">
        A prototype for my Side Stage Ventures Investment Engineer application. Not affiliated with Side Stage.{" "}
        {VIDEO_URL && (
          <>
            <a href={VIDEO_URL} target="_blank" rel="noopener noreferrer" className={a}>
              Video
            </a>
            {" · "}
          </>
        )}
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={a}>
          Code
        </a>
      </PageTitle>

      <section>
        <H2>The idea</H2>
        <p className="text-stone-700">
          Founders who sold a startup usually stay with the buyer for 2–3 years, then often start again. When the sale
          was small or undisclosed, few investors notice. Founder Radar finds them, estimates when they&apos;re free,
          and ranks who to meet first.
        </p>
      </section>

      <section>
        <H2>What&apos;s in it</H2>
        <ul className="list-disc space-y-1 pl-4 text-stone-700">
          <li>
            <Link href="/exits" className={a}>
              Exits
            </Link>
            : {deals} Australian startup sales, 2021–25, each linked to its source.
          </li>
          <li>
            <Link href="/" className={a}>
              Radar
            </Link>
            : the {founders} founders named in that coverage, scored and ranked.
          </li>
          <li>
            <Link href="/companies" className={a}>
              New companies
            </Link>
            : tech-sounding companies newly registered with ASIC.
          </li>
        </ul>
      </section>

      <section id="score" className="scroll-mt-6">
        <H2>How the score works</H2>
        <table className={tbl.table}>
          <tbody>
            {score.map(([label, max, what]) => (
              <tr key={label}>
                <td className={`${tbl.td} whitespace-nowrap`}>{label}</td>
                <td className={`${tbl.td} text-right tabular-nums`}>{max}</td>
                <td className={`${tbl.td} text-stone-500`}>{what}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-stone-500">Never uses age, gender or schooling. It picks who to look at first, not who to back.</p>
      </section>

      <section>
        <H2>Choices</H2>
        <ul className="list-disc space-y-1 pl-4 text-stone-700">
          <li>Small, hand-checked dataset to keep this intro build simple.</li>
          <li>Real data only. No made-up people, no LinkedIn scraping, no contact details.</li>
          <li>Estimates are labelled. No deal stated an earn-out, so free dates assume 24–36 months.</li>
          <li>No AI where it adds cost but not facts.</li>
        </ul>
      </section>

      <section>
        <H2>Next, with more time</H2>
        <ol className="list-decimal space-y-1 pl-4 text-stone-700">
          <li>Hundreds of deals, collected automatically.</li>
          <li>Real stay lengths from past founders, instead of 24–36 months.</li>
          <li>Real earn-out terms from ASX and ASIC filings.</li>
          <li>ASIC director records to spot founders registering new companies.</li>
          <li>Which LPs know each founder, for warm intros.</li>
        </ol>
      </section>
    </div>
  );
}
