export type BuildState = "PLANNING" | "BUILDING" | "TESTING" | "ACTIVE" | "LAB";

export interface BuildItem {
  id: string;
  name: string;
  state: BuildState;
  detail: string;
}

/** No fabricated percentages — qualitative states only. */
export const BUILDING: BuildItem[] = [
  { id: "ravynbase", name: "RAVYNBASE", state: "BUILDING", detail: "Backend & security work — auth, authorization and API structure." },
  { id: "soc", name: "SOC LAB", state: "ACTIVE", detail: "Wazuh-based log collection & authentication-failure investigation." },
  { id: "netlab", name: "NETWORK LAB", state: "LAB", detail: "Segmentation, routing and connectivity troubleshooting practice." },
  { id: "gamedev", name: "GAME DEV EXPERIMENTS", state: "PLANNING", detail: "Interactive systems, scripting and game-logic prototypes." },
  { id: "carterlink", name: "CARTER LINK", state: "TESTING", detail: "This portfolio — an interactive technical proof-of-work." },
];

export const STATE_META: Record<BuildState, { tone: "royal" | "orange" | "ok" | "warn" | "dim"; }> = {
  PLANNING: { tone: "dim" },
  BUILDING: { tone: "royal" },
  TESTING: { tone: "warn" },
  ACTIVE: { tone: "ok" },
  LAB: { tone: "orange" },
};
