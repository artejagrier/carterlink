"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { NET_BY_ID, CAM_APPROACH, type NetTerm } from "@/data/network";
import { cn } from "@/lib/utils";

/** Ordered stages for the TCP three-way handshake mini-diagram. */
const HANDSHAKE_STAGES = ["SYN", "SYN-ACK", "ACK"] as const;

interface NetTermPanelProps {
  term: NetTerm;
  /** Select a different (usually related) term without closing the panel. */
  onSelect: (id: string) => void;
  onClose: () => void;
  /** When true, surface Cam's neighbour-check + numbered approach in-panel. */
  troubleshoot: boolean;
  onToggleTroubleshoot: () => void;
}

/** The floating glass detail panel. Not a full-screen takeover: it sits over the
 *  constellation as a dialog, closes on Esc / backdrop / ×, and never traps focus. */
export function NetTermPanel({ term, onSelect, onClose, troubleshoot, onToggleTroubleshoot }: NetTermPanelProps) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const [human, setHuman] = useState(false);
  const titleId = useId();

  // Reset the "explain like I'm new" toggle whenever the term changes.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHuman(false);
  }, [term.id]);

  // Move focus into the panel on open; Esc closes.
  useEffect(() => {
    panelRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex items-stretch justify-end p-3 sm:p-5 lg:items-center">
      {/* Backdrop — click-outside to close. Subtle so the constellation stays visible. */}
      <button
        aria-label="Close details"
        onClick={onClose}
        className="pointer-events-auto absolute inset-0 bg-black/45 backdrop-blur-[2px]"
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
        tabIndex={-1}
        initial={reduce ? {} : { opacity: 0, x: 24, scale: 0.98 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="panel panel-glow pointer-events-auto relative flex max-h-full w-full min-w-0 max-w-md flex-col overflow-hidden outline-none"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-orange pulse-node" />
              <h3 id={titleId} className="font-display text-2xl font-bold leading-none tracking-tight text-fg">
                {term.label}
              </h3>
            </div>
            <p className="mt-1.5 font-mono text-[11px] leading-snug tracking-wide text-fg-muted">{term.full}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close details"
            className="shrink-0 rounded-md border border-line px-2 py-1 font-mono text-xs text-fg-muted transition-colors hover:border-orange hover:text-orange-bright"
          >
            [ ESC ] &times;
          </button>
        </div>

        {/* Body (scrolls) */}
        <div className="min-w-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain px-5 py-4">
          <Field heading="WHAT IS IT?" body={term.what} />
          <Field heading="WHAT DOES IT DO?" body={term.does} />
          <Field heading="HOW IT WORKS" body={term.how} />
          <Field heading="WHY IT MATTERS" body={term.why} tone="orange" />

          {/* Handshake-specific SYN → SYN-ACK → ACK diagram */}
          {term.id === "handshake" && <HandshakeStages reduce={!!reduce} />}

          {/* Explain like I'm new to tech */}
          <div className="mt-5">
            <button
              onClick={() => setHuman((v) => !v)}
              aria-expanded={human}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left font-mono text-[11px] tracking-wide transition-colors",
                human
                  ? "border-royal/60 bg-royal/10 text-royal-bright"
                  : "border-line bg-panel-2/60 text-fg-dim hover:border-royal hover:text-fg",
              )}
            >
              <span>EXPLAIN LIKE I&apos;M NEW TO TECH</span>
              <span aria-hidden>{human ? "[ − ]" : "[ + ]"}</span>
            </button>
            <AnimatePresence initial={false}>
              {human && (
                <motion.p
                  key="human"
                  initial={reduce ? {} : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? {} : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <span className="mt-2 block rounded-lg border border-royal/30 bg-royal/[0.06] px-3.5 py-3 text-sm leading-relaxed text-fg-dim">
                    {term.human}
                  </span>
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Cam's troubleshooting view */}
          <div className="mt-5">
            <Heading>HOW I&apos;D TROUBLESHOOT IT</Heading>
            <ul className="mt-2 space-y-1.5">
              {term.troubleshoot.map((t) => (
                <li key={t} className="flex gap-2.5 text-sm leading-snug text-fg-dim">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-orange" aria-hidden />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Connects with — clickable chips to walk the network */}
          <div className="mt-5">
            <Heading>CONNECTS WITH</Heading>
            <div className="mt-2 flex flex-wrap gap-2">
              {term.related.map((id) => {
                const r = NET_BY_ID[id];
                if (!r) return null;
                return (
                  <button
                    key={id}
                    onClick={() => onSelect(id)}
                    aria-label={`Open ${r.label} — ${r.full}`}
                    className="group flex items-center gap-2 rounded-full border border-line-bright bg-panel-2/70 px-3 py-1.5 font-mono text-[11px] tracking-wide text-fg-dim transition-colors hover:border-royal hover:bg-royal/10 hover:text-royal-bright"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-royal transition-colors group-hover:bg-royal-bright" aria-hidden />
                    {r.label}
                    <span className="text-fg-muted" aria-hidden>&rarr;</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cam's troubleshooting mode — neighbours + numbered approach */}
          <div className="mt-5">
            <button
              onClick={onToggleTroubleshoot}
              aria-expanded={troubleshoot}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left font-mono text-[11px] tracking-wide transition-colors",
                troubleshoot
                  ? "border-orange/60 bg-orange/10 text-orange-bright"
                  : "border-line bg-panel-2/60 text-fg-dim hover:border-orange hover:text-fg",
              )}
            >
              <span>HOW WOULD CAM TROUBLESHOOT THIS?</span>
              <span aria-hidden>{troubleshoot ? "[ − ]" : "[ + ]"}</span>
            </button>
            <AnimatePresence initial={false}>
              {troubleshoot && (
                <motion.div
                  key="cam"
                  initial={reduce ? {} : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? {} : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-2 rounded-lg border border-orange/30 bg-orange/[0.05] px-3.5 py-3">
                    <p className="font-mono text-[10px] tracking-[0.18em] text-fg-muted">
                      SYSTEMS CAM WOULD CHECK NEXT
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {term.related.map((id) => {
                        const r = NET_BY_ID[id];
                        if (!r) return null;
                        return (
                          <button
                            key={id}
                            onClick={() => onSelect(id)}
                            className="rounded border border-royal/50 bg-royal/10 px-2 py-1 font-mono text-[10px] tracking-wide text-royal-bright transition-colors hover:border-royal-bright"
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[10px] tracking-[0.22em] text-fg-muted">{children}</p>;
}

function Field({ heading, body, tone }: { heading: string; body: string; tone?: "orange" }) {
  return (
    <div className="mt-4 first:mt-0">
      <Heading>{heading}</Heading>
      <p className={cn("mt-1.5 text-sm leading-relaxed", tone === "orange" ? "text-fg" : "text-fg-dim")}>{body}</p>
    </div>
  );
}

/** SYN → SYN-ACK → ACK visual for the handshake term. */
function HandshakeStages({ reduce }: { reduce: boolean }) {
  return (
    <div className="mt-4 rounded-lg border border-line bg-panel-2/60 px-3.5 py-3">
      <Heading>TCP THREE-WAY HANDSHAKE</Heading>
      <div className="mt-3 flex items-center justify-between gap-1">
        {HANDSHAKE_STAGES.map((stage, i) => (
          <div key={stage} className="flex items-center gap-1">
            <motion.span
              initial={reduce ? {} : { opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: reduce ? 0 : i * 0.35, duration: 0.3 }}
              className={cn(
                "rounded-md border px-2.5 py-1.5 font-mono text-[11px] tracking-wide",
                i === 1
                  ? "border-orange/60 bg-orange/10 text-orange-bright"
                  : "border-royal/60 bg-royal/10 text-royal-bright",
              )}
            >
              {stage}
            </motion.span>
            {i < HANDSHAKE_STAGES.length - 1 && (
              <span className="font-mono text-xs text-fg-muted" aria-hidden>
                &rarr;
              </span>
            )}
          </div>
        ))}
      </div>
      <p className="mt-2.5 font-mono text-[10px] leading-relaxed text-fg-muted">
        Client SYN, server SYN-ACK, client ACK — then the connection is open for data.
      </p>
    </div>
  );
}
