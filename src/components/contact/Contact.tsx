"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CONTACT } from "@/data/site";
import { cn } from "@/lib/utils";

/** Simple 2-color royal/orange line icons — consistent 24x24 stroke style. */
type IconProps = { className?: string };

function MailIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        stroke="var(--royal-bright)"
        strokeWidth="1.5"
      />
      <path
        d="m3.5 7 8.5 6 8.5-6"
        stroke="var(--orange-bright)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NetworkIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M6 8v3a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8M12 13v3"
        stroke="var(--royal-bright)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="6" cy="6" r="2" stroke="var(--orange-bright)" strokeWidth="1.5" />
      <circle cx="18" cy="6" r="2" stroke="var(--orange-bright)" strokeWidth="1.5" />
      <circle cx="12" cy="18" r="2" stroke="var(--orange-bright)" strokeWidth="1.5" />
    </svg>
  );
}

function CodeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="m8 8-4 4 4 4"
        stroke="var(--royal-bright)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m16 8 4 4-4 4"
        stroke="var(--royal-bright)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m13 5-2 14"
        stroke="var(--orange-bright)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HandshakeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="m3 11 4-4 5 2 5-2 4 4"
        stroke="var(--royal-bright)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 11l3 3a2 2 0 0 0 2.8 0l.7-.7 2.2 2.2a1.4 1.4 0 0 0 2-2l-1-1"
        stroke="var(--orange-bright)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface Channel {
  key: string;
  label: string;
  handle: string;
  href: string;
  external: boolean;
  Icon: (p: IconProps) => React.JSX.Element;
}

const CHANNELS: Channel[] = [
  {
    key: "email",
    label: "EMAIL",
    handle: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    external: false,
    Icon: MailIcon,
  },
  {
    key: "linkedin",
    label: "LINKEDIN",
    handle: "in/cameron-carter",
    href: CONTACT.linkedin,
    external: true,
    Icon: NetworkIcon,
  },
  {
    key: "github",
    label: "GITHUB",
    handle: "github.com/netcasinos",
    href: CONTACT.github,
    external: true,
    Icon: CodeIcon,
  },
  {
    key: "fiverr",
    label: "FIVERR",
    handle: "fiverr.com/cammomo",
    href: CONTACT.fiverr,
    external: true,
    Icon: HandshakeIcon,
  },
];

function ChannelCard({ channel }: { channel: Channel }) {
  const reduce = useReducedMotion();
  const { Icon } = channel;

  return (
    <motion.a
      href={channel.href}
      {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label={`${channel.label}: ${channel.handle}${channel.external ? " (opens in a new tab)" : ""}`}
      className={cn(
        "panel group relative flex items-center gap-4 overflow-hidden px-5 py-5 outline-none",
        "border-line transition-colors duration-300",
        "hover:border-royal focus-visible:border-royal",
        "hover:shadow-[0_0_0_1px_var(--royal),0_18px_50px_-24px_rgba(19,93,255,0.55)]",
        "focus-visible:shadow-[0_0_0_1px_var(--royal),0_18px_50px_-24px_rgba(19,93,255,0.55)]",
      )}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
    >
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-line bg-bg-2/60 transition-colors duration-300 group-hover:border-royal/60 group-focus-visible:border-royal/60"
        aria-hidden
      >
        <Icon className="h-6 w-6" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="kicker block text-[0.62rem] text-fg-muted">{channel.label}</span>
        <span className="mono mt-1 block truncate text-sm text-fg transition-colors group-hover:text-royal-bright group-focus-visible:text-royal-bright">
          {channel.handle}
        </span>
      </span>

      {/* LINK ESTABLISHED microinteraction */}
      <span
        className={cn(
          "kicker hidden items-center gap-1.5 text-[0.58rem] text-royal-bright sm:inline-flex",
          "translate-x-1 opacity-0 transition-all duration-300",
          "group-hover:translate-x-0 group-hover:opacity-100",
          "group-focus-visible:translate-x-0 group-focus-visible:opacity-100",
        )}
        aria-hidden
      >
        <span className="relative flex h-1.5 w-1.5">
          <span
            className={cn("absolute inset-0 rounded-full bg-royal", !reduce && "pulse-node")}
          />
          <span className="relative h-1.5 w-1.5 rounded-full bg-royal-bright" />
        </span>
        LINK ESTABLISHED
      </span>
    </motion.a>
  );
}

export function Contact() {
  const scrollToCommissions = () => {
    document.getElementById("node-commissions")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Section
      id="contact"
      index="13"
      label="CONTACT"
      title="OPEN CONNECTION"
      intro={
        <>
          I&apos;m open to remote technical opportunities, collaborations, freelance work, and conversations about
          interesting systems. Pick a channel and the link goes live — I read every message, whether it&apos;s a broken
          system, a build, or a technical question.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {CHANNELS.map((channel, i) => (
          <FadeIn key={channel.key} delay={0.05 * (i % 2)} className="h-full">
            <ChannelCard channel={channel} />
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.1}>
        <div className="panel panel-glow mt-8 flex flex-col items-start gap-6 px-6 py-8 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="font-display text-xl font-bold leading-snug tracking-tight text-fg sm:text-2xl">
              Have something that needs fixing, building, or securing?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-fg-dim">
              Open a request and I&apos;ll get you queued. Cam Command.
            </p>
          </div>
          <Button
            variant="primary"
            type="button"
            cursorLabel="OPEN"
            onClick={scrollToCommissions}
            className="shrink-0"
          >
            Cam Command
          </Button>
        </div>
      </FadeIn>

      <div className="mt-10 flex items-center gap-4 sm:mt-12">
        <span className="hairline flex-1" aria-hidden />
        <p className="mono text-center text-[0.62rem] tracking-[0.14em] text-fg-muted">
          CARTER LINK <span className="text-line-bright">{"//"}</span>{" "}
          <span className="text-royal-bright">CAM//COMMAND</span> — Atlanta • Remote • Connected
          globally
        </p>
        <span className="hairline flex-1" aria-hidden />
      </div>
    </Section>
  );
}
