"use client";

// Pipeline board. Runs in the browser so it can show stages you've changed.

import Link from "next/link";
import { StageSelect } from "@/components/FounderControls";
import { PageTitle, Score, nameLink } from "@/components/ui";
import { COLUMNS } from "@/lib/pipeline";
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
    <div>
      <PageTitle title="Pipeline">
        Radar founders, highest score first. Change a stage to move someone. Saved in this browser.{" "}
        <button
          onClick={() => {
            if (confirm("Move everyone back to Watching and clear all notes?")) resetAll();
          }}
          className="underline decoration-gray-300 underline-offset-2 hover:decoration-gray-900"
        >
          Reset
        </button>
      </PageTitle>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
        {COLUMNS.map((col) => {
          const items = founders.filter((f) => col.stages.includes(f.stage));
          return (
            <section key={col.title} className="border border-gray-300 bg-white">
              <h2 className="border-b border-gray-300 bg-gray-100 px-2.5 py-1.5 text-[11px] font-semibold tracking-wide text-gray-600 uppercase">
                {col.title} · {items.length}
              </h2>
              <ul className="max-h-[70vh] overflow-y-auto">
                {items.map((f) => (
                  <li key={f.key} className="border-b border-gray-200 px-2.5 py-2 last:border-b-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <Link href={`/exits/${f.exit.id}/${f.id}`} className={`truncate ${nameLink}`}>
                        {f.name}
                      </Link>
                      <Score score={f.score} bar={false} />
                    </div>
                    <p className="truncate text-xs text-gray-500">{f.exit.company}</p>
                    <div className="mt-1.5 w-28">
                      <StageSelect id={f.key} defaultStage="watching" compact />
                    </div>
                  </li>
                ))}
                {items.length === 0 && <li className="px-2.5 py-3 text-xs text-gray-400">None</li>}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
