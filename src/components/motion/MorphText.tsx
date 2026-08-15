"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Expressive typography: cycles through phrases with a masked vertical slide.
 *  Under reduced motion it renders the phrases joined, still readable. */
export function MorphText({
  words,
  interval = 2200,
  className,
  activeClassName = "text-orange-bright text-glow-orange",
}: {
  words: string[];
  interval?: number;
  className?: string;
  activeClassName?: string;
}) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [reduce, interval, words.length]);

  if (reduce) {
    return <span className={className}>{words.join(" · ")}</span>;
  }

  return (
    <span className={cn("relative inline-flex overflow-hidden align-bottom", className)} aria-live="polite">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={i}
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-110%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className={cn("whitespace-nowrap", activeClassName)}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
