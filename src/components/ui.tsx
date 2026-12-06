import type { ReactNode } from "react";

// Plain building blocks so every page looks the same: a title, a short line
// under it, and simple tables.

export function PageTitle({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="mb-6">
      <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
      {children && <p className="mt-1 max-w-2xl text-stone-500">{children}</p>}
    </div>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="mb-2 font-semibold">{children}</h2>;
}

export const tbl = {
  table: "w-full border-collapse",
  th: "border-b border-stone-200 py-2 pr-4 text-left text-xs font-normal text-stone-500",
  td: "border-b border-stone-100 py-2 pr-4 align-top",
};

export const a = "underline decoration-stone-300 underline-offset-2 hover:decoration-stone-900";

export function Score({ score }: { score: number }) {
  return (
    <span className={`tabular-nums ${score >= 70 ? "font-semibold text-accent" : "text-stone-500"}`}>{score}</span>
  );
}
