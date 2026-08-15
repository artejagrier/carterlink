"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { HARDWARE, HARDWARE_SCENARIO, HARDWARE_RESOLUTION } from "@/data/hardware";
import { cn } from "@/lib/utils";

const toneClass: Record<string, string> = { ok: "text-ok", warn: "text-warn", danger: "text-danger" };
const dotClass: Record<string, string> = { ok: "bg-ok", warn: "bg-warn", danger: "bg-danger" };

export function HardwareDiagnostic() {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState<string>(HARDWARE[0].id);
  const [inspected, setInspected] = useState<Set<string>>(new Set([HARDWARE[0].id]));
  const [guess, setGuess] = useState<string | null>(null);

  const active = HARDWARE.find((h) => h.id === selected)!;
  const culprit = HARDWARE.find((h) => h.culprit)!;

  const select = (id: string) => {
    setSelected(id);
    setInspected((s) => new Set(s).add(id));
  };

  return (
    <div className="panel overflow-hidden">
      <div className="flex items-center gap-3 border-b border-line bg-panel-2/60 px-4 py-3">
        <span className="font-mono text-xs font-bold text-orange-bright">CAN YOU DIAGNOSE IT?</span>
        <span className="ml-auto font-mono text-[10px] text-fg-muted">SYSTEM SCAN</span>
      </div>

      <div className="p-5">
        <p className="rounded-lg border border-line bg-bg/40 p-3 text-sm italic leading-relaxed text-fg-dim">
          {HARDWARE_SCENARIO}
        </p>

        {/* category selector */}
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {HARDWARE.map((h) => {
            const worst = h.reading.reduce((acc, r) => (r.tone === "danger" ? "danger" : r.tone === "warn" && acc !== "danger" ? "warn" : acc), "ok" as string);
            return (
              <button
                key={h.id}
                onClick={() => select(h.id)}
                aria-pressed={selected === h.id}
                data-cursor="VIEW"
                className={cn(
                  "flex flex-col items-center gap-1.5 rounded-lg border px-2 py-3 transition-colors",
                  selected === h.id ? "border-royal bg-royal/10" : "border-line bg-panel-2/50 hover:border-line-bright",
                )}
              >
                <span className={cn("h-2 w-2 rounded-full", dotClass[worst], worst !== "ok" && "pulse-node")} />
                <span className="font-mono text-[10px] tracking-wide text-fg-dim">{h.label}</span>
              </button>
            );
          })}
        </div>

        {/* readings */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? {} : { opacity: 0, y: -8 }}
            className="mt-4 rounded-lg border border-line bg-black/40 p-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-fg">{active.label}</span>
              <button
                onClick={() => setGuess(active.id)}
                className={cn(
                  "rounded border px-2.5 py-1 font-mono text-[9px] tracking-wide transition-colors",
                  guess === active.id ? "border-orange bg-orange/15 text-orange-bright" : "border-line-bright text-fg-muted hover:border-orange hover:text-orange-bright",
                )}
              >
                {guess === active.id ? "◉ FLAGGED AS CAUSE" : "⚑ FLAG AS CAUSE"}
              </button>
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-3 font-mono text-xs">
              {active.reading.map((r) => (
                <div key={r.label} className="rounded border border-line/60 bg-bg/40 p-2">
                  <dt className="text-[10px] text-fg-muted">{r.label}</dt>
                  <dd className={cn("mt-0.5 text-base font-bold", toneClass[r.tone])}>{r.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-fg-dim">{active.verdict}</p>
          </motion.div>
        </AnimatePresence>

        {/* verdict */}
        <AnimatePresence>
          {guess && (
            <motion.div initial={reduce ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className={cn("mt-4 rounded-lg border p-4", guess === culprit.id ? "border-ok/50 bg-ok/5" : "border-warn/50 bg-warn/5")}>
                <span className={cn("font-mono text-xs font-bold", guess === culprit.id ? "text-ok" : "text-warn")}>
                  {guess === culprit.id ? "✓ PRIME SUSPECT IDENTIFIED" : "↻ CLOSE — KEEP LOOKING"}
                </span>
                <p className="mt-2 text-xs leading-relaxed text-fg-dim">
                  {guess === culprit.id
                    ? HARDWARE_RESOLUTION.cause
                    : `${HARDWARE.find((h) => h.id === guess)!.label} is a factor, but check STORAGE — inspect every reading before committing. That's the ISOLATE → OBSERVE step.`}
                </p>
                {guess === culprit.id && (
                  <p className="mt-2 text-xs leading-relaxed text-ok">
                    <span className="font-mono text-[10px]">FIX — </span>
                    {HARDWARE_RESOLUTION.fix}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-3 font-mono text-[10px] text-fg-muted">
          Inspected {inspected.size}/{HARDWARE.length} subsystems.
        </p>
      </div>
    </div>
  );
}
