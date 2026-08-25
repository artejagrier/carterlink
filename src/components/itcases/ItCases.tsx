"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Section } from "@/components/ui/Section";
import { IT_CASES, CASE_STAGES, type ItCase } from "@/data/itcases";
import { TicketSimulator } from "@/components/simulations/TicketSimulator";
import { cn } from "@/lib/utils";

const priorityTone: Record<ItCase["priority"], string> = {
  LOW: "text-fg-dim bg-line/50",
  MEDIUM: "text-warn bg-warn/15",
  HIGH: "text-danger bg-danger/15",
};

const stageKey = ["symptoms", "observations", "process", "rootCause", "resolution", "verification"] as const;

export function ItCases() {
  return (
    <Section
      id="cases"
      index="08"
      label="IT CASES"
      title={
        <>
          Can you <span className="text-orange-bright">fix it?</span>
        </>
      }
      intro={
        <>
          Cameron documents technical problems as structured cases instead of just listing &ldquo;troubleshooting&rdquo;
          as a skill. I&apos;d rather show you how I work than tell you I know how — so start with a live ticket, make
          the calls yourself (wrong answers get explained, never punished), then browse the representative case library.
        </>
      }
    >
      {/* SIGNATURE: interactive ticket simulator */}
      <div className="mb-14">
        <div className="mb-4 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-orange pulse-node" />
          <span className="kicker text-orange-bright">SIGNATURE // IT TROUBLESHOOTING SIMULATOR</span>
        </div>
        <TicketSimulator />
      </div>

      {/* Case cards */}
      <div className="mb-4 flex items-center gap-3">
        <span className="kicker">CASE LIBRARY</span>
        <span className="hairline flex-1" />
        <span className="font-mono text-[10px] text-fg-muted">REPRESENTATIVE / SIMULATED</span>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {IT_CASES.map((c) => (
          <CaseCard key={c.id} c={c} />
        ))}
      </div>
      <p className="mt-4 font-mono text-[11px] text-fg-muted">
        Cases are clearly labeled representative/simulated scenarios — no fabricated real clients or incidents.
      </p>
    </Section>
  );
}

function CaseCard({ c }: { c: ItCase }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);

  return (
    <div className="panel overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex min-h-11 w-full min-w-0 flex-wrap items-center gap-3 px-4 py-3 text-left hover:bg-royal/5 sm:flex-nowrap"
        data-cursor="VIEW"
      >
        <span className="font-mono text-[11px] text-fg-muted">{c.code}</span>
        <span className="min-w-0 flex-1 font-display text-sm font-semibold text-fg">{c.title}</span>
        <span className={cn("rounded px-2 py-0.5 font-mono text-[9px]", priorityTone[c.priority])}>
          {c.priority}
        </span>
        <span className={cn("font-mono text-xs text-fg-muted transition-transform", open && "rotate-90")}>›</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-line"
          >
            <div className="space-y-3 p-4">
              {CASE_STAGES.map((label, i) => {
                const val = c[stageKey[i]];
                return (
                  <div key={label} className="grid grid-cols-1 gap-1 min-[390px]:grid-cols-[110px_1fr] min-[390px]:gap-3">
                    <span className="font-mono text-[9px] leading-5 tracking-wider text-orange-bright">{label}</span>
                    {Array.isArray(val) ? (
                      <ul className="space-y-0.5">
                        {val.map((v) => (
                          <li key={v} className="flex gap-2 text-xs text-fg-dim">
                            <span className="text-royal-bright">▹</span>
                            {v}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs leading-relaxed text-fg-dim">{val}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
