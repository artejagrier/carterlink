"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Section } from "@/components/ui/Section";
import { AnimatedLine } from "@/components/motion/Lines";
import { NET_TERMS, NET_BY_ID, NET_PATH, CAM_APPROACH, type NetTerm } from "@/data/network";
import type { NodeId } from "@/data/nav";
import { cn } from "@/lib/utils";
import { NetTermPanel } from "./NetTermPanel";

/* ------------------------------------------------------------------ *
 * Constellation geometry — polar (angle/radius) → cartesian on a
 * 100×100 viewBox with the hub at (50,50).
 * ------------------------------------------------------------------ */

const CENTER = 50;
const SPREAD = 44; // max distance from center for radius === 1

interface Pt {
  x: number;
  y: number;
}

function toXY(angleDeg: number, radius: number): Pt {
  const a = (angleDeg * Math.PI) / 180;
  return {
    x: CENTER + Math.cos(a) * radius * SPREAD,
    y: CENTER + Math.sin(a) * radius * SPREAD,
  };
}

const POS: Record<string, Pt> = Object.fromEntries(
  NET_TERMS.map((t) => [t.id, toXY(t.angle, t.radius)]),
);

/** deterministic tiny per-node float offset so the idle scene breathes. */
const FLOAT: Record<string, { dur: number; delay: number }> = Object.fromEntries(
  NET_TERMS.map((t, i) => [t.id, { dur: 5 + (i % 4), delay: (i % 6) * 0.35 }]),
);

export function NetworkMap() {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [troubleshoot, setTroubleshoot] = useState(false);
  const [pathStep, setPathStep] = useState<number>(-1); // -1 = idle
  const [mobileIndex, setMobileIndex] = useState(0);

  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const pathTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const selectedTerm = selected ? NET_BY_ID[selected] : null;

  /* --- selection helpers --- */
  const select = useCallback((id: string, trigger?: HTMLElement | null) => {
    if (trigger) restoreFocusRef.current = trigger;
    setSelected(id);
    setTroubleshoot(false);
  }, []);

  const close = useCallback(() => {
    setSelected(null);
    setTroubleshoot(false);
    // Restore focus to the node that opened the panel.
    restoreFocusRef.current?.focus?.();
  }, []);

  /* --- SHOW THE PATH animation --- */
  const clearPath = useCallback(() => {
    if (pathTimer.current) {
      clearInterval(pathTimer.current);
      pathTimer.current = null;
    }
  }, []);

  const runPath = useCallback(() => {
    clearPath();
    if (reduce) {
      // Reduced motion: reveal the whole path statically.
      setPathStep(NET_PATH.length - 1);
      return;
    }
    setPathStep(0);
    let i = 0;
    pathTimer.current = setInterval(() => {
      i += 1;
      if (i >= NET_PATH.length) {
        clearPath();
        // linger fully lit briefly, then reset
        setTimeout(() => setPathStep(-1), 1400);
        setPathStep(NET_PATH.length - 1);
        return;
      }
      setPathStep(i);
    }, 650);
  }, [clearPath, reduce]);

  // Cleanup timer on unmount.
  useEffect(() => clearPath, [clearPath]);

  /* --- related-set derivation for constellation state --- */
  const activeId = selected ?? hover;
  const relatedSet = useMemo(() => {
    if (!activeId) return new Set<string>();
    const t = NET_BY_ID[activeId];
    return new Set(t ? t.related : []);
  }, [activeId]);

  const pathActive = pathStep >= 0;

  const title = (
    <>
      The network, <span className="text-royal-bright">as a map</span> —
      <br />
      not a <span className="text-orange-bright">glossary</span>.
    </>
  );

  const intro = (
    <>
      Sixteen networking concepts as a live constellation. Select a node to open its details, follow the
      lines to related systems, and walk the network the way Cam thinks through a fault — from the interface
      card all the way out to DNS.
    </>
  );

  return (
    <Section
      id={"network-map" as NodeId}
      index="//"
      label="NETWORK MAP"
      title={title}
      intro={intro}
    >
      {/* Signature controls */}
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <button
          onClick={runPath}
          className={cn(
            "group inline-flex items-center gap-2.5 rounded-lg border px-4 py-2.5 font-mono text-xs tracking-wide transition-colors",
            pathActive
              ? "border-royal bg-royal/10 text-royal-bright"
              : "border-line-bright bg-panel/80 text-fg-dim hover:border-royal hover:text-fg",
          )}
        >
          <span className={cn("h-2 w-2 rounded-full bg-royal", pathActive && "pulse-node")} aria-hidden />
          SHOW THE PATH
        </button>
        {pathActive && (
          <button
            onClick={() => {
              clearPath();
              setPathStep(-1);
            }}
            className="rounded-lg border border-line px-3 py-2.5 font-mono text-xs text-fg-muted transition-colors hover:border-orange hover:text-orange-bright"
          >
            RESET
          </button>
        )}
        <p className="max-w-xs font-mono text-[10px] leading-relaxed text-fg-muted">
          A conceptual networking flow — not every packet in every situation.
        </p>
      </div>

      {/* Live path readout (shared desktop + mobile) */}
      <AnimatePresence>
        {pathActive && (
          <motion.div
            initial={reduce ? {} : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? {} : { opacity: 0, y: -6 }}
            className="mb-6 flex flex-wrap items-center gap-1.5"
            aria-live="polite"
          >
            {NET_PATH.map((step, i) => {
              const lit = i <= pathStep;
              const current = i === pathStep;
              const inner = (
                <span
                  className={cn(
                    "inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-[10px] tracking-wide transition-colors",
                    current
                      ? "border-royal bg-royal/15 text-royal-bright"
                      : lit
                        ? "border-royal/40 bg-royal/[0.07] text-fg-dim"
                        : "border-line bg-panel-2/50 text-fg-muted",
                  )}
                >
                  {step.label}
                </span>
              );
              return (
                <span key={step.label} className="flex items-center gap-1.5">
                  {step.nodeId ? (
                    <button
                      onClick={(e) => select(step.nodeId as string, e.currentTarget)}
                      aria-label={`Open ${step.label} details`}
                    >
                      {inner}
                    </button>
                  ) : (
                    inner
                  )}
                  {i < NET_PATH.length - 1 && (
                    <span className={cn("font-mono text-[10px]", lit ? "text-royal-bright" : "text-fg-muted")} aria-hidden>
                      &rarr;
                    </span>
                  )}
                </span>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============ DESKTOP CONSTELLATION (lg+) ============ */}
      <div className="relative hidden lg:block">
        <div className="relative mx-auto aspect-square w-full max-w-3xl grid-bg rounded-2xl border border-line bg-panel/30 2xl:max-w-[56rem] min-[2200px]:max-w-[64rem]">
          {/* SVG relationship layer (decorative) */}
          <svg
            viewBox="0 0 100 100"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden
          >
            {/* faint hub rings */}
            <circle cx={CENTER} cy={CENTER} r={SPREAD} fill="none" stroke="var(--line)" strokeWidth={0.15} opacity={0.5} />
            <circle cx={CENTER} cy={CENTER} r={SPREAD * 0.6} fill="none" stroke="var(--line)" strokeWidth={0.15} opacity={0.4} />

            {/* hover: faint lines to related */}
            {!selected && hover &&
              (NET_BY_ID[hover]?.related ?? []).map((rid) => {
                const a = POS[hover];
                const b = POS[rid];
                if (!a || !b) return null;
                return (
                  <line
                    key={`${hover}-${rid}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="var(--line-bright)"
                    strokeWidth={0.3}
                    opacity={0.7}
                  />
                );
              })}

            {/* selected: animated packet lines to related */}
            {selectedTerm &&
              selectedTerm.related.map((rid, i) => {
                const a = POS[selectedTerm.id];
                const b = POS[rid];
                if (!a || !b) return null;
                const d = `M${a.x} ${a.y} L${b.x} ${b.y}`;
                return (
                  <AnimatedLine
                    key={`sel-${selectedTerm.id}-${rid}`}
                    d={d}
                    tone={troubleshoot ? "orange" : "royal"}
                    width={0.5}
                    packet
                    delay={i * 0.08}
                  />
                );
              })}
          </svg>

          {/* Nodes layer — interactive */}
          {NET_TERMS.map((t) => {
            const p = POS[t.id];
            const isSelected = selected === t.id;
            const isRelated = relatedSet.has(t.id);
            const isHover = hover === t.id;
            const pathLit = pathActive && NET_PATH.slice(0, pathStep + 1).some((s) => s.nodeId === t.id);
            const pathCurrent = pathActive && NET_PATH[pathStep]?.nodeId === t.id;
            const dimmed = (selected && !isSelected && !isRelated) || (pathActive && !pathLit);
            const float = FLOAT[t.id];

            return (
              <motion.div
                key={t.id}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                animate={
                  reduce
                    ? { opacity: dimmed ? 0.3 : 1 }
                    : { opacity: dimmed ? 0.28 : 1, y: [0, -2.5, 0] }
                }
                transition={
                  reduce
                    ? { duration: 0.2 }
                    : {
                        opacity: { duration: 0.3 },
                        y: { duration: float.dur, delay: float.delay, repeat: Infinity, ease: "easeInOut" },
                      }
                }
              >
                <NodeButton
                  term={t}
                  selected={isSelected}
                  related={isRelated}
                  hover={isHover}
                  pathLit={pathLit}
                  pathCurrent={pathCurrent}
                  troubleshoot={troubleshoot && isSelected}
                  onEnter={() => setHover(t.id)}
                  onLeave={() => setHover((h) => (h === t.id ? null : h))}
                  onActivate={(el) => select(t.id, el)}
                />
              </motion.div>
            );
          })}

          {/* Floating detail panel (desktop) */}
          <AnimatePresence>
            {selectedTerm && (
              <NetTermPanel
                key={selectedTerm.id}
                term={selectedTerm}
                onSelect={(id) => select(id)}
                onClose={close}
                troubleshoot={troubleshoot}
                onToggleTroubleshoot={() => setTroubleshoot((v) => !v)}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Legend — never rely on colour alone */}
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] tracking-wide text-fg-muted">
          <LegendDot className="bg-royal" ring="ring-royal/40" label="STRUCTURE / IDLE" />
          <LegendDot className="bg-orange" ring="ring-orange/40" label="SELECTED / ACTIVE" />
          <LegendDot className="bg-royal-bright" ring="ring-royal/40" label="RELATED SYSTEM" />
          <span>Hover a node to preview links · click to open details.</span>
        </div>
      </div>

      {/* ============ MOBILE EXPLORER (below lg) ============ */}
      <MobileExplorer index={mobileIndex} setIndex={setMobileIndex} onOpen={(id) => setMobileIndex(NET_TERMS.findIndex((t) => t.id === id))} />
    </Section>
  );
}

/* ------------------------------------------------------------------ *
 * Technical node — a glowing dot + mono label + faint ring. Never a
 * plain button visually, but full button semantics.
 * ------------------------------------------------------------------ */

interface NodeButtonProps {
  term: NetTerm;
  selected: boolean;
  related: boolean;
  hover: boolean;
  pathLit: boolean;
  pathCurrent: boolean;
  troubleshoot: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onActivate: (el: HTMLElement) => void;
}

function NodeButton({
  term,
  selected,
  related,
  hover,
  pathLit,
  pathCurrent,
  troubleshoot,
  onEnter,
  onLeave,
  onActivate,
}: NodeButtonProps) {
  const dotColor = selected
    ? troubleshoot
      ? "bg-orange"
      : "bg-orange"
    : related || pathLit
      ? "bg-royal-bright"
      : "bg-royal";

  const ringColor = selected
    ? "ring-orange/50"
    : related || pathLit
      ? "ring-royal/45"
      : hover
        ? "ring-royal/40"
        : "ring-line-bright/30";

  return (
    <button
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      onClick={(e) => onActivate(e.currentTarget)}
      aria-label={`${term.label} — open details`}
      aria-pressed={selected}
      className="group relative flex flex-col items-center outline-none"
    >
      {/* dot + ring */}
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span
          className={cn(
            "absolute inset-0 rounded-full ring-2 transition-all duration-300",
            ringColor,
            selected && "scale-125",
          )}
        />
        <span
          className={cn(
            "block h-2.5 w-2.5 rounded-full transition-all duration-300",
            dotColor,
            selected && "scale-125",
            (selected || pathCurrent) && "pulse-node",
          )}
        />
        {/* selection halo */}
        {selected && (
          <motion.span
            layoutId="net-halo"
            className={cn(
              "pointer-events-none absolute -inset-2 rounded-full border",
              troubleshoot ? "border-orange/50" : "border-orange/40",
            )}
          />
        )}
      </span>

      {/* mono label */}
      <span
        className={cn(
          "mt-1 whitespace-nowrap font-mono text-[9px] tracking-[0.16em] transition-colors",
          selected
            ? "text-orange-bright"
            : related || pathLit
              ? "text-fg"
              : hover
                ? "text-fg-dim"
                : "text-fg-muted",
        )}
      >
        {term.label}
        {related && <span className="ml-1 text-royal-bright" aria-hidden>·</span>}
      </span>
    </button>
  );
}

function LegendDot({ className, ring, label }: { className: string; ring: string; label: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className={cn("h-2 w-2 rounded-full ring-2", className, ring)} aria-hidden />
      {label}
    </span>
  );
}

/* ------------------------------------------------------------------ *
 * Mobile: touch node explorer — a prev/next stepper through the 16
 * terms, one full panel at a time. No tiny unreadable cloud.
 * ------------------------------------------------------------------ */

function MobileExplorer({
  index,
  setIndex,
  onOpen,
}: {
  index: number;
  setIndex: (i: number) => void;
  onOpen: (id: string) => void;
}) {
  const reduce = useReducedMotion();
  const [human, setHuman] = useState(false);
  const [troubleshoot, setTroubleshoot] = useState(false);
  const term = NET_TERMS[index];

  const go = useCallback(
    (dir: 1 | -1) => {
      const next = (index + dir + NET_TERMS.length) % NET_TERMS.length;
      setIndex(next);
      setHuman(false);
      setTroubleshoot(false);
    },
    [index, setIndex],
  );

  // Reset toggles when jumping via chips.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHuman(false);
    setTroubleshoot(false);
  }, [index]);

  return (
    <div className="lg:hidden">
      {/* Stepper header */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => go(-1)}
          aria-label="Previous concept"
          className="rounded-lg border border-line-bright bg-panel/80 px-3 py-2 font-mono text-sm text-fg-dim transition-colors hover:border-royal active:border-royal"
        >
          &larr;
        </button>
        <div className="min-w-0 flex-1 text-center">
          <p className="font-mono text-[9px] tracking-[0.24em] text-fg-muted">
            NETWORK CONCEPTS · {index + 1}/{NET_TERMS.length}
          </p>
          <p className="mt-0.5 font-display text-xl font-bold tracking-tight text-orange-bright">{term.label}</p>
        </div>
        <button
          onClick={() => go(1)}
          aria-label="Next concept"
          className="rounded-lg border border-line-bright bg-panel/80 px-3 py-2 font-mono text-sm text-fg-dim transition-colors hover:border-royal active:border-royal"
        >
          &rarr;
        </button>
      </div>

      {/* Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={term.id}
          initial={reduce ? {} : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? {} : { opacity: 0, x: -16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="panel mt-4 overflow-hidden"
        >
          <div className="border-b border-line px-4 py-3">
            <p className="font-mono text-[11px] leading-snug text-fg-muted">{term.full}</p>
          </div>
          <div className="px-4 py-4">
            <MField heading="WHAT IS IT?" body={term.what} />
            <MField heading="WHAT DOES IT DO?" body={term.does} />
            <MField heading="HOW IT WORKS" body={term.how} />
            <MField heading="WHY IT MATTERS" body={term.why} tone="orange" />

            {term.id === "handshake" && (
              <div className="mt-4 flex items-center gap-1.5">
                {["SYN", "SYN-ACK", "ACK"].map((s, i) => (
                  <span key={s} className="flex items-center gap-1.5">
                    <span
                      className={cn(
                        "rounded-md border px-2 py-1 font-mono text-[10px]",
                        i === 1 ? "border-orange/60 bg-orange/10 text-orange-bright" : "border-royal/60 bg-royal/10 text-royal-bright",
                      )}
                    >
                      {s}
                    </span>
                    {i < 2 && <span className="text-fg-muted" aria-hidden>&rarr;</span>}
                  </span>
                ))}
              </div>
            )}

            {/* Explain like I'm new */}
            <button
              onClick={() => setHuman((v) => !v)}
              aria-expanded={human}
              className={cn(
                "mt-4 flex w-full items-center justify-between rounded-lg border px-3 py-2 font-mono text-[11px] tracking-wide transition-colors",
                human ? "border-royal/60 bg-royal/10 text-royal-bright" : "border-line bg-panel-2/60 text-fg-dim",
              )}
            >
              <span>EXPLAIN LIKE I&apos;M NEW TO TECH</span>
              <span aria-hidden>{human ? "[ − ]" : "[ + ]"}</span>
            </button>
            {human && (
              <p className="mt-2 rounded-lg border border-royal/30 bg-royal/[0.06] px-3 py-2.5 text-sm leading-relaxed text-fg-dim">
                {term.human}
              </p>
            )}

            {/* Cam's troubleshooting view */}
            <p className="mt-4 font-mono text-[10px] tracking-[0.22em] text-fg-muted">HOW I&apos;D TROUBLESHOOT IT</p>
            <ul className="mt-2 space-y-1.5">
              {term.troubleshoot.map((t) => (
                <li key={t} className="flex gap-2.5 text-sm leading-snug text-fg-dim">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-orange" aria-hidden />
                  <span>{t}</span>
                </li>
              ))}
            </ul>

            {/* Connected to */}
            <p className="mt-4 font-mono text-[10px] tracking-[0.22em] text-fg-muted">CONNECTED TO</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {term.related.map((id) => {
                const r = NET_BY_ID[id];
                if (!r) return null;
                return (
                  <button
                    key={id}
                    onClick={() => onOpen(id)}
                    aria-label={`Go to ${r.label}`}
                    className="flex items-center gap-2 rounded-full border border-line-bright bg-panel-2/70 px-3 py-1.5 font-mono text-[11px] tracking-wide text-fg-dim transition-colors active:border-royal"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-royal" aria-hidden />
                    {r.label}
                  </button>
                );
              })}
            </div>

            {/* Cam troubleshoot mode */}
            <button
              onClick={() => setTroubleshoot((v) => !v)}
              aria-expanded={troubleshoot}
              className={cn(
                "mt-4 flex w-full items-center justify-between rounded-lg border px-3 py-2 font-mono text-[11px] tracking-wide transition-colors",
                troubleshoot ? "border-orange/60 bg-orange/10 text-orange-bright" : "border-line bg-panel-2/60 text-fg-dim",
              )}
            >
              <span>HOW WOULD CAM TROUBLESHOOT THIS?</span>
              <span aria-hidden>{troubleshoot ? "[ − ]" : "[ + ]"}</span>
            </button>
            {troubleshoot && (
              <div className="mt-2 rounded-lg border border-orange/30 bg-orange/[0.05] px-3 py-3">
                <p className="font-mono text-[10px] tracking-[0.18em] text-fg-muted">SYSTEMS CAM WOULD CHECK NEXT</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {term.related.map((id) => {
                    const r = NET_BY_ID[id];
                    if (!r) return null;
                    return (
                      <button
                        key={id}
                        onClick={() => onOpen(id)}
                        className="rounded border border-royal/50 bg-royal/10 px-2 py-1 font-mono text-[10px] tracking-wide text-royal-bright active:border-royal-bright"
                      >
                        {r.label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-4 font-mono text-[10px] tracking-[0.18em] text-orange-bright">CAM&apos;S APPROACH</p>
                <ol className="mt-2 space-y-1.5">
                  {CAM_APPROACH.map((step, i) => (
                    <li key={step} className="flex gap-2.5 text-sm leading-snug text-fg-dim">
                      <span className="mt-px inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-orange/15 font-mono text-[9px] text-orange-bright">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dot rail for orientation */}
      <div className="mt-4 flex flex-wrap justify-center gap-1.5">
        {NET_TERMS.map((t, i) => (
          <button
            key={t.id}
            onClick={() => setIndex(i)}
            aria-label={`Go to ${t.label}`}
            aria-current={i === index ? "true" : undefined}
            className={cn(
              "h-1.5 rounded-full transition-all",
              i === index ? "w-4 bg-orange" : "w-1.5 bg-line-bright",
            )}
          />
        ))}
      </div>
    </div>
  );
}

function MField({ heading, body, tone }: { heading: string; body: string; tone?: "orange" }) {
  return (
    <div className="mt-4 first:mt-0">
      <p className="font-mono text-[10px] tracking-[0.22em] text-fg-muted">{heading}</p>
      <p className={cn("mt-1.5 text-sm leading-relaxed", tone === "orange" ? "text-fg" : "text-fg-dim")}>{body}</p>
    </div>
  );
}
