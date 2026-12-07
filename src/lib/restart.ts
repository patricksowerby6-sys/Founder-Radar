import data from "@/data/restart-check.json";

// A small check of the original "free after 24–36 months" guess, using earlier founders
// who sold a startup and later started again. Hand-collected, with sources.

export type RestartCase = (typeof data.cases)[number];

export const RESTART_CASES: RestartCase[] = [...data.cases].sort((a, b) => a.gapYears - b.gapYears);
export const RESTART_CHECKED = data.checked;

export function median(values: number[]) {
  const v = [...values].sort((a, b) => a - b);
  const mid = Math.floor(v.length / 2);
  return v.length % 2 ? v[mid] : (v[mid - 1] + v[mid]) / 2;
}

export const RESTART_MEDIAN_YEARS = median(RESTART_CASES.map((c) => c.gapYears));
