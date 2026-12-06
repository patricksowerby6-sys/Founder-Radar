import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionBadge, Avatar, Eyebrow, ScoreRing, SegmentTag } from "@/components/Badges";
import { NotesField, StageSelect } from "@/components/FounderControls";
import { SIGNAL_LABELS, formatDate, getFounder, getFounders, relativeDate } from "@/lib/scoring";

// Pre-build one page per founder.
export function generateStaticParams() {
  return getFounders().map((f) => ({ id: f.id }));
}

export async function generateMetadata({ params }: PageProps<"/founder/[id]">) {
  const { id } = await params;
  const f = getFounder(id);
  return { title: f ? `${f.name} · Founder Radar` : "Not found" };
}

const card = "rounded-2xl border border-stone-200/80 bg-white p-6 shadow-card";

// The page frame (back link) is shared by every founder, so it can be
// prefetched once. The founder-specific part reads the URL inside Suspense.
export default function FounderPage({ params }: PageProps<"/founder/[id]">) {
  return (
    <div className="space-y-10">
      <Link
        href="/demo"
        className="inline-flex items-center gap-1.5 text-[13px] text-stone-500 transition-colors hover:text-stone-900"
      >
        <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5">
          <path d="M10 4 6 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        Demo
      </Link>

      <Suspense fallback={<ProfileSkeleton />}>
        <FounderProfile params={params} />
      </Suspense>
    </div>
  );
}

// Placeholder with the same shape as the profile, so nothing jumps when it loads.
function ProfileSkeleton() {
  const bar = "rounded-md bg-stone-200/70";
  return (
    <div className="animate-pulse space-y-10" aria-hidden>
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="h-16 w-16 rounded-full bg-stone-200/70" />
          <div>
            <div className={`h-12 w-64 ${bar}`} />
            <div className={`mt-2.5 h-4 w-80 ${bar}`} />
          </div>
        </div>
        <div className="h-16 w-16 rounded-full bg-stone-200/70" />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className={`${card} h-40`} />
          <div className={`${card} h-56`} />
          <div className={`${card} h-72`} />
        </div>
        <div className="space-y-6">
          <div className={`${card} h-28`} />
          <div className={`${card} h-32`} />
          <div className={`${card} h-40`} />
        </div>
      </div>
    </div>
  );
}

async function FounderProfile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const f = getFounder(id);
  if (!f) notFound();

  const timeline = [...f.signals].sort((a, b) => b.date.localeCompare(a.date));
  const facts = [
    { label: "Former company", value: f.formerCompany },
    { label: "Tenure", value: `${f.tenureYears} years` },
    { label: "Location", value: f.location },
  ];

  return (
    <>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <Avatar name={f.name} size="lg" />
          <div>
            <h1 className="font-display text-5xl leading-none tracking-tight">{f.name}</h1>
            <p className="mt-2.5 flex flex-wrap items-center gap-2 text-[15px] text-stone-500">
              {f.role}, ex-{f.formerCompany}
              <Link href={`/thesis#${f.segment}`}>
                <SegmentTag segment={f.segment} />
              </Link>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <Eyebrow>Priority</Eyebrow>
            <p className="mt-1 text-[13px] text-stone-500">out of 100</p>
          </div>
          <ScoreRing score={f.score} size="lg" />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-2xl border border-accent-line/70 bg-accent-soft/60 p-6">
            <Eyebrow>Recommended action</Eyebrow>
            <div className="mt-4">
              <ActionBadge action={f.action.key} label={f.action.label} />
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-stone-700">{f.action.why}</p>
          </section>

          <section className={card}>
            <div className="flex items-baseline justify-between gap-4">
              <Eyebrow>Why {f.score}</Eyebrow>
              <Link
                href="/scoring"
                className="text-[13px] text-stone-500 underline decoration-stone-300 underline-offset-4 hover:text-stone-900"
              >
                How scoring works
              </Link>
            </div>
            <ul className="mt-5 space-y-4">
              {f.breakdown.map((part) => (
                <li key={part.key} className="grid grid-cols-[8.5rem_1fr_3.5rem] items-center gap-x-4 gap-y-1">
                  <span className="text-sm font-medium text-stone-800">{part.label}</span>
                  <span className="h-1.5 overflow-hidden rounded-full bg-stone-100" aria-hidden>
                    <span
                      className="block h-full rounded-full bg-accent"
                      style={{ width: `${(part.points / part.max) * 100}%` }}
                    />
                  </span>
                  <span className="text-right text-sm text-stone-900 tabular-nums">
                    {Math.round(part.points)}
                    <span className="text-stone-400">/{part.max}</span>
                  </span>
                  <span className="col-start-2 col-end-4 text-[13px] text-stone-500">{part.reason}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className={card}>
            <Eyebrow>Background</Eyebrow>
            <p className="mt-4 text-[15px] leading-relaxed text-stone-700">{f.background}</p>
            <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-stone-100 pt-5">
              {facts.map((x) => (
                <div key={x.label}>
                  <dt className="text-xs text-stone-400">{x.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-stone-800">{x.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={card}>
            <Eyebrow>Signal timeline</Eyebrow>
            <ol className="mt-6">
              {timeline.map((s, i) => (
                <li key={`${s.type}-${s.date}`} className="relative flex gap-5 pb-7 last:pb-0">
                  {i < timeline.length - 1 && (
                    <span className="absolute top-4 bottom-0 left-[5.5px] w-px bg-stone-200" />
                  )}
                  <span
                    className={`relative mt-1.5 h-3 w-3 shrink-0 rounded-full ${
                      i === 0 ? "bg-accent ring-4 ring-accent-soft" : "border-2 border-stone-300 bg-white"
                    }`}
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <p className="text-sm font-medium text-stone-900">{SIGNAL_LABELS[s.type]}</p>
                      <p className="text-xs text-stone-400 tabular-nums">
                        {formatDate(s.date)} · {relativeDate(s.date)}
                      </p>
                    </div>
                    <p className="mt-1 text-sm text-stone-600">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <section className={card}>
            <Eyebrow>Pipeline stage</Eyebrow>
            <div className="mt-4">
              <StageSelect id={f.id} defaultStage={f.pipelineStage} />
            </div>
          </section>

          <section className={card}>
            <Eyebrow>Warm path</Eyebrow>
            {f.warmPath ? (
              <p className="mt-4 border-l-2 border-accent-line pl-4 text-[15px] leading-relaxed text-stone-700">
                {f.warmPath}
              </p>
            ) : (
              <p className="mt-4 text-sm text-stone-400">No warm path yet.</p>
            )}
          </section>

          <section className={card}>
            <Eyebrow>Notes</Eyebrow>
            <div className="mt-4">
              <NotesField id={f.id} />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
