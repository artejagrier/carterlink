"use client";

import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/Reveal";
import { CREDENTIALS, STATUS_LEGEND, type Credential, type CredStatus } from "@/data/credentials";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<CredStatus, { badge: string; dot: string }> = {
  CERTIFICATION: { badge: "border-ok/50 bg-ok/10 text-ok", dot: "bg-ok" },
  TRAINING: { badge: "border-orange-bright/50 bg-orange/10 text-orange-bright", dot: "bg-orange-bright" },
  COURSEWORK: { badge: "border-royal-bright/50 bg-royal/10 text-royal-bright", dot: "bg-royal-bright" },
  "IN PROGRESS": { badge: "border-warn/50 bg-warn/10 text-warn", dot: "bg-warn" },
};

function StatusBadge({ status }: { status: CredStatus }) {
  const s = STATUS_STYLE[status];
  return (
    <span className={cn("kicker inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5", s.badge)}>
      <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", s.dot)} />
      {status}
    </span>
  );
}

function CredCard({ cred, index }: { cred: Credential; index: number }) {
  return (
    <FadeIn delay={index * 0.05}>
      <article className="panel flex h-full flex-col rounded-xl border border-line p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-base font-bold tracking-tight text-fg sm:text-lg">{cred.institution}</h3>
          <StatusBadge status={cred.status} />
        </div>
        <p className="mt-2 text-sm leading-relaxed text-fg-dim">{cred.detail}</p>
        {cred.note && (
          <p className="mono mt-4 flex items-start gap-2 rounded-md border border-warn/40 bg-warn/5 px-3 py-2 text-xs leading-relaxed text-warn">
            <span aria-hidden className="mt-px">
              !
            </span>
            <span>{cred.note}</span>
          </p>
        )}
      </article>
    </FadeIn>
  );
}

export function Credentials() {
  return (
    <Section
      id="credentials"
      index="11"
      label="CREDENTIALS"
      title="Education & training — stated with precision."
      intro="Every item below is labeled by its exact status. Nothing is inflated: certifications, structured training, coursework and in-progress pathways are kept strictly distinct."
    >
      {/* Legend */}
      <FadeIn>
        <div className="panel mb-8 rounded-xl border border-line p-4 sm:p-5">
          <p className="kicker mb-3 text-fg-muted">Status legend</p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {STATUS_LEGEND.map((l) => (
              <li key={l.status} className="flex flex-col gap-1.5">
                <StatusBadge status={l.status} />
                <span className="text-xs leading-relaxed text-fg-dim">{l.blurb}</span>
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CREDENTIALS.map((cred, i) => (
          <CredCard key={cred.id} cred={cred} index={i} />
        ))}
      </div>
    </Section>
  );
}
