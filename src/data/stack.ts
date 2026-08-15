export type StackCategory =
  | "SECURITY"
  | "NETWORK"
  | "IT"
  | "DEVELOPMENT"
  | "BACKEND"
  | "TOOLS";

export interface TechItem {
  name: string;
  categories: StackCategory[];
  context: string; // shown when selected — no invented proficiency levels
}

export const STACK_FILTERS: ("ALL" | StackCategory)[] = [
  "ALL",
  "SECURITY",
  "NETWORK",
  "IT",
  "DEVELOPMENT",
  "BACKEND",
  "TOOLS",
];

export const STACK: TechItem[] = [
  { name: "Windows", categories: ["IT"], context: "Primary desktop OS for troubleshooting — user profiles, updates, drivers, performance and connectivity issues." },
  { name: "Linux / Ubuntu", categories: ["IT", "BACKEND", "SECURITY"], context: "Command-line workflows, package management and lab environments for security and backend experimentation." },
  { name: "TCP/IP", categories: ["NETWORK"], context: "The foundation of connectivity troubleshooting — addressing, routing and where packets stop moving." },
  { name: "DNS", categories: ["NETWORK", "SECURITY"], context: "Name resolution — a frequent root cause behind 'connected but nothing loads' incidents." },
  { name: "DHCP", categories: ["NETWORK"], context: "Automatic addressing — lease failures produce APIPA (169.254.x.x) addresses and dead connectivity." },
  { name: "Wi-Fi Troubleshooting", categories: ["NETWORK", "IT"], context: "Signal, association, authentication and DHCP problems on wireless clients." },
  { name: "VMware", categories: ["IT", "SECURITY", "TOOLS"], context: "Virtualization for isolated, snapshot-able lab machines used in security testing." },
  { name: "CMD", categories: ["IT", "NETWORK"], context: "ipconfig, ping, tracert, nslookup, netstat — the everyday diagnostic toolkit on Windows." },
  { name: "PowerShell (basics)", categories: ["IT", "TOOLS"], context: "Scripting and system inspection on Windows — basic automation and diagnostics." },
  { name: "Git", categories: ["DEVELOPMENT", "TOOLS"], context: "Version control for tracking work and collaborating on code." },
  { name: "GitHub", categories: ["DEVELOPMENT", "TOOLS"], context: "Remote collaboration, pull requests and shared project history." },
  { name: "Wazuh", categories: ["SECURITY"], context: "SIEM / XDR platform used in-lab for log collection, alerting and authentication-failure investigation." },
  { name: "DVWA", categories: ["SECURITY"], context: "Damn Vulnerable Web Application — a deliberately vulnerable target for practising web-security concepts safely." },
  { name: "SQLMap", categories: ["SECURITY", "TOOLS"], context: "Automated SQL-injection testing against controlled lab targets — used to understand the attack surface." },
  { name: "React", categories: ["DEVELOPMENT"], context: "Component-based UI for interfaces, dashboards and this portfolio itself." },
  { name: "Vite", categories: ["DEVELOPMENT", "TOOLS"], context: "Fast dev server and bundler for React front-end projects." },
  { name: "Tailwind CSS", categories: ["DEVELOPMENT"], context: "Utility-first styling for building consistent, responsive interfaces quickly." },
  { name: "Shopify", categories: ["DEVELOPMENT", "TOOLS"], context: "E-commerce operations, storefront edits, product listings and technical store maintenance." },
];
