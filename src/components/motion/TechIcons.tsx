"use client";

import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export type IconName =
  | "computer"
  | "hardware"
  | "network"
  | "wifi"
  | "security"
  | "firewall"
  | "terminal"
  | "backend"
  | "database"
  | "gamelogic"
  | "remote"
  | "education"
  | "troubleshoot";

/** Consistent 24×24 two-tone line icons with a subtle animated accent element.
 *  Royal = structure, Orange = the "live" element. */
export function TechIcon({ name, className, size = 24 }: { name: IconName; className?: string; size?: number }) {
  const reduce = useReducedMotion();
  const spin = !reduce ? "ti-spin" : "";
  const pulse = !reduce ? "ti-pulse" : "";

  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--royal)",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: cn("shrink-0", className),
    "aria-hidden": true,
  };

  switch (name) {
    case "computer":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="12" rx="1.5" />
          <line x1="9" y1="20" x2="15" y2="20" />
          <line x1="12" y1="16" x2="12" y2="20" />
          <circle cx="7" cy="8" r="1" fill="var(--orange)" stroke="none" className={pulse} />
        </svg>
      );
    case "hardware":
      return (
        <svg {...common}>
          <rect x="7" y="7" width="10" height="10" rx="1" />
          <path d="M10 3v3M14 3v3M10 18v3M14 18v3M3 10h3M3 14h3M18 10h3M18 14h3" />
          <rect x="10.5" y="10.5" width="3" height="3" fill="var(--orange)" stroke="none" className={pulse} />
        </svg>
      );
    case "network":
      return (
        <svg {...common}>
          <circle cx="12" cy="5" r="2" />
          <circle cx="5" cy="18" r="2" />
          <circle cx="19" cy="18" r="2" fill="var(--orange)" stroke="none" className={pulse} />
          <path d="M12 7v4M12 11l-7 7M12 11l7 7" />
        </svg>
      );
    case "wifi":
      return (
        <svg {...common}>
          <path d="M4 9a13 13 0 0 1 16 0M7 12.5a8 8 0 0 1 10 0M10 16a3 3 0 0 1 4 0" />
          <circle cx="12" cy="19" r="1.2" fill="var(--orange)" stroke="none" className={pulse} />
        </svg>
      );
    case "security":
      return (
        <svg {...common}>
          <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
          <path d="M9 12l2 2 4-4" stroke="var(--orange)" />
        </svg>
      );
    case "firewall":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="1" />
          <path d="M3 9h18M3 14h18M8 5v4M14 5v4M11 9v5M17 9v5M6 14v5M12 14v5" />
          <circle cx="18" cy="7" r="1" fill="var(--orange)" stroke="none" className={pulse} />
        </svg>
      );
    case "terminal":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="1.5" />
          <path d="M7 9l3 2.5L7 14" />
          <line x1="12" y1="15" x2="16" y2="15" stroke="var(--orange)" className={pulse} />
        </svg>
      );
    case "backend":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="5" rx="1" />
          <rect x="4" y="11" width="16" height="5" rx="1" />
          <circle cx="7.5" cy="6.5" r="1" fill="var(--orange)" stroke="none" className={pulse} />
          <circle cx="7.5" cy="13.5" r="1" fill="var(--royal)" stroke="none" />
          <path d="M12 16v3h-3M12 19h3" />
        </svg>
      );
    case "database":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
          <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" stroke="var(--orange)" />
        </svg>
      );
    case "gamelogic":
      return (
        <svg {...common}>
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="12" cy="18" r="2.5" fill="var(--orange)" stroke="none" className={pulse} />
          <path d="M8 7l3 8M16 7l-3 8" />
        </svg>
      );
    case "remote":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M4 12h16M12 4c2.5 2 2.5 14 0 16M12 4c-2.5 2-2.5 14 0 16" />
          <circle cx="17" cy="8" r="1.2" fill="var(--orange)" stroke="none" className={pulse} />
        </svg>
      );
    case "education":
      return (
        <svg {...common}>
          <path d="M12 4l9 4-9 4-9-4 9-4z" />
          <path d="M6 10v4c0 1.5 2.7 3 6 3s6-1.5 6-3v-4" />
          <line x1="21" y1="8" x2="21" y2="13" stroke="var(--orange)" className={pulse} />
        </svg>
      );
    case "troubleshoot":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="6" />
          <path d="M15.5 15.5L21 21" />
          <path d="M11 8v3l2 1.5" stroke="var(--orange)" className={spin} style={{ transformOrigin: "11px 11px" }} />
        </svg>
      );
    default:
      return null;
  }
}
