import data from "@/data/founders.json";
import type {
  Action,
  Founder,
  ScoredFounder,
  ScorePart,
  Signal,
  SignalType,
} from "./types";

// The date the sample data is "as of", so "3 days ago" stays consistent.
export const AS_OF = data.asOf;

// ── The scoring model ──────────────────────────────────────────────────────
// Five parts that add up to at most 100, so no score is ever capped and two
// founders only tie if they really are alike. Every number lives here, and the
// "How scoring works" page reads these same constants, so the page can't drift
// from the code.

export const WEIGHTS = {
  stage: 50, // how far along they are
  freshness: 25, // how recently they reached that stage
  corroboration: 10, // several different signals agreeing
  experience: 10, // time spent operating at a scale-up
  warmPath: 5, // someone who can introduce us
} as const;

// Stage points for each signal type, out of WEIGHTS.stage.
export const STAGE_POINTS: Record<SignalType, number> = {
  left: 10,
  exploring: 20,
  domain: 25,
  waitlist: 35,
  hiring: 50,
  raised: 15, // already funded: lower urgency for a seed fund
};

// Freshness halves every 30 days, measured from the stage signal itself.
// (Not from the newest signal of any kind: a fresh minor signal shouldn't keep
// a stale "waitlist" founder looking hot.)
export const FRESHNESS_HALF_LIFE_DAYS = 30;

// Signals that show someone actively building. "Left" and "raised" don't count
// towards corroboration: leaving alone isn't evidence of building, and raising
// is the end of the window we care about.
const BUILDING: SignalType[] = ["exploring", "domain", "waitlist", "hiring"];

// Experience reaches full points at this many years.
export const FULL_EXPERIENCE_YEARS = 6;

// Order used to find the "most advanced" signal.
const STAGE_ORDER: SignalType[] = [
  "left",
  "exploring",
  "domain",
  "waitlist",
  "hiring",
  "raised",
];

export const SIGNAL_LABELS: Record<SignalType, string> = {
  left: "Left company",
  exploring: "Exploring an idea",
  domain: "Registered domain",
  waitlist: "Launched waitlist",
  hiring: "Hiring first engineer",
  raised: "Raised funding",
};

function toTime(date: string) {
  return new Date(`${date}T00:00:00Z`).getTime();
}

export function daysAgo(date: string) {
  return Math.round((toTime(AS_OF) - toTime(date)) / 86_400_000);
}

export function relativeDate(date: string) {
  const d = daysAgo(date);
  if (d <= 0) return "today";
  if (d === 1) return "yesterday";
  if (d < 30) return `${d} days ago`;
  const months = Math.round(d / 30);
  return months === 1 ? "1 month ago" : `${months} months ago`;
}

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Your rules: which action to take, based on the founder's furthest stage.
export function recommendAction(top: Signal, tenureYears: number): Action {
  switch (top.type) {
    case "raised":
      return {
        key: "log",
        label: "Log round, track next", short: "Log round",
        why: "They've raised. Log the round and stay close for the next one.",
      };
    case "hiring":
      return {
        key: "priority",
        label: "Priority meeting", short: "Priority meeting",
        why: "Hiring a first engineer means they're committed and building. Meet now.",
      };
    case "waitlist":
      return {
        key: "coffee",
        label: "Partner coffee this week", short: "Coffee this week",
        why: "A live waitlist or website means the idea is real. Get in early.",
      };
    case "domain":
    case "exploring":
      return {
        key: "office-hours",
        label: "Partner office hours", short: "Office hours",
        why: "Still shaping the idea. Be useful before they raise.",
      };
    case "left":
      return tenureYears >= 3
        ? {
            key: "event",
            label: "Invite to founder event", short: "Founder event",
            why: "Left a scale-up after 3+ years. Keep watching, and build the relationship early with an invite to a founder event.",
          }
        : {
            key: "watch",
            label: "Watch", short: "Watch",
            why: "Recently left, shorter tenure. Keep an eye out for next signals.",
          };
  }
}

// Parts are whole numbers, so the breakdown on screen always adds up to the score.
const round = Math.round;
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

// Each part of the score, with the plain-English reason behind it.
export function explainScore(f: Founder, top: Signal): ScorePart[] {
  // 1. Stage
  const stage: ScorePart = {
    key: "stage",
    label: "Stage",
    points: STAGE_POINTS[top.type],
    max: WEIGHTS.stage,
    reason: `Furthest signal: ${SIGNAL_LABELS[top.type].toLowerCase()}.`,
  };

  // 2. Freshness: smooth decay from the stage signal's date
  const age = Math.max(0, daysAgo(top.date));
  const freshness: ScorePart = {
    key: "freshness",
    label: "Freshness",
    points: round(WEIGHTS.freshness * 0.5 ** (age / FRESHNESS_HALF_LIFE_DAYS)),
    max: WEIGHTS.freshness,
    reason: `Reached that stage ${relativeDate(top.date)}. Halves every ${FRESHNESS_HALF_LIFE_DAYS} days.`,
  };

  // 3. Corroboration: one kind of signal can be noise; several agreeing is not
  const kinds = new Set(f.signals.map((s) => s.type).filter((t) => BUILDING.includes(t)));
  const corroboration: ScorePart = {
    key: "corroboration",
    label: "Corroboration",
    points: kinds.size >= 3 ? WEIGHTS.corroboration : kinds.size === 2 ? WEIGHTS.corroboration / 2 : 0,
    max: WEIGHTS.corroboration,
    reason:
      kinds.size === 0
        ? "No building signals yet, only a departure."
        : `${plural(kinds.size, "kind")} of building signal. Full points at 3.`,
  };

  // 4. Experience: time operating inside a scale-up
  const experience: ScorePart = {
    key: "experience",
    label: "Operator experience",
    points: round(WEIGHTS.experience * Math.min(f.tenureYears / FULL_EXPERIENCE_YEARS, 1)),
    max: WEIGHTS.experience,
    reason: `${f.tenureYears} years at ${f.formerCompany}. Full points at ${FULL_EXPERIENCE_YEARS}.`,
  };

  // 5. Warm path
  const warmPath: ScorePart = {
    key: "warmPath",
    label: "Warm path",
    points: f.warmPath ? WEIGHTS.warmPath : 0,
    max: WEIGHTS.warmPath,
    reason: f.warmPath ? "Someone in our network can introduce us." : "No intro route yet.",
  };

  return [stage, freshness, corroboration, experience, warmPath];
}

export function scoreFounder(f: Founder): ScoredFounder {
  const byDate = [...f.signals].sort((a, b) => toTime(b.date) - toTime(a.date));
  const latestSignal = byDate[0];
  const topSignal = [...f.signals].sort(
    (a, b) => STAGE_ORDER.indexOf(b.type) - STAGE_ORDER.indexOf(a.type),
  )[0];

  const breakdown = explainScore(f, topSignal);
  const score = breakdown.reduce((sum, part) => sum + part.points, 0);

  return {
    ...f,
    score,
    breakdown,
    action: recommendAction(topSignal, f.tenureYears),
    latestSignal,
    topSignal,
  };
}

const ALL: ScoredFounder[] = (data.founders as Founder[])
  .map(scoreFounder)
  .sort((a, b) => b.score - a.score);

export function getFounders() {
  return ALL;
}

export function getFounder(id: string) {
  return ALL.find((f) => f.id === id);
}
