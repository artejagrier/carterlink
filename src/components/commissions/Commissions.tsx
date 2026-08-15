"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId, useState } from "react";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const CAM_EMAIL = "cameroncarter832@gmail.com";

const REQUEST_TYPES = [
  "IT Troubleshooting",
  "Technical Support",
  "Network Troubleshooting",
  "Cybersecurity / Security Consultation",
  "Website Development",
  "Backend Development",
  "Shopify / E-Commerce",
  "Game Scripting / Interactive Development",
  "Small Business Technology",
  "Technical Consulting",
  "Other",
] as const;

const BUDGET_OPTIONS = [
  "Under $100",
  "$100 – $250",
  "$250 – $500",
  "$500 – $1,000",
  "$1,000+",
  "Not sure yet",
  "Employment Opportunity / Salary Role",
] as const;

const TIMELINE_OPTIONS = [
  "ASAP",
  "Within a few days",
  "Within 1 week",
  "Within 2–4 weeks",
  "Flexible",
  "Ongoing",
  "Employment Opportunity",
] as const;

interface FormState {
  name: string;
  email: string;
  company: string;
  phone: string;
  requestType: string;
  goal: string;
  broken: string;
  platform: string;
  budget: string;
  timeline: string;
}

type ErrorKey = "name" | "email" | "goal";
type FieldErrors = Partial<Record<ErrorKey, string>>;

const INITIAL: FormState = {
  name: "",
  email: "",
  company: "",
  phone: "",
  requestType: REQUEST_TYPES[0],
  goal: "",
  broken: "",
  platform: "",
  budget: BUDGET_OPTIONS[0],
  timeline: TIMELINE_OPTIONS[0],
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** True when the visitor is signalling a recruiting / employment intent. */
function isEmployment(f: FormState): boolean {
  return (
    f.budget === "Employment Opportunity / Salary Role" ||
    f.timeline === "Employment Opportunity"
  );
}

/** Build the email subject line. */
function buildSubject(f: FormState): string {
  if (isEmployment(f)) {
    const org = f.company.trim() || f.requestType;
    return `Carter Link Opportunity — ${org} — ${f.name.trim()}`;
  }
  return `Carter Link Request — ${f.requestType} — ${f.name.trim()}`;
}

/** Build a clean, readable plain-text body. Optional fields are omitted when
 *  empty. All values are used only as plain text inside the mailto URI. */
function buildBody(f: FormState): string {
  const line = "--------------------------------";
  const rows: string[] = [];
  const push = (label: string, value: string) => {
    const v = value.trim();
    if (v) rows.push(`${label}:`, v, "");
  };

  if (isEmployment(f)) {
    rows.push("Hi Cameron,", "I'm reaching out regarding a potential opportunity.", "", "OPPORTUNITY DETAILS", line);
    push("Name", f.name);
    push("Company", f.company);
    push("Email", f.email);
    push("Phone", f.phone);
    push("Opportunity Type", f.requestType);
    push("Role / Request", f.goal);
    push("Timeline", f.timeline);
    push("Additional Details", f.broken);
    rows.push(line, "Sent through Carter Link");
  } else {
    rows.push("Hi Cameron,", "I'm reaching out through Carter Link.", "", "REQUEST DETAILS", line);
    push("Name", f.name);
    push("Email", f.email);
    push("Company / Organization", f.company);
    push("Phone", f.phone);
    push("Request Type", f.requestType);
    push("What I'm trying to accomplish", f.goal);
    push("Current problem / help needed", f.broken);
    push("Platform / System", f.platform);
    push("Budget", f.budget);
    push("Timeline", f.timeline);
    rows.push(line, "Sent through Carter Link — CAM COMMAND");
  }
  return rows.join("\r\n");
}

/** Shared label — monospace NOC field caption. */
function FieldLabel({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="kicker mb-2 flex items-center gap-2 text-[0.62rem] text-fg-muted">
      <span>{children}</span>
      {required && (
        <span className="text-orange-bright" aria-hidden>
          *
        </span>
      )}
    </label>
  );
}

const fieldBase =
  "w-full rounded-[8px] border border-line bg-bg-2/60 px-3.5 py-3 font-mono text-sm text-fg placeholder:text-fg-muted/70 outline-none transition-colors focus:border-royal focus:shadow-[0_0_0_1px_var(--royal),0_0_22px_-6px_rgba(19,93,255,0.6)]";

export function Commissions() {
  const reduce = useReducedMotion();
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "opening">("idle");
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);

  const set =
    <K extends keyof FormState>(key: K) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
    };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!EMAIL_RE.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (!form.goal.trim()) next.goal = "Tell me what you're trying to accomplish.";
    return next;
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);

    if (Object.keys(next).length > 0) {
      // Move focus to the first invalid field (name → email → goal).
      const order: ErrorKey[] = ["name", "email", "goal"];
      const firstKey = order.find((k) => next[k]);
      if (firstKey) {
        requestAnimationFrame(() => document.getElementById(id(firstKey))?.focus());
      }
      return;
    }

    // Prepare the visitor's email in their own mail client. The site sends nothing.
    const mailto = `mailto:${CAM_EMAIL}?subject=${encodeURIComponent(buildSubject(form))}&body=${encodeURIComponent(buildBody(form))}`;

    setStatus("opening");
    setOpened(true);

    // Give the button a beat to paint "OPENING EMAIL..." before we hand off.
    window.setTimeout(() => {
      const a = document.createElement("a");
      a.href = mailto;
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => setStatus("idle"), 1200);
    }, 150);
  };

  // Intentionally does NOT run on submit — form data is preserved so the visitor
  // can retry if their mail client didn't open. This is a manual control.
  const clearRequest = () => {
    setForm(INITIAL);
    setErrors({});
    setOpened(false);
    setStatus("idle");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CAM_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — the mailto link and address remain usable */
    }
  };

  return (
    <Section
      id="commissions"
      index="12"
      label="COMMISSIONS"
      title="CAM COMMAND"
      intro="Have a technical problem, project, opportunity, or system that needs another set of eyes? Tell me what you need — this opens your own email app with everything filled in, so you just review and hit send."
    >
      <FadeIn>
        <div className="panel panel-glow relative mx-auto w-full max-w-3xl overflow-hidden">
          {/* Ticket header strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-bright bg-bg-2/70 px-5 py-3.5 sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className={cn("absolute inset-0 rounded-full bg-orange", !reduce && "pulse-node")} />
                <span className="relative h-2 w-2 rounded-full bg-orange-bright" />
              </span>
              <span className="mono text-xs tracking-[0.14em] text-fg-dim">
                REQUEST INTAKE <span className="text-fg-muted">{"//"}</span>{" "}
                <span className="text-orange-bright">NEW TICKET</span>
              </span>
            </div>
            <span className="kicker text-[0.6rem] text-fg-muted">PRIORITY · STANDARD</span>
          </div>

          <form
            noValidate
            onSubmit={onSubmit}
            className="grid grid-cols-1 gap-5 px-5 py-7 sm:grid-cols-2 sm:px-8 sm:py-9"
          >
            {/* NAME */}
            <div>
              <FieldLabel htmlFor={id("name")} required>
                NAME
              </FieldLabel>
              <input
                id={id("name")}
                name="name"
                type="text"
                autoComplete="name"
                required
                value={form.name}
                onChange={set("name")}
                aria-required="true"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? id("name-err") : undefined}
                className={cn(fieldBase, errors.name && "border-danger focus:border-danger")}
                placeholder="Your name"
              />
              {errors.name && (
                <p id={id("name-err")} className="mono mt-1.5 text-xs text-danger">
                  {errors.name}
                </p>
              )}
            </div>

            {/* EMAIL */}
            <div>
              <FieldLabel htmlFor={id("email")} required>
                EMAIL
              </FieldLabel>
              <input
                id={id("email")}
                name="email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={set("email")}
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? id("email-err") : undefined}
                className={cn(fieldBase, errors.email && "border-danger focus:border-danger")}
                placeholder="you@domain.com"
              />
              {errors.email && (
                <p id={id("email-err")} className="mono mt-1.5 text-xs text-danger">
                  {errors.email}
                </p>
              )}
            </div>

            {/* COMPANY */}
            <div>
              <FieldLabel htmlFor={id("company")}>COMPANY / ORGANIZATION</FieldLabel>
              <input
                id={id("company")}
                name="company"
                type="text"
                autoComplete="organization"
                value={form.company}
                onChange={set("company")}
                className={fieldBase}
                placeholder="Optional — great for recruiters & businesses"
              />
            </div>

            {/* PHONE */}
            <div>
              <FieldLabel htmlFor={id("phone")}>PHONE</FieldLabel>
              <input
                id={id("phone")}
                name="phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={set("phone")}
                className={fieldBase}
                placeholder="Optional"
              />
            </div>

            {/* REQUEST TYPE */}
            <div className="sm:col-span-2">
              <FieldLabel htmlFor={id("type")} required>
                REQUEST TYPE
              </FieldLabel>
              <select
                id={id("type")}
                name="requestType"
                value={form.requestType}
                onChange={set("requestType")}
                className={cn(fieldBase, "appearance-none")}
              >
                {REQUEST_TYPES.map((t) => (
                  <option key={t} value={t} className="bg-bg-2 text-fg">
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* GOAL */}
            <div className="sm:col-span-2">
              <FieldLabel htmlFor={id("goal")} required>
                WHAT ARE YOU TRYING TO ACCOMPLISH?
              </FieldLabel>
              <textarea
                id={id("goal")}
                name="goal"
                rows={3}
                required
                value={form.goal}
                onChange={set("goal")}
                aria-required="true"
                aria-invalid={!!errors.goal}
                aria-describedby={errors.goal ? id("goal-err") : undefined}
                className={cn(fieldBase, "resize-y", errors.goal && "border-danger focus:border-danger")}
                placeholder="Describe the outcome you want."
              />
              {errors.goal && (
                <p id={id("goal-err")} className="mono mt-1.5 text-xs text-danger">
                  {errors.goal}
                </p>
              )}
            </div>

            {/* BROKEN / NEED */}
            <div className="sm:col-span-2">
              <FieldLabel htmlFor={id("broken")}>
                WHAT IS CURRENTLY BROKEN OR WHAT DO YOU NEED HELP WITH?
              </FieldLabel>
              <textarea
                id={id("broken")}
                name="broken"
                rows={3}
                value={form.broken}
                onChange={set("broken")}
                className={cn(fieldBase, "resize-y")}
                placeholder="Errors, symptoms, what changed — optional but helpful."
              />
            </div>

            {/* PLATFORM */}
            <div className="sm:col-span-2">
              <FieldLabel htmlFor={id("platform")}>PLATFORM / SYSTEM</FieldLabel>
              <input
                id={id("platform")}
                name="platform"
                type="text"
                value={form.platform}
                onChange={set("platform")}
                className={fieldBase}
                placeholder="Windows 11, macOS, Shopify, React app, home network…"
              />
            </div>

            {/* BUDGET */}
            <div>
              <FieldLabel htmlFor={id("budget")}>BUDGET</FieldLabel>
              <select
                id={id("budget")}
                name="budget"
                value={form.budget}
                onChange={set("budget")}
                className={cn(fieldBase, "appearance-none")}
              >
                {BUDGET_OPTIONS.map((b) => (
                  <option key={b} value={b} className="bg-bg-2 text-fg">
                    {b}
                  </option>
                ))}
              </select>
            </div>

            {/* TIMELINE */}
            <div>
              <FieldLabel htmlFor={id("timeline")}>TIMELINE</FieldLabel>
              <select
                id={id("timeline")}
                name="timeline"
                value={form.timeline}
                onChange={set("timeline")}
                className={cn(fieldBase, "appearance-none")}
              >
                {TIMELINE_OPTIONS.map((t) => (
                  <option key={t} value={t} className="bg-bg-2 text-fg">
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-1 flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="mono text-[0.68rem] leading-relaxed text-fg-muted">
                Opens your email app with everything filled in — the site sends nothing itself.
                <br className="hidden sm:block" /> Fields marked <span className="text-orange-bright">*</span> are
                required.
              </p>
              <div className="flex items-center gap-3">
                {opened && (
                  <Button variant="ghost" type="button" onClick={clearRequest} cursorLabel="RESET">
                    Clear Request
                  </Button>
                )}
                <Button variant="primary" type="submit" cursorLabel="RUN" disabled={status === "opening"}>
                  {status === "opening" ? "Opening Email…" : "Create Request"}
                </Button>
              </div>
            </div>

            {/* Accurate helper — never claims the message was sent */}
            {opened && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                aria-live="polite"
                className="mono text-[0.72rem] leading-relaxed text-ok sm:col-span-2"
              >
                Your email app should open with your request ready to send. Didn&apos;t open? Use{" "}
                <span className="text-orange-bright">Email Cam directly</span> below.
              </motion.p>
            )}
          </form>

          {/* Fallback — always available */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-bright bg-bg-2/60 px-5 py-4 sm:px-8">
            <div className="min-w-0">
              <p className="kicker text-[0.58rem] text-fg-muted">EMAIL CAM DIRECTLY</p>
              <a
                href={`mailto:${CAM_EMAIL}`}
                className="mono block truncate text-sm text-royal-bright underline-offset-4 hover:text-orange-bright hover:underline"
              >
                {CAM_EMAIL}
              </a>
            </div>
            <button
              type="button"
              onClick={copyEmail}
              aria-live="polite"
              className="inline-flex shrink-0 items-center gap-2 rounded-[8px] border border-line-bright bg-panel/60 px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-fg transition-colors hover:border-royal hover:text-royal-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
            >
              {copied ? (
                <>
                  <span className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden />
                  Email Copied
                </>
              ) : (
                "Copy Email"
              )}
            </button>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
