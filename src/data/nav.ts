export type NodeId =
  | "home"
  | "about"
  | "services"
  | "stack"
  | "terminal"
  | "projects"
  | "lab"
  | "cases"
  | "building"
  | "experience"
  | "credentials"
  | "commissions"
  | "contact";

export interface NavNode {
  id: NodeId;
  index: string; // "01"
  label: string;
  /** normalized position (0..100) inside the system-map topology canvas */
  x: number;
  y: number;
  /** ids this node draws a connection line to */
  links: NodeId[];
}

/**
 * SYSTEM MAP topology. Positions are hand-placed so the graph reads as a
 * network diagram (home is the central hub). Every destination is reachable
 * both by clicking a node and via the linear keyboard list.
 */
export const NAV_NODES: NavNode[] = [
  { id: "home", index: "01", label: "HOME", x: 50, y: 50, links: ["about", "services", "projects", "terminal", "lab"] },
  { id: "about", index: "02", label: "CAMERON PROFILE", x: 30, y: 18, links: ["services", "experience"] },
  { id: "services", index: "03", label: "WHAT I DO", x: 20, y: 62, links: ["stack"] },
  { id: "stack", index: "04", label: "STACK", x: 30, y: 85, links: ["terminal"] },
  { id: "terminal", index: "05", label: "TERMINAL", x: 50, y: 84, links: ["lab", "cases"] },
  { id: "projects", index: "06", label: "PROJECTS", x: 80, y: 30, links: ["lab", "building"] },
  { id: "lab", index: "07", label: "THE LAB", x: 82, y: 58, links: ["cases"] },
  { id: "cases", index: "08", label: "IT CASES", x: 70, y: 85, links: ["experience"] },
  { id: "building", index: "09", label: "CURRENTLY BUILDING", x: 88, y: 15, links: ["projects"] },
  { id: "experience", index: "10", label: "EXPERIENCE", x: 12, y: 50, links: ["credentials"] },
  { id: "credentials", index: "11", label: "CREDENTIALS", x: 15, y: 78, links: ["commissions"] },
  { id: "commissions", index: "12", label: "COMMISSIONS", x: 42, y: 68, links: ["contact"] },
  { id: "contact", index: "13", label: "CONTACT", x: 62, y: 62, links: ["home"] },
];

export const NAV_BY_ID: Record<NodeId, NavNode> = Object.fromEntries(
  NAV_NODES.map((n) => [n.id, n]),
) as Record<NodeId, NavNode>;
