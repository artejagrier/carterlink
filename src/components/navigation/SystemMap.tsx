"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { NAV_NODES, NAV_BY_ID, type NodeId } from "@/data/nav";
import { useNav } from "./NavProvider";
import { cn } from "@/lib/utils";

/** Unique undirected edges derived from node link lists. */
const EDGES: [NodeId, NodeId][] = (() => {
  const seen = new Set<string>();
  const edges: [NodeId, NodeId][] = [];
  for (const n of NAV_NODES) {
    for (const l of n.links) {
      const key = [n.id, l].sort().join("::");
      if (!seen.has(key)) {
        seen.add(key);
        edges.push([n.id, l]);
      }
    }
  }
  return edges;
})();

export function SystemMap() {
  const { active, mapOpen, setMapOpen, toggleMap, navigate } = useNav();
  const [hover, setHover] = useState<NodeId | null>(null);
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const current = NAV_BY_ID[active];
  const [openedOnce, setOpenedOnce] = useState(false);

  // Focus the dialog on open; restore focus to trigger on close.
  useEffect(() => {
    if (mapOpen) dialogRef.current?.focus();
    else triggerRef.current?.focus?.();
  }, [mapOpen]);

  // Remember (per session) once the visitor has opened the map — after that the
  // cue simplifies from "OPEN NAVIGATION" onboarding to just "SYSTEM MAP".
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (sessionStorage.getItem("cl_map_opened") === "1") setOpenedOnce(true);
    } catch {
      /* ignore */
    }
  }, []);
  useEffect(() => {
    if (mapOpen && !openedOnce) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOpenedOnce(true);
      try {
        sessionStorage.setItem("cl_map_opened", "1");
      } catch {
        /* ignore */
      }
    }
  }, [mapOpen, openedOnce]);

  const highlight = hover ?? active;
  const isEdgeLit = (a: NodeId, b: NodeId) => a === highlight || b === highlight;

  return (
    <>
      {/* Persistent floating control + CURRENT NODE indicator */}
      <div id="system-map-control" className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))] z-50 sm:bottom-6 sm:right-6">
        {/* attention ring until the visitor has opened navigation once */}
        {!openedOnce && !reduce && (
          <span aria-hidden className="pointer-events-none absolute -inset-1 rounded-2xl border border-orange/50 pulse-node" />
        )}
        <button
          ref={triggerRef}
          onClick={toggleMap}
          aria-haspopup="dialog"
          aria-expanded={mapOpen}
          data-cursor="OPEN NAV"
          aria-label={`Open site navigation (System Map). Current node: ${current.index} ${current.label}`}
          title={openedOnce ? "System Map" : "Open the site navigation"}
          className="group relative flex items-center gap-3 rounded-xl border border-line-bright bg-panel/90 px-3.5 py-2.5 backdrop-blur transition-colors hover:border-orange hover:shadow-[0_0_28px_rgba(255,90,0,0.28)]"
        >
          <span className="relative flex h-8 w-8 shrink-0 items-center justify-center">
            <MapGlyph />
          </span>
          <span className="text-left leading-tight">
            <span className="block text-[9px] tracking-[0.28em] text-fg-muted">CURRENT NODE</span>
            <span className="block font-mono text-xs font-medium text-fg">
              <span className="text-orange-bright">{current.index}</span> {current.label}
            </span>
          </span>
          <span className="ml-1 flex flex-col items-start border-l border-line pl-2.5 leading-tight">
            <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-fg">SYSTEM MAP</span>
            <span className="font-mono text-[8px] tracking-[0.18em] text-orange-bright group-hover:hidden">
              {openedOnce ? "OPEN NAV" : "OPEN NAVIGATION"}
            </span>
            <span className="hidden font-mono text-[8px] tracking-[0.18em] text-orange-bright group-hover:inline">
              ENTER →
            </span>
          </span>
        </button>
      </div>

      <AnimatePresence>
        {mapOpen && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center p-[max(0.75rem,env(safe-area-inset-top))]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              aria-label="Close system map"
              onClick={() => setMapOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label="System map navigation"
              tabIndex={-1}
              initial={reduce ? {} : { scale: 0.96, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={reduce ? {} : { scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="panel panel-glow relative flex max-h-[calc(100svh-1.5rem)] w-full min-w-0 max-w-4xl flex-col overflow-hidden outline-none sm:max-h-[92vh] 2xl:max-w-6xl min-[2200px]:max-w-7xl"
            >
              <div className="flex items-center justify-between gap-2 border-b border-line px-5 py-3 max-sm:flex-wrap">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-orange pulse-node" />
                  <span className="font-mono text-xs tracking-[0.24em] text-fg-dim">SYSTEM MAP // NAVIGATION</span>
                </div>
                <button
                  onClick={() => setMapOpen(false)}
                  className="shrink-0 rounded-md px-2 py-1 font-mono text-xs text-fg-muted hover:text-orange-bright"
                  aria-label="Close"
                >
                  [ ESC ] CLOSE
                </button>
              </div>

              {/* Topology (visual, decorative for AT — the list below is the real control) */}
              <div className="relative aspect-[16/10] w-full shrink-0 grid-bg" aria-hidden>
                <svg viewBox="0 0 100 62" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                  {EDGES.map(([a, b], i) => {
                    const na = NAV_BY_ID[a];
                    const nb = NAV_BY_ID[b];
                    const lit = isEdgeLit(a, b);
                    return (
                      <line
                        key={i}
                        x1={na.x}
                        y1={na.y * 0.62}
                        x2={nb.x}
                        y2={nb.y * 0.62}
                        stroke={lit ? "var(--orange)" : "var(--line-bright)"}
                        strokeWidth={lit ? 0.5 : 0.28}
                        strokeDasharray={lit && !reduce ? "3 3" : undefined}
                        className={lit && !reduce ? "map-edge-lit" : ""}
                        opacity={lit ? 0.9 : 0.5}
                      />
                    );
                  })}
                </svg>
                {NAV_NODES.map((n) => {
                  const isActive = n.id === active;
                  const isHot = n.id === highlight;
                  return (
                    <button
                      key={n.id}
                      tabIndex={-1}
                      onMouseEnter={() => setHover(n.id)}
                      onMouseLeave={() => setHover(null)}
                      onClick={() => navigate(n.id)}
                      style={{ left: `${n.x}%`, top: `${n.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      aria-hidden
                    >
                      <span
                        className={cn(
                          "block h-2.5 w-2.5 rounded-full ring-2 transition-all",
                          isActive
                            ? "bg-orange ring-orange/40 scale-125"
                            : isHot
                              ? "bg-royal-bright ring-royal/40"
                              : "bg-royal ring-transparent",
                        )}
                      />
                      <span
                        className={cn(
                          "pointer-events-none absolute left-1/2 top-4 hidden -translate-x-1/2 whitespace-nowrap font-mono text-[8px] tracking-[0.14em] sm:block",
                          isActive ? "text-orange-bright" : isHot ? "text-fg" : "text-fg-muted",
                        )}
                      >
                        {n.label}
                      </span>
                    </button>
                  );
                })}
                {(() => {
                  const c = NAV_BY_ID[active];
                  return (
                    <div
                      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange/50"
                      style={{ left: `${c.x}%`, top: `${c.y}%`, width: 34, height: 34 }}
                    />
                  );
                })()}
              </div>

              {/* Accessible / touch-friendly node list — the real navigation control */}
              <div className="grid min-h-0 grid-cols-2 gap-1.5 overflow-y-auto overscroll-contain border-t border-line p-3 sm:grid-cols-3 lg:grid-cols-4">
                {NAV_NODES.map((n) => {
                  const isActive = n.id === active;
                  return (
                    <button
                      key={n.id}
                      onClick={() => navigate(n.id)}
                      onMouseEnter={() => setHover(n.id)}
                      onMouseLeave={() => setHover(null)}
                      onFocus={() => setHover(n.id)}
                      onBlur={() => setHover(null)}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "group flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors",
                        isActive
                          ? "border-orange/60 bg-orange/10"
                          : "border-line bg-panel-2/60 hover:border-royal hover:bg-royal/10",
                      )}
                    >
                      <span className={cn("font-mono text-[10px]", isActive ? "text-orange-bright" : "text-fg-muted")}>
                        {n.index}
                      </span>
                      <span className="min-w-0 font-mono text-[11px] font-medium tracking-wide text-fg">{n.label}</span>
                      {isActive && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-orange pulse-node" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .map-edge-lit {
          animation: map-packet 1.1s linear infinite;
        }
        @keyframes map-packet {
          to {
            stroke-dashoffset: -12;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .map-edge-lit {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}

function MapGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
      <line x1="6" y1="6" x2="12" y2="12" stroke="var(--royal)" strokeWidth="1.2" />
      <line x1="18" y1="6" x2="12" y2="12" stroke="var(--royal)" strokeWidth="1.2" />
      <line x1="12" y1="12" x2="12" y2="19" stroke="var(--orange)" strokeWidth="1.2" />
      <circle cx="6" cy="6" r="2" fill="var(--royal)" />
      <circle cx="18" cy="6" r="2" fill="var(--royal)" />
      <circle cx="12" cy="12" r="2.4" fill="var(--orange)" className="group-hover:animate-pulse" />
      <circle cx="12" cy="19" r="2" fill="var(--royal)" />
    </svg>
  );
}
