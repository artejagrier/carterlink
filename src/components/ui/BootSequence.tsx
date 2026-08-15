"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const LINES: { label: string; value: string; tone: string }[] = [
  { label: "HARDWARE", value: "OK", tone: "text-ok" },
  { label: "NETWORK", value: "CONNECTED", tone: "text-ok" },
  { label: "SECURITY", value: "ACTIVE", tone: "text-royal-bright" },
  { label: "REMOTE NODE", value: "ATL", tone: "text-orange-bright" },
];

/** Near-instant PC-style boot intro. Shows once per session, skips entirely
 *  under reduced motion, is click/Esc dismissible, and never blocks content
 *  (auto-clears in ~1.5s and unmounts). Renders null on server + first client
 *  paint, so there is no hydration mismatch. */
export function BootSequence() {
  const [show, setShow] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let booted = false;
    try {
      booted = sessionStorage.getItem("cl_booted") === "1";
    } catch {
      booted = false;
    }
    if (reduce || booted) return;
    try {
      sessionStorage.setItem("cl_booted", "1");
    } catch {
      /* ignore */
    }
    // One-time boot trigger driven by session/media state (external systems).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShow(true);

    const timers: number[] = [];
    LINES.forEach((_, i) => timers.push(window.setTimeout(() => setStep(i + 1), 220 + i * 190)));
    timers.push(window.setTimeout(() => setShow(false), 1650));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  useEffect(() => {
    if (!show) return;
    const dismiss = () => setShow(false);
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-bg"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={() => setShow(false)}
          aria-hidden
        >
          <div className="grid-bg absolute inset-0 opacity-40" />
          <div className="relative w-full max-w-sm px-6">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-orange pulse-node" />
              <span className="font-display text-lg font-bold tracking-tight">
                CARTER<span className="text-royal-bright">LINK</span>
              </span>
            </div>
            <p className="mono mt-1 text-[11px] tracking-[0.2em] text-fg-muted boot-flicker">INITIALIZING SYSTEM…</p>
            <div className="mt-4 space-y-1.5">
              {LINES.map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ opacity: 0, x: -8 }}
                  animate={step > i ? { opacity: 1, x: 0 } : { opacity: 0.15, x: -8 }}
                  transition={{ duration: 0.2 }}
                  className="mono flex items-center justify-between border-b border-line/50 pb-1 text-[11px]"
                >
                  <span className="text-fg-muted">{l.label}</span>
                  <span className={step > i ? l.tone : "text-fg-muted"}>{step > i ? l.value : "…"}</span>
                </motion.div>
              ))}
            </div>
            <p className="mono mt-3 text-center text-[9px] tracking-[0.24em] text-fg-muted">CLICK OR PRESS ANY KEY TO SKIP</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
