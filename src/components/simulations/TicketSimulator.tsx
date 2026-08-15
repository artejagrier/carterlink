"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { TICKETS, METHOD_STEPS, type TicketOption } from "@/data/tickets";
import { cn } from "@/lib/utils";

const ticket = TICKETS[0];

export function TicketSimulator() {
  const reduce = useReducedMotion();
  const [stageIdx, setStageIdx] = useState(0);
  const [picked, setPicked] = useState<TicketOption | null>(null);
  const [resolved, setResolved] = useState(false);

  const stage = ticket.stages[stageIdx];

  const choose = (opt: TicketOption) => {
    setPicked(opt);
    if (opt.correct) {
      // advance after a beat so the user reads the feedback
      window.setTimeout(() => {
        if (stageIdx + 1 < ticket.stages.length) {
          setStageIdx((i) => i + 1);
          setPicked(null);
        } else {
          setResolved(true);
        }
      }, reduce ? 0 : 1500);
    }
  };

  const restart = () => {
    setStageIdx(0);
    setPicked(null);
    setResolved(false);
  };

  return (
    <div className="panel overflow-hidden">
      {/* ticket header */}
      <div className="flex flex-wrap items-center gap-3 border-b border-line bg-panel-2/60 px-4 py-3">
        <span className="font-mono text-sm font-bold text-orange-bright">TICKET {ticket.number}</span>
        <span className="rounded bg-danger/15 px-2 py-0.5 font-mono text-[10px] text-danger">PRIORITY: {ticket.priority}</span>
        <span className="ml-auto flex items-center gap-2 font-mono text-[10px] text-fg-muted">
          STATUS:
          <span className={cn(resolved ? "text-ok" : "text-warn")}>{resolved ? "RESOLVED" : "OPEN"}</span>
          <span className={cn("h-1.5 w-1.5 rounded-full", resolved ? "bg-ok" : "bg-warn pulse-node")} />
        </span>
      </div>

      <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
        {/* left: the ticket */}
        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <dl className="space-y-3 font-mono text-xs">
            <div>
              <dt className="text-fg-muted">USER</dt>
              <dd className="mt-0.5 text-fg">{ticket.user}</dd>
            </div>
            <div>
              <dt className="text-fg-muted">ISSUE</dt>
              <dd className="mt-0.5 text-sm leading-relaxed text-royal-bright">{ticket.issue}</dd>
            </div>
            <div>
              <dt className="text-fg-muted">ENVIRONMENT</dt>
              <dd className="mt-1 flex flex-wrap gap-1.5">
                {ticket.environment.map((e) => (
                  <span key={e} className="rounded border border-line-bright bg-bg/50 px-2 py-0.5 text-[10px] text-fg-dim">
                    {e}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          {/* methodology tracker */}
          <div className="mt-5 border-t border-line pt-4">
            <span className="kicker">METHODOLOGY</span>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {METHOD_STEPS.map((m, i) => {
                const reached = resolved || i <= stageIdx;
                return (
                  <span key={m} className="flex items-center gap-1.5">
                    <span
                      className={cn(
                        "rounded px-2 py-0.5 font-mono text-[9px] tracking-wider transition-colors",
                        reached ? "bg-orange/15 text-orange-bright" : "bg-panel-2 text-fg-muted",
                      )}
                    >
                      {m}
                    </span>
                    {i < METHOD_STEPS.length - 1 && <span className="text-fg-muted">→</span>}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* right: interaction */}
        <div className="p-5">
          <AnimatePresence mode="wait">
            {!resolved ? (
              <motion.div
                key={stage.id}
                initial={reduce ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? {} : { opacity: 0, x: -12 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-fg-muted">
                    STEP {stageIdx + 1}/{ticket.stages.length}
                  </span>
                  <span className="hairline flex-1" />
                </div>

                {stage.readout && (
                  <pre className="mono mt-3 overflow-x-auto rounded-lg border border-line bg-black/50 p-3 text-[11px] leading-relaxed text-fg-dim">
                    {stage.readout.map((r, i) => (
                      <div key={i} className={cn(r.includes("169.254") && "text-warn", r.includes("Gateway") && !r.trim().endsWith(":") && "text-fg")}>
                        {r || " "}
                      </div>
                    ))}
                  </pre>
                )}

                <p className="mt-4 text-sm leading-relaxed text-fg">{stage.prompt}</p>

                <div className="mt-4 space-y-2">
                  {stage.options.map((opt) => {
                    const isPicked = picked?.key === opt.key;
                    const showState = isPicked;
                    return (
                      <button
                        key={opt.key}
                        onClick={() => choose(opt)}
                        disabled={picked?.correct}
                        data-cursor="RUN"
                        className={cn(
                          "flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors disabled:cursor-default",
                          showState && opt.correct && "border-ok bg-ok/10",
                          showState && !opt.correct && "border-danger bg-danger/10",
                          !showState && "border-line bg-panel-2/50 hover:border-royal hover:bg-royal/5",
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[11px] font-bold",
                            showState && opt.correct && "bg-ok text-black",
                            showState && !opt.correct && "bg-danger text-black",
                            !showState && "bg-line text-fg-dim",
                          )}
                        >
                          {opt.key}
                        </span>
                        <span className="text-sm text-fg-dim">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {picked && (
                    <motion.div
                      initial={reduce ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div
                        className={cn(
                          "mt-3 rounded-lg border p-3 text-xs leading-relaxed",
                          picked.correct ? "border-ok/40 bg-ok/5 text-fg-dim" : "border-warn/40 bg-warn/5 text-fg-dim",
                        )}
                      >
                        <span className={cn("font-mono text-[10px] font-bold", picked.correct ? "text-ok" : "text-warn")}>
                          {picked.correct ? "✓ CORRECT — " : "✕ UNLIKELY — "}
                        </span>
                        {picked.feedback}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="resolved"
                initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full flex-col justify-center"
              >
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-ok pulse-node" />
                  <span className="font-mono text-sm font-bold tracking-wide text-ok">TICKET RESOLVED</span>
                </div>
                <dl className="mt-4 space-y-2 font-mono text-xs">
                  <div className="flex justify-between gap-3 border-b border-line/60 pb-1.5">
                    <dt className="text-fg-muted">ROOT CAUSE</dt>
                    <dd className="text-orange-bright">{ticket.rootCause}</dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-line/60 pb-1.5">
                    <dt className="text-fg-muted">ACTION</dt>
                    <dd className="text-fg">{ticket.action}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-fg-muted">STATUS</dt>
                    <dd className="text-ok">{ticket.finalStatus}</dd>
                  </div>
                </dl>
                <div className="mt-5 rounded-lg border border-line bg-panel-2/50 p-3">
                  <span className="kicker">CAM&apos;S METHODOLOGY</span>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                    {METHOD_STEPS.map((m, i) => (
                      <span key={m} className="flex items-center gap-1.5">
                        <span className="rounded bg-orange/15 px-2 py-0.5 text-orange-bright">{m}</span>
                        {i < METHOD_STEPS.length - 1 && <span className="text-fg-muted">→</span>}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={restart}
                  data-cursor="RUN"
                  className="mt-4 self-start rounded-lg border border-line-bright px-4 py-2 font-mono text-xs text-fg-dim hover:border-orange hover:text-orange-bright"
                >
                  ↺ RUN AGAIN
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
