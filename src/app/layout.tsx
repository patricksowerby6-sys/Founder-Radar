import type { Metadata } from "next";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://founder-radar-delta.vercel.app"),
  title: "Founder Radar",
  description: "Founders from Australian startup sales, ranked by who to meet first.",
  openGraph: {
    title: "Founder Radar",
    description: "Founders from Australian startup sales, ranked by who to meet first.",
    url: "/",
    siteName: "Founder Radar",
    type: "website",
  },
};

// The layout wraps every page: header on top, page content below.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-5 pb-12">{children}</main>
        <footer className="border-t border-gray-300 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-3 text-xs text-gray-500">
            Prototype for a Side Stage Ventures application. Not affiliated. Data from public news and ASIC (CC BY
            3.0 AU).
          </div>
        </footer>
      </body>
    </html>
  );
}
