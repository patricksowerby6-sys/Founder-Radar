import type { ActionKey } from "@/lib/types";
import { AS_OF } from "@/lib/dates";
import { type FounderRow, getExitFounders } from "@/lib/exits";

// ── The real Radar ─────────────────────────────────────────────────────────
// Ranks real founders from Exit Radar using only facts from public coverage
// plus the labelled free-date estimate. Four parts, adding up to at most 100.

export const RADAR_WEIGHTS = { timing: 50, quiet: 20, stay: 15, record: 15 };

export type RadarPart = {
  key: keyof typeof RADAR_WEIGHTS;
  label: string;
  points: number;
  max: number;
  reason: string;
};

export type RadarAction = { key: ActionKey; label: string; why: string };

export type RadarFounder = FounderRow & {
  id: string; // slug, unique within the exit
  score: number;
  rank: number; // 1 = meet first; founders with the same score share a rank
  tied: boolean; // true when another founder has the same score
  breakdown: RadarPart[];
  action: RadarAction;
};

export const slugify = (name: string) =>
  name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function monthsBetween(a: string, b: string) {
  const x = new Date(`${a}T00:00:00Z`);
  const y = new Date(`${b}T00:00:00Z`);
  return (y.getUTCFullYear() - x.getUTCFullYear()) * 12 + (y.getUTCMonth() - x.getUTCMonth());
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

function timing(f: FounderRow): RadarPart {
  const max = RADAR_WEIGHTS.timing;
  const base = { key: "timing" as const, label: "Timing", max };
  const w = f.window;
  if (w.status === "open")
    return {
      ...base,
      points: max,
      reason:
        w.basis === "stayed"
          ? "Likely free now: past the 4 years founders who stay on usually take."
          : "Likely free now: past the 2 years founders usually stay with a buyer.",
    };
  if (w.status === "upcoming") {
    const m = monthsBetween(AS_OF, w.early);
    return {
      ...base,
      points: Math.max(10, max - 4 * m),
      reason: `Likely free in about ${plural(m, "month")}. 4 points off per month to go.`,
    };
  }
  const since = monthsBetween(w.late, AS_OF);
  return {
    ...base,
    points: Math.max(10, 30 - since),
    reason:
      w.basis === "checked"
        ? "Already moved on from the buyer (checked by hand)."
        : w.basis === "left"
        ? `Left at the deal, ${plural(since, "month")} ago. They may already have started something.`
        : `Likely free for ${plural(since, "month")} already. They may have started something.`,
  };
}

function quiet(f: FounderRow): RadarPart {
  const isQuiet = f.exit.tier === "Quiet";
  return {
    key: "quiet",
    label: "Low profile",
    max: RADAR_WEIGHTS.quiet,
    points: isQuiet ? 20 : 5,
    reason: isQuiet
      ? "Small or undisclosed sale: fewer funds will be watching this founder."
      : `High-profile sale (${f.exit.tierReason.toLowerCase()}): every fund will know this name.`,
  };
}

function stay(f: FounderRow): RadarPart {
  const base = { key: "stay" as const, label: "After the deal", max: RADAR_WEIGHTS.stay };
  if (f.leftAtDeal) return { ...base, points: 15, reason: "Coverage says they left at the deal." };
  if (f.stayed) return { ...base, points: 5, reason: "Coverage says they stayed on, so they may stay longer than usual." };
  return { ...base, points: 10, reason: "Coverage doesn't say whether they stayed." };
}

function record(f: FounderRow): RadarPart {
  const typePts = { "trade sale": 10, merger: 7, "acqui-hire": 5 }[f.exit.dealType];
  const big = f.exit.dealSize && f.exit.dealSize.amountM >= 10 ? 5 : 0;
  return {
    key: "record",
    label: "Track record",
    max: RADAR_WEIGHTS.record,
    points: typePts + big,
    reason:
      `${f.exit.dealType[0].toUpperCase()}${f.exit.dealType.slice(1)} (${typePts})` +
      (big ? `, plus a disclosed price of $10M or more (+5).` : ", no disclosed price of $10M or more."),
  };
}

function action(f: FounderRow): RadarAction {
  // A hand check of what they're doing now beats the estimate.
  if (f.now?.status === "started")
    return { key: "priority", label: "Look at their new company", why: "They've already started again. See what they're building and whether it's raising." };
  if (f.now?.status === "investing")
    return { key: "event", label: "Meet as an angel", why: "They're investing rather than founding. Worth knowing as a co-investor and source of deals." };
  const w = f.window;
  if (w.status === "open")
    return { key: "priority", label: "Good time to connect", why: "They're likely free now. A good time to get to know them, before they start raising." };
  if (w.status === "upcoming") {
    return monthsBetween(AS_OF, w.early) <= 6
      ? { key: "coffee", label: "Connect early", why: "Likely free within six months. Worth building the relationship now." }
      : { key: "watch", label: "Watch", why: "Likely free in more than six months. Keep them on the list." };
  }
  return { key: "event", label: "Check what they're doing", why: "They're probably free already. Check whether they've started something new." };
}

// Highest score first. Equal scores share a rank (shown as "=1"); within a tie,
// the more recent sale is listed first, then by name.
const scored = getExitFounders()
  .map((f) => {
    const breakdown = [timing(f), quiet(f), stay(f), record(f)];
    return {
      ...f,
      id: slugify(f.name),
      breakdown,
      score: breakdown.reduce((sum, p) => sum + p.points, 0),
      action: action(f),
    };
  })
  .sort(
    (a, b) =>
      b.score - a.score || b.exit.announced.localeCompare(a.exit.announced) || a.name.localeCompare(b.name),
  );

const founders: RadarFounder[] = rankByScore(scored);

// Standard competition ranking: scores 90, 90, 85 get ranks 1, 1, 3.
export function rankByScore<T extends { score: number }>(sorted: T[]): (T & { rank: number; tied: boolean })[] {
  return sorted.map((f) => {
    const first = sorted.findIndex((g) => g.score === f.score);
    const count = sorted.filter((g) => g.score === f.score).length;
    return { ...f, rank: first + 1, tied: count > 1 };
  });
}

export function getRadarFounders() {
  return founders;
}

export function getRadarFounder(exitId: string, founderId: string) {
  return founders.find((f) => f.exit.id === exitId && f.id === founderId);
}
