import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle, a } from "@/components/ui";
import { ASIC, industryOf } from "@/lib/companies";
import { getExitFounders } from "@/lib/exits";
import { SEGMENTS } from "@/lib/segments";
import type { SegmentKey } from "@/lib/types";

export const metadata: Metadata = { title: "Thesis · Founder Radar" };

// Thesis: three groups we think make great founders, and how much real data we
// have on each today.
export default function ThesisPage() {
  const founders = getExitFounders();
  const free = founders.filter((f) => f.window.status === "open").length;
  const companies = ASIC.companies.filter((c) => industryOf(c.name)).length;

  const status: Record<SegmentKey, React.ReactNode> = {
    "repeat-founder": (
      <>
        Tracked: {founders.length} founders, {free} likely free now.{" "}
        <Link href="/" className={a}>
          Radar
        </Link>
      </>
    ),
    "industry-veteran": (
      <>
        Partly tracked: {companies} possible new companies, not yet linked to people.{" "}
        <Link href="/companies" className={a}>
          New companies
        </Link>
      </>
    ),
    "scale-up": "Not tracked: needs job-change data from LinkedIn, which this doesn't scrape.",
  };

  return (
    <div>
      <PageTitle title="Thesis">Three groups we think make great founders, and how much real data we have on each.</PageTitle>

      <ol className="max-w-2xl space-y-8">
        {SEGMENTS.map((seg, i) => (
          <li key={seg.key} id={seg.key} className="scroll-mt-6">
            <h2 className="font-semibold">
              {i + 1}. {seg.name}
            </h2>
            <p className="mt-1 text-stone-700">{seg.thesis}</p>
            <p className="mt-1 text-stone-500">{status[seg.key]}</p>
            <details className="mt-2">
              <summary className="cursor-pointer text-stone-500 hover:text-stone-900">Why, and where it breaks</summary>
              <div className="mt-2 grid gap-4 text-stone-600 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-stone-500">Why it works</p>
                  <ul className="mt-1 list-disc space-y-1 pl-4">
                    {seg.why.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs text-stone-500">Where it breaks</p>
                  <ul className="mt-1 list-disc space-y-1 pl-4">
                    {seg.risks.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </div>
  );
}
