// Shared "shapes" of our data. TypeScript uses these to catch typos and mistakes.

export type SignalType =
  | "left" // left the scale-up
  | "exploring" // publicly exploring an idea
  | "domain" // registered a domain
  | "waitlist" // launched a waitlist or website
  | "hiring" // hiring a first engineer
  | "raised"; // raised funding

export type Signal = {
  type: SignalType;
  date: string; // YYYY-MM-DD
  detail: string;
};

export type PipelineStage =
  | "watching"
  | "contacted"
  | "meeting"
  | "diligence"
  | "invested"
  | "passed";

// The founder segments in our thesis. See src/lib/segments.ts.
export type SegmentKey = "scale-up" | "industry-veteran" | "repeat-founder";

export type Founder = {
  id: string;
  name: string;
  formerCompany: string;
  role: string;
  tenureYears: number;
  location: string;
  segment: SegmentKey;
  background: string;
  signals: Signal[];
  warmPath?: string;
  pipelineStage: PipelineStage;
};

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

// One part of a founder's score, with the reason it scored what it did.
export type ScorePart = {
  key: "stage" | "freshness" | "corroboration" | "experience" | "warmPath";
  label: string;
  points: number;
  max: number;
  reason: string;
};

export type ScoredFounder = Founder & {
  score: number;
  breakdown: ScorePart[];
  action: Action;
  latestSignal: Signal;
  topSignal: Signal;
};
