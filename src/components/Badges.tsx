import { SEGMENT_BY_KEY } from "@/lib/segments";
import type { ActionKey, SegmentKey } from "@/lib/types";

// One badge shape for every action. Urgency is shown by how much accent is
// used: solid accent → tinted → outlined → neutral.
const ACTION_STYLES: Record<ActionKey, { badge: string; dot: string }> = {
  priority: {
    badge: "bg-accent text-white ring-accent",
    dot: "bg-white",
  },
  coffee: {
    badge: "bg-accent-soft text-accent-ink ring-accent-line",
    dot: "bg-accent",
  },
  "office-hours": {
    badge: "bg-white text-accent-ink ring-accent-line",
    dot: "border border-accent",
  },
  event: {
    badge: "bg-white text-stone-700 ring-stone-200",
    dot: "bg-stone-400",
  },
  watch: {
    badge: "bg-white text-stone-500 ring-stone-200",
    dot: "border border-stone-400",
  },
  log: {
    badge: "bg-stone-100 text-stone-600 ring-stone-200",
    dot: "bg-stone-300",
  },
};

// Most urgent first. Used for the summary on the Radar page.
export const ACTION_ORDER: ActionKey[] = [
  "priority",
  "coffee",
  "office-hours",
  "event",
  "watch",
  "log",
];

export function ActionBadge({ action, label }: { action: ActionKey; label: string }) {
  const s = ACTION_STYLES[action];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-[3px] text-[12px] leading-4 font-medium ring-1 ring-inset ${s.badge}`}
    >
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${s.dot}`} />
      {label}
    </span>
  );
}

// Score shown as a thin ring that fills up to the score.
// Accent colour only for scores of 70+, so hot founders stand out.
export function ScoreRing({ score, size = "md" }: { score: number; size?: "md" | "lg" }) {
  const px = size === "lg" ? 64 : 40;
  const stroke = size === "lg" ? 3.5 : 2.5;
  const r = (px - stroke) / 2;
  const c = 2 * Math.PI * r;
  const hot = score >= 70;
  return (
    <div
      className="relative shrink-0"
      style={{ width: px, height: px }}
      title={`Priority score: ${score} / 100`}
    >
      <svg width={px} height={px} className="-rotate-90">
        <circle cx={px / 2} cy={px / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-stone-200/80" />
        <circle
          cx={px / 2}
          cy={px / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - score / 100)}
          className={hot ? "stroke-accent" : "stroke-stone-400"}
        />
      </svg>
      <span
        className={`absolute inset-0 flex items-center justify-center font-medium tabular-nums ${
          size === "lg" ? "text-lg" : "text-[13px]"
        } ${hot ? "text-stone-900" : "text-stone-500"}`}
      >
        {score}
      </span>
    </div>
  );
}

export function Avatar({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" }) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
  const dims =
    size === "lg" ? "h-16 w-16 text-xl" : size === "sm" ? "h-8 w-8 text-[11px]" : "h-10 w-10 text-[13px]";
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-stone-100 font-medium tracking-wide text-stone-600 ring-1 ring-stone-200/70 ${dims}`}
    >
      {initials}
    </div>
  );
}

// Small uppercase label used above sections.
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-medium tracking-[0.14em] text-stone-400 uppercase">{children}</p>
  );
}

// Small label for a founder's thesis segment. Industry veterans get the accent
// so the newer, less-watched segment stands out.
export function SegmentTag({ segment }: { segment: SegmentKey }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[11px] font-medium ${
        segment === "industry-veteran" ? "bg-accent-soft text-accent-ink" : "bg-stone-100 text-stone-600"
      }`}
    >
      {SEGMENT_BY_KEY[segment].short}
    </span>
  );
}
