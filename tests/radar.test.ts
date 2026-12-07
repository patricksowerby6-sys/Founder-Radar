import { describe, expect, it } from "vitest";
import { getExits } from "@/lib/exits";
import { RADAR_WEIGHTS, getRadarFounder, getRadarFounders, rankByScore } from "@/lib/radar";

describe("rankByScore", () => {
  it("gives equal scores the same rank and skips the next ones", () => {
    const ranked = rankByScore([{ score: 90 }, { score: 90 }, { score: 85 }, { score: 60 }]);
    expect(ranked.map((r) => r.rank)).toEqual([1, 1, 3, 4]);
    expect(ranked.map((r) => r.tied)).toEqual([true, true, false, false]);
  });
});

describe("Radar scores", () => {
  const founders = getRadarFounders();

  it("weights add up to 100", () => {
    expect(Object.values(RADAR_WEIGHTS).reduce((a, b) => a + b, 0)).toBe(100);
  });

  it("every score is the sum of its parts, each within its maximum", () => {
    for (const f of founders) {
      expect(f.score).toBe(f.breakdown.reduce((s, p) => s + p.points, 0));
      for (const p of f.breakdown) {
        expect(p.points).toBeGreaterThanOrEqual(0);
        expect(p.points).toBeLessThanOrEqual(p.max);
      }
      expect(f.score).toBeLessThanOrEqual(100);
    }
  });

  it("is sorted by score, highest first, with ranks that match", () => {
    for (let i = 1; i < founders.length; i++) {
      expect(founders[i - 1].score).toBeGreaterThanOrEqual(founders[i].score);
      if (founders[i - 1].score === founders[i].score) expect(founders[i].rank).toBe(founders[i - 1].rank);
      else expect(founders[i].rank).toBe(i + 1);
    }
  });

  it("finds each founder by their page address", () => {
    for (const f of founders) expect(getRadarFounder(f.exit.id, f.id)?.name).toBe(f.name);
  });
});

describe("Exit data", () => {
  it("every deal has at least one https source and at least one named founder", () => {
    for (const e of getExits()) {
      expect(e.sources.length).toBeGreaterThan(0);
      for (const s of e.sources) expect(s.url).toMatch(/^https:\/\//);
      expect(e.founders.length).toBeGreaterThan(0);
    }
  });

  it("deal ids are unique and dates are valid", () => {
    const ids = getExits().map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const e of getExits()) expect(e.announced).toMatch(/^\d{4}-\d{2}(-\d{2})?$/);
  });
});
