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
        className={`w-full cursor-pointer appearance-none rounded-sm border border-gray-300 bg-white text-gray-700 hover:border-gray-300 focus:border-gray-400 focus:outline-none ${
          compact ? "py-0.5 pr-6 pl-1.5 text-xs" : "py-1.5 pr-8 pl-2 text-sm"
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
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-gray-400 ${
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
        rows={4}
        placeholder="Notes"
        className="w-full resize-y rounded-sm border border-gray-300 p-2 text-sm text-gray-800 placeholder:text-gray-400 focus:border-gray-400 focus:outline-none"
      />
      <p className="mt-1 text-xs text-gray-400">Saved in this browser.</p>
    </div>
  );
}
