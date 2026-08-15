export interface LabNode {
  id: string;
  label: string;
  tone: "royal" | "orange";
  summary: string;
  work: string[];
}

export const LAB_NODES: LabNode[] = [
  {
    id: "soc",
    label: "SOC LAB",
    tone: "orange",
    summary: "Security monitoring & investigation on a personal Wazuh home lab.",
    work: ["Wazuh log collection & alerting", "Authentication-log analysis", "Malicious-executable investigation", "IP correlation", "Incident-response simulation", "Firewall containment"],
  },
  {
    id: "network",
    label: "NETWORK LAB",
    tone: "royal",
    summary: "How traffic moves — and where it breaks.",
    work: ["TCP/IP & routing", "DNS / DHCP behavior", "Segmentation & guest isolation", "Connectivity troubleshooting"],
  },
  {
    id: "linux",
    label: "LINUX LAB",
    tone: "royal",
    summary: "Command-line fluency and system administration on Ubuntu.",
    work: ["Shell workflows", "Package & service management", "Permissions", "VMware / snapshots"],
  },
  {
    id: "websec",
    label: "WEB SECURITY LAB",
    tone: "orange",
    summary: "Understanding the web attack surface — safely and locally.",
    work: ["DVWA target practice", "SQL injection testing", "SQLMap (controlled)", "Basic penetration-testing concepts"],
  },
  {
    id: "backend",
    label: "BACKEND LAB",
    tone: "royal",
    summary: "The systems underneath the interface.",
    work: ["APIs", "Authentication / authorization", "Databases", "Backend services"],
  },
  {
    id: "gamedev",
    label: "GAME DEV LAB",
    tone: "orange",
    summary: "Interactive systems and game logic.",
    work: ["Scripting", "State machines", "Debugging & prototyping", "Player experience"],
  },
];

export const LAB_DISCLAIMER =
  "All security demonstrations are controlled, local/simulated, educational and defensive.";
