export const IDENTITY = {
  name: "Cameron Carter",
  handle: "CAM//COMMAND",
  project: "CARTER LINK",
  positioning: [
    "IT Support",
    "Cybersecurity",
    "Network Security",
    "Backend Development",
  ],
  summary:
    "I troubleshoot systems, investigate security events, build backend infrastructure, and solve technical problems remotely.",
  remote: "Atlanta-based. Remote-ready. Connected globally.",
};

export const SYSTEM_STATUS: { label: string; value: string; tone: "ok" | "royal" | "orange" | "dim" }[] = [
  { label: "LOCATION", value: "ATLANTA", tone: "royal" },
  { label: "MODE", value: "REMOTE", tone: "orange" },
  { label: "TIMEZONE", value: "ET (UTC−5/−4)", tone: "dim" },
  { label: "NETWORK", value: "CONNECTED", tone: "ok" },
  { label: "SECURITY", value: "MONITORING", tone: "royal" },
  { label: "BACKEND", value: "ONLINE", tone: "ok" },
  { label: "AVAILABILITY", value: "OPEN", tone: "orange" },
];

export const CONTACT = {
  email: "cameroncarter832@gmail.com",
  linkedin: "https://www.linkedin.com/in/cameron-carter-487020253/",
  github: "https://github.com/netcasinos",
  fiverr: "https://www.fiverr.com/sellers/cammomo/edit",
};

export type GlobeTier = "home" | "primary" | "secondary";

export interface GlobeNode {
  name: string; // display label
  lat: number;
  lon: number;
  tier: GlobeTier;
  sublabel?: string; // e.g. "HOME NODE" (destinations show a clean name only)
  region?: string; // for the hover panel
  home?: boolean;
}

/** Global availability nodes for the connectivity globe. Home = Atlanta;
 *  the primary digital-work links (Kenya, Thailand, Dubai) represent interest
 *  in remote / globally-distributed work — NOT employment history in those
 *  places, and no claim of work authorization. Representative cities are used
 *  for coordinates (Nairobi / Bangkok) while the label stays country-level. */
export const GLOBE_NODES: GlobeNode[] = [
  { name: "ATLANTA, USA", lat: 33.749, lon: -84.388, tier: "home", sublabel: "HOME NODE", region: "NORTH AMERICA", home: true },
  // Primary digital-work routes
  { name: "KENYA", lat: -1.2921, lon: 36.8219, tier: "primary", region: "AFRICA" },
  { name: "THAILAND", lat: 13.7563, lon: 100.5018, tier: "primary", region: "SOUTHEAST ASIA" },
  { name: "DUBAI, UAE", lat: 25.2048, lon: 55.2708, tier: "primary", region: "MIDDLE EAST" },
  // Secondary representative network
  { name: "NEW YORK", lat: 40.7128, lon: -74.006, tier: "secondary" },
  { name: "AUSTIN", lat: 30.2672, lon: -97.7431, tier: "secondary" },
  { name: "TORONTO", lat: 43.6532, lon: -79.3832, tier: "secondary" },
  { name: "LONDON", lat: 51.5072, lon: -0.1276, tier: "secondary" },
  { name: "BERLIN", lat: 52.52, lon: 13.405, tier: "secondary" },
  { name: "LAGOS", lat: 6.5244, lon: 3.3792, tier: "secondary" },
  { name: "SÃO PAULO", lat: -23.5558, lon: -46.6396, tier: "secondary" },
  { name: "BANGALORE", lat: 12.9716, lon: 77.5946, tier: "secondary" },
  { name: "SINGAPORE", lat: 1.3521, lon: 103.8198, tier: "secondary" },
];
