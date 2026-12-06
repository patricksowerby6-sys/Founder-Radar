"use client";

// Pipeline board. Runs in the browser so it can show stages you've changed.

import Link from "next/link";
import { ActionBadge, Eyebrow, ScoreRing } from "@/components/Badges";
import { StageSelect } from "@/components/FounderControls";
import { COLUMNS, STAGE_LABELS } from "@/lib/pipeline";
import { getRadarFounders } from "@/lib/radar";
import { resetAll, useOverrides } from "@/lib/store";

export default function PipelinePage() {
  const overrides = useOverrides();
  // Everyone starts in Watching. Stages and notes you set are saved in this browser.
  const founders = getRadarFounders().map((f) => {
    const key = `${f.exit.id}/${f.id}`;
    return { ...f, key, stage: overrides[key]?.stage ?? ("watching" as const) };
  });

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>Deal flow</Eyebrow>
          <h1 className="mt-2 font-display text-5xl tracking-tight">Pipeline</h1>
          <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-stone-600">
            Every founder from the Radar starts in Watching, highest score first. Move them along with the menu on each
            card. Your changes are saved in this browser only.
          </p>
        </div>
        <button
          onClick={() => {
            if (confirm("Move everyone back to Watching and clear all notes?")) resetAll();
          }}
          className="text-[13px] text-stone-400 underline decoration-stone-300 underline-offset-4 transition-colors hover:text-stone-900"
        >
          Reset board
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
        {COLUMNS.map((col) => {
          const items = founders.filter((f) => col.stages.includes(f.stage));
          return (
            <section key={col.title} className="rounded-2xl bg-stone-100/70 p-2.5 ring-1 ring-stone-200/50 ring-inset">
              <h2 className="flex items-center justify-between px-2 pt-1.5 pb-3.5 text-[13px] font-medium text-stone-700">
                {col.title}
                <span className="rounded-full bg-white px-2 py-0.5 text-[11px] text-stone-500 tabular-nums ring-1 ring-stone-200/70">
                  {items.length}
                </span>
              </h2>
              <div className="space-y-2.5">
                {items.map((f) => (
                  <article
                    key={f.key}
                    className="rounded-xl border border-stone-200/80 bg-white p-4 shadow-card transition-shadow hover:shadow-lift"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          href={`/exits/${f.exit.id}/${f.id}`}
                          className="block truncate text-sm font-medium text-stone-900 hover:text-accent-ink"
                        >
                          {f.name}
                        </Link>
                        <p className="mt-0.5 truncate text-xs text-stone-500">
                          {f.exit.company} → {f.exit.acquirer}
                        </p>
                      </div>
                      <ScoreRing score={f.score} />
                    </div>
                    <div className="mt-3">
                      <ActionBadge action={f.action.key} label={f.action.label} />
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-stone-100 pt-3">
                      {col.stages.length > 1 ? (
                        <span
                          className={`text-xs font-medium ${
                            f.stage === "invested" ? "text-accent" : "text-stone-400"
                          }`}
                        >
                          {STAGE_LABELS[f.stage]}
                        </span>
                      ) : (
                        <span className="text-xs text-stone-400">Stage</span>
                      )}
                      <StageSelect id={f.key} defaultStage="watching" compact />
                    </div>
                  </article>
                ))}
                {items.length === 0 && (
                  <p className="rounded-xl border border-dashed border-stone-300/80 px-2 py-8 text-center text-xs text-stone-400">
                    No founders yet
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
