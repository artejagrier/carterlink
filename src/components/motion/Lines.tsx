"use client";

import { motion, useReducedMotion } from "framer-motion";

type Tone = "royal" | "orange" | "white" | "ok" | "danger";

const strokeFor: Record<Tone, string> = {
  royal: "var(--royal)",
  orange: "var(--orange)",
  white: "var(--fg)",
  ok: "var(--ok)",
  danger: "var(--danger)",
};

/** An SVG path that draws itself on scroll-in, with an optional signal packet
 *  travelling along it. Purely decorative — parent should mark aria-hidden. */
export function AnimatedLine({
  d,
  tone = "royal",
  width = 1.4,
  packet = false,
  dashed = false,
  delay = 0,
  className,
}: {
  d: string;
  tone?: Tone;
  width?: number;
  packet?: boolean;
  dashed?: boolean;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const stroke = strokeFor[tone];

  return (
    <g className={className}>
      <motion.path
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dashed ? "4 4" : undefined}
        initial={reduce ? { pathLength: 1 } : { pathLength: 0, opacity: 0.4 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay }}
      />
      {packet && !reduce && (
        <motion.circle r={2.4} fill={stroke}>
          <animateMotion dur="2.4s" repeatCount="indefinite" path={d} keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
        </motion.circle>
      )}
    </g>
  );
}

/** A short reusable connector with a pulsing packet, for inline "flow" diagrams. */
export function PacketFlow({
  vertical = true,
  tone = "royal",
  length = 40,
  className,
}: {
  vertical?: boolean;
  tone?: Tone;
  length?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const stroke = strokeFor[tone];
  const size = vertical ? { w: 8, h: length } : { w: length, h: 8 };
  const d = vertical ? `M4 0 L4 ${length}` : `M0 4 L${length} 4`;

  return (
    <svg width={size.w} height={size.h} className={className} aria-hidden>
      <line x1={vertical ? 4 : 0} y1={vertical ? 0 : 4} x2={vertical ? 4 : length} y2={vertical ? length : 4} stroke="var(--line-bright)" strokeWidth={1} />
      {!reduce && (
        <circle r={2} fill={stroke}>
          <animateMotion dur="1.6s" repeatCount="indefinite" path={d} />
        </circle>
      )}
    </svg>
  );
}
