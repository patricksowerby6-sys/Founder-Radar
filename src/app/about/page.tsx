import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow } from "@/components/Badges";
import { getExitFounders, getExits } from "@/lib/exits";
import { GITHUB_URL, VIDEO_URL } from "@/lib/links";

export const metadata: Metadata = { title: "About this build · Founder Radar" };

const card = "rounded-2xl border border-stone-200/80 bg-white p-6 shadow-card";
const link = "text-accent-ink underline decoration-accent-line underline-offset-4 hover:decoration-accent";

// About: the application in one page. The problem, the idea, the choices, and
// what comes next.
export default function AboutPage() {
  const deals = getExits().length;
  const founders = getExitFounders().length;

  const steps = [
    { title: "Find the sales", body: `${deals} Australian startup sales from 2021–2025, from public news.`, href: "/exits", label: "Exit Radar" },
    { title: "Estimate when they're free", body: "Founders usually stay 2–3 years with the buyer. The tool estimates when, and labels it as an estimate.", href: "/exits", label: "Timeline" },
    { title: "Rank who to meet first", body: `All ${founders} founders, scored on facts from the coverage, with the reasons shown.`, href: "/", label: "Radar" },
    { title: "Check if they've started", body: "A new company is the clearest sign. New ASIC registrations are where to look.", href: "/companies", label: "New companies" },
  ];

  const choices = [
    ["Real data only", "I started with made-up founders, then removed them. A small real sample shows more than a large fake one."],
    ["A deliberately small dataset", `This is an intro build: ${deals} hand-checked deals, so it stays simple and every fact can be checked.`],
    ["Facts, with sources", "Only people named in public coverage. Facts in my own words, linked to the article. No contact details."],
    ["No scraping", "No LinkedIn. That rules out job-change signals for now, and the Thesis page says so."],
    ["Estimates say they're estimates", "No deal stated an earn-out, so free dates assume a 24–36 month stay. Every date is marked “est.”"],
    ["No AI for its own sake", "I built an AI summary, then removed it: it added cost without adding facts."],
  ];

  const next = [
    "Scale up: hundreds of deals, collected automatically instead of by hand.",
    "Replace the 24–36 month guess with real stay lengths, measured from past founders.",
    "Find real earn-out terms in ASX announcements and ASIC filings.",
    "Link founders to new companies using ASIC director records.",
    "Map which LPs know each founder, so “who to call” becomes “who can introduce us”.",
    "Add a “not relevant, and why” button so partners' feedback tunes the score.",
  ];

  return (
    <div className="space-y-12">
      <div>
        <Eyebrow>About this build</Eyebrow>
        <h1 className="mt-2 font-display text-5xl tracking-tight text-stone-900">Why I built this</h1>
        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-stone-600">
          A prototype for my application to Side Stage Ventures&apos; Investment Engineer role. It isn&apos;t affiliated
          with or endorsed by Side Stage.
        </p>
        <p className="mt-4 flex flex-wrap gap-x-5 text-[14px]">
          {VIDEO_URL && (
            <a href={VIDEO_URL} target="_blank" rel="noopener noreferrer" className={link}>
              Watch the 2-min video
            </a>
          )}
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={link}>
            Read the code on GitHub
          </a>
        </p>
      </div>

      <section className="grid gap-4 md:grid-cols-2">
        <div className={card}>
          <Eyebrow>The problem</Eyebrow>
          <p className="mt-3 text-[15px] leading-relaxed text-stone-700">
            Big funds now buy the same founder-tracking tools, so the same founders get the same emails on the same day.
            The edge is in people other funds aren&apos;t looking at.
          </p>
        </div>
        <div className={card}>
          <Eyebrow>The idea</Eyebrow>
          <p className="mt-3 text-[15px] leading-relaxed text-stone-700">
            People who sold a startup quietly are among the most overlooked future founders. They&apos;ve done it once,
            their next move is fairly predictable, and almost nobody is watching.
          </p>
        </div>
      </section>

      <section>
        <h2 className="font-display text-3xl tracking-tight text-stone-900">How it works</h2>
        <ol className="mt-4 grid gap-4 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className={card}>
              <p className="text-[14px] font-medium text-stone-900">
                <span className="mr-1.5 text-accent-ink tabular-nums">{i + 1}.</span>
                {s.title}
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-stone-600">{s.body}</p>
              <Link href={s.href} className={`mt-2 inline-block text-[13px] ${link}`}>
                {s.label}
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="font-display text-3xl tracking-tight text-stone-900">Choices I made</h2>
        <dl className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {choices.map(([title, body]) => (
            <div key={title}>
              <dt className="text-[14px] font-medium text-stone-900">{title}</dt>
              <dd className="mt-1 text-[14px] leading-relaxed text-stone-600">{body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={card}>
        <Eyebrow>With more data and more time</Eyebrow>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-[14px] leading-relaxed text-stone-700 marker:text-stone-400">
          {next.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}
