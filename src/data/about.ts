import type { NodeId } from "./nav";

export interface Chapter {
  id: string;
  num: string;
  navLabel: string;
  title: string;
  lead?: string;
  body: string[];
  flow?: string[]; // arrow sequence
  branches?: string[]; // expanding branches (e.g. career tree)
  lists?: { heading?: string; items: string[] }[];
  cta?: { label: string; target: NodeId };
  note?: string; // honesty framing
}

export const QUICK_READ =
  "Cameron Carter is an early-career technologist from the Atlanta / Decatur area building a career across IT support, cybersecurity, backend development, and technical troubleshooting. His experience combines hands-on computer troubleshooting, network diagnostics, cybersecurity labs, software projects, e-commerce, customer-facing support, and collaborative application development. Cameron learns best by working through real problems — investigating what failed, understanding why, fixing it, and documenting what he learned. His long-term direction is cybersecurity and security engineering, while he keeps building strong foundations across IT, networking, development, application security, and backend systems. What makes Cameron different is the intersection of technology, people, business, and troubleshooting: he doesn't just want to know which button fixes something — he wants to understand the system underneath it.";

export const CHAPTERS: Chapter[] = [
  {
    id: "who",
    num: "01",
    navLabel: "WHO",
    title: "Who Cameron is",
    lead: "It started with a kid who wanted to know what was actually inside the machine.",
    body: [
      "Cameron has been fascinated by computers since childhood — the kind of kid who took them apart just to see how they worked, then figured out how to put them back together. Sometimes he'd break something on purpose, create a troubleshooting situation, and work backward until he understood exactly what failed and how to fix it. That curiosity ran both ways at once: the hardware and the software.",
      "Cameron Carter is a 22-year-old aspiring technology professional from the Atlanta / Decatur area whose background brings together IT support, cybersecurity, software development, customer service, sales, e-commerce, troubleshooting, and small-business operations. His path hasn't followed one rigid formula — it's been built through coursework, independent study, hands-on projects, personal troubleshooting, freelance work, business experience, and real-world employment.",
      "That same curiosity expanded outward — from PC hardware into troubleshooting, networking, Linux, cybersecurity, software development, and backend engineering. He takes his projects seriously because he doesn't only want them to work; he wants to understand why they work — and he genuinely enjoys helping other people understand technology too.",
      "The common thread has always been the same: understanding systems, solving problems, building things, and helping people use technology more confidently.",
    ],
    flow: ["CURIOSITY", "HARDWARE", "TAKE IT APART", "PUT IT BACK", "TROUBLESHOOT", "UNDERSTAND"],
    lists: [
      { heading: "CORE BRAND", items: ["IT Support", "Cybersecurity", "Backend Development"] },
      { heading: "SUPPORTING", items: ["Network Security", "Technical Support", "Software Development", "Application Security", "Game Scripting"] },
    ],
    note: "Positioned honestly as an early-career technologist with real hands-on experience actively turning that experience into a professional technical career — not an established senior engineer.",
  },
  {
    id: "direction",
    num: "02",
    navLabel: "DIRECTION",
    title: "The direction",
    lead: "The destination is security. The foundation is broader technology.",
    body: [
      "Cameron's long-term direction is cybersecurity. His original roadmap was linear — but as he gained programming experience, it expanded outward into development and security engineering.",
    ],
    flow: ["IT / HELP DESK", "SOC ANALYST", "CYBERSECURITY", "SECURITY ENGINEERING"],
    branches: ["BACKEND DEVELOPMENT", "APPLICATION SECURITY", "SOFTWARE ENGINEERING", "CLOUD SECURITY", "DEVSECOPS", "SECURITY AUTOMATION", "DETECTION ENGINEERING"],
  },
  {
    id: "troubleshooting",
    num: "03",
    navLabel: "TROUBLESHOOTING",
    title: "Troubleshooting",
    lead: "Cameron doesn't just say he can troubleshoot — he shows how he thinks through the problem.",
    body: [
      "His practical troubleshooting exposure spans Windows, PC optimization, malware cleanup, internet connectivity, Wi-Fi, routers, gateways, printers, hardware, computer disassembly, ping testing, packet-loss analysis, device configuration, command-line tools, and customer technical support.",
      "One documented example: a Safaricom-router network problem. Cameron tested device-to-device connectivity, tested gateway connectivity, checked external connectivity, examined packet loss and latency, and used command-line tools to work toward isolating the failure — the same layered approach the interactive network map demonstrates.",
      "He's also been building structured help-desk tickets that show his reasoning end to end: issue → symptoms → investigation → commands → evidence → resolution → verification → lessons.",
    ],
    flow: ["ISSUE", "SYMPTOMS", "INVESTIGATION", "COMMANDS", "EVIDENCE", "RESOLUTION", "VERIFICATION", "LESSONS"],
    cta: { label: "TRY CAM'S TROUBLESHOOTING MODE", target: "cases" },
    note: "The Safaricom example is described as a troubleshooting experience; no root cause is invented beyond what's documented.",
  },
  {
    id: "security",
    num: "04",
    navLabel: "SECURITY",
    title: "Cybersecurity",
    lead: "Presented as labs and practical learning — clearly distinct from professional employment.",
    body: [
      "Cameron's security work is hands-on lab experience: security monitoring, SIEM (Wazuh), Windows event monitoring, PowerShell activity review, suspicious-IP investigation, failed-login and brute-force analysis, successful-login correlation, firewall blocking, malware-investigation scenarios, endpoint investigation, Linux, VMware, network fundamentals, DVWA, SQL injection, SQLMap, authentication security, and incident-response thinking.",
      "One lab — the Invoice Incident — traces a suspicious executable disguised as an invoice through a full investigation timeline, which the SOC / SIEM simulator on this site lets you walk yourself.",
    ],
    flow: ["MALICIOUS EXECUTABLE", "NETWORK ACTIVITY", "FAILED ADMIN LOGINS", "SUCCESSFUL ACCESS", "POWERSHELL ACTIVITY", "FIREWALL ACTION", "INVESTIGATION"],
    cta: { label: "OPEN THE SOC / SIEM LAB", target: "lab" },
    note: "LAB EXPERIENCE — not professional employment. Cameron has never held a professional SOC-analyst role.",
  },
  {
    id: "development",
    num: "05",
    navLabel: "DEVELOPMENT",
    title: "Software development",
    lead: "Where following tutorials ended and real troubleshooting began.",
    body: [
      "Cameron's development exposure includes HTML, CSS, JavaScript, React, Vite, Tailwind CSS, Node.js concepts, Python, Git, GitHub, GitHub Desktop, Cursor, AI-assisted development, VS Code-style environments, and Shopify.",
      "A CRM project pushed him past tutorials: a dark-themed React app with a dashboard, lead management and creation, login and registration, routing, CRUD, search, metrics, and UI states. The real growth came from the problems — React Router quirks, duplicate routing configs, import paths, white-screen errors, repository organization, GitHub workflows, and project restructuring.",
      "He currently works collaboratively on RAVYNBASE, where his approved responsibilities are backend, security, and authentication: backend architecture, API development, authentication and authorization, user security, data handling, database interaction, secure backend practices, application security, repository structure, and collaborative GitHub workflows.",
    ],
    cta: { label: "SEE THE PROJECTS", target: "projects" },
    note: "RAVYNBASE ownership is unchanged and no completed systems are claimed — collaborative, in-progress work.",
  },
  {
    id: "business",
    num: "06",
    navLabel: "BUSINESS",
    title: "Business, web & e-commerce",
    lead: "Technology exists to support real operations and real people.",
    body: [
      "Cameron's independent IT services have included PC optimization, malware removal, computer and network troubleshooting, printer support, software troubleshooting, and basic technical consulting — real work under real-user conditions, which sharpened his customer communication, technical explanation, and service packaging.",
      "He's explored small-business websites across restaurants, automotive, HVAC, contractors, catering, and local services — including a proposed Bahamas construction/contractor site scoped with service info, contact and emergency-service forms, job-type selection, customer location, photo uploads, automatic confirmations, Outlook integration, SEO, and previous-work galleries. The focus there was requirements gathering, scope, pricing, client communication, maintenance, and business thinking.",
      "Ebony Steel Studios anchors his e-commerce experience: Shopify, website management, inventory, retail sales, product organization, events, business operations, customers, POS systems, merchandising, and planning.",
    ],
    note: "The Bahamas site is described as a proposal, not a launched client project.",
  },
  {
    id: "mindset",
    num: "07",
    navLabel: "MINDSET",
    title: "How Cam thinks",
    lead: "He learns best through real problems — not passive memorization.",
    body: [
      "Cameron's natural process runs from a real problem to genuine understanding, and it repeats on everything he builds or breaks.",
      "Years of customer-facing work taught him the human half of the job: patience, communication, explaining technical concepts plainly, listening, identifying the real problem behind the reported one, and working under pressure. He's competitive and improvement-oriented — in technology, business, and personal growth alike.",
      "He puts it simply: “Technology isn't just what I work on. It's how I think.”",
    ],
    flow: ["REAL PROBLEM", "RESEARCH", "EXPERIMENT", "ISOLATE", "TROUBLESHOOT", "SOLVE", "UNDERSTAND"],
    cta: { label: "SEE WHAT I DO", target: "services" },
  },
  {
    id: "gaming",
    num: "08",
    navLabel: "GAMING",
    title: "Gaming",
    lead: "Strategy, systems, optimization — the same instincts, a different arena.",
    body: [
      "Cameron plays competitive and action games — Valorant, Overwatch, League of Legends, Roblox — and has reached Diamond-level play in Valorant.",
      "The overlap with his technical mind is real: strategy, systems thinking, optimization, mechanical improvement, pattern recognition, and competition — the same instincts that feed his interest in game development and scripting.",
    ],
    note: "Gaming complements — it doesn't overshadow — his professional identity.",
  },
  {
    id: "future",
    num: "09",
    navLabel: "FUTURE",
    title: "Education, certs & where he's headed",
    lead: "Every credential shown as exactly what it is — training, exploration, or a target.",
    body: [
      "Cameron's background includes strong high-school academic performance — AP World History, AP Macroeconomics, AP Human Geography, AP English Language, AP U.S. History, business coursework, and Excel-related coursework — plus Air Force JROTC involvement and academic recognition. Later he explored computer science, cybersecurity, Python, hardware, data/logistics, Node.js, and networking, was accepted to Year Up, and explored WGU and the Apple Developer Academy.",
      "On certifications: he's completed training around CompTIA ITF+ concepts but is not presented as ITF+ certified. The roadmap ahead is a deliberate climb, alongside interest in Google IT Support, Linux, SOC training, hardware, and networking.",
    ],
    flow: ["ITF+ KNOWLEDGE / TRAINING", "A+", "NETWORK+", "SECURITY+"],
    branches: [
      "Help Desk Technician",
      "IT Support Specialist",
      "Technical Support Engineer",
      "SOC Analyst",
      "Junior Cybersecurity Analyst",
      "Junior Backend Developer",
      "Security Engineer",
      "Application Security Engineer",
      "Cloud Security Engineer",
      "DevSecOps Engineer",
      "Detection Engineer",
    ],
    lists: [{ heading: "REMOTE NODE // ATLANTA", items: ["Technical Support", "IT / Help Desk", "SaaS Support", "Junior Cybersecurity", "Security Operations", "Backend Development", "Technical Customer Success"] }],
    note: "Explorations are shown as explorations — no enrollment, completion, or earned credential is implied. Remote-first for U.S. + globally distributed teams; no eligibility beyond supplied information is implied.",
  },
];

/** The differentiator equation, rendered as its own closing beat. */
export const CAM_EQUATION = ["TECHNOLOGY", "USERS", "BUSINESS", "TROUBLESHOOTING"];
export const CAM_NARRATIVE =
  "Cameron's differentiator isn't one certification or one programming language. It's the way his experiences intersect: technology + users + business + troubleshooting.";
