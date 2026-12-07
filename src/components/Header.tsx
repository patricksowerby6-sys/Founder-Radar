"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Radar" },
  { href: "/exits", label: "Exits" },
  { href: "/thesis", label: "Thesis" },
  { href: "/companies", label: "New companies" },
  { href: "/pipeline", label: "Pipeline" },
  { href: "/about", label: "About" },
];

function isActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/" || /^\/exits\/[^/]+\/[^/]+/.test(pathname);
  if (href === "/exits") return pathname === "/exits" || /^\/exits\/[^/]+\/?$/.test(pathname);
  return pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  return (
    <header className="bg-[#1f2937] text-gray-300">
      <div className="mx-auto flex h-10 max-w-6xl items-stretch gap-5 px-4">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-semibold text-white">
          <span className="inline-block h-3 w-3 bg-accent" aria-hidden />
          Founder Radar
        </Link>
        <nav className="flex min-w-0 items-stretch overflow-x-auto [scrollbar-width:none]">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center border-b-2 px-2.5 whitespace-nowrap ${
                isActive(item.href, pathname)
                  ? "border-white text-white"
                  : "border-transparent hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
