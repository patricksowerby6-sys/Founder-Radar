import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle, a } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found · Founder Radar" };

// Shown for any address that doesn't exist.
export default function NotFound() {
  return (
    <PageTitle title="Page not found">
      That page doesn&apos;t exist.{" "}
      <Link href="/" className={a}>
        Go to the Radar
      </Link>
      .
    </PageTitle>
  );
}
