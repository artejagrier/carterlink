export interface ItCase {
  id: string;
  code: string;
  title: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
  symptoms: string[];
  observations: string[];
  process: string[];
  rootCause: string;
  resolution: string;
  verification: string;
}

/** Representative / simulated support cases — clearly labeled, no fabricated clients. */
export const IT_CASES: ItCase[] = [
  {
    id: "case-001",
    code: "CASE 001",
    title: "SLOW WINDOWS SYSTEM",
    priority: "MEDIUM",
    symptoms: ["Boot takes several minutes", "Freezes with multiple apps open", "Fans running constantly"],
    observations: ["Disk utilization pinned near 100%", "Many startup programs enabled", "Low free storage"],
    process: ["Open Task Manager → sort by Disk / Startup impact", "Disable unnecessary startup entries", "Check storage headroom & temp files", "Scan for malware / unwanted software"],
    rootCause: "Storage saturation + excessive startup load causing disk thrashing.",
    resolution: "Trimmed startup programs, cleared temp/cache, freed storage, verified no malware.",
    verification: "Boot time and app responsiveness returned to normal; disk usage settled at idle.",
  },
  {
    id: "case-002",
    code: "CASE 002",
    title: "WI-FI CONNECTIVITY",
    priority: "HIGH",
    symptoms: ["'Connected' to Wi-Fi but no websites load", "Other devices unaffected"],
    observations: ["ipconfig shows a 169.254.x.x (APIPA) address", "No valid default gateway"],
    process: ["Run ipconfig → identify APIPA address", "Release / renew DHCP lease", "Confirm gateway + DNS populated", "Retest browsing"],
    rootCause: "DHCP lease failure — client never received a valid IP.",
    resolution: "Renewed the network lease; client obtained a valid address, gateway and DNS.",
    verification: "ping to gateway and name resolution both succeed; browsing restored.",
  },
  {
    id: "case-003",
    code: "CASE 003",
    title: "MALWARE / PERFORMANCE",
    priority: "HIGH",
    symptoms: ["Pop-ups & browser redirects", "Unknown processes", "Degraded performance"],
    observations: ["Suspicious startup entries", "Unfamiliar browser extensions", "High background CPU"],
    process: ["Isolate device from network", "Inspect processes & startup items", "Run reputable anti-malware scan", "Remove unwanted extensions / programs"],
    rootCause: "Unwanted / potentially malicious software running in the background.",
    resolution: "Removed offending software & extensions, cleaned startup, reset browser settings.",
    verification: "Clean follow-up scan; performance and browser behavior normal.",
  },
  {
    id: "case-004",
    code: "CASE 004",
    title: "PRINTER CONNECTIVITY",
    priority: "LOW",
    symptoms: ["Printer shows offline", "Jobs stuck in queue"],
    observations: ["Print spooler in a bad state", "Printer on a different subnet / IP changed"],
    process: ["Confirm printer power & network link", "Restart print spooler service", "Clear stuck queue", "Reconfirm printer IP / port"],
    rootCause: "Stalled spooler + stale printer address.",
    resolution: "Restarted spooler, cleared queue, repointed the port to the correct address.",
    verification: "Test page prints; queue processes normally.",
  },
  {
    id: "case-005",
    code: "CASE 005",
    title: "SOFTWARE / DRIVER ISSUE",
    priority: "MEDIUM",
    symptoms: ["Device not working after update", "App crashes on launch"],
    observations: ["Driver conflict / outdated driver", "Corrupted install"],
    process: ["Check Device Manager for warnings", "Roll back or update the driver", "Repair / reinstall the application", "Verify against known-good config"],
    rootCause: "Driver conflict or corrupted application install.",
    resolution: "Rolled back / updated the driver and repaired the install.",
    verification: "Device and application function normally after reboot.",
  },
];

export const CASE_STAGES = ["SYMPTOMS", "OBSERVATIONS", "DIAGNOSTIC PROCESS", "ROOT CAUSE", "RESOLUTION", "VERIFICATION"] as const;
