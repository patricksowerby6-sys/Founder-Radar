import Link from "next/link";
import { ActionBadge, Avatar, Eyebrow, ScoreRing } from "@/components/Badges";
import { ExitTier, FreeRange } from "@/components/ExitBits";
import { formatMonth, getExits } from "@/lib/exits";
import { RADAR_WEIGHTS, type RadarFounder, getRadarFounders } from "@/lib/radar";
import { AS_OF, formatDate } from "@/lib/dates";
import { GITHUB_URL, VIDEO_URL } from "@/lib/links";

const SHOW_FIRST = 10;
const link = "text-accent-ink underline decoration-accent-line underline-offset-4 hover:decoration-accent";

const PARTS = [
  { label: "Timing", max: RADAR_WEIGHTS.timing, what: "Highest when they're likely free now." },
  { label: "Low profile", max: RADAR_WEIGHTS.quiet, what: "Small or undisclosed sales score higher: fewer funds are watching." },
  { label: "After the deal", max: RADAR_WEIGHTS.stay, what: "Higher if the news says they left, lower if they stayed on." },
  { label: "Track record", max: RADAR_WEIGHTS.record, what: "Trade sales and disclosed prices of $10M+ score higher." },
];

// Radar (home). Built for a reviewer with 60 seconds: the finding first,
// then who to meet, then how the score works.
export default function RadarPage() {
  const founders = getRadarFounders();
  const exits = getExits();
  const freeNow = founders.filter((f) => f.window.status === "open" && f.exit.tier === "Quiet");
  const top = founders.slice(0, SHOW_FIRST);
  const rest = founders.slice(SHOW_FIRST);

  return (
    <div className="space-y-12">
      {/* The finding */}
      <section>
        <Eyebrow>Founder Radar · as of {formatDate(AS_OF)}</Eyebrow>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.1] tracking-tight text-stone-900 sm:text-5xl">
          {freeNow.length} founders from low-profile startup sales are likely free to start again right now.
        </h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-stone-600">
          People who sell a startup usually stay with the buyer for 2–3 years, then often start again. When the sale was
          small or undisclosed, few investors notice. This tool finds them, estimates when they&apos;re free, and ranks
          who a seed fund should meet first.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {freeNow.slice(0, 3).map((f) => (
            <Link
              key={`${f.exit.id}-${f.id}`}
              href={`/exits/${f.exit.id}/${f.id}`}
              className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-card transition-colors hover:border-accent-line"
            >
              <p className="text-[15px] font-medium text-stone-900">{f.name}</p>
              <p className="mt-0.5 text-[13px] text-stone-500">
                Sold {f.exit.company} to {f.exit.acquirer}, {formatMonth(f.exit.announced)}
              </p>
              <p className="mt-3 text-[13px]">
                <span className="text-stone-400">Likely free: </span>
                <FreeRange window={f.window} />
              </p>
            </Link>
          ))}
        </div>

        {/* Start here */}
        <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-dashed border-stone-300 bg-white px-5 py-3 text-[13px] text-stone-600">
          <span>
            <span className="font-medium text-stone-900">Intro build, small real dataset:</span> {exits.length}{" "}
            hand-checked sales from 2021–2025 and {founders.length} founders, every fact linked to its source.
          </span>
          <span className="flex flex-wrap gap-x-4">
            <Link href="/about" className={link}>
              About this build
            </Link>
            {VIDEO_URL && (
              <a href={VIDEO_URL} target="_blank" rel="noopener noreferrer" className={link}>
                2-min video
              </a>
            )}
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={link}>
              Code
            </a>
          </span>
        </p>
      </section>

      {/* Who to meet first */}
      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-3xl tracking-tight text-stone-900">Who to meet first</h2>
          <p className="text-[13px] text-stone-500">Click anyone to see why they rank where they do.</p>
        </div>
        <ol className="mt-4 divide-y divide-stone-100 overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-card">
          {top.map((f, i) => (
            <FounderItem key={`${f.exit.id}-${f.id}`} f={f} rank={i + 1} />
          ))}
        </ol>
        {rest.length > 0 && (
          <details className="group mt-3">
            <summary className="cursor-pointer list-none text-center text-[13px] text-stone-500 hover:text-stone-900">
              <span className="group-open:hidden">Show all {founders.length} founders</span>
              <span className="hidden group-open:inline">Show fewer</span>
            </summary>
            <ol className="mt-3 divide-y divide-stone-100 overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-card">
              {rest.map((f, i) => (
                <FounderItem key={`${f.exit.id}-${f.id}`} f={f} rank={SHOW_FIRST + i + 1} />
              ))}
            </ol>
          </details>
        )}
      </section>

      {/* How the score works */}
      <section className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-card">
        <Eyebrow>How the score works · out of 100</Eyebrow>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PARTS.map((p) => (
            <div key={p.label}>
              <p className="text-[14px] font-medium text-stone-900">
                {p.label} <span className="font-normal text-stone-400">· up to {p.max}</span>
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-stone-600">{p.what}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-[13px] leading-relaxed text-stone-500">
          It uses only facts from the news coverage, never age, gender or schooling. It decides who to look at first,
          not who to back.
        </p>
      </section>
    </div>
  );
}

function FounderItem({ f, rank }: { f: RadarFounder; rank: number }) {
  return (
    <li>
      <Link
        href={`/exits/${f.exit.id}/${f.id}`}
        className="group flex items-center gap-4 px-4 py-4 transition-colors hover:bg-stone-50/80 sm:gap-5 sm:px-6"
      >
        <span className="hidden w-5 text-right text-xs text-stone-300 tabular-nums sm:block">{rank}</span>
        <span className="hidden sm:block">
          <Avatar name={f.name} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-[15px] font-medium text-stone-900">{f.name}</span>
            <ExitTier tier={f.exit.tier} />
          </div>
          <p className="mt-0.5 text-[13px] text-stone-500">
            {f.exit.company} → {f.exit.acquirer}, {formatMonth(f.exit.announced)}
          </p>
          <p className="mt-0.5 text-[13px]">
            <span className="text-stone-400">Likely free: </span>
            <FreeRange window={f.window} />
          </p>
        </div>
        <div className="hidden shrink-0 md:block">
          <ActionBadge action={f.action.key} label={f.action.label} />
        </div>
        <ScoreRing score={f.score} />
      </Link>
    </li>
  );
}
