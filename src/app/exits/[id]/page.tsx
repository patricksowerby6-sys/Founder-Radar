import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FreeRange } from "@/components/ExitBits";
import { H2, PageTitle, a, tbl } from "@/components/ui";
import { formatMonth, freeWindow, getExit, getExits } from "@/lib/exits";
import { slugify } from "@/lib/radar";

export function generateStaticParams() {
  return getExits().map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: PageProps<"/exits/[id]">) {
  const { id } = await params;
  const e = getExit(id);
  return { title: e ? `${e.company} · Founder Radar` : "Not found" };
}

export default function ExitPage({ params }: PageProps<"/exits/[id]">) {
  return (
    <div>
      <Link href="/exits" className="text-stone-500 hover:text-stone-900">
        ← Exits
      </Link>
      <Suspense fallback={null}>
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
    ["Buyer", e.acquirer],
    ["Announced", formatMonth(e.announced)],
    ["Price", e.dealSize?.text ?? "Not disclosed"],
    ["Type", e.dealType],
    ["Earn-out", e.earnOut.months ? `${e.earnOut.months} months` : "Not stated"],
    ["Profile", `${e.tier === "Quiet" ? "Low" : "High"} (${e.tierReason.toLowerCase()})`],
  ];

  return (
    <div className="mt-4 space-y-8">
      <PageTitle title={e.company}>
        {e.what}. {e.city}.{e.afterDeal ? ` ${e.afterDeal}` : ""}
      </PageTitle>

      <dl className="grid max-w-2xl grid-cols-[8rem_1fr] gap-y-1.5">
        {facts.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-stone-500">{k}</dt>
            <dd className="first-letter:uppercase">{v}</dd>
          </div>
        ))}
      </dl>

      <section>
        <H2>Founders named in coverage</H2>
        <table className={`${tbl.table} max-w-2xl`}>
          <tbody>
            {e.founders.map((f) => (
              <tr key={f.name}>
                <td className={tbl.td}>
                  <Link href={`/exits/${e.id}/${slugify(f.name)}`} className="font-medium hover:underline">
                    {f.name}
                  </Link>
                  {f.note && <span className="block text-xs text-stone-500">{f.note}</span>}
                </td>
                <td className={`${tbl.td} text-right`}>
                  <FreeRange window={freeWindow(e, f)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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
      </section>
    </div>
  );
}
