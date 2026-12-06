import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Founder Radar",
  description: "Founders from Australian startup sales, ranked by who to meet first.",
};

// The layout wraps every page: header on top, page content below.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-sm text-stone-900">
        <Header />
        <main className="mx-auto w-full max-w-5xl flex-1 px-5 pt-8 pb-16">{children}</main>
        <footer className="mx-auto w-full max-w-5xl px-5 py-6 text-xs text-stone-400">
          Prototype for a Side Stage Ventures application. Not affiliated. Data from public news and ASIC (CC BY 3.0 AU).
        </footer>
      </body>
    </html>
  );
}
