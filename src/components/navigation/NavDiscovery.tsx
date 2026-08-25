"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNav } from "./NavProvider";

type Phase = "idle" | "tease" | "morph" | "signal" | "landed" | "done";

/** Onboarding layer that teaches the SYSTEM MAP is the navigation.
 *  A slim faux-navbar teaser at the top, then a Royal-Blue route with a
 *  Neon-Orange packet that shoots toward the floating System Map control.
 *  The dramatic sequence plays once per session; after that only the small
 *  teaser remains. Never blocks interaction (overlay is pointer-events-none;
 *  the teaser itself opens the map on click). */
export function NavDiscovery() {
  const { setMapOpen } = useNav();
  const [phase, setPhase] = useState<Phase>("idle");
  const [path, setPath] = useState<string>("");
  const [end, setEnd] = useState<{ x: number; y: number } | null>(null);
  const [reduce, setReduce] = useState(false);
  const [firstVisit, setFirstVisit] = useState(false);

  // measure a route from the top teaser to the System Map control
  const measure = () => {
    if (typeof window === "undefined") return;
    const el = document.getElementById("system-map-control");
    const sx = window.innerWidth / 2;
    const sy = 46;
    let ex = window.innerWidth - 90;
    let ey = window.innerHeight - 60;
    if (el) {
      const r = el.getBoundingClientRect();
      ex = r.left + r.width / 2;
      ey = r.top + r.height / 2;
    }
    setEnd({ x: ex, y: ey });
    setPath(`M ${sx} ${sy} Q ${ex} ${sy} ${ex} ${ey}`);
  };

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- one-time init from media/session state */
    const prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduce(prefersReduce);
    let discovered = false;
    try {
      discovered = sessionStorage.getItem("cl_nav_discovered") === "1";
    } catch {
      discovered = false;
    }
    setFirstVisit(!discovered);
    /* eslint-enable react-hooks/set-state-in-effect */
    measure();
    window.addEventListener("resize", measure);

    const timers: number[] = [];
    if (!discovered && !prefersReduce) {
      timers.push(window.setTimeout(() => setPhase("tease"), 400));
      timers.push(window.setTimeout(() => setPhase("morph"), 1600));
      timers.push(window.setTimeout(() => setPhase("signal"), 2100));
      timers.push(window.setTimeout(() => setPhase("landed"), 3500));
      timers.push(
        window.setTimeout(() => {
          setPhase("done");
          try {
            sessionStorage.setItem("cl_nav_discovered", "1");
          } catch {
            /* ignore */
          }
        }, 5200),
      );
    } else {
      setPhase("done");
    }

    return () => {
      window.removeEventListener("resize", measure);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const showSignal = firstVisit && !reduce && (phase === "signal" || phase === "landed");
  const teaserText = phase === "idle" || phase === "tease" ? "THOUGHT THIS WAS THE NAVBAR?" : "THE NAV IS A NETWORK →";

  return (
    <>
      {/* Slim faux-navbar teaser (NOT a <nav> — it holds no links; it's guidance). */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center pt-[calc(0.625rem+env(safe-area-inset-top))] sm:pt-3">
        <AnimatePresence mode="wait">
          <motion.button
            key={teaserText}
            type="button"
            onClick={() => setMapOpen(true)}
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
            data-cursor="OPEN NAV"
            aria-label="Site navigation is the System Map — open it"
            className="pointer-events-auto hidden items-center gap-2 rounded-full border border-line-bright bg-bg/70 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-fg-dim backdrop-blur transition-colors hover:border-orange hover:text-orange-bright sm:flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-orange pulse-node" aria-hidden />
            {teaserText}
          </motion.button>
        </AnimatePresence>
      </div>

      {/* mobile teaser: points down toward the floating control */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center pt-[calc(0.5rem+env(safe-area-inset-top))] sm:hidden">
        <button
          type="button"
          onClick={() => setMapOpen(true)}
          className="pointer-events-auto flex max-w-[calc(100%_-_7rem)] items-center gap-1.5 rounded-full border border-line-bright bg-bg/70 px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-fg-dim backdrop-blur"
          aria-label="Site navigation is the System Map — open it"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-orange pulse-node" aria-hidden />
          NAV LIVES IN THE SYSTEM MAP ↘
        </button>
      </div>

      {/* Shooting signal overlay — decorative, first visit only */}
      {showSignal && path && (
        <svg className="pointer-events-none fixed inset-0 z-40 h-full w-full" aria-hidden>
          <motion.path
            d={path}
            fill="none"
            stroke="var(--royal)"
            strokeWidth={1.5}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.9 }}
            animate={{ pathLength: 1, opacity: 0.7 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
          <circle r={4} fill="var(--orange)">
            <animateMotion dur="1.2s" repeatCount="1" fill="freeze" path={path} />
          </circle>
          {phase === "landed" && end && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <foreignObject x={Math.max(8, end.x - 210)} y={end.y - 58} width={200} height={34}>
                <div className="flex justify-end">
                  <span className="rounded-md border border-orange/50 bg-bg/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-orange-bright">
                    YOUR NAVIGATION LIVES HERE
                  </span>
                </div>
              </foreignObject>
            </motion.g>
          )}
        </svg>
      )}
    </>
  );
}
