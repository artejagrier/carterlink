export interface TicketOption {
  key: string;
  label: string;
  correct: boolean;
  /** shown after selection — explains the reasoning either way (never punishing) */
  feedback: string;
}

export interface TicketStage {
  id: string;
  prompt: string;
  /** optional monospace readout revealed when this stage is reached */
  readout?: string[];
  options: TicketOption[];
}

export interface TicketScenario {
  id: string;
  number: string;
  priority: "LOW" | "MEDIUM" | "HIGH";
  user: string;
  issue: string;
  environment: string[];
  stages: TicketStage[];
  rootCause: string;
  action: string;
  finalStatus: string;
}

/** Signature scenario. Additional tickets slot into this same shape. */
export const TICKETS: TicketScenario[] = [
  {
    id: "ticket-1042",
    number: "#1042",
    priority: "HIGH",
    user: "Jordan M.",
    issue: "\"My laptop says I'm connected to Wi-Fi, but no websites will load.\"",
    environment: ["Windows 11", "Office Wi-Fi", "VPN disconnected"],
    rootCause: "DHCP LEASE FAILURE",
    action: "NETWORK LEASE RENEWED",
    finalStatus: "CONNECTED",
    stages: [
      {
        id: "triage",
        prompt: "The user is connected to Wi-Fi but can't reach any sites. What's your first move?",
        options: [
          { key: "A", label: "Replace the laptop", correct: false, feedback: "Too drastic for a connectivity symptom with no hardware evidence. Swapping hardware skips diagnosis — and the problem would likely follow the network, not the machine." },
          { key: "B", label: "Check IP configuration (ipconfig)", correct: true, feedback: "Right call. 'Connected but nothing loads' almost always lives in the IP layer. Read the address before touching anything else." },
          { key: "C", label: "Reset the user's password", correct: false, feedback: "Authentication isn't the symptom — the client already associated with the Wi-Fi. A password reset won't move networking." },
          { key: "D", label: "Reinstall Windows", correct: false, feedback: "A full reinstall is a last resort, not a first step. We have no evidence the OS is corrupted." },
        ],
      },
      {
        id: "read-ipconfig",
        prompt: "ipconfig comes back. What does this address tell you?",
        readout: [
          "C:\\> ipconfig",
          "",
          "Wireless LAN adapter Wi-Fi:",
          "   IPv4 Address . . . . . : 169.254.87.21",
          "   Subnet Mask  . . . . . : 255.255.0.0",
          "   Default Gateway  . . . :",
          "   DNS Servers  . . . . . :",
        ],
        options: [
          { key: "A", label: "169.254.x.x is a normal private address — look elsewhere", correct: false, feedback: "Not quite. 169.254.x.x is APIPA — a self-assigned fallback. It means the client never got an address from DHCP. The empty gateway confirms it." },
          { key: "B", label: "APIPA address + empty gateway → DHCP didn't hand out a lease", correct: true, feedback: "Exactly. 169.254.x.x is the APIPA self-assignment the client falls back to when no DHCP server answers. No gateway, no DNS — nothing routes." },
          { key: "C", label: "The DNS server is down", correct: false, feedback: "DNS would fail name resolution but you'd still have a valid IP and gateway. Here there's no gateway at all — the problem is upstream of DNS." },
        ],
      },
      {
        id: "resolve",
        prompt: "You've identified a DHCP lease failure. What's the fix?",
        options: [
          { key: "A", label: "Renew the DHCP lease (release / renew)", correct: true, feedback: "Correct. Force the client to request a fresh lease; it pulls a valid IP, gateway and DNS and connectivity returns." },
          { key: "B", label: "Set a random static IP", correct: false, feedback: "A guessed static IP can collide or use the wrong subnet. Renewing the lease is cleaner and matches how the network is designed to work." },
          { key: "C", label: "Disable the firewall", correct: false, feedback: "The firewall isn't blocking a lease — this is an addressing problem, not a filtering one. Leave security controls in place." },
        ],
      },
    ],
  },
];

export const METHOD_STEPS = ["ISOLATE", "OBSERVE", "TEST", "RESOLVE", "VERIFY"] as const;
