"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type NodeKey = "input" | "state" | "script" | "action" | "event" | "output";

const NODES: Record<NodeKey, { x: number; y: number; label: string; tone: "royal" | "orange" }> = {
  input: { x: 150, y: 24, label: "PLAYER INPUT", tone: "royal" },
  state: { x: 150, y: 78, label: "GAME STATE", tone: "royal" },
  script: { x: 150, y: 132, label: "SCRIPT", tone: "orange" },
  action: { x: 66, y: 186, label: "ACTION", tone: "royal" },
  event: { x: 234, y: 186, label: "EVENT", tone: "orange" },
  output: { x: 150, y: 240, label: "OUTPUT", tone: "royal" },
};

const EDGES: [NodeKey, NodeKey][] = [
  ["input", "state"],
  ["state", "script"],
  ["script", "action"],
  ["script", "event"],
  ["action", "output"],
  ["event", "output"],
];

// order in which nodes light when the script "runs"
const SEQUENCE: NodeKey[] = ["input", "state", "script", "action", "event", "output"];

export function GameScripting() {
  const reduce = useReducedMotion();
  const [lit, setLit] = useState<Set<NodeKey>>(new Set());
  const [running, setRunning] = useState(false);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const run = useCallback(() => {
    if (reduce) {
      setLit(new Set(SEQUENCE));
      return;
    }
    clearTimers();
    setRunning(true);
    setLit(new Set());
    SEQUENCE.forEach((n, i) => {
      const t = window.setTimeout(() => {
        setLit((prev) => new Set(prev).add(n));
        if (i === SEQUENCE.length - 1) {
          const done = window.setTimeout(() => {
            setRunning(false);
            setLit(new Set());
          }, 900);
          timers.current.push(done);
        }
      }, i * 320);
      timers.current.push(t);
    });
  }, [reduce]);

  useEffect(() => () => clearTimers(), []);

  const edgeLit = (a: NodeKey, b: NodeKey) => lit.has(a) && lit.has(b);

  return (
    <section id="gamedev-flow" aria-label="Game development and scripting" className="relative w-full py-24 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 2xl:max-w-[112rem] min-[2200px]:max-w-[132rem]">
        <div className="flex items-center gap-4">
          <span className="kicker text-orange-bright">CREATIVE // GAME DEV + SCRIPTING</span>
          <span className="hairline flex-1" />
        </div>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
              Logic that <span className="text-orange-bright">runs</span>, not just renders.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-fg-dim">
              Interactive systems, game logic, scripting and state machines. Input becomes state, state drives a
              script, the script fans out into actions and events, and everything resolves to output. Run the flow and
              watch a frame execute.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Interactive systems", "Game logic", "Scripting", "State machines", "Debugging", "Prototyping"].map((t) => (
                <span key={t} className="rounded-full border border-line-bright bg-panel/60 px-3 py-1 font-mono text-[10px] text-fg-dim">
                  {t}
                </span>
              ))}
            </div>
            <button
              onClick={run}
              disabled={running}
              data-cursor="EXEC"
              className="mt-7 inline-flex items-center gap-2 rounded-[10px] bg-orange px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-black shadow-[0_0_28px_rgba(255,90,0,0.28)] transition-colors hover:bg-orange-bright disabled:opacity-60"
            >
              {running ? "▶ SCRIPT RUNNING…" : "▶ RUN SCRIPT"}
            </button>
            <p className="mt-3 font-mono text-[10px] text-fg-muted">
              Engines &amp; languages intentionally unspecified — shown when documented.
            </p>
          </div>

          {/* state-machine graph */}
          <div className="panel relative mx-auto w-full max-w-md p-4 2xl:max-w-[520px] min-[2200px]:max-w-[600px]">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-widest text-fg-muted">game_loop.script</span>
              <span className={cn("font-mono text-[10px]", running ? "text-orange-bright" : "text-fg-muted")}>
                {running ? "● EXECUTING" : "○ IDLE"}
              </span>
            </div>
            <svg viewBox="0 0 300 264" className="w-full" role="img" aria-label="Game logic state machine">
              {EDGES.map(([a, b], i) => {
                const na = NODES[a];
                const nb = NODES[b];
                const on = edgeLit(a, b);
                return (
                  <g key={i}>
                    <line
                      x1={na.x}
                      y1={na.y + 9}
                      x2={nb.x}
                      y2={nb.y - 9}
                      stroke={on ? "var(--orange)" : "var(--line-bright)"}
                      strokeWidth={on ? 1.6 : 1}
                      strokeDasharray="4 4"
                      className={on && !reduce ? "gd-flow" : ""}
                      opacity={on ? 0.95 : 0.5}
                    />
                  </g>
                );
              })}
              {(Object.keys(NODES) as NodeKey[]).map((k) => {
                const n = NODES[k];
                const on = lit.has(k);
                const color = n.tone === "orange" ? "var(--orange)" : "var(--royal)";
                return (
                  <g key={k}>
                    <rect
                      x={n.x - 46}
                      y={n.y - 9}
                      width={92}
                      height={18}
                      rx={4}
                      fill={on ? (n.tone === "orange" ? "rgba(255,90,0,0.15)" : "rgba(19,93,255,0.15)") : "var(--panel-2)"}
                      stroke={on ? color : "var(--line-bright)"}
                      strokeWidth={on ? 1.4 : 1}
                    />
                    <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill={on ? "var(--fg)" : "var(--fg-dim)"} letterSpacing="0.5">
                      {n.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>

      <style jsx>{`
        .gd-flow {
          animation: gd-flow-anim 0.8s linear infinite;
        }
        @keyframes gd-flow-anim {
          to {
            stroke-dashoffset: -16;
          }
        }
      `}</style>
    </section>
  );
}
