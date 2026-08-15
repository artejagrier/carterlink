"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

type FirewallPos = "edge" | "internal" | "none";
type GuestConn = "switch" | "isolated";

export function BuildNetwork() {
  const reduce = useReducedMotion();
  const [fw, setFw] = useState<FirewallPos | null>(null);
  const [guest, setGuest] = useState<GuestConn | null>(null);

  const guestReachesServer = guest === "switch";
  const edgeUnfiltered = fw === "internal" || fw === "none";
  const secure = fw === "edge" && guest === "isolated";
  const answered = fw !== null && guest !== null;

  return (
    <div className="panel overflow-hidden">
      <div className="flex items-center gap-3 border-b border-line bg-panel-2/60 px-4 py-3">
        <span className="font-mono text-xs font-bold text-orange-bright">BUILD A SECURE NETWORK</span>
        <span className="ml-auto font-mono text-[10px] text-fg-muted">SEGMENTATION CHALLENGE</span>
      </div>

      <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
        {/* topology */}
        <div className="border-b border-line p-4 lg:border-b-0 lg:border-r">
          <svg viewBox="0 0 300 260" className="w-full" role="img" aria-label="Network topology diagram">
            {/* edges */}
            <g strokeWidth="1.5" fill="none">
              {/* internet -> (firewall edge?) -> router */}
              {fw === "edge" ? (
                <>
                  <Edge x1={150} y1={26} x2={150} y2={58} tone="royal" />
                  <Edge x1={150} y1={82} x2={150} y2={108} tone="royal" />
                </>
              ) : (
                <Edge x1={150} y1={26} x2={150} y2={108} tone={edgeUnfiltered ? "danger" : "royal"} dashed={edgeUnfiltered} />
              )}
              {/* router -> switch */}
              <Edge x1={150} y1={132} x2={150} y2={158} tone="royal" />
              {/* internal firewall variant */}
              {fw === "internal" && <Edge x1={150} y1={158} x2={150} y2={158} tone="royal" />}
              {/* switch -> workstations / server */}
              <Edge x1={150} y1={182} x2={70} y2={214} tone="royal" />
              <Edge x1={150} y1={182} x2={230} y2={214} tone={fw === "internal" ? "ok" : "royal"} />
              {/* guest */}
              {guest === "switch" && <Edge x1={40} y1={132} x2={150} y2={170} tone="danger" dashed />}
              {guest === "isolated" && fw === "edge" && <Edge x1={40} y1={132} x2={140} y2={70} tone="orange" />}
              {guest === "isolated" && fw !== "edge" && <Edge x1={40} y1={132} x2={40} y2={132} tone="orange" />}
            </g>

            {/* nodes */}
            <Box x={120} y={12} w={60} label="INTERNET" tone="dim" />
            {fw === "edge" && <Box x={120} y={60} w={60} label="FIREWALL" tone="orange" />}
            <Box x={120} y={110} w={60} label="ROUTER" tone="royal" />
            <Box x={120} y={160} w={60} label="SWITCH" tone="royal" />
            <Box x={40} y={216} w={62} label="WORKSTN" tone="royal" />
            <Box x={198} y={216} w={62} label="SERVER" tone={guestReachesServer ? "danger" : "ok"} />
            <Box x={10} y={116} w={58} label="GUEST WiFi" tone="orange" />
            {fw === "internal" && <Box x={120} y={185} w={60} label="FW?" tone="warn" />}
          </svg>

          {/* status banner */}
          {answered && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "mt-2 rounded-lg border p-3 text-xs leading-relaxed",
                secure ? "border-ok/50 bg-ok/5 text-ok" : "border-danger/50 bg-danger/5 text-danger",
              )}
            >
              {guestReachesServer && (
                <p className="font-mono">
                  <span className="font-bold">⚠ SECURITY WARNING</span> — GUEST NETWORK HAS DIRECT ACCESS TO INTERNAL
                  RESOURCES.
                </p>
              )}
              {edgeUnfiltered && (
                <p className="mt-1 font-mono text-warn">⚠ Traffic from the internet reaches the LAN without an edge firewall.</p>
              )}
              {secure && (
                <p className="font-mono">
                  <span className="font-bold">✓ SECURE NETWORK</span> — edge firewall filtering inbound traffic, guest
                  segment isolated from internal resources.
                </p>
              )}
            </motion.div>
          )}
        </div>

        {/* decisions */}
        <div className="space-y-5 p-5">
          <Decision
            n="1"
            q="Where does the FIREWALL belong?"
            options={[
              { v: "edge", label: "At the edge — between INTERNET and the router" },
              { v: "internal", label: "Only between switch and server" },
              { v: "none", label: "Not needed on a small network" },
            ]}
            value={fw}
            onPick={(v) => setFw(v as FirewallPos)}
            correct="edge"
          />
          <Decision
            n="2"
            q="How should GUEST WI-FI connect?"
            options={[
              { v: "switch", label: "Onto the internal switch with workstations & server" },
              { v: "isolated", label: "On an isolated segment via the firewall — no path to internal" },
            ]}
            value={guest}
            onPick={(v) => setGuest(v as GuestConn)}
            correct="isolated"
          />
          <div className="rounded-lg border border-line bg-panel-2/40 p-3">
            <span className="kicker">CONCEPTS</span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {["FIREWALL PLACEMENT", "SEGMENTATION", "GUEST ISOLATION"].map((c) => (
                <span key={c} className="rounded bg-royal/10 px-2 py-0.5 font-mono text-[9px] text-royal-bright">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Decision({
  n,
  q,
  options,
  value,
  onPick,
  correct,
}: {
  n: string;
  q: string;
  options: { v: string; label: string }[];
  value: string | null;
  onPick: (v: string) => void;
  correct: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <span className="flex h-5 w-5 items-center justify-center rounded bg-orange/15 font-mono text-[10px] text-orange-bright">{n}</span>
        <span className="text-sm font-medium text-fg">{q}</span>
      </div>
      <div className="mt-2 space-y-1.5">
        {options.map((o) => {
          const picked = value === o.v;
          const good = picked && o.v === correct;
          const bad = picked && o.v !== correct;
          return (
            <button
              key={o.v}
              onClick={() => onPick(o.v)}
              data-cursor="RUN"
              className={cn(
                "block w-full rounded-lg border px-3 py-2 text-left text-xs transition-colors",
                good && "border-ok bg-ok/10 text-ok",
                bad && "border-danger bg-danger/10 text-danger",
                !picked && "border-line bg-panel-2/50 text-fg-dim hover:border-royal hover:bg-royal/5",
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Edge({ x1, y1, x2, y2, tone, dashed }: { x1: number; y1: number; x2: number; y2: number; tone: string; dashed?: boolean }) {
  const color = tone === "danger" ? "var(--danger)" : tone === "orange" ? "var(--orange)" : tone === "ok" ? "var(--ok)" : "var(--royal)";
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeDasharray={dashed ? "4 3" : undefined} opacity={0.8} />;
}

function Box({ x, y, w, label, tone }: { x: number; y: number; w: number; label: string; tone: string }) {
  const color = tone === "danger" ? "var(--danger)" : tone === "orange" ? "var(--orange)" : tone === "ok" ? "var(--ok)" : tone === "warn" ? "var(--warn)" : tone === "dim" ? "var(--line-bright)" : "var(--royal)";
  return (
    <g>
      <rect x={x} y={y} width={w} height={20} rx={4} fill="var(--panel-2)" stroke={color} strokeWidth="1" />
      <text x={x + w / 2} y={y + 13} textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--fg)" letterSpacing="0.5">
        {label}
      </text>
    </g>
  );
}
