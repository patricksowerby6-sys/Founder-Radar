import data from "@/data/exits.json";
import { AS_OF } from "@/lib/dates";

// ── Exit Radar ─────────────────────────────────────────────────────────────
// Founders who sold a startup often start again once they're free of the buyer.
// We record facts from public coverage (with sources), then estimate when each
// founder is likely free. Every estimate is labelled as one.

export type DealType = "trade sale" | "acqui-hire" | "merger";

export type Source = { publisher: string; title: string; url: string };

// What a founder is doing now, checked by hand from public news (not LinkedIn).
// "no-news" means we looked and found nothing public since the sale.
export type NowStatus = "started" | "investing" | "at-buyer" | "no-news";
export type FounderNow = { status: NowStatus; text: string; source?: Source };
export const NOW_LABELS: Record<NowStatus, string> = {
  started: "Started again",
  investing: "Investing",
  "at-buyer": "At the buyer",
  "no-news": "No news",
};
export const NOW_CHECKED: string = data.nowChecked;

export type ExitFounder = {
  name: string;
  note?: string;
  leftAtDeal?: boolean;
  stayed?: boolean;
  now?: FounderNow;
};

export type Exit = {
  id: string;
  company: string;
  what: string;
  city: string;
  acquirer: string;
  announced: string; // YYYY-MM-DD, or YYYY-MM when coverage only gives the month
  dealSize: { amountM: number; text: string } | null;
  dealType: DealType;
  founders: ExitFounder[];
  earnOut: { mentioned: boolean; months: number | null };
  afterDeal: string | null;
  sources: Source[];
};

// With no stated earn-out, most founders stay 2–3 years after a sale.
export const DEFAULT_STAY_MONTHS = { early: 24, late: 36 };
// "Headline" = a big cheque or national coverage. Everything else is "Quiet".
export const HEADLINE_DEAL_M = 50;
export const NATIONAL_MEDIA = ["Forbes Australia", "Australian Financial Review", "The Australian", "ABC News", "Sydney Morning Herald", "The Age"];

export type FreeWindow = {
  early: string;
  late: string;
  basis: "earn-out" | "default" | "left";
  status: "free" | "open" | "upcoming";
};

export type ExitRow = Exit & {
  window: FreeWindow;
  tier: "Headline" | "Quiet";
  tierReason: string;
};

export type FounderRow = ExitFounder & { exit: ExitRow; window: FreeWindow };

const toDate = (d: string) => new Date(`${d.length === 7 ? `${d}-01` : d}T00:00:00Z`);
const iso = (d: Date) => d.toISOString().slice(0, 10);
function addMonths(d: string, months: number) {
  const x = toDate(d);
  x.setUTCMonth(x.getUTCMonth() + months);
  return iso(x);
}

function status(early: string, late: string): FreeWindow["status"] {
  if (late < AS_OF) return "free";
  if (early <= AS_OF) return "open";
  return "upcoming";
}

export function freeWindow(e: Exit, f?: ExitFounder): FreeWindow {
  const start = iso(toDate(e.announced));
  if (f?.leftAtDeal) return { early: start, late: start, basis: "left", status: status(start, start) };
  if (e.earnOut.months) {
    const end = addMonths(e.announced, e.earnOut.months);
    return { early: end, late: end, basis: "earn-out", status: status(end, end) };
  }
  const early = addMonths(e.announced, DEFAULT_STAY_MONTHS.early);
  const late = addMonths(e.announced, DEFAULT_STAY_MONTHS.late);
  return { early, late, basis: "default", status: status(early, late) };
}

function classify(e: Exit): Pick<ExitRow, "tier" | "tierReason"> {
  if (e.dealSize && e.dealSize.amountM > HEADLINE_DEAL_M)
    return { tier: "Headline", tierReason: `Deal over $${HEADLINE_DEAL_M}M` };
  const national = e.sources.find((s) => NATIONAL_MEDIA.includes(s.publisher));
  if (national) return { tier: "Headline", tierReason: `Covered by ${national.publisher}` };
  return { tier: "Quiet", tierReason: "Under $50M or undisclosed, and no national press in our sources" };
}

const exits: ExitRow[] = (data.exits as Exit[]).map((e) => ({ ...e, window: freeWindow(e), ...classify(e) }));

// Quiet exits first (fewer funds are watching), then soonest-free first.
export function getExits() {
  return [...exits].sort(
    (a, b) => (a.tier === b.tier ? 0 : a.tier === "Quiet" ? -1 : 1) || a.window.early.localeCompare(b.window.early),
  );
}

export function getExit(id: string) {
  return exits.find((e) => e.id === id);
}

export function getExitFounders(): FounderRow[] {
  return getExits().flatMap((exit) => exit.founders.map((f) => ({ ...f, exit, window: freeWindow(exit, f) })));
}

export function quarterOf(date: string) {
  const d = toDate(date);
  return `${d.getUTCFullYear()} Q${Math.floor(d.getUTCMonth() / 3) + 1}`;
}

export function formatMonth(date: string) {
  return toDate(date).toLocaleDateString("en-AU", { month: "short", year: "numeric", timeZone: "UTC" });
}

export const EXITS_COLLECTED = data.collected;
