"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Radar" },
  { href: "/exits", label: "Exit Radar" },
  { href: "/thesis", label: "Thesis" },
  { href: "/companies", label: "New companies" },
  { href: "/pipeline", label: "Pipeline" },
  { href: "/about", label: "About" },
];

// Which kind of data a page shows, so real and sample never blur.
function dataLabel(pathname: string) {
  if (pathname.startsWith("/companies")) return { real: true, text: "Real data · ASIC" };
  if (pathname.startsWith("/thesis") || pathname.startsWith("/about")) return { real: true, text: "Real data" };
  return { real: true, text: "Real data · public news" };
}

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
  const label = dataLabel(pathname);
  return (
    <header className="sticky top-0 z-20 border-b border-stone-200/70 bg-stone-50/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6 sm:px-10">
        <div className="flex h-full min-w-0 flex-1 items-center gap-5 sm:gap-8">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <RadarMark />
            <span className="hidden text-[15px] font-semibold tracking-tight whitespace-nowrap sm:inline">Founder Radar</span>
            <span className="hidden text-[13px] whitespace-nowrap text-stone-400 xl:inline">· Side Stage Ventures</span>
          </Link>
          <nav className="flex h-full min-w-0 gap-5 overflow-x-auto text-[14px] [scrollbar-width:none]">
            {NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/" || /^\/exits\/[^/]+\/[^/]+/.test(pathname)
                  : item.href === "/exits"
                    ? pathname === "/exits" || /^\/exits\/[^/]+\/?$/.test(pathname)
                    : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative flex h-full items-center whitespace-nowrap transition-colors ${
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
        <span
          className={
            label.real
              ? "hidden rounded-md border border-accent-line bg-accent-soft px-2.5 whitespace-nowrap lg:inline-block py-1 text-[10px] font-semibold tracking-[0.16em] text-accent-ink uppercase"
              : "hidden rounded-md border border-dashed border-stone-300 bg-white px-2.5 whitespace-nowrap lg:inline-block py-1 text-[10px] font-semibold tracking-[0.16em] text-stone-600 uppercase"
          }
        >
          {label.text}
        </span>
      </div>
    </header>
  );
}
