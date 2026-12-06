// Shared "shapes" of our data. TypeScript uses these to catch typos and mistakes.

export type PipelineStage =
  | "watching"
  | "contacted"
  | "meeting"
  | "diligence"
  | "invested"
  | "passed";

// The founder segments in our thesis. See src/lib/segments.ts.
export type SegmentKey = "scale-up" | "industry-veteran" | "repeat-founder";

export type ActionKey =
  | "watch"
  | "event"
  | "office-hours"
  | "coffee"
  | "priority"
  | "log";

export type Action = {
  key: ActionKey;
  label: string;
  short: string; // compact label for narrow spaces
  why: string;
};
