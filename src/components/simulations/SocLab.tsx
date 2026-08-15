"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { SOC_ALERT, SOC_PHASES, SOC_STAGES, SOC_RESOLUTION, SOC_DISCLAIMER, type SocAction } from "@/data/soc";
import { cn } from "@/lib/utils";

export function SocLab() {
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<SocAction | null>(null);
  const [evidence, setEvidence] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  const stage = SOC_STAGES[idx];

  const choose = (a: SocAction) => {
    setPicked(a);
    if (a.correct) {
      if (a.reveal) setEvidence((e) => [...e, `— ${stage.phase} —`, ...a.reveal!]);
      window.setTimeout(() => {
        if (idx + 1 < SOC_STAGES.length) {
          setIdx((i) => i + 1);
          setPicked(null);
        } else {
          setDone(true);
        }
      }, reduce ? 0 : 1700);
    }
  };

  const restart = () => {
    setIdx(0);
    setPicked(null);
    setEvidence([]);
    setDone(false);
  };

  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 border-b border-line bg-panel-2/60 px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-danger pulse-node" />
        <span className="font-mono text-xs font-bold tracking-wide text-danger">SECURITY ALERT</span>
        <span className="rounded bg-danger/15 px-2 py-0.5 font-mono text-[10px] text-danger">SEVERITY: {SOC_ALERT.severity}</span>
        <span className="ml-auto font-mono text-[10px] text-fg-muted">{SOC_ALERT.source}</span>
      </div>

      <div className="grid gap-0 lg:grid-cols-[1fr_1fr]">
        {/* left: alert + investigation */}
        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 font-mono text-xs">
            <Field k="RULE" v={SOC_ALERT.rule} span />
            <Field k="ATTEMPTS" v={String(SOC_ALERT.attempts)} tone="warn" />
            <Field k="ACCOUNT" v={SOC_ALERT.account} tone="orange" />
          </dl>

          {/* phase tracker */}
          <div className="mt-5 border-t border-line pt-4">
            <span className="kicker">IR WORKFLOW</span>
            <div className="mt-2 flex flex-wrap items-center gap-1">
              {SOC_PHASES.map((p, i) => {
                const reached = done || i <= idx;
                return (
                  <span key={p} className="flex items-center gap-1">
                    <span className={cn("rounded px-1.5 py-0.5 font-mono text-[8px] tracking-wide", reached ? "bg-orange/15 text-orange-bright" : "bg-panel-2 text-fg-muted")}>
                      {p}
                    </span>
                    {i < SOC_PHASES.length - 1 && <span className="text-fg-muted text-[8px]">→</span>}
                  </span>
                );
              })}
            </div>
          </div>

          {/* evidence console */}
          <div className="mt-4">
            <span className="kicker">EVIDENCE // LOG STREAM</span>
            <div className="mono mt-2 h-40 overflow-y-auto rounded-lg border border-line bg-black/50 p-3 text-[10.5px] leading-relaxed">
              {evidence.length === 0 ? (
                <span className="text-fg-muted">{"// no evidence pulled yet — start with VALIDATE"}</span>
              ) : (
                evidence.map((line, i) => (
                  <div
                    key={i}
                    className={cn(
                      line.startsWith("—") && "mt-1 text-orange-bright",
                      line.includes("ACCEPTED") && "text-danger",
                      line.includes("Failed") && "text-warn",
                      !line.startsWith("—") && !line.includes("ACCEPTED") && !line.includes("Failed") && "text-fg-dim",
                    )}
                  >
                    {line}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* right: actions */}
        <div className="p-5">
          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div key={stage.id} initial={reduce ? false : { opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? {} : { opacity: 0, x: -10 }}>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-orange/15 px-2 py-0.5 font-mono text-[10px] text-orange-bright">{stage.phase}</span>
                  <span className="hairline flex-1" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-fg">{stage.prompt}</p>
                <div className="mt-4 space-y-2">
                  {stage.actions.map((a) => {
                    const isPicked = picked?.key === a.key;
                    return (
                      <button
                        key={a.key}
                        onClick={() => choose(a)}
                        disabled={picked?.correct}
                        data-cursor="RUN"
                        className={cn(
                          "flex w-full items-center gap-2 rounded-lg border px-3 py-2.5 text-left font-mono text-xs uppercase tracking-wide transition-colors disabled:cursor-default",
                          isPicked && a.correct && "border-ok bg-ok/10 text-ok",
                          isPicked && !a.correct && "border-danger bg-danger/10 text-danger",
                          !isPicked && "border-line bg-panel-2/50 text-fg-dim hover:border-royal hover:bg-royal/5",
                        )}
                      >
                        <span className="text-fg-muted">▹</span>
                        {a.label}
                      </button>
                    );
                  })}
                </div>
                <AnimatePresence>
                  {picked && (
                    <motion.div initial={reduce ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                      <div className={cn("mt-3 rounded-lg border p-3 text-xs leading-relaxed text-fg-dim", picked.correct ? "border-ok/40 bg-ok/5" : "border-warn/40 bg-warn/5")}>
                        <span className={cn("font-mono text-[10px] font-bold", picked.correct ? "text-ok" : "text-warn")}>
                          {picked.correct ? "✓ GOOD CALL — " : "✕ HOLD ON — "}
                        </span>
                        {picked.feedback}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div key="done" initial={reduce ? false : { opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="flex h-full flex-col justify-center">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-ok pulse-node" />
                  <span className="font-mono text-sm font-bold tracking-wide text-ok">INCIDENT CONTAINED</span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-fg-dim">
                  <span className="font-mono text-[10px] text-orange-bright">CAUSE — </span>
                  {SOC_RESOLUTION.cause}
                </p>
                <ul className="mt-3 space-y-1">
                  {SOC_RESOLUTION.actions.map((a) => (
                    <li key={a} className="flex gap-2 font-mono text-[11px] text-fg-dim">
                      <span className="text-ok">✓</span>
                      {a}
                    </li>
                  ))}
                </ul>
                <button onClick={restart} data-cursor="RUN" className="mt-5 self-start rounded-lg border border-line-bright px-4 py-2 font-mono text-xs text-fg-dim hover:border-orange hover:text-orange-bright">
                  ↺ RE-RUN INVESTIGATION
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="border-t border-line bg-panel-2/40 px-4 py-2">
        <p className="font-mono text-[10px] leading-relaxed text-fg-muted">⚠ {SOC_DISCLAIMER}</p>
      </div>
    </div>
  );
}

function Field({ k, v, tone, span }: { k: string; v: string; tone?: string; span?: boolean }) {
  return (
    <div className={cn(span && "col-span-2")}>
      <dt className="text-fg-muted">{k}</dt>
      <dd className={cn("mt-0.5", tone === "warn" ? "text-warn" : tone === "orange" ? "text-orange-bright" : "text-fg")}>{v}</dd>
    </div>
  );
}
