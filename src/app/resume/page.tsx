import type { Metadata } from "next";
import Link from "next/link";
import { IDENTITY, CONTACT } from "@/data/site";
import { EXPERIENCE } from "@/data/experience";
import { CREDENTIALS } from "@/data/credentials";
import { STACK } from "@/data/stack";
import { PROJECTS } from "@/data/projects";
import { PrintButton } from "@/components/ui/PrintButton";

export const metadata: Metadata = {
  title: "Resume",
  description: "Cameron Carter — resume. IT Support, Cybersecurity, Network Security, Backend Development.",
};

export default function ResumePage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-10 print:py-0">
      <div className="mb-6 flex items-center justify-between print:hidden">
        <Link href="/" className="font-mono text-xs text-fg-muted hover:text-orange-bright">
          ← BACK TO CARTER LINK
        </Link>
        <PrintButton />
      </div>

      <article className="rounded-xl border border-line bg-panel p-8 leading-relaxed print:border-0 print:bg-white print:p-0 print:text-black">
        <header className="border-b border-line pb-4 print:border-black/20">
          <h1 className="font-display text-3xl font-extrabold tracking-tight">{IDENTITY.name}</h1>
          <p className="mt-1 font-mono text-xs tracking-wide text-royal-bright print:text-black">
            {IDENTITY.positioning.join(" • ")}
          </p>
          <p className="mt-2 text-sm text-fg-dim print:text-black/70">{IDENTITY.remote}</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-fg-muted print:text-black/70">
            <span>{CONTACT.email}</span>
            <span>{CONTACT.github}</span>
            <span>{CONTACT.linkedin}</span>
          </div>
        </header>

        <p className="mt-4 text-sm text-fg-dim print:text-black/80">{IDENTITY.summary}</p>

        <Section title="EXPERIENCE">
          <ul className="space-y-3">
            {EXPERIENCE.map((r) => (
              <li key={r.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold">{r.company}</span>
                  <span className="font-mono text-[11px] text-fg-muted print:text-black/60">{r.period}</span>
                </div>
                <div className="text-sm text-royal-bright print:text-black/80">{r.title}</div>
                <p className="mt-0.5 text-xs text-fg-dim print:text-black/70">{r.points.join(" · ")}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="PROJECTS">
          <ul className="space-y-2">
            {PROJECTS.map((p) => (
              <li key={p.id}>
                <span className="font-semibold">{p.name}</span>{" "}
                <span className="text-xs text-fg-muted print:text-black/60">— {p.role}</span>
                <p className="text-xs text-fg-dim print:text-black/70">{p.responsibilities.join(" · ")}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="EDUCATION & TRAINING">
          <ul className="space-y-1.5">
            {CREDENTIALS.map((c) => (
              <li key={c.id} className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                <span>
                  <span className="font-semibold">{c.institution}</span>{" "}
                  <span className="text-xs text-fg-dim print:text-black/70">— {c.detail}</span>
                </span>
                <span className="font-mono text-[10px] text-orange-bright print:text-black/60">
                  [{c.status}]{c.note ? ` ${c.note}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="TECHNICAL SKILLS">
          <p className="text-sm text-fg-dim print:text-black/80">{STACK.map((s) => s.name).join(" · ")}</p>
        </Section>
      </article>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="mb-2 font-mono text-xs font-bold tracking-[0.2em] text-orange-bright print:text-black">{title}</h2>
      {children}
    </section>
  );
}
