"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/Reveal";
import { EXPERIENCE, type Role } from "@/data/experience";
import { cn } from "@/lib/utils";

function RoleCard({ role, index }: { role: Role; index: number }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<boolean>(Boolean(role.emphasis));
  const panelId = `role-panel-${role.id}`;
  const btnId = `role-btn-${role.id}`;

  return (
    <FadeIn delay={index * 0.04} className="relative pl-12 sm:pl-16">
      {/* spine node */}
      <span
        aria-hidden
        className={cn(
          "absolute left-[10px] top-6 -translate-x-1/2 sm:left-[18px]",
          "flex h-4 w-4 items-center justify-center rounded-full border",
          role.emphasis
            ? "border-orange-bright bg-orange/20"
            : role.technical
              ? "border-royal-bright bg-royal/15"
              : "border-line-bright bg-panel",
        )}
      >
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            role.emphasis ? "pulse-node bg-orange-bright" : role.technical ? "bg-royal-bright" : "bg-fg-muted",
          )}
        />
      </span>

      <div
        className={cn(
          "panel rounded-xl border p-5 sm:p-6",
          role.emphasis ? "panel-glow border-orange-bright/60" : "border-line",
        )}
      >
        <button
          id={btnId}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex w-full items-start justify-between gap-4 text-left"
        >
          <span className="min-w-0">
            <span className="flex flex-wrap items-center gap-2">
              <span className="font-display text-lg font-bold tracking-tight text-fg sm:text-xl">{role.company}</span>
              {role.emphasis && (
                <span className="kicker rounded-sm border border-orange-bright/50 bg-orange/10 px-2 py-0.5 text-orange-bright">
                  PRIMARY TECHNICAL ROLE
                </span>
              )}
              {!role.emphasis && role.technical && (
                <span className="kicker rounded-sm border border-royal-bright/40 bg-royal/10 px-2 py-0.5 text-royal-bright">
                  TECHNICAL
                </span>
              )}
            </span>
            <span className="mt-1 block text-sm text-fg-dim sm:text-base">{role.title}</span>
            <span className="mono mt-1 block text-xs text-fg-muted">{role.period}</span>
          </span>

          <span
            aria-hidden
            className={cn(
              "mt-1 shrink-0 text-fg-muted transition-transform duration-300 group-hover:text-fg-dim",
              open && "rotate-90",
              role.emphasis && "text-orange-bright",
            )}
          >
            ▸
          </span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              key="content"
              initial={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
              animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <ul className="mt-4 grid gap-x-6 gap-y-2 border-t border-line pt-4 sm:grid-cols-2">
                {role.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm leading-relaxed text-fg-dim">
                    <span
                      aria-hidden
                      className={cn(
                        "mt-1.5 h-1 w-1 shrink-0 rounded-full",
                        role.emphasis ? "bg-orange-bright" : "bg-royal-bright",
                      )}
                    />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </FadeIn>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      index="10"
      label="EXPERIENCE"
      title="A working record — technical and operational."
      intro="A connected timeline of real roles. The emphasized position is the primary hands-on technical role; everything else is stated exactly as it happened."
    >
      <div className="relative">
        {/* spine line */}
        <span
          aria-hidden
          className="absolute bottom-6 left-[10px] top-6 w-px bg-gradient-to-b from-royal-bright/60 via-line-bright to-transparent sm:left-[18px]"
        />
        <ol className="space-y-6">
          {EXPERIENCE.map((role, i) => (
            <li key={role.id}>
              <RoleCard role={role} index={i} />
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
