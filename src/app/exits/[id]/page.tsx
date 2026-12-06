import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Eyebrow } from "@/components/Badges";
import { ExitTier, FreeRange } from "@/components/ExitBits";
import { slugify } from "@/lib/radar";
import { DEFAULT_STAY_MONTHS, formatMonth, freeWindow, getExit, getExits } from "@/lib/exits";

export function generateStaticParams() {
  return getExits().map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: PageProps<"/exits/[id]">) {
  const { id } = await params;
  const e = getExit(id);
  return { title: e ? `${e.company} · Exit Radar` : "Not found" };
}

const card = "rounded-2xl border border-stone-200/80 bg-white p-6 shadow-card";
const link = "text-accent-ink underline decoration-accent-line underline-offset-4 hover:decoration-accent";

export default function ExitPage({ params }: PageProps<"/exits/[id]">) {
  return (
    <div className="space-y-10">
      <Link
        href="/exits"
        className="inline-flex items-center gap-1.5 text-[13px] text-stone-500 transition-colors hover:text-stone-900"
      >
        <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5">
          <path d="M10 4 6 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        Exit Radar
      </Link>
      <Suspense fallback={<div className={`${card} h-96 animate-pulse`} aria-hidden />}>
        <ExitDetail params={params} />
      </Suspense>
    </div>
  );
}

async function ExitDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const e = getExit(id);
  if (!e) notFound();

  const facts = [
    { label: "Acquirer", value: e.acquirer },
    { label: "Announced", value: formatMonth(e.announced) },
    { label: "Deal size", value: e.dealSize?.text ?? "Not disclosed" },
    { label: "Deal type", value: e.dealType },
    { label: "Earn-out or retention", value: e.earnOut.months ? `${e.earnOut.months} months` : "Not stated in coverage" },
    { label: "Based in", value: e.city },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>{e.what}</Eyebrow>
          <h1 className="mt-2 font-display text-5xl tracking-tight text-stone-900">{e.company}</h1>
          <p className="mt-2 text-[15px] text-stone-500">
            Sold to {e.acquirer} · {formatMonth(e.announced)}
          </p>
        </div>
        <div className="text-right">
          <ExitTier tier={e.tier} />
          <p className="mt-1.5 text-[12px] text-stone-500">{e.tierReason}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className={card}>
            <Eyebrow>Founders named in coverage</Eyebrow>
            <ul className="mt-4 divide-y divide-stone-100">
              {e.founders.map((f) => (
                <li key={f.name} className="flex flex-wrap items-start justify-between gap-3 py-3">
                  <div>
                    <Link href={`/exits/${e.id}/${slugify(f.name)}`} className="font-medium text-stone-900 hover:text-accent-ink">
                      {f.name}
                    </Link>
                    {f.note && <p className="text-[13px] text-stone-500">{f.note}</p>}
                  </div>
                  <div className="text-right text-[13px]">
                    <p className="text-[11px] tracking-[0.12em] text-stone-400 uppercase">Likely free</p>
                    <FreeRange window={freeWindow(e, f)} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12px] leading-relaxed text-stone-500">
              Free dates are estimates.{" "}
              {e.earnOut.months
                ? `Based on the ${e.earnOut.months}-month earn-out stated in coverage.`
                : `No earn-out was stated, so we assume founders stay ${DEFAULT_STAY_MONTHS.early}–${DEFAULT_STAY_MONTHS.late} months after the sale.`}
            </p>
          </section>

          <section className={card}>
            <Eyebrow>Deal facts</Eyebrow>
            <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {facts.map((x) => (
                <div key={x.label}>
                  <dt className="text-[12px] text-stone-500">{x.label}</dt>
                  <dd className="text-[14px] text-stone-900 first-letter:uppercase">{x.value}</dd>
                </div>
              ))}
            </dl>
            {e.afterDeal && <p className="mt-5 text-[14px] text-stone-700">{e.afterDeal}</p>}
          </section>
        </div>

        <aside className="space-y-6">
          <section className={card}>
            <Eyebrow>Sources</Eyebrow>
            <ul className="mt-3 space-y-2.5 text-[13px]">
              {e.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className={link}>
                    {s.title}
                  </a>
                  <p className="text-[12px] text-stone-500">{s.publisher}</p>
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-dashed border-stone-300 p-6 text-[13px] leading-relaxed text-stone-500">
            Facts only, from public coverage. No outreach routes or contact details are shown here.
          </section>
        </aside>
      </div>
    </div>
  );
}
