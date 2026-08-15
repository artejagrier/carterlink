"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  cursorLabel?: string;
  magnetic?: boolean;
}

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-[10px] px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-orange text-black hover:bg-orange-bright shadow-[0_0_28px_rgba(255,90,0,0.28)]",
  outline:
    "border border-line-bright bg-panel/60 text-fg hover:border-royal hover:text-royal-bright hover:shadow-[0_0_24px_rgba(19,93,255,0.25)]",
  ghost: "text-fg-dim hover:text-fg",
};

/** Magnetic technical button — a small pointer-follow that stays easy to click. */
export function Button({
  variant = "outline",
  cursorLabel,
  magnetic = true,
  className,
  children,
  ...props
}: ButtonProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    if (reduce || !magnetic || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.35;
    setPos({ x, y });
  };
  const reset = () => setPos({ x: 0, y: 0 });

  return (
    <motion.button
      ref={ref}
      className={cn(base, variants[variant], className)}
      onMouseMove={onMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.4 }}
      data-cursor={cursorLabel}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      {children}
    </motion.button>
  );
}
