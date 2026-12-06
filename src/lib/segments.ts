import type { SegmentKey } from "./types";

// Founder segments: groups of people we think produce outlier founders, and why.
// These are our hypotheses, written to be argued with, not facts.

export type Segment = {
  key: SegmentKey;
  name: string;
  short: string; // label for chips
  thesis: string; // one sentence
  why: string[]; // what makes this group produce good founders
  signals: string[]; // what a strong founder from this group looks like
  risks: string[]; // where the thesis breaks
  howWeSpot: string; // how the app finds them
  source?: { href: string; label: string }; // the page that finds them
};

export const SEGMENTS: Segment[] = [
  {
    key: "scale-up",
    name: "Ex-scale-up operators",
    short: "Ex-scale-up",
    thesis:
      "People who helped an Australian company go from hundreds to thousands of staff have already seen what the next stage looks like, and leave with a network of future hires and customers.",
    why: [
      "They've watched a company scale up close, so they skip the mistakes first-time founders make.",
      "Australia's scale-ups (Canva, Atlassian, Airwallex and others) now have a large alumni base, and many vest out in years 4 to 6.",
      "Their former colleagues are their first hires, and that network is visible to us early.",
    ],
    signals: [
      "3+ years in a role that owned something end to end, not just a function",
      "Building in or next to the problem they solved at the scale-up",
      "Moves quickly from leaving to a domain, waitlist or first hire",
    ],
    risks: [
      "Big-company habits: hiring too fast, building process before product",
      "Every seed fund watches this group, so it's crowded and prices are high",
      "Many leave for a sabbatical or another big job, not a startup",
    ],
    howWeSpot: "Departure from a known scale-up, followed by building signals, ranked on the Radar.",
  },
  {
    key: "industry-veteran",
    name: "Industry veterans using AI",
    short: "Industry veteran",
    thesis:
      "Someone with 10+ years inside a traditional industry knows exactly which expensive, repetitive work AI can now do. They can build the product and sell it to people who already trust them.",
    why: [
      "AI just made software for paperwork-heavy industries (construction, insurance, agriculture, mining) cheap to build. The scarce part is knowing the workflow, and they have it.",
      "They often come with first customers attached: former colleagues, suppliers and clients.",
      "Few investors look here, because they don't come from the tech scene. That's the edge for a fund that does.",
    ],
    signals: [
      "10+ years in one industry, ideally running the process they're automating",
      "Hands-on with AI tools: prototypes, demos or public posts, not just a deck",
      "Early users from their own industry, or a technical co-founder joining",
    ],
    risks: [
      "No technical co-founder, so the product stalls after a prototype",
      "Selling to slow-moving industries means long sales cycles",
      "A consulting business dressed up as a startup",
    ],
    howWeSpot:
      "Departure from a large company in a traditional industry, plus AI building signals. New ASIC companies that pair an industry word with AI are flagged as possible matches.",
    source: { href: "/companies", label: "See new companies" },
  },
  {
    key: "repeat-founder",
    name: "Repeat founders after a quiet exit",
    short: "Repeat founder",
    thesis:
      "Someone who has already built and sold a startup knows how to do it again, and often starts again once they're free of the buyer. The ones who sold quietly get far less attention than the headline names.",
    why: [
      "They've done the whole journey once: building, hiring, raising and selling a company.",
      "Their next move is fairly predictable: most stay with the buyer for 2–3 years, then leave.",
      "Small and undisclosed sales barely make the news, so few funds track those founders.",
    ],
    signals: [
      "Their stay with the buyer is ending, or they've already left",
      "A new company registered, or early hires from their old team",
      "Building in the same space, where they already have customers and credibility",
    ],
    risks: [
      "After a good payout, some don't want to do it again, or only want to angel invest",
      "A small exit can hide a weak business that was sold off cheaply",
      "Our free dates are estimates; real earn-out terms are rarely public",
    ],
    howWeSpot:
      "Track startup sales from public news, estimate when each founder is likely free, and watch for building signals once that window opens. These are real people, so we don't invent sample signals for them.",
    source: { href: "/exits", label: "Open Exit Radar" },
  },
];

export const SEGMENT_BY_KEY = Object.fromEntries(SEGMENTS.map((s) => [s.key, s])) as Record<SegmentKey, Segment>;
