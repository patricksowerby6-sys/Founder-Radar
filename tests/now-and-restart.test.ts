import { describe, expect, it } from "vitest";
import { NOW_LABELS, getExits } from "@/lib/exits";
import { getRadarFounders } from "@/lib/radar";
import { RESTART_CASES, RESTART_MEDIAN_YEARS, median } from "@/lib/restart";

describe("Now status (hand-checked)", () => {
  const founders = getRadarFounders();

  it("every top-10 founder has been checked", () => {
    for (const f of founders.slice(0, 10)) expect(f.now, f.name).toBeDefined();
  });

  it("every status is known, and anything other than 'no news' has an https source", () => {
    for (const e of getExits())
      for (const f of e.founders) {
        if (!f.now) continue;
        expect(Object.keys(NOW_LABELS)).toContain(f.now.status);
        if (f.now.status !== "no-news") expect(f.now.source?.url).toMatch(/^https:\/\//);
      }
  });

  it("founders who already started again are told to look at the new company", () => {
    for (const f of founders.filter((x) => x.now?.status === "started"))
      expect(f.action.label).toBe("Look at their new company");
  });
});

describe("24–36 month check", () => {
  it("median works for odd and even lists", () => {
    expect(median([3, 1, 2])).toBe(2);
    expect(median([4, 1, 3, 2])).toBe(2.5);
  });

  it("every case has a source and the median matches", () => {
    for (const c of RESTART_CASES) expect(c.source.url).toMatch(/^https:\/\//);
    expect(RESTART_MEDIAN_YEARS).toBeCloseTo(3.7, 1);
  });
});
