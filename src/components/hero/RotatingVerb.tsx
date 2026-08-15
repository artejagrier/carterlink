"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useMediaState";

const VERBS = ["BUILD.", "SECURE.", "DIAGNOSE.", "CONNECT.", "SOLVE."];

export function RotatingVerb() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((v) => (v + 1) % VERBS.length), 2000);
    return () => clearInterval(id);
  }, [reduce]);

  if (reduce) {
    return <span className="text-orange-bright">{VERBS.join(" ")}</span>;
  }

  return (
    <span className="relative inline-flex h-[1.1em] w-[7ch] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={i}
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-110%" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-0 text-orange-bright text-glow-orange"
        >
          {VERBS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
