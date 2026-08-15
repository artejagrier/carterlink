"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Section } from "@/components/ui/Section";
import { LAB_NODES, LAB_DISCLAIMER } from "@/data/lab";
import { SocLab } from "@/components/simulations/SocLab";
import { HardwareDiagnostic } from "@/components/simulations/HardwareDiagnostic";
import { BuildNetwork } from "@/components/simulations/BuildNetwork";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "soc", label: "SOC INCIDENT", node: <SocLab /> },
  { id: "hardware", label: "HARDWARE DIAGNOSTIC", node: <HardwareDiagnostic /> },
  { id: "network", label: "BUILD THE NETWORK", node: <BuildNetwork /> },
] as const;

export function TheLab() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("soc");
  const active = TABS.find((t) => t.id === tab)!;

  return (
    <Section
      id="lab"
      index="07"
      label="THE LAB"
      title={
        <>
          Where the <span className="text-orange-bright">work</span> actually happens.
        </>
      }
      intro="Hands-on environments across security, networking, Linux, web-security, backend and game dev. Then run three of them yourself."
    >
      {/* lab node overview */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LAB_NODES.map((n) => (
          <div key={n.id} className="panel group p-4 transition-colors hover:border-line-bright">
            <div className="flex items-center gap-2">
              <span className={cn("h-2 w-2 rounded-full", n.tone === "orange" ? "bg-orange" : "bg-royal", "pulse-node")} />
              <span className={cn("font-mono text-xs font-bold tracking-wide", n.tone === "orange" ? "text-orange-bright" : "text-royal-bright")}>
                {n.label}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-fg-dim">{n.summary}</p>
            <ul className="mt-3 flex flex-wrap gap-1">
              {n.work.map((w) => (
                <li key={w} className="rounded border border-line/70 bg-bg/40 px-1.5 py-0.5 font-mono text-[9px] text-fg-muted">
                  {w}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-4 font-mono text-[11px] text-fg-muted">⚠ {LAB_DISCLAIMER}</p>

      {/* interactive labs */}
      <div className="mt-12">
        <div className="mb-4 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-orange pulse-node" />
          <span className="kicker text-orange-bright">INTERACTIVE LABS // RUN THEM YOURSELF</span>
        </div>

        {/* tabs */}
        <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Interactive labs">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              data-cursor="RUN"
              className={cn(
                "rounded-lg border px-3.5 py-2 font-mono text-[11px] tracking-wide transition-colors",
                tab === t.id ? "border-orange bg-orange/10 text-orange-bright" : "border-line-bright bg-panel-2/50 text-fg-dim hover:border-royal hover:text-royal-bright",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            role="tabpanel"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? {} : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {active.node}
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
}
