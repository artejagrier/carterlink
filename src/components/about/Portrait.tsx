"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

/** Cameron's portrait wrapped in a Carter Link technical frame:
 *  royal frame, orange coordinate ticks, an animated tracing line, a subtle
 *  grid overlay and a system-identity readout. The face itself is never
 *  recolored, blurred, or distorted — only the frame around it is styled.
 *  Falls back to a technical placeholder if the asset is missing. */
export function Portrait({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn("relative aspect-[4/5] w-full max-w-sm", className)}>
      {/* orange coordinate ticks */}
      <span aria-hidden className="pointer-events-none absolute -left-1 -top-1 h-5 w-5 border-l-2 border-t-2 border-orange" />
      <span aria-hidden className="pointer-events-none absolute -right-1 -top-1 h-5 w-5 border-r-2 border-t-2 border-orange" />
      <span aria-hidden className="pointer-events-none absolute -bottom-1 -left-1 h-5 w-5 border-b-2 border-l-2 border-orange" />
      <span aria-hidden className="pointer-events-none absolute -bottom-1 -right-1 h-5 w-5 border-b-2 border-r-2 border-orange" />

      <div className="relative h-full w-full overflow-hidden rounded-lg border border-royal/50 bg-panel-2 shadow-[0_0_40px_rgba(19,93,255,0.18)]">
        {!failed ? (
          <Image
            // Same filename, new asset — version query busts any cached copy
            // (browser + Next.js image optimizer) so the new photo is served.
            src="/cameron-carter-portfolio.jpg?v=2"
            alt="Cameron Carter"
            fill
            sizes="(max-width: 768px) 80vw, 384px"
            className="object-cover object-center"
            priority={false}
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-center">
            <span className="font-display text-5xl font-extrabold text-royal-bright/40">CC</span>
            <span className="font-mono text-[10px] tracking-widest text-fg-muted">PORTRAIT // CAMERON CARTER</span>
          </div>
        )}

        {/* subtle grid + gradient depth (decorative, never touches the face tone) */}
        <div aria-hidden className="pointer-events-none absolute inset-0 grid-bg opacity-15" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />

        {/* animated tracing line down the frame */}
        {!reduce && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange to-transparent"
            initial={{ top: "0%" }}
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        )}

        {/* system identity readout */}
        <div className="pointer-events-none absolute bottom-2 left-2 right-2">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-ok pulse-node" />
            <span className="font-mono text-[9px] tracking-[0.2em] text-ok">IDENTITY VERIFIED</span>
          </div>
          <div className="font-display text-sm font-bold tracking-tight text-fg">CAMERON CARTER</div>
          <div className="font-mono text-[9px] tracking-[0.18em] text-orange-bright">ATLANTA // REMOTE</div>
        </div>
      </div>
    </div>
  );
}
