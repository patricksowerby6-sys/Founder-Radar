import { describe, expect, it } from "vitest";
import { AS_OF } from "@/lib/dates";
import { type Exit, freeWindow } from "@/lib/exits";

// A made-up deal used only to test the date maths.
const deal = (announced: string, earnOutMonths: number | null = null): Exit => ({
  id: "test",
  company: "Test Co",
  what: "",
  city: "",
  acquirer: "Buyer",
  announced,
  dealSize: null,
  dealType: "trade sale",
  founders: [{ name: "A Founder" }],
  earnOut: { mentioned: earnOutMonths !== null, months: earnOutMonths },
  afterDeal: null,
  sources: [],
});

describe("freeWindow", () => {
  it("assumes 2–4 years with the buyer when coverage doesn't say", () => {
    const w = freeWindow(deal("2024-10-15"));
    expect(w).toMatchObject({ early: "2026-10-15", late: "2028-10-15", basis: "default" });
  });

  it("assumes 4–5 years when coverage says the founder stayed on", () => {
    const w = freeWindow(deal("2024-10-15"), { name: "A", stayed: true });
    expect(w).toMatchObject({ early: "2028-10-15", late: "2029-10-15", basis: "stayed", status: "upcoming" });
  });

  it("handles month-only dates", () => {
    expect(freeWindow(deal("2023-09"))).toMatchObject({ early: "2025-09-01", late: "2027-09-01" });
  });

  it("uses a stated earn-out instead of the default", () => {
    expect(freeWindow(deal("2025-01-01", 18))).toMatchObject({
      early: "2026-07-01",
      late: "2026-07-01",
      basis: "earn-out",
    });
  });

  it("treats a founder who left at the sale as free from the sale date", () => {
    const w = freeWindow(deal("2022-04-01"), { name: "A", leftAtDeal: true });
    expect(w).toMatchObject({ early: "2022-04-01", late: "2022-04-01", basis: "left", status: "free" });
  });

  it("treats a founder checked as having started again or investing as free", () => {
    const now = { status: "investing" as const, text: "Angel investor" };
    const w = freeWindow(deal("2024-10-15"), { name: "A", stayed: true, now });
    expect(w).toMatchObject({ basis: "checked", status: "free" });
  });

  it("sets status against the data date", () => {
    expect(AS_OF).toBe("2026-12-06");
    expect(freeWindow(deal("2024-10-15")).status).toBe("open"); // inside the window
    expect(freeWindow(deal("2025-06-01")).status).toBe("upcoming"); // window starts 2027
    expect(freeWindow(deal("2021-09-01")).status).toBe("free"); // window ended 2025
  });
});
