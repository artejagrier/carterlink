"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/Reveal";
import {
  STACK,
  STACK_FILTERS,
  type StackCategory,
  type TechItem,
} from "@/data/stack";
import { cn } from "@/lib/utils";

type Filter = "ALL" | StackCategory;

export function TechInventory() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("ALL");
  const [selected, setSelected] = useState<string | null>(null);

  const items = useMemo<TechItem[]>(
    () =>
      STACK.filter(
        (t) => filter === "ALL" || t.categories.includes(filter as StackCategory),
      ),
    [filter],
  );

  const expandTransition = reduce
    ? { duration: 0 }
    : { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <Section
      id="stack"
      index="04"
      label="STACK"
      title="TECH INVENTORY"
      intro={
        <p>
          The working toolkit — networking, security, systems and development.
          Filter by domain, then open any item to read where and how it&apos;s
          actually used.
        </p>
      }
    >
      {/* Filter bar */}
      <FadeIn>
        <div
          role="group"
          aria-label="Filter tech inventory by category"
          className="flex flex-wrap gap-2"
        >
          {STACK_FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setFilter(f);
                  setSelected(null);
                }}
                className={cn(
                  "rounded-[10px] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange",
                  active
                    ? "border border-orange bg-orange/10 text-orange-bright shadow-[0_0_20px_rgba(255,90,0,0.2)]"
                    : "border border-line-bright bg-panel/60 text-fg-dim hover:border-royal hover:text-royal-bright",
                )}
              >
                {f}
              </button>
            );
          })}
        </div>
      </FadeIn>

      {/* Item grid */}
      <motion.div
        layout={!reduce}
        className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((item) => {
            const isOpen = selected === item.name;
            return (
              <motion.div
                key={item.name}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={expandTransition}
                className={cn(
                  "panel overflow-hidden rounded-[14px]",
                  isOpen && "sm:col-span-2 lg:col-span-3",
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`tech-context-${slug(item.name)}`}
                  onClick={() => setSelected(isOpen ? null : item.name)}
                  className={cn(
                    "group flex w-full flex-col items-start gap-3 p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange",
                    isOpen
                      ? "text-orange-bright"
                      : "hover:bg-panel-2/60",
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-3">
                    <span
                      className={cn(
                        "font-display text-base font-semibold tracking-tight",
                        isOpen ? "text-orange-bright" : "text-fg",
                      )}
                    >
                      {item.name}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "mono text-lg leading-none transition-transform",
                        isOpen
                          ? "text-orange-bright"
                          : "text-fg-muted group-hover:text-royal-bright",
                      )}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {item.categories.map((c) => (
                      <span
                        key={c}
                        className="rounded-md border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`tech-context-${slug(item.name)}`}
                      key="context"
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={expandTransition}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-line px-5 py-4">
                        <p className="max-w-3xl text-sm leading-relaxed text-fg-dim">
                          {item.context}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}

function slug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
