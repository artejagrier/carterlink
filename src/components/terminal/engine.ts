import { IDENTITY, CONTACT } from "@/data/site";
import { STACK } from "@/data/stack";
import { EXPERIENCE } from "@/data/experience";
import { PROJECTS } from "@/data/projects";
import type { NodeId } from "@/data/nav";

export type Tone = "default" | "royal" | "orange" | "ok" | "warn" | "danger" | "muted" | "heading";

export interface Line {
  text: string;
  tone?: Tone;
}

export interface TermState {
  pingedGateway: boolean;
  nslookupFailed: boolean;
  incidentResolved: boolean;
}

export const INITIAL_STATE: TermState = {
  pingedGateway: false,
  nslookupFailed: false,
  incidentResolved: false,
};

export interface CommandResult {
  lines: Line[];
  effect?: "clear" | "reset" | { navigate: NodeId };
  state?: Partial<TermState>;
}

export const INCIDENT = {
  id: "#001",
  device: "REMOTE-WKS-22",
  ipv4: "192.168.1.84",
  gateway: "192.168.1.1",
  dns: "10.20.30.99",
};

const L = (text: string, tone?: Tone): Line => ({ text, tone });

export const SUPPORTED = [
  "help", "about", "skills", "status", "ticket", "ipconfig", "ping", "tracert",
  "nslookup", "netstat", "logs", "firewall", "diagnose", "hint", "projects",
  "experience", "contact", "hardware", "pc", "teach", "profile", "story", "whoami",
  "whereami", "philosophy", "clear", "reset",
];

/** Pure command interpreter. No eval, no shell, no network — a controlled
 *  simulation over static data. Input is parsed, never executed. */
export function runCommand(raw: string, state: TermState): CommandResult {
  const input = raw.trim().replace(/\s+/g, " ");
  const lower = input.toLowerCase();
  const [cmd, ...args] = lower.split(" ");
  const arg = args.join(" ");

  // ---- Easter eggs (checked first, exact-ish) ----
  if (lower === "coffee") {
    return { lines: [L("COFFEE NOT FOUND.", "warn"), L("TECHNICIAN FUNCTIONING ANYWAY.", "orange")] };
  }
  if (lower === "hire cam" || lower === "hire") {
    return {
      lines: [L("Routing to CAM COMMAND // request intake...", "ok")],
      effect: { navigate: "commissions" },
    };
  }
  if (lower === "sudo fix internet" || lower === "sudo") {
    return { lines: [L("Nice try.", "orange"), L("Run diagnostics first: try `diagnose network`.", "muted")] };
  }

  switch (cmd) {
    case "help":
      return {
        lines: [
          L("CARTER LINK // SIMULATED TERMINAL", "heading"),
          L("A controlled simulation over static data — no host access, no eval.", "muted"),
          L(""),
          L("SUPPORTED COMMANDS", "royal"),
          ...chunk(SUPPORTED, 6).map((row) => L("  " + row.join("   "))),
          L(""),
          L("Try:  ipconfig · ping gateway · nslookup example.com · diagnose network · ticket open", "orange"),
          L("Type `whoami`, `hint`, or `hire cam`.", "muted"),
        ],
      };

    case "about":
      return {
        lines: [
          L(IDENTITY.name + " — " + IDENTITY.positioning.join(" • "), "royal"),
          L(IDENTITY.summary),
          L(IDENTITY.remote, "orange"),
        ],
      };

    case "whoami":
      return {
        lines: [
          L("cam", "orange"),
          L(`${IDENTITY.name} :: IT Support · Cybersecurity · Network Security · Backend Dev`, "royal"),
          L("Atlanta-based. Remote-ready. Connected globally.", "muted"),
        ],
      };

    case "whereami":
      return { lines: [L("REMOTE NODE", "orange"), L("ATLANTA // CONNECTED GLOBALLY", "royal")] };

    case "skills": {
      const names = STACK.map((s) => s.name);
      return {
        lines: [
          L("TECH INVENTORY", "heading"),
          ...chunk(names, 3).map((row) => L("  " + row.map((n) => n.padEnd(20)).join("").trimEnd())),
          L("Open the STACK section for full context on each.", "muted"),
        ],
      };
    }

    case "status":
      return {
        lines: [
          L("LOCATION     ATLANTA", "royal"),
          L("MODE         REMOTE", "orange"),
          L("NETWORK      CONNECTED", "ok"),
          L("SECURITY     MONITORING", "royal"),
          L("BACKEND      ONLINE", "ok"),
          L("AVAILABILITY OPEN", "orange"),
        ],
      };

    case "projects":
      return {
        lines: [
          L("PROJECTS", "heading"),
          ...PROJECTS.flatMap((p) => [L(`  ${p.name}  —  ${p.role}`, "royal"), L(`    ${p.summary}`, "muted")]),
        ],
      };

    case "experience":
      return {
        lines: [
          L("EXPERIENCE", "heading"),
          ...EXPERIENCE.slice(0, 5).map((e) => L(`  ${e.company.padEnd(20)} ${e.period}`, e.technical ? "royal" : "muted")),
          L("Full timeline in the EXPERIENCE section.", "muted"),
        ],
      };

    case "contact":
      return {
        lines: [
          L("OPEN CONNECTION", "heading"),
          L("  email    " + CONTACT.email, "royal"),
          L("  github   " + CONTACT.github),
          L("  linkedin " + CONTACT.linkedin),
          L("  fiverr   " + CONTACT.fiverr),
        ],
      };

    case "ipconfig":
      return {
        lines: [
          L(`Ethernet adapter (${INCIDENT.device}):`, "muted"),
          L(`   IPv4 Address. . . . . : ${INCIDENT.ipv4}`),
          L(`   Subnet Mask . . . . . : 255.255.255.0`),
          L(`   Default Gateway . . . : ${INCIDENT.gateway}`),
          L(
            `   DNS Servers . . . . . : ${INCIDENT.dns}`,
            state.incidentResolved ? "ok" : "warn",
          ),
          state.incidentResolved
            ? L("   ↳ DNS now resolving via 1.1.1.1", "ok")
            : L("   ↳ DNS server set but not answering — suspicious.", "muted"),
        ],
      };

    case "ping": {
      if (arg.includes("gateway") || arg.includes(INCIDENT.gateway)) {
        return {
          state: { pingedGateway: true },
          lines: [
            L(`Pinging ${INCIDENT.gateway} with 32 bytes of data:`, "muted"),
            L("Reply from 192.168.1.1: bytes=32 time=1ms TTL=64", "ok"),
            L("Reply from 192.168.1.1: bytes=32 time=1ms TTL=64", "ok"),
            L("    → Gateway reachable. Local network is healthy.", "muted"),
          ],
        };
      }
      if (arg) {
        return {
          lines: [
            L(`Pinging ${arg}...`, "muted"),
            L("Request timed out.", "danger"),
            L("Request timed out.", "danger"),
            L("    → Can't resolve/route to that host. Try `ping gateway` first.", "muted"),
          ],
        };
      }
      return { lines: [L("usage: ping <host>   e.g. `ping gateway`", "muted")] };
    }

    case "nslookup": {
      const target = arg || "example.com";
      return {
        state: { nslookupFailed: true },
        lines: [
          L(`Server:  UnKnown`, "muted"),
          L(`Address: ${INCIDENT.dns}`, "muted"),
          L(""),
          state.incidentResolved
            ? L(`Name:    ${target}\nAddress: 93.184.216.34`, "ok")
            : L(`*** ${INCIDENT.dns} can't find ${target}: No response from server`, "danger"),
          state.incidentResolved
            ? L("    → Resolution restored.", "ok")
            : L("    → DNS server isn't answering. Note: gateway works, name resolution doesn't.", "warn"),
        ],
      };
    }

    case "tracert":
      return {
        lines: [
          L(`Tracing route to ${arg || "example.com"}:`, "muted"),
          L("  1    1 ms   192.168.1.1  [gateway]", "ok"),
          L("  2    *  *  *  request timed out (name resolution failing)", state.incidentResolved ? "ok" : "warn"),
        ],
      };

    case "netstat":
      return {
        lines: [
          L("Active Connections", "heading"),
          L("  Proto  Local Address        Foreign Address      State"),
          L("  TCP    192.168.1.84:443     backend:https        ESTABLISHED", "ok"),
          L("  TCP    192.168.1.84:22      -                    LISTENING", "muted"),
        ],
      };

    case "logs":
      return {
        lines: [
          L("RECENT EVENTS (lab)", "heading"),
          L("  02:13:01  sshd  ACCEPTED password for admin from 203.0.113.44", "danger"),
          L("  02:11:04  sshd  Failed password for admin (x47)", "warn"),
          L("  See the SOC lab for the full investigation.", "muted"),
        ],
      };

    case "firewall":
      return {
        lines: [
          L("FIREWALL POLICY (lab)", "heading"),
          L("  ALLOW  internal → internet    (80,443)", "ok"),
          L("  ALLOW  internal → gateway     (any)", "ok"),
          L("  DENY   guest    → internal    (segmented)", "orange"),
          L("  BLOCK  203.0.113.44           (contained)", "danger"),
        ],
      };

    case "diagnose": {
      if (arg.includes("hardware")) {
        return {
          lines: [
            L("HARDWARE DIAGNOSTIC // launching interactive challenge...", "heading"),
            L("  Scenario: system extremely slow, apps freezing.", "muted"),
            L("  Inspect CPU · RAM · STORAGE · NETWORK · STARTUP · SECURITY.", "royal"),
            L("Opening THE LAB → hardware module.", "ok"),
          ],
          effect: { navigate: "lab" },
        };
      }
      if (arg.includes("network") || arg === "") {
        const resolved = state.pingedGateway && state.nslookupFailed;
        const base = [
          L("RUNNING NETWORK DIAGNOSTIC...", "heading"),
          L("  [1/4] Link state............. UP", "ok"),
          L(`  [2/4] Gateway ${INCIDENT.gateway}...... ${state.pingedGateway ? "REACHABLE" : "reachable"}`, "ok"),
          L(`  [3/4] DNS ${INCIDENT.dns}........ NO RESPONSE`, "danger"),
          L("  [4/4] Name resolution........ FAILING", "danger"),
          L(""),
          L("ANALYSIS: gateway is reachable but DNS is not answering.", "warn"),
          L("ROOT CAUSE → INVALID DNS CONFIGURATION.", "orange"),
        ];
        if (resolved || true) {
          return {
            state: { incidentResolved: true, pingedGateway: true, nslookupFailed: true },
            lines: [
              ...base,
              L(""),
              L("ACTION: repointing resolver 10.20.30.99 → 1.1.1.1 ...", "muted"),
              L("INCIDENT RESOLVED", "ok"),
              L(`  CAUSE:   INVALID DNS CONFIGURATION`, "muted"),
              L(`  NETWORK: HEALTHY`, "ok"),
              L(`  TICKET:  CLOSED`, "ok"),
              L("Re-run `nslookup example.com` — it resolves now.", "muted"),
            ],
          };
        }
        return { lines: base };
      }
      return { lines: [L("usage: diagnose network", "muted")] };
    }

    case "ticket": {
      if (arg === "open" || arg === "") {
        return {
          lines: [
            L("NETWORK INCIDENT " + INCIDENT.id, "heading"),
            L("  USER REPORT: Internet access unavailable.", "muted"),
            L(`  DEVICE:      ${INCIDENT.device}`, "muted"),
            L("  OBJECTIVE:   Find the network failure.", "orange"),
            L(""),
            L(`  IPv4: ${INCIDENT.ipv4}   Gateway: ${INCIDENT.gateway}   DNS: ${INCIDENT.dns}`),
            L("  Hints: `ping gateway` should pass. `nslookup example.com` should fail.", "muted"),
            L("  Then run `diagnose network` to resolve.", "muted"),
          ],
        };
      }
      return { lines: [L("usage: ticket open", "muted")] };
    }

    case "hint": {
      if (state.incidentResolved) return { lines: [L("Incident already resolved. Try `contact` or `hire cam`.", "ok")] };
      if (!state.pingedGateway) return { lines: [L("Hint: is the local network ok? Try `ping gateway`.", "orange")] };
      if (!state.nslookupFailed) return { lines: [L("Hint: gateway works — so test name resolution. `nslookup example.com`.", "orange")] };
      return { lines: [L("Hint: gateway ✓ but DNS ✗. Run `diagnose network` to confirm & resolve.", "orange")] };
    }

    case "hardware":
      return {
        lines: [
          L("HARDWARE // EDUCATIONAL PANEL", "heading"),
          L("  CPU          Processing & logic — runs the instructions", "royal"),
          L("  GPU          Graphics / parallel compute", "royal"),
          L("  RAM          Fast working memory — open apps & data", "royal"),
          L("  SSD          Persistent fast storage", "royal"),
          L("  MOTHERBOARD  The backbone everything connects to", "royal"),
          L("  COOLING      Keeps thermals in a safe range", "royal"),
          L("  PSU          Clean, stable power delivery", "royal"),
          L("  NIC          Connectivity to the network", "royal"),
          L("Generic component roles — not a spec sheet. Try `diagnose hardware`.", "muted"),
        ],
      };

    case "pc": {
      if (arg === "status" || arg === "") {
        return {
          lines: [
            L("PC_SYSTEM // HEALTH", "heading"),
            L("  POWER        STABLE", "ok"),
            L("  THERMALS     NOMINAL", "ok"),
            L("  MEMORY       HEALTHY", "ok"),
            L("  STORAGE      OK", "ok"),
            L("  NETWORK      CONNECTED", "ok"),
            L("  RGB          ONLINE", "orange"),
          ],
        };
      }
      return { lines: [L("usage: pc status", "muted")] };
    }

    case "philosophy":
    case "philo":
      return {
        lines: [
          L("cam@remote-node // philosophy", "muted"),
          L("I don't just want to know that something works.", "royal"),
          L("I want to understand why — and how to prove it's actually fixed.", "orange"),
          L("Technology isn't just what I work on. It's how I think.", "muted"),
        ],
      };

    case "teach":
      return {
        lines: [
          L("DIGITAL LITERACY MODE", "heading"),
          L("Technology gets easier the moment you understand the system", "royal"),
          L("instead of memorizing steps.", "royal"),
          L("Knowing how to use it is useful. Knowing how it works is power.", "orange"),
          L("Try `profile` for how that started.", "muted"),
        ],
      };

    // `profile` opens Cameron Profile; `story` is kept as a harmless alias.
    case "profile":
    case "story":
      return {
        lines: [L("Loading Cameron Profile // curiosity → understanding → engineering...", "ok")],
        effect: { navigate: "about" },
      };

    case "clear":
      return { lines: [], effect: "clear" };

    case "reset":
      return { lines: [], effect: "reset" };

    case "":
      return { lines: [] };

    default:
      return {
        lines: [
          L(`command not found: ${cmd}`, "danger"),
          L("Type `help` for supported commands.", "muted"),
        ],
      };
  }
}

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}
