export interface HardwareCategory {
  id: string;
  label: string;
  reading: { label: string; value: string; tone: "ok" | "warn" | "danger" }[];
  verdict: string;
  culprit: boolean; // is this a likely root cause for the scenario?
}

export const HARDWARE_SCENARIO =
  "\"My computer powers on, but it's extremely slow and freezes when multiple applications are open.\"";

export const HARDWARE: HardwareCategory[] = [
  {
    id: "cpu",
    label: "CPU",
    reading: [
      { label: "UTILIZATION (idle)", value: "9%", tone: "ok" },
      { label: "TEMPERATURE", value: "48°C", tone: "ok" },
    ],
    verdict: "CPU looks healthy at idle. Not the primary bottleneck.",
    culprit: false,
  },
  {
    id: "ram",
    label: "RAM",
    reading: [
      { label: "INSTALLED", value: "8 GB", tone: "ok" },
      { label: "IN USE", value: "86%", tone: "warn" },
    ],
    verdict: "Memory is under pressure with several apps open — a contributing factor, worth noting.",
    culprit: false,
  },
  {
    id: "storage",
    label: "STORAGE",
    reading: [
      { label: "DISK UTILIZATION", value: "100%", tone: "danger" },
      { label: "FREE SPACE", value: "4%", tone: "danger" },
    ],
    verdict: "Disk pinned at 100% with almost no free space — the system is thrashing. This is the prime suspect.",
    culprit: true,
  },
  {
    id: "network",
    label: "NETWORK",
    reading: [
      { label: "LINK", value: "UP", tone: "ok" },
      { label: "LATENCY", value: "12 ms", tone: "ok" },
    ],
    verdict: "Network is fine — unrelated to the slowness / freezing.",
    culprit: false,
  },
  {
    id: "startup",
    label: "STARTUP",
    reading: [
      { label: "STARTUP PROGRAMS", value: "23", tone: "warn" },
      { label: "HIGH-IMPACT", value: "7", tone: "warn" },
    ],
    verdict: "Heavy startup load adds to the disk/memory pressure — a contributing factor.",
    culprit: false,
  },
  {
    id: "security",
    label: "SECURITY",
    reading: [
      { label: "MALWARE SCAN", value: "CLEAN", tone: "ok" },
      { label: "SUSPICIOUS PROC", value: "NONE", tone: "ok" },
    ],
    verdict: "No malware detected — rules out infection as the cause.",
    culprit: false,
  },
];

export const HARDWARE_RESOLUTION = {
  cause: "Storage saturation (disk 100% / 4% free) causing disk thrashing, amplified by heavy startup load and memory pressure.",
  fix: "Free storage, trim high-impact startup programs, and consider an SSD / RAM upgrade if the pattern persists.",
};
