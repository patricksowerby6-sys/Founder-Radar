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

// Public ABN Lookup page for a company (free, no login).
export function abnLookupUrl(abn: string) {
  return `https://abr.business.gov.au/ABN/View?abn=${abn}`;
}

// "123 456 789" style, as ASIC prints ACNs.
export function formatAcn(acn: string) {
  return acn.replace(/^(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3");
}
