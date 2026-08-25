"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useState } from "react";
import { IDENTITY, SYSTEM_STATUS } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { useNav } from "@/components/navigation/NavProvider";
import { useIsTouch, useReducedMotion } from "@/hooks/useMediaState";
import { RotatingVerb } from "./RotatingVerb";
import { cn } from "@/lib/utils";

const GlobeCanvas = dynamic(() => import("./GlobeCanvas"), {
  ssr: false,
  loading: () => <GlobeFallback pulse />,
});

const toneMap: Record<string, string> = {
  ok: "text-ok",
  royal: "text-royal-bright",
  orange: "text-orange-bright",
  dim: "text-fg-dim",
};

export function Hero() {
  const { navigate } = useNav();
  const touch = useIsTouch();
  const reduce = useReducedMotion();
  const [verified, setVerified] = useState(false);
  // The 3D globe now runs on touch devices too (reduced detail); reduced-motion
  // users get the static signal-map fallback.
  const useGlobe = !reduce;

  return (
    <section
      id="node-home"
      data-node="home"
      aria-label="Home — CAM Command Center"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden pt-24 pb-16"
    >
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden />
      <div className="mx-auto grid w-full min-w-0 max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-12 2xl:max-w-[112rem] min-[2200px]:max-w-[132rem]">
        {/* LEFT — identity + command */}
        <div className="relative z-10 min-w-0">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <span className="h-2 w-2 rounded-full bg-ok pulse-node" />
            <span className="kicker">CAM_SYSTEM // COMMAND CENTER</span>
          </motion.div>

          <h1
            className="mt-5 font-display text-[13vw] font-extrabold leading-[0.92] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl"
            onMouseEnter={() => setVerified(true)}
            onMouseLeave={() => setVerified(false)}
          >
            <RevealLine text="CAMERON" delay={0.05} />
            <span className="relative block">
              <RevealLine text="CARTER" delay={0.14} className="text-royal-bright text-glow-royal" />
              <span
                className={cn(
                  "absolute -right-1 top-1 hidden items-center gap-1 rounded bg-ok/15 px-2 py-0.5 font-mono text-[10px] tracking-widest text-ok transition-opacity lg:inline-flex",
                  verified ? "opacity-100" : "opacity-0",
                )}
                aria-hidden
              >
                <span className="h-1.5 w-1.5 rounded-full bg-ok" /> IDENTITY VERIFIED
              </span>
            </span>
          </h1>

          <p className="mt-4 font-display text-2xl font-semibold sm:text-3xl lg:text-4xl">
            I <RotatingVerb /> systems.
          </p>

          {/* positioning */}
          <div className="mt-6 flex flex-wrap gap-2">
            {IDENTITY.positioning.map((p) => (
              <span
                key={p}
                className="rounded-full border border-line-bright bg-panel/60 px-3 py-1 font-mono text-[11px] tracking-wide text-fg-dim"
              >
                {p}
              </span>
            ))}
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-fg-dim sm:text-lg">{IDENTITY.summary}</p>
          <p className="mt-3 font-mono text-sm text-orange-bright">{IDENTITY.remote}</p>

          {/* actions — all real */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="primary" cursorLabel="RUN" onClick={() => navigate("terminal")}>
              ▶ RUN DIAGNOSTIC
            </Button>
            <Button variant="outline" cursorLabel="VIEW" onClick={() => window.open("/resume", "_blank")}>
              VIEW RESUME
            </Button>
            <Button variant="outline" cursorLabel="CONNECT" onClick={() => navigate("commissions")}>
              CAM COMMAND
            </Button>
          </div>
        </div>

        {/* RIGHT — connectivity globe + status */}
        <div className="relative z-10 min-w-0">
          <div className="relative mx-auto aspect-square w-full max-w-[440px] 2xl:max-w-[520px] min-[2200px]:max-w-[600px]">
            <div className="absolute inset-0">{useGlobe ? <GlobeCanvas lowPerf={touch} /> : <GlobeFallback />}</div>
            {/* labels */}
            <div className="pointer-events-none absolute left-2 top-2 font-mono text-[10px] leading-relaxed text-fg-muted">
              <div className="text-orange-bright">REMOTE NODE // ATLANTA</div>
              <div>CONNECTED GLOBALLY</div>
            </div>
            <div className="pointer-events-none absolute bottom-2 left-2 max-w-[58%] font-mono text-[10px] leading-relaxed text-fg-muted">
              <div className="text-royal-bright">DIGITAL REACH</div>
              <div>USA • KENYA • THAILAND • DUBAI</div>
            </div>
            <div className="pointer-events-none absolute bottom-2 right-2 max-w-[40%] text-right font-mono text-[10px] text-fg-muted">
              <div className="text-ok">● {reduce ? "SIGNAL MAP" : "LIVE"}</div>
              <div>GLOBAL DIGITAL NETWORK</div>
            </div>
          </div>

          {/* CAM_SYSTEM // STATUS */}
          <div className="panel mx-auto mt-4 w-full max-w-[440px] overflow-hidden 2xl:max-w-[520px] min-[2200px]:max-w-[600px]">
            <div className="flex flex-wrap items-center justify-between gap-1 border-b border-line px-4 py-2">
              <span className="font-mono text-[10px] tracking-[0.22em] text-fg-dim">CAM_SYSTEM // STATUS</span>
              <span className="font-mono text-[10px] text-ok">ALL SYSTEMS NOMINAL</span>
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 p-4 font-mono text-[11px]">
              {SYSTEM_STATUS.map((s) => (
                <div key={s.label} className="flex items-center justify-between gap-2 border-b border-line/50 py-1">
                  <dt className="text-fg-muted">{s.label}</dt>
                  <dd className={toneMap[s.tone]}>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 lg:flex">
        <span className="font-mono text-[9px] tracking-[0.3em] text-fg-muted">SCROLL // ESTABLISH SESSION</span>
        <motion.span
          animate={reduce ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="h-4 w-px bg-gradient-to-b from-orange to-transparent"
        />
      </div>
    </section>
  );
}

function RevealLine({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={reduce ? false : { y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
        className={cn("block", className)}
      >
        {text}
      </motion.span>
    </span>
  );
}

function GlobeFallback({ pulse }: { pulse?: boolean }) {
  return (
    <svg viewBox="0 0 300 300" className="h-full w-full" aria-label="Global connectivity map" role="img">
      <defs>
        <radialGradient id="gcore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0e1c44" />
          <stop offset="100%" stopColor="#070c18" />
        </radialGradient>
      </defs>
      <circle cx="150" cy="150" r="96" fill="url(#gcore)" stroke="#173a8f" strokeWidth="1" />
      {[0, 1, 2].map((k) => (
        <ellipse key={k} cx="150" cy="150" rx={96} ry={30 + k * 30} fill="none" stroke="#173a8f" strokeWidth="0.7" opacity="0.5" />
      ))}
      {[0, 1, 2].map((k) => (
        <ellipse key={`v${k}`} cx="150" cy="150" rx={30 + k * 30} ry={96} fill="none" stroke="#173a8f" strokeWidth="0.7" opacity="0.5" />
      ))}
      {[[70, 110], [230, 90], [200, 210], [90, 210], [150, 60]].map(([x, y], i) => (
        <g key={i}>
          <line x1="150" y1="150" x2={x} y2={y} stroke="#135dff" strokeWidth="0.8" opacity="0.6" />
          <circle cx={x} cy={y} r="3" fill="#3b7bff" />
        </g>
      ))}
      <circle cx="150" cy="150" r="5" fill="#ff5a00" className={pulse ? "pulse-node" : undefined} />
    </svg>
  );
}
