export interface SocAction {
  key: string;
  label: string;
  correct: boolean;
  feedback: string;
  reveal?: string[]; // log lines / evidence surfaced by this action
}

export interface SocStage {
  id: string;
  phase: string; // VALIDATE / CORRELATE / ...
  prompt: string;
  actions: SocAction[];
}

export const SOC_ALERT = {
  rule: "MULTIPLE AUTHENTICATION FAILURES",
  attempts: 47,
  account: "admin",
  severity: "HIGH" as const,
  source: "Wazuh SIEM (home lab)",
};

export const SOC_PHASES = ["VALIDATE", "CORRELATE", "INVESTIGATE", "CONTAIN", "SECURE", "DOCUMENT"] as const;

export const SOC_STAGES: SocStage[] = [
  {
    id: "validate",
    phase: "VALIDATE",
    prompt: "A Wazuh rule fired: 47 auth failures against 'admin'. First responsibility?",
    actions: [
      { key: "logs", label: "VIEW LOGS", correct: true, feedback: "Start with the evidence. Confirm the alert is real before reacting — validate, don't assume.", reveal: [
        "2026-08-15 02:11:04  sshd  Failed password for admin from 203.0.113.44 port 51244",
        "2026-08-15 02:11:06  sshd  Failed password for admin from 203.0.113.44 port 51250",
        "2026-08-15 02:11:09  sshd  Failed password for admin from 203.0.113.44 port 51255",
        "... (44 more failures, same source, ~2s apart)",
      ] },
      { key: "ignore", label: "IGNORE", correct: false, feedback: "47 rapid failures against a privileged account is not noise. Dismissing it without validation is exactly how intrusions are missed." },
      { key: "contain", label: "CONTAIN immediately", correct: false, feedback: "Containment may come — but acting before you've validated the alert risks disrupting a legitimate user. Confirm first." },
    ],
  },
  {
    id: "correlate",
    phase: "CORRELATE",
    prompt: "Same source IP, ~2s apart. What does the pattern tell you — and what do you check next?",
    actions: [
      { key: "source", label: "CHECK SOURCE", correct: true, feedback: "One external IP, tight uniform timing → automated brute force. Pivot on that IP across the timeline.", reveal: [
        "source_ip: 203.0.113.44   (external, not seen before)",
        "cadence:  ~2.0s between attempts → scripted, not human",
        "target:   admin (privileged) only",
      ] },
      { key: "reset", label: "Reset every user's password", correct: false, feedback: "Premature and disruptive. The evidence points at one source and one account — scope the response to what you've actually observed." },
    ],
  },
  {
    id: "investigate",
    phase: "INVESTIGATE",
    prompt: "Keep reading the timeline. Did anything change after the failures?",
    actions: [
      { key: "investigate", label: "INVESTIGATE", correct: true, feedback: "Critical finding: the failures are followed by a SUCCESS from the same IP. This is now a possible account compromise, not just a failed brute force.", reveal: [
        "2026-08-15 02:12:58  sshd  Failed password for admin from 203.0.113.44",
        "2026-08-15 02:13:01  sshd  ACCEPTED password for admin from 203.0.113.44  <-- !!",
        "2026-08-15 02:13:14  sudo  admin : session opened",
      ] },
      { key: "close", label: "Close the alert — just failures", correct: false, feedback: "Don't close yet. Look one step further in the timeline: a successful login after the failures changes the entire picture." },
    ],
  },
  {
    id: "contain",
    phase: "CONTAIN",
    prompt: "There's a successful login from the attacking IP. Contain it — how?",
    actions: [
      { key: "block", label: "Block source IP + disable/reset the account", correct: true, feedback: "Correct containment: cut the attacker's access (block the IP), then lock and reset the potentially compromised account before further damage." },
      { key: "watch", label: "Keep watching to see what they do", correct: false, feedback: "Observation has value, but with confirmed access to a privileged account the priority is to stop the bleeding. Contain first." },
    ],
  },
];

export const SOC_RESOLUTION = {
  cause: "Successful brute-force against 'admin' from a single external IP.",
  actions: ["Source IP blocked at the firewall", "'admin' account disabled & credentials rotated", "Key-based auth + rate limiting recommended", "Timeline documented for the case file"],
};

export const SOC_DISCLAIMER =
  "This is a SOC / SIEM lab simulation built on a personal Wazuh home lab — not professional SOC employment.";
