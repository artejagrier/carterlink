"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNav } from "./NavProvider";
import { useIsTouch } from "@/hooks/useMediaState";
import type { NodeId } from "@/data/nav";

const MAP: { key: string; label: string; node?: NodeId; action?: "terminal" }[] = [
  { key: "L", label: "The Lab", node: "lab" },
  { key: "T", label: "Terminal", action: "terminal" },
  { key: "P", label: "Projects", node: "projects" },
  { key: "C", label: "Contact", node: "contact" },
  { key: "M", label: "System Map" },
  { key: "Esc", label: "Close overlay" },
];

export function KeyboardShortcuts() {
  const { navigate } = useNav();
  const touch = useIsTouch();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Never override browser/OS shortcuts or hijack typing.
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;

      const k = e.key.toLowerCase();
      if (k === "l") {
        e.preventDefault();
        navigate("lab");
      } else if (k === "p") {
        e.preventDefault();
        navigate("projects");
      } else if (k === "c") {
        e.preventDefault();
        navigate("contact");
      } else if (k === "t") {
        e.preventDefault();
        navigate("terminal");
        // focus the terminal input once it's in view
        window.setTimeout(() => {
          const input = document.querySelector<HTMLInputElement>('input[aria-label="Terminal command input"]');
          input?.focus();
        }, 500);
      } else if (k === "?") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      // 'm' (map) and Escape are owned by NavProvider — don't double-handle.
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);

  // Shortcuts require a physical keyboard — hide the hint on touch devices.
  if (touch) return null;

  return (
    <div className="fixed bottom-5 left-4 z-40 hidden lg:block">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Keyboard shortcuts"
        className="flex items-center gap-2 rounded-lg border border-line-bright bg-panel/85 px-2.5 py-1.5 font-mono text-[10px] tracking-widest text-fg-muted backdrop-blur transition-colors hover:border-royal hover:text-royal-bright"
      >
        <span aria-hidden>⌨</span> SHORTCUTS
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="panel absolute bottom-10 left-0 w-52 p-3"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="kicker text-orange-bright">HOTKEYS</span>
              <span className="font-mono text-[9px] text-fg-muted">press ?</span>
            </div>
            <ul className="space-y-1.5">
              {MAP.map((s) => (
                <li key={s.key} className="flex items-center justify-between gap-3">
                  <span className="text-xs text-fg-dim">{s.label}</span>
                  <kbd className="rounded border border-line-bright bg-panel-2 px-1.5 py-0.5 font-mono text-[10px] text-fg">
                    {s.key}
                  </kbd>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
