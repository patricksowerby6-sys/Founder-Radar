import type { PipelineStage } from "./types";

export const STAGE_LABELS: Record<PipelineStage, string> = {
  watching: "Watching",
  contacted: "Contacted",
  meeting: "Meeting",
  diligence: "Diligence",
  invested: "Invested",
  passed: "Passed",
};

export const STAGES = Object.keys(STAGE_LABELS) as PipelineStage[];

// Board columns. The last column holds both outcomes.
export const COLUMNS: { title: string; stages: PipelineStage[] }[] = [
  { title: "Watching", stages: ["watching"] },
  { title: "Contacted", stages: ["contacted"] },
  { title: "Meeting", stages: ["meeting"] },
  { title: "Diligence", stages: ["diligence"] },
  { title: "Invested / Passed", stages: ["invested", "passed"] },
];
