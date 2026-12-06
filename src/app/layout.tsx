import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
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

// Serif used for page titles and founder names.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Founder Radar · Side Stage Ventures",
  description: "Spot founders leaving top Australian scale-ups early.",
};

// The layout wraps every page: header on top, page content below.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans text-stone-900">
        <Header />
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 pt-12 pb-20 sm:px-10">{children}</main>
        <footer className="border-t border-stone-200/70">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-xs text-stone-400 sm:px-10">
            <span>Prototype for a Side Stage Ventures application · Not affiliated</span>
            <span>Radar and Exit Radar use public news, with sources. New companies are from ASIC (CC BY 3.0 AU). Demo and Pipeline founders are fictional.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
