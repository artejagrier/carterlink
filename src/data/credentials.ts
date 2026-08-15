export type CredStatus = "CERTIFICATION" | "TRAINING" | "COURSEWORK" | "IN PROGRESS";

export interface Credential {
  id: string;
  institution: string;
  detail: string;
  status: CredStatus;
  note?: string;
}

/** Honesty is the point: nothing here is inflated. Status labels are exact. */
export const CREDENTIALS: Credential[] = [
  {
    id: "mcnair",
    institution: "McNair High School",
    detail: "Top 5% graduate",
    status: "COURSEWORK",
  },
  {
    id: "amsc",
    institution: "Atlanta Metropolitan State College",
    detail: "Cybersecurity / Computer Science coursework",
    status: "COURSEWORK",
  },
  {
    id: "yearup",
    institution: "Year Up",
    detail: "Cybersecurity pathway — accepted",
    status: "IN PROGRESS",
  },
  {
    id: "wgu",
    institution: "WGU Academy",
    detail: "Introductory coursework completed",
    status: "COURSEWORK",
  },
  {
    id: "itf",
    institution: "CompTIA ITF+",
    detail: "Foundational IT training",
    status: "TRAINING",
    note: "Training only — not certified.",
  },
];

export const STATUS_LEGEND: { status: CredStatus; blurb: string }[] = [
  { status: "CERTIFICATION", blurb: "Earned, verifiable certification." },
  { status: "TRAINING", blurb: "Structured training completed — not a certification." },
  { status: "COURSEWORK", blurb: "Academic coursework." },
  { status: "IN PROGRESS", blurb: "Actively pursuing." },
];
