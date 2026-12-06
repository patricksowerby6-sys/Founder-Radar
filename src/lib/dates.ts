import exits from "@/data/exits.json";

// The date the data was collected. Every estimate is "as of" this day.
export const AS_OF = exits.collected;

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
