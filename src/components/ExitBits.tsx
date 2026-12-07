import { type ExitRow, type FounderNow, type FreeWindow, NOW_LABELS, formatMonth } from "@/lib/exits";

export function ExitTier({ tier }: { tier: ExitRow["tier"] }) {
  return <span className="text-gray-500">{tier === "Quiet" ? "Low" : "High"}</span>;
}

// Always say it's an estimate, unless coverage says the founder already left.
export function FreeRange({ window: w }: { window: FreeWindow }) {
  if (w.basis === "left") return <span>Left at sale</span>;
  if (w.basis === "checked") return <span>Already moved on</span>;
  const range = w.early === w.late ? formatMonth(w.early) : `${formatMonth(w.early)} – ${formatMonth(w.late)}`;
  return (
    <span className="whitespace-nowrap">
      {range} <span className="text-xs text-gray-400">est.</span>
    </span>
  );
}

// What they're doing now, from a hand check. Blank if not checked yet.
export function NowStatus({ now }: { now?: FounderNow }) {
  if (!now) return <span className="text-gray-400">Not checked</span>;
  const tone =
    now.status === "started"
      ? "border-green-300 bg-green-50 text-green-800"
      : now.status === "investing"
        ? "border-amber-300 bg-amber-50 text-amber-800"
        : now.status === "at-buyer"
          ? "border-gray-300 bg-gray-50 text-gray-700"
          : "border-transparent text-gray-500";
  return (
    <span className={`inline-block rounded-sm border px-1.5 text-xs whitespace-nowrap ${tone}`} title={now.text}>
      {NOW_LABELS[now.status]}
    </span>
  );
}
