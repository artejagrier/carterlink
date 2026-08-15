export interface Service {
  id: string;
  index: string;
  title: string;
  micro: string; // microinteraction label on hover
  body: string;
  capabilities: string[];
}

export const SERVICES: Service[] = [
  {
    id: "it-support",
    index: "01",
    title: "IT SUPPORT",
    micro: "DIAGNOSTIC READY",
    body: "Hardware and software diagnostics, connectivity, operating systems and user troubleshooting — meeting people where the problem actually is.",
    capabilities: ["Hardware / software diagnostics", "OS troubleshooting", "Connectivity", "User support & education"],
  },
  {
    id: "cybersecurity",
    index: "02",
    title: "CYBERSECURITY",
    micro: "MONITORING ACTIVE",
    body: "Security-event analysis, spotting suspicious behavior and working through incident-response workflows in a controlled lab environment.",
    capabilities: ["Security-event analysis", "Suspicious-behavior detection", "Incident-response workflow", "Log investigation"],
  },
  {
    id: "network-security",
    index: "03",
    title: "NETWORK SECURITY",
    micro: "LINK ESTABLISHED",
    body: "TCP/IP, DNS, DHCP, Wi-Fi and secure-access troubleshooting — understanding how traffic moves and where it breaks.",
    capabilities: ["TCP/IP & DNS & DHCP", "Wi-Fi troubleshooting", "Secure-access debugging", "Connectivity analysis"],
  },
  {
    id: "backend",
    index: "04",
    title: "BACKEND DEVELOPMENT",
    micro: "API ONLINE",
    body: "APIs, authentication, authorization, databases and backend services — the systems underneath the interface.",
    capabilities: ["API design", "Auth (authn / authz)", "Databases", "Backend services"],
  },
  {
    id: "web",
    index: "05",
    title: "WEB DEVELOPMENT",
    micro: "RENDER COMPLETE",
    body: "React interfaces, business websites and e-commerce experiences that are built to actually be used.",
    capabilities: ["React interfaces", "Business websites", "E-commerce", "Responsive UI"],
  },
  {
    id: "consulting",
    index: "06",
    title: "TECHNICAL CONSULTING",
    micro: "ANALYSIS COMPLETE",
    body: "Evaluate technical problems and determine practical solutions — pragmatic recommendations over jargon.",
    capabilities: ["Problem evaluation", "Practical solutions", "Trade-off analysis", "Tooling guidance"],
  },
  {
    id: "gamedev",
    index: "07",
    title: "GAME DEV + SCRIPTING",
    micro: "SCRIPT RUNNING",
    body: "Interactive systems, game logic, scripting, debugging, prototyping and player experience.",
    capabilities: ["Interactive systems", "Game logic & scripting", "Debugging & prototyping", "Player experience"],
  },
];
