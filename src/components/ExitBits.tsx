import { type ExitRow, type FreeWindow, formatMonth } from "@/lib/exits";

export function ExitTier({ tier }: { tier: ExitRow["tier"] }) {
  return tier === "Quiet" ? (
    <span className="rounded-md border border-accent-line bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent-ink">
      Quiet
    </span>
  ) : (
    <span className="rounded-md border border-stone-200 bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-600">
      Headline
    </span>
  );
}

// Always say it's an estimate, unless coverage says the founder already left.
export function FreeRange({ window: w }: { window: FreeWindow }) {
  if (w.basis === "left") return <span className="text-stone-700">Left at deal</span>;
  const range = w.early === w.late ? formatMonth(w.early) : `${formatMonth(w.early)} – ${formatMonth(w.late)}`;
  return (
    <span className="text-stone-700">
      {range} <span className="text-[11px] text-stone-400">est.</span>
    </span>
  );
}
