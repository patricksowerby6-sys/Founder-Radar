import type { Metadata } from "next";

// The Pipeline page is a client component, so its tab title is set here.
export const metadata: Metadata = { title: "Pipeline · Founder Radar" };

export default function PipelineLayout({ children }: LayoutProps<"/pipeline">) {
  return children;
}
