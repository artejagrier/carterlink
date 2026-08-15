"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { NodeId } from "@/data/nav";
import { NAV_NODES } from "@/data/nav";

interface NavContextValue {
  active: NodeId;
  mapOpen: boolean;
  setMapOpen: (v: boolean) => void;
  toggleMap: () => void;
  navigate: (id: NodeId) => void;
}

const NavContext = createContext<NavContextValue | null>(null);

export function NavProvider({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState<NodeId>("home");
  const [mapOpen, setMapOpen] = useState(false);
  const ratios = useRef<Map<string, number>>(new Map());

  // Track which section occupies most of the viewport → current node.
  useEffect(() => {
    const sections = NAV_NODES.map((n) => document.getElementById(`node-${n.id}`)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.getAttribute("data-node") ?? "";
          ratios.current.set(id, e.isIntersecting ? e.intersectionRatio : 0);
        }
        let best: NodeId = active;
        let bestRatio = -1;
        for (const [id, r] of ratios.current) {
          if (r > bestRatio) {
            bestRatio = r;
            best = id as NodeId;
          }
        }
        if (bestRatio > 0) setActive(best);
      },
      { threshold: [0.12, 0.3, 0.55, 0.8], rootMargin: "-8% 0px -35% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navigate = useCallback((id: NodeId) => {
    const el = document.getElementById(`node-${id}`);
    if (el) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      setActive(id);
    }
    setMapOpen(false);
  }, []);

  const toggleMap = useCallback(() => setMapOpen((v) => !v), []);

  // Global keyboard: 'm' toggles map, Escape closes it.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if (typing) return;
      if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        setMapOpen((v) => !v);
      } else if (e.key === "Escape") {
        setMapOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(
    () => ({ active, mapOpen, setMapOpen, toggleMap, navigate }),
    [active, mapOpen, toggleMap, navigate],
  );

  return <NavContext.Provider value={value}>{children}</NavContext.Provider>;
}

export function useNav(): NavContextValue {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error("useNav must be used within NavProvider");
  return ctx;
}
