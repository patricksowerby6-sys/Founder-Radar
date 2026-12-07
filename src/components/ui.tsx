import type { ReactNode } from "react";

// Shared building blocks so every page looks the same: a title bar, section
// headings, bordered data tables and blue links.

export function PageTitle({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="mb-4 border-b border-gray-300 pb-3">
      <h1 className="text-lg font-semibold">{title}</h1>
      {children && <p className="mt-0.5 max-w-3xl text-gray-600">{children}</p>}
    </div>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="mb-2 text-xs font-semibold tracking-wide text-gray-600 uppercase">{children}</h2>;
}

export const tbl = {
  table: "w-full border-collapse border border-gray-300 bg-white",
  th: "border-b border-gray-300 bg-gray-100 px-2.5 py-1.5 text-left text-[11px] font-semibold tracking-wide text-gray-600 uppercase",
  td: "border-b border-gray-200 px-2.5 py-1.5 align-top",
};

// Links: blue, underline on hover.
export const a = "text-accent hover:underline";
export const nameLink = "font-medium text-accent hover:underline";
export const more = "cursor-pointer text-accent hover:underline";

// Score with a small bar, so the table can be scanned by eye.
export function Score({ score, bar = true }: { score: number; bar?: boolean }) {
  const high = score >= 70;
  return (
    <span className="inline-flex items-center justify-end gap-1.5">
      {bar && (
        <span className="hidden h-1.5 w-10 bg-gray-200 sm:inline-block">
          <span className={`block h-full ${high ? "bg-accent" : "bg-gray-400"}`} style={{ width: `${score}%` }} />
        </span>
      )}
      <span className={`w-6 text-right tabular-nums ${high ? "font-semibold text-accent-ink" : "text-gray-600"}`}>
        {score}
      </span>
    </span>
  );
}
