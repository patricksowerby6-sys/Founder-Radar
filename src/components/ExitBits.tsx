import { type ExitRow, type FreeWindow, formatMonth } from "@/lib/exits";

export function ExitTier({ tier }: { tier: ExitRow["tier"] }) {
  return tier === "Quiet" ? (
    <span className="rounded-md border border-accent-line bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent-ink">
      Low profile
    </span>
  ) : (
    <span className="rounded-md border border-stone-200 bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-600">
      High profile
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

// Says plainly that this first build runs on a small, hand-checked dataset.
export function LimitedDataNote({ deals, founders }: { deals: number; founders: number }) {
  return (
    <p className="max-w-2xl rounded-xl border border-dashed border-stone-300 bg-white px-5 py-3.5 text-[13px] leading-relaxed text-stone-600">
      <span className="font-medium text-stone-900">Intro build, limited dataset. </span>
      To keep this first version simple and every fact checkable, it uses a small, hand-checked sample: {deals}{" "}
      Australian startup sales from 2021 to 2025 and the {founders} founders named in their coverage, plus one two-week
      window of new ASIC companies. It&apos;s a starting point, not the whole market.
    </p>
  );
}
