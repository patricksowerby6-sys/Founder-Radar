"use client";

// Interactive bits of the profile and pipeline pages. "use client" means this
// code runs in the browser, so it can react to clicks and typing.

import { setNotes, setStage, useOverrides } from "@/lib/store";
import { STAGES, STAGE_LABELS } from "@/lib/pipeline";
import type { PipelineStage } from "@/lib/types";

export function StageSelect({
  id,
  defaultStage,
  compact = false,
}: {
  id: string;
  defaultStage: PipelineStage;
  compact?: boolean;
}) {
  const overrides = useOverrides();
  const stage = overrides[id]?.stage ?? defaultStage;
  return (
    <div className={`relative ${compact ? "" : "w-full"}`}>
      <select
        aria-label="Pipeline stage"
        value={stage}
        onChange={(e) => setStage(id, e.target.value as PipelineStage)}
        className={`w-full cursor-pointer appearance-none rounded-md border border-stone-200 bg-white text-stone-700 transition-colors hover:border-stone-300 focus:border-accent-line focus:ring-2 focus:ring-accent-soft focus:outline-none ${
          compact ? "py-1 pr-6 pl-2 text-[12px]" : "py-2.5 pr-9 pl-3 text-sm"
        }`}
      >
        {STAGES.map((s) => (
          <option key={s} value={s}>
            {STAGE_LABELS[s]}
          </option>
        ))}
      </select>
      <svg
        aria-hidden
        viewBox="0 0 12 12"
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-stone-400 ${
          compact ? "right-1.5 h-2.5 w-2.5" : "right-3 h-3 w-3"
        }`}
      >
        <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function NotesField({ id }: { id: string }) {
  const overrides = useOverrides();
  const notes = overrides[id]?.notes ?? "";
  return (
    <div>
      <textarea
        value={notes}
        onChange={(e) => setNotes(id, e.target.value)}
        rows={7}
        placeholder="Notes from calls, intros, what they're building…"
        className="w-full resize-y rounded-lg border border-stone-200 bg-stone-50/60 p-3.5 text-sm leading-relaxed text-stone-800 transition-colors placeholder:text-stone-400 focus:border-accent-line focus:bg-white focus:ring-2 focus:ring-accent-soft focus:outline-none"
      />
      <p className="mt-2 text-xs text-stone-400">Saved automatically in this browser.</p>
    </div>
  );
}
