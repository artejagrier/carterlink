"use client";

import { useEffect, useRef, useState } from "react";
import { useIsTouch, useReducedMotion } from "@/hooks/useMediaState";

/** Subtle crosshair enhancement for desktop. Reads an optional context label
 *  from the nearest [data-cursor] ancestor. Never replaces the native pointer
 *  on touch devices. */
export function TechCursor() {
  const touch = useIsTouch();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const enabled = !touch;

  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    let tx = 0;
    let ty = 0;

    const move = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) setVisible(true);
      const el = (e.target as HTMLElement)?.closest?.("[data-cursor]") as HTMLElement | null;
      const interactive = (e.target as HTMLElement)?.closest?.("a,button,input,textarea,[role='button']");
      setLabel(el?.dataset.cursor ?? (interactive ? "•" : ""));
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          if (ref.current) ref.current.style.transform = `translate(${tx}px, ${ty}px)`;
        });
      }
    };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled, visible]);

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden lg:block"
      style={{ opacity: visible ? 1 : 0, transition: reduce ? "none" : "opacity .2s" }}
    >
      <div className="relative -translate-x-1/2 -translate-y-1/2">
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
          <circle cx="13" cy="13" r="8" stroke="var(--orange)" strokeWidth="1" opacity="0.7" />
          <line x1="13" y1="0" x2="13" y2="6" stroke="var(--orange)" strokeWidth="1" />
          <line x1="13" y1="20" x2="13" y2="26" stroke="var(--orange)" strokeWidth="1" />
          <line x1="0" y1="13" x2="6" y2="13" stroke="var(--orange)" strokeWidth="1" />
          <line x1="20" y1="13" x2="26" y2="13" stroke="var(--orange)" strokeWidth="1" />
        </svg>
        {label && label !== "•" && (
          <span className="absolute left-5 top-4 whitespace-nowrap rounded bg-orange px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-black">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
