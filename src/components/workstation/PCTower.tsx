"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export type ComponentId =
  | "cpu"
  | "gpu"
  | "ram"
  | "ssd"
  | "motherboard"
  | "cooling"
  | "power"
  | "network";

interface PCTowerProps {
  activeId: ComponentId;
  onSelect: (id: ComponentId) => void;
  exploded: boolean;
}

const ORANGE = "var(--orange)";
const ORANGE_BRIGHT = "var(--orange-bright)";
const ROYAL = "var(--royal)";
const ROYAL_BRIGHT = "var(--royal-bright)";

/** Exploded-view offsets (dx, dy) applied per interactive group. */
const EXPLODE: Record<ComponentId, { x: number; y: number }> = {
  motherboard: { x: -6, y: 0 },
  cpu: { x: 46, y: -30 },
  ram: { x: 62, y: 6 },
  gpu: { x: 30, y: 46 },
  ssd: { x: -56, y: 40 },
  cooling: { x: -20, y: -52 },
  power: { x: -10, y: 58 },
  network: { x: 60, y: 62 },
};

const spring = { type: "spring" as const, stiffness: 120, damping: 18, mass: 0.9 };

export function PCTower({ activeId, onSelect, exploded }: PCTowerProps) {
  const reduce = useReducedMotion();

  /** Shared props for an interactive, keyboard-operable component group. */
  const groupProps = (id: ComponentId, label: string) => ({
    role: "button" as const,
    tabIndex: 0,
    "aria-label": `${label} — select for details`,
    "aria-pressed": activeId === id,
    className: "cursor-pointer outline-none transition-opacity hover:opacity-90",
    onClick: () => onSelect(id),
    onMouseEnter: () => onSelect(id),
    onFocus: () => onSelect(id),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelect(id);
      }
    },
  });

  const partMotion = (id: ComponentId) => {
    const target = exploded ? EXPLODE[id] : { x: 0, y: 0 };
    if (reduce) return { style: { transform: `translate(${target.x}px, ${target.y}px)` } };
    return { animate: { x: target.x, y: target.y }, transition: spring };
  };

  const stroke = (id: ComponentId, base: string) => (activeId === id ? ORANGE_BRIGHT : base);
  const sw = (id: ComponentId) => (activeId === id ? 2 : 1);

  return (
    <svg
      viewBox="0 0 300 420"
      className="h-auto w-full max-w-[340px] 2xl:max-w-[400px] min-[2200px]:max-w-[440px]"
      role="group"
      aria-label="Interactive desktop tower diagram"
    >
      <defs>
        <linearGradient id="ws-case" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0e1524" />
          <stop offset="1" stopColor="#080b14" />
        </linearGradient>
        <linearGradient id="ws-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(59,123,255,0.10)" />
          <stop offset="0.5" stopColor="rgba(19,93,255,0.03)" />
          <stop offset="1" stopColor="rgba(255,90,0,0.06)" />
        </linearGradient>
        <linearGradient id="ws-mobo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b1730" />
          <stop offset="1" stopColor="#0a1120" />
        </linearGradient>
        <filter id="ws-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
      </defs>

      {/* ---- Case shell (decorative) ---- */}
      <g pointerEvents="none">
        <rect x="18" y="14" width="264" height="392" rx="14" fill="url(#ws-case)" stroke="var(--line-bright)" strokeWidth="1.5" />
        <rect x="18" y="14" width="264" height="392" rx="14" fill="url(#ws-glass)" stroke="rgba(59,123,255,0.25)" strokeWidth="1" />
        {/* top I/O + power button */}
        <rect x="34" y="24" width="70" height="4" rx="2" fill="var(--line-bright)" />
        <circle cx="262" cy="27" r="4" fill={ROYAL} className={reduce ? "" : "led-breathe"} />
        <text x="24" y="402" className="mono" fontSize="7" fill="var(--fg-muted)" letterSpacing="2">
          CARTER-LINK // WORKSTATION
        </text>
      </g>

      {/* ---- Interior stage: all interactive parts live here ---- */}
      <g>
        {/* MOTHERBOARD (backbone) */}
        <motion.g {...groupProps("motherboard", "Motherboard")} {...partMotion("motherboard")}>
          <rect x="46" y="46" width="196" height="252" rx="6" fill="url(#ws-mobo)" stroke={stroke("motherboard", ROYAL)} strokeWidth={sw("motherboard")} />
          {/* PCB traces (decorative, inside the clickable group is fine) */}
          <g pointerEvents="none" opacity="0.5">
            <path d="M60 70 H150 V96" fill="none" stroke={ROYAL} strokeWidth="0.6" />
            <path d="M60 90 H120 V140" fill="none" stroke={ROYAL} strokeWidth="0.6" />
            <path d="M210 70 V150 H160" fill="none" stroke={ROYAL} strokeWidth="0.6" />
            <path d="M70 280 H210" fill="none" stroke={ROYAL} strokeWidth="0.6" />
            <circle cx="60" cy="70" r="1.4" fill={ROYAL_BRIGHT} />
            <circle cx="210" cy="150" r="1.4" fill={ROYAL_BRIGHT} />
          </g>
          <text x="52" y="292" className="mono" fontSize="7" fill="var(--fg-muted)">MOBO</text>
        </motion.g>

        {/* COOLING — top fan + cooler block. Fan blades spin. */}
        <motion.g {...groupProps("cooling", "Cooling")} {...partMotion("cooling")}>
          <rect x="72" y="60" width="96" height="46" rx="4" fill="#0b1220" stroke={stroke("cooling", ROYAL_BRIGHT)} strokeWidth={sw("cooling")} />
          {/* cooler fan */}
          <g pointerEvents="none">
            <circle cx="120" cy="83" r="19" fill="#05070d" stroke="var(--line-bright)" strokeWidth="1" />
            <g className={reduce ? "" : "fan-spin"} style={{ transformOrigin: "120px 83px" }}>
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <path
                  key={a}
                  d="M120 83 L120 66 Q126 70 124 79 Z"
                  fill="rgba(59,123,255,0.35)"
                  transform={`rotate(${a} 120 83)`}
                />
              ))}
              <circle cx="120" cy="83" r="4" fill={ROYAL_BRIGHT} />
            </g>
            <circle cx="120" cy="83" r="19" fill="none" stroke={ORANGE} strokeWidth="1.2" className={reduce ? "" : "led-breathe"} opacity="0.7" />
          </g>
          <text x="150" y="70" className="mono" fontSize="7" fill="var(--fg-muted)">COOL</text>
        </motion.g>

        {/* CPU — socket + heatspreader under cooler */}
        <motion.g {...groupProps("cpu", "CPU")} {...partMotion("cpu")}>
          <rect x="100" y="116" width="40" height="40" rx="3" fill="#0d1830" stroke={stroke("cpu", ROYAL_BRIGHT)} strokeWidth={sw("cpu")} />
          <rect x="107" y="123" width="26" height="26" rx="2" fill="#132a52" stroke={activeId === "cpu" ? ORANGE : "var(--line-bright)"} strokeWidth="1" />
          <g pointerEvents="none" opacity="0.8">
            <path d="M112 128 h16 M112 132 h16 M112 136 h16 M112 140 h16" stroke={ROYAL_BRIGHT} strokeWidth="0.6" />
          </g>
          <circle cx="120" cy="136" r="3" fill={ORANGE} className={reduce ? "" : "led-breathe"} />
          <text x="144" y="130" className="mono" fontSize="7" fill="var(--fg-muted)">CPU</text>
        </motion.g>

        {/* RAM — 2–4 sticks */}
        <motion.g {...groupProps("ram", "RAM")} {...partMotion("ram")}>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={156 + i * 14} y="60" width="9" height="90" rx="2" fill="#0b1428" stroke={stroke("ram", ROYAL)} strokeWidth={sw("ram")} />
              <rect x={157.5 + i * 14} y="63" width="6" height="6" rx="1" fill={i % 2 ? ORANGE : ROYAL_BRIGHT} className={reduce ? "" : "led-breathe"} />
            </g>
          ))}
          <text x="156" y="160" className="mono" fontSize="7" fill="var(--fg-muted)">RAM</text>
        </motion.g>

        {/* GPU — horizontal card with its own fans */}
        <motion.g {...groupProps("gpu", "GPU")} {...partMotion("gpu")}>
          <rect x="52" y="190" width="180" height="52" rx="5" fill="#0b1424" stroke={stroke("gpu", ROYAL_BRIGHT)} strokeWidth={sw("gpu")} />
          <rect x="52" y="230" width="180" height="12" rx="2" fill="#0a1120" stroke="var(--line-bright)" strokeWidth="0.8" />
          {[92, 172].map((cx) => (
            <g key={cx} pointerEvents="none">
              <circle cx={cx} cy="212" r="16" fill="#05070d" stroke="var(--line-bright)" strokeWidth="1" />
              <g className={reduce ? "" : "fan-spin"} style={{ transformOrigin: `${cx}px 212px`, animationDuration: "1.9s" }}>
                {[0, 72, 144, 216, 288].map((a) => (
                  <path key={a} d={`M${cx} 212 L${cx} 198 Q${cx + 5} 202 ${cx + 3} 210 Z`} fill="rgba(255,90,0,0.30)" transform={`rotate(${a} ${cx} 212)`} />
                ))}
                <circle cx={cx} cy="212" r="3" fill={ORANGE_BRIGHT} />
              </g>
            </g>
          ))}
          <rect x="60" y="196" width="20" height="3" rx="1.5" fill={ROYAL_BRIGHT} className={reduce ? "" : "led-breathe"} />
          <text x="200" y="204" className="mono" fontSize="7" fill="var(--fg-muted)">GPU</text>
        </motion.g>

        {/* SSD — storage module */}
        <motion.g {...groupProps("ssd", "SSD storage")} {...partMotion("ssd")}>
          <rect x="200" y="60" width="30" height="70" rx="3" fill="#0b1424" stroke={stroke("ssd", ROYAL)} strokeWidth={sw("ssd")} />
          <g pointerEvents="none" opacity="0.85">
            <rect x="205" y="66" width="20" height="10" rx="1" fill="#132a52" />
            <rect x="205" y="80" width="20" height="10" rx="1" fill="#0f2044" />
          </g>
          <circle cx="215" cy="120" r="2.4" fill="var(--ok)" className={reduce ? "" : "led-breathe"} />
          <text x="198" y="140" className="mono" fontSize="7" fill="var(--fg-muted)">SSD</text>
        </motion.g>

        {/* NETWORK — NIC + rear I/O with activity LEDs */}
        <motion.g {...groupProps("network", "Network")} {...partMotion("network")}>
          <rect x="196" y="150" width="46" height="30" rx="3" fill="#0b1424" stroke={stroke("network", ROYAL)} strokeWidth={sw("network")} />
          <rect x="202" y="158" width="16" height="12" rx="1.5" fill="#05070d" stroke="var(--line-bright)" strokeWidth="0.8" />
          <circle cx="230" cy="160" r="2" fill={ORANGE} className={reduce ? "" : "led-breathe"} />
          <circle cx="230" cy="170" r="2" fill="var(--ok)" className={reduce ? "" : "led-breathe"} />
          <text x="200" y="152" className="mono" fontSize="6.5" fill="var(--fg-muted)">NET</text>
        </motion.g>

        {/* POWER — PSU shroud + bottom fan */}
        <motion.g {...groupProps("power", "Power supply")} {...partMotion("power")}>
          <rect x="46" y="304" width="196" height="52" rx="5" fill="#090e1a" stroke={stroke("power", ROYAL)} strokeWidth={sw("power")} />
          <g pointerEvents="none">
            <circle cx="80" cy="330" r="17" fill="#05070d" stroke="var(--line-bright)" strokeWidth="1" />
            <g className={reduce ? "" : "fan-spin"} style={{ transformOrigin: "80px 330px", animationDuration: "3.2s" }}>
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <path key={a} d="M80 330 L80 316 Q85 320 83 328 Z" fill="rgba(59,123,255,0.28)" transform={`rotate(${a} 80 330)`} />
              ))}
              <circle cx="80" cy="330" r="3" fill={ROYAL_BRIGHT} />
            </g>
          </g>
          <g pointerEvents="none" opacity="0.7">
            <path d="M120 320 h100 M120 328 h100 M120 336 h100 M120 344 h80" stroke="var(--line-bright)" strokeWidth="0.8" />
          </g>
          <text x="120" y="316" className="mono" fontSize="7" fill="var(--fg-muted)">PSU / POWER</text>
        </motion.g>
      </g>

      {/* Active highlight ring (decorative overlay) */}
      <rect
        x="18"
        y="14"
        width="264"
        height="392"
        rx="14"
        fill="none"
        stroke={ORANGE}
        strokeWidth="1"
        opacity={0.18}
        pointerEvents="none"
        className={cn(reduce ? "" : "led-breathe")}
      />
    </svg>
  );
}
