import data from "@/data/asic-companies.json";

// Real, newly registered Australian companies from ASIC's public register.
// Refresh with `npm run import:asic` (see scripts/import-asic.mjs).

export type NewCompany = {
  name: string;
  acn: string;
  abn: string | null;
  type: "Proprietary" | "Public";
  registered: string; // YYYY-MM-DD
  matched: string[]; // which name rules it matched, e.g. ["AI", "Labs"]
};

export const ASIC = {
  source: data.source,
  importedAt: data.importedAt,
  window: data.window,
  totalRegistered: data.totalRegistered,
  rules: data.rules,
  companies: data.companies as NewCompany[],
};

// ASIC stores names in capitals. Show them in title case, but keep short
// all-caps words (AI, HQ, AU) and legal suffixes readable.
const KEEP_UPPER = new Set(["AI", "HQ", "AU", "NZ", "IT", "IOT", "AR", "VR", "XR", "3D", "B2B", "SAAS"]);

export function displayName(asicName: string) {
  return asicName
    .replace(/\bPTY\.? LTD\.?$/i, "Pty Ltd")
    .replace(/\bLIMITED$/i, "Limited")
    .split(" ")
    .map((w) => (KEEP_UPPER.has(w) || /\d/.test(w) || w === "Pty" || w === "Ltd" || w === "Limited"
      ? w
      : w.charAt(0) + w.slice(1).toLowerCase()))
    .join(" ");
}

// Thesis match: a tech-looking company whose name also names a traditional
// industry is a possible "industry veteran using AI" startup (see /thesis).
// Name-only, so it's a prompt to look closer, not a conclusion.
const INDUSTRIES: { label: string; pattern: RegExp }[] = [
  { label: "Construction", pattern: /\b(CONSTRUCT\w*|BUILD\w*|PROPERTY|PROPTECH)\b/ },
  { label: "Insurance", pattern: /\b(CLAIMS?|INSUR\w*)\b/ },
  { label: "Agriculture", pattern: /\b(AGRI\w*|AGTECH|FARM\w*|CROP\w*|PADDOCK)\b/ },
  { label: "Mining & energy", pattern: /\b(MINING|MINERALS?|ENERGY)\b/ },
  { label: "Health", pattern: /\b(HEALTH\w*|MEDICAL|CLINIC\w*|CARE)\b/ },
  { label: "Legal & finance", pattern: /\b(LEGAL|LAW|COMPLIANCE|FINANCE|ACCOUNT\w*|PAYROLL)\b/ },
  { label: "Logistics", pattern: /\b(LOGISTIC\w*|FREIGHT|TRANSPORT|FLEET|SUPPLY)\b/ },
  { label: "Industry", pattern: /\b(ENGINEERING|MANUFACTUR\w*|EDUCATION|TRADES?)\b/ },
];

export function industryOf(asicName: string): string | null {
  return INDUSTRIES.find((i) => i.pattern.test(asicName))?.label ?? null;
}

// Public ABN Lookup page for a company (free, no login).
export function abnLookupUrl(abn: string) {
  return `https://abr.business.gov.au/ABN/View?abn=${abn}`;
}

// "123 456 789" style, as ASIC prints ACNs.
export function formatAcn(acn: string) {
  return acn.replace(/^(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3");
}
