"use client";

import { useEffect, useState } from "react";
import { useNav } from "@/components/navigation/NavProvider";

/** Non-navigational NOC-style top bar: brand mark + live ET clock + link state.
 *  Intentionally NOT a navbar — navigation lives entirely in the SYSTEM MAP. */
export function StatusBar() {
  const { navigate } = useNav();
  const [clock, setClock] = useState<string>("--:--:-- ET");

  useEffect(() => {
    const tick = () => {
      const s = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      setClock(`${s} ET`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-[max(0.75rem,env(safe-area-inset-left))] py-[calc(0.75rem+env(safe-area-inset-top))] sm:px-8 sm:py-3 lg:px-12 2xl:max-w-[112rem] min-[2200px]:max-w-[132rem]">
        <button
          onClick={() => navigate("home")}
          className="pointer-events-auto group flex items-center gap-2.5 rounded-lg bg-bg/40 px-2 py-1 backdrop-blur-sm"
          data-cursor="HOME"
          aria-label="Carter Link — go to home"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
            <circle cx="4" cy="10" r="2.5" fill="var(--royal)" />
            <circle cx="16" cy="4" r="2.5" fill="var(--royal)" />
            <circle cx="16" cy="16" r="2.5" fill="var(--orange)" />
            <line x1="4" y1="10" x2="16" y2="4" stroke="var(--royal)" strokeWidth="1" />
            <line x1="4" y1="10" x2="16" y2="16" stroke="var(--orange)" strokeWidth="1" />
          </svg>
          <span className="font-display text-sm font-bold tracking-tight">
            CARTER<span className="text-royal-bright">LINK</span>
          </span>
        </button>

        <div className="pointer-events-auto hidden items-center gap-4 rounded-lg bg-bg/40 px-3 py-1.5 backdrop-blur-sm sm:flex">
          <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-fg-dim">
            <span className="h-1.5 w-1.5 rounded-full bg-ok pulse-node" /> LINK ESTABLISHED
          </span>
          <span className="h-3 w-px bg-line-bright" />
          <span className="font-mono text-[10px] tabular-nums tracking-widest text-fg-muted">{clock}</span>
        </div>
      </div>
    </div>
  );
}
