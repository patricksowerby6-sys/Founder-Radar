import { type ExitRow, type FreeWindow, formatMonth } from "@/lib/exits";

export function ExitTier({ tier }: { tier: ExitRow["tier"] }) {
  return <span className="text-stone-500">{tier === "Quiet" ? "Low" : "High"}</span>;
}

// Always say it's an estimate, unless coverage says the founder already left.
export function FreeRange({ window: w }: { window: FreeWindow }) {
  if (w.basis === "left") return <span>Left at sale</span>;
  const range = w.early === w.late ? formatMonth(w.early) : `${formatMonth(w.early)} – ${formatMonth(w.late)}`;
  return (
    <span className="whitespace-nowrap">
      {range} <span className="text-xs text-stone-400">est.</span>
    </span>
  );
}
