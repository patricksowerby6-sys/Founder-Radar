import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FreeRange } from "@/components/ExitBits";
import { NotesField, StageSelect } from "@/components/FounderControls";
import { H2, PageTitle, Score, a, tbl } from "@/components/ui";
import { formatMonth } from "@/lib/exits";
import { getRadarFounder, getRadarFounders } from "@/lib/radar";

export function generateStaticParams() {
  return getRadarFounders().map((f) => ({ id: f.exit.id, founder: f.id }));
}

export async function generateMetadata({ params }: PageProps<"/exits/[id]/[founder]">) {
  const { id, founder } = await params;
  const f = getRadarFounder(id, founder);
  return { title: f ? `${f.name} · Founder Radar` : "Not found" };
}

export default function RadarFounderPage({ params }: PageProps<"/exits/[id]/[founder]">) {
  return (
    <div>
      <Link href="/" className="text-stone-500 hover:text-stone-900">
        ← Radar
      </Link>
      <Suspense fallback={null}>
        <FounderDetail params={params} />
      </Suspense>
    </div>
  );
}

async function FounderDetail({ params }: { params: Promise<{ id: string; founder: string }> }) {
  const { id, founder } = await params;
  const f = getRadarFounder(id, founder);
  if (!f) notFound();
  const e = f.exit;
  const key = `${e.id}/${f.id}`;

  return (
    <div className="mt-4 space-y-8">
      <PageTitle title={f.name}>
        Co-founder of{" "}
        <Link href={`/exits/${e.id}`} className={a}>
          {e.company}
        </Link>
        , sold to {e.acquirer} in {formatMonth(e.announced)}.{f.note ? ` ${f.note}` : ""}
      </PageTitle>

      <dl className="grid max-w-2xl grid-cols-[8rem_1fr] gap-y-1.5">
        <dt className="text-stone-500">Score</dt>
        <dd>
          <Score score={f.score} /> / 100
        </dd>
        <dt className="text-stone-500">Next step</dt>
        <dd>
          {f.action.label}. <span className="text-stone-500">{f.action.why}</span>
        </dd>
        <dt className="text-stone-500">Likely free</dt>
        <dd>
          <FreeRange window={f.window} />
        </dd>
      </dl>

      <section>
        <H2>Why {f.score}</H2>
        <table className={`${tbl.table} max-w-2xl`}>
          <tbody>
            {f.breakdown.map((p) => (
              <tr key={p.key}>
                <td className={`${tbl.td} whitespace-nowrap`}>{p.label}</td>
                <td className={`${tbl.td} whitespace-nowrap text-right tabular-nums`}>
                  {p.points}
                  <span className="text-stone-400">/{p.max}</span>
                </td>
                <td className={`${tbl.td} text-stone-500`}>{p.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="grid max-w-2xl gap-6 sm:grid-cols-[12rem_1fr]">
        <div>
          <H2>Stage</H2>
          <StageSelect id={key} defaultStage="watching" />
        </div>
        <div>
          <H2>Notes</H2>
          <NotesField id={key} />
        </div>
      </section>

      <section>
        <H2>Sources</H2>
        <ul className="space-y-1">
          {e.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className={a}>
                {s.title}
              </a>
              <span className="text-stone-400"> · {s.publisher}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-stone-500">
          Watch for a new company, news they&apos;ve left {e.acquirer}, or early hires. Facts only from public coverage;
          no contact details stored.
        </p>
      </section>
    </div>
  );
}
