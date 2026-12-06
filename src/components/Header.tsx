"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Radar" },
  { href: "/thesis", label: "Thesis" },
  { href: "/exits", label: "Exit Radar" },
  { href: "/companies", label: "New companies" },
  { href: "/pipeline", label: "Pipeline" },
];

function RadarMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="10" className="stroke-accent/25" strokeWidth="1.25" />
      <circle cx="11" cy="11" r="6" className="stroke-accent/50" strokeWidth="1.25" />
      <circle cx="11" cy="11" r="2.25" className="fill-accent" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-20 border-b border-stone-200/70 bg-stone-50/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6 sm:px-10">
        <div className="flex h-full items-center gap-10">
          <Link href="/" className="flex items-center gap-2.5">
            <RadarMark />
            <span className="text-[15px] font-semibold tracking-tight">Founder Radar</span>
            <span className="hidden text-[13px] text-stone-400 sm:inline">· Side Stage Ventures</span>
          </Link>
          <nav className="flex h-full gap-6 text-[14px]">
            {NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/" || pathname.startsWith("/founder") || pathname.startsWith("/scoring")
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative flex h-full items-center transition-colors ${
                    active ? "font-medium text-stone-900" : "text-stone-500 hover:text-stone-900"
                  }`}
                >
                  {item.label}
                  {active && <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-accent" />}
                </Link>
              );
            })}
          </nav>
        </div>
        {/* Say which kind of data this page shows, so real and sample never blur. */}
        {pathname.startsWith("/companies") || pathname.startsWith("/exits") ? (
          <span className="rounded-md border border-accent-line bg-accent-soft px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-accent-ink uppercase">
            {pathname.startsWith("/exits") ? "Real data · public news" : "Real data · ASIC"}
          </span>
        ) : (
          <span className="rounded-md border border-dashed border-stone-300 bg-white px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-stone-600 uppercase">
            Sample data
          </span>
        )}
      </div>
    </header>
  );
}
