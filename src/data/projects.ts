export interface Project {
  id: string;
  name: string;
  role: string;
  tag: string;
  summary: string;
  responsibilities: string[];
  stack: string[];
  disclaimer?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "ravynbase",
    name: "RAVYNBASE",
    role: "Backend + Security",
    tag: "BACKEND / SECURITY",
    summary:
      "Backend and security work on a collaborative platform — focused on how users are authenticated, what they're allowed to do, and how the API is structured behind the scenes.",
    responsibilities: [
      "Authentication",
      "Authorization",
      "API structure",
      "Security logic",
      "Secure backend architecture",
      "GitHub collaboration",
    ],
    stack: ["Backend", "Auth", "API", "GitHub"],
    disclaimer: "Contribution scope shown; no production metrics or outcomes are claimed.",
  },
  {
    id: "nuvora",
    name: "NUVORA CRM",
    role: "Frontend / Full-flow",
    tag: "REACT / CRM",
    summary:
      "A React CRM for managing leads — from account creation through the everyday CRUD, search and routing that a sales team relies on.",
    responsibilities: [
      "React CRM",
      "Lead management",
      "Login / Register",
      "CRUD operations",
      "Search",
      "Routing",
      "Debugging",
      "UI development",
    ],
    stack: ["React", "CRUD", "Routing", "UI"],
    disclaimer: "Feature work shown; no production metrics are claimed.",
  },
];
