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
    <header className="border-b border-stone-200">
      <div className="mx-auto flex h-12 max-w-5xl items-center gap-6 px-5">
        <Link href="/" className="shrink-0 text-sm font-semibold">
          Founder Radar
        </Link>
        <nav className="flex min-w-0 gap-4 overflow-x-auto text-sm [scrollbar-width:none]">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap ${
                isActive(item.href, pathname) ? "text-stone-900" : "text-stone-500 hover:text-stone-900"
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
