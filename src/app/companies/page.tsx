import type { Metadata } from "next";
import Link from "next/link";
import { CompanyList } from "@/components/CompanyList";
import { PageTitle, a } from "@/components/ui";
import { ASIC } from "@/lib/companies";
import { formatDate } from "@/lib/dates";

export const metadata: Metadata = { title: "New companies · Founder Radar" };

// New companies: real registrations from ASIC, filtered to tech-looking names.
export default function CompaniesPage() {
  const { companies, window, totalRegistered, rules, source } = ASIC;

  return (
    <div>
      <PageTitle title="New companies">
        {companies.length} of {totalRegistered.toLocaleString("en-AU")} Australian companies registered{" "}
        {formatDate(window.from)} – {formatDate(window.to)} have tech-sounding names. Matched by name only, from the{" "}
        <a href={source.url} target="_blank" rel="noopener noreferrer" className={a}>
          ASIC register
        </a>
        , which doesn&apos;t list directors. Shown first: names that also name a traditional industry, the{" "}
        <Link href="/thesis" className={a}>
          Thesis&apos;s
        </Link>{" "}
        third group.
      </PageTitle>
      <CompanyList companies={companies} rules={rules} />
    </div>
  );
}
