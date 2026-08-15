"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { NodeId } from "@/data/nav";
import { Section } from "@/components/ui/Section";
import { TechIcon, type IconName } from "@/components/motion/TechIcons";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ *
 * Remote Collaboration — an ORIGINAL team-chat interface, merely
 * *inspired by* modern async chat tools. Everything below is generic
 * / illustrative. No real employers, coworkers, clients, or claims of
 * professional team employment — it demonstrates comfort with remote
 * technical communities and workflow, nothing more.
 * ------------------------------------------------------------------ */

type Author = "CAM" | "DEV_2" | "OPS";

interface ChatMessage {
  id: string;
  author: Author;
  /** short relative timestamp label — purely decorative */
  at: string;
  body: string;
  /** optional highlighted token (rendered orange) for scannability */
}

interface Channel {
  id: string;
  name: string; // rendered as "# name"
  topic: string;
  icon: IconName;
  online: number;
  unread: number;
  messages: ChatMessage[];
}

/* Author presentation — CAM is the orange accent avatar. */
const AUTHOR_META: Record<Author, { initials: string; ring: string; text: string }> = {
  CAM: { initials: "CAM", ring: "border-orange bg-orange/15", text: "text-orange-bright" },
  DEV_2: { initials: "D2", ring: "border-royal bg-royal/15", text: "text-royal-bright" },
  OPS: { initials: "OPS", ring: "border-line-bright bg-panel-2", text: "text-fg-dim" },
};

/* Messages architected as DATA, not hardcoded JSX. */
const CHANNELS: Channel[] = [
  {
    id: "tech-talk",
    name: "tech-talk",
    topic: "general engineering chatter",
    icon: "terminal",
    online: 6,
    unread: 0,
    messages: [
      { id: "t1", author: "DEV_2", at: "09:02", body: "Anyone tried the new container runtime? Curious about cold-start numbers." },
      { id: "t2", author: "CAM", at: "09:04", body: "Ran a quick benchmark in my home lab last night — startup dropped ~30% versus the old image." },
      { id: "t3", author: "OPS", at: "09:06", body: "Nice. Would love to see the methodology when you get a sec." },
      { id: "t4", author: "CAM", at: "09:07", body: "Writing it up now — I'll drop a short doc so it's reproducible." },
    ],
  },
  {
    id: "troubleshooting",
    name: "troubleshooting",
    topic: "we debug it together",
    icon: "troubleshoot",
    online: 4,
    unread: 3,
    messages: [
      { id: "tr1", author: "OPS", at: "14:11", body: "Heads up: a couple of us can't reach the internal service by hostname today." },
      { id: "tr2", author: "CAM", at: "14:13", body: "DNS is resolving locally but failing upstream. Checking the configuration now." },
      { id: "tr3", author: "DEV_2", at: "14:15", body: "Same symptom on my side — IPs work, names don't." },
      { id: "tr4", author: "CAM", at: "14:22", body: "Found it. Wrong DNS target in the adapter settings." },
      { id: "tr5", author: "CAM", at: "14:25", body: "Documented the fix so the next person doesn't have to rediscover it." },
      { id: "tr6", author: "OPS", at: "14:26", body: "This is exactly the kind of write-up that saves us hours later. Thank you." },
    ],
  },
  {
    id: "security-lab",
    name: "security-lab",
    topic: "home-lab detection experiments",
    icon: "security",
    online: 3,
    unread: 1,
    messages: [
      { id: "s1", author: "CAM", at: "20:40", body: "Spun up a Wazuh instance in my personal lab to practice log analysis — purely a learning environment." },
      { id: "s2", author: "DEV_2", at: "20:43", body: "How are you generating events to test the rules?" },
      { id: "s3", author: "CAM", at: "20:45", body: "Simulating failed logins against a throwaway VM, then watching the alerts fire and tuning the thresholds." },
      { id: "s4", author: "CAM", at: "20:48", body: "Goal is just to understand the detection pipeline end to end. Notes are in the lab wiki." },
    ],
  },
  {
    id: "dev-builds",
    name: "dev-builds",
    topic: "side-project backend work",
    icon: "backend",
    online: 5,
    unread: 0,
    messages: [
      { id: "d1", author: "CAM", at: "11:30", body: "Refactoring the auth layer on a personal backend project — moving token handling into its own module." },
      { id: "d2", author: "DEV_2", at: "11:33", body: "Are you validating on the edge or at the service?" },
      { id: "d3", author: "CAM", at: "11:35", body: "Validating centrally so every route stays consistent. Added tests around the refresh flow too." },
      { id: "d4", author: "OPS", at: "11:37", body: "Clean separation. Ship it behind a feature flag first?" },
      { id: "d5", author: "CAM", at: "11:38", body: "Yep — flagged and reversible. Wrote a short migration note in the README." },
    ],
  },
  {
    id: "gaming",
    name: "gaming",
    topic: "scripting + game logic",
    icon: "gamelogic",
    online: 7,
    unread: 0,
    messages: [
      { id: "g1", author: "DEV_2", at: "22:05", body: "My enemy AI keeps flip-flopping between states. Any tips?" },
      { id: "g2", author: "CAM", at: "22:08", body: "Sounds like overlapping transitions — I'd model it as a proper state machine with one owner per state." },
      { id: "g3", author: "CAM", at: "22:10", body: "Add a small cooldown before re-evaluating and it stops thrashing. I scripted a tiny demo if you want it." },
      { id: "g4", author: "DEV_2", at: "22:12", body: "That fixed it instantly. Diagramming states first was the missing piece." },
    ],
  },
  {
    id: "remote-team",
    name: "remote-team",
    topic: "async, timezones, workflow",
    icon: "remote",
    online: 8,
    unread: 0,
    messages: [
      { id: "r1", author: "OPS", at: "08:15", body: "Reminder: we're fully async this week — drop context in threads so people in other timezones can catch up." },
      { id: "r2", author: "CAM", at: "08:18", body: "Posting an end-of-day summary of what I touched so hand-off is clean across timezones." },
      { id: "r3", author: "DEV_2", at: "08:20", body: "Appreciate it. Written updates make remote work so much smoother." },
      { id: "r4", author: "CAM", at: "08:22", body: "Agreed — good docs are the closest thing to being in the same room." },
    ],
  },
];

/* -------------------------- sub-components -------------------------- */

function Avatar({ author }: { author: Author }) {
  const m = AUTHOR_META[author];
  return (
    <span
      aria-hidden
      className={cn(
        "mono grid h-8 w-8 shrink-0 place-items-center rounded-md border text-[0.62rem] font-semibold tracking-wider",
        m.ring,
        m.text,
      )}
    >
      {m.initials}
    </span>
  );
}

function TypingIndicator({ reduce }: { reduce: boolean }) {
  return (
    <div className="flex items-center gap-2 px-4 py-3 text-fg-muted">
      <span className="mono text-[0.62rem] uppercase tracking-[0.22em] text-royal-bright">CAM is typing</span>
      <span className="flex items-end gap-1" aria-hidden>
        {[0, 1, 2].map((i) =>
          reduce ? (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-orange/70" />
          ) : (
            <motion.span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-orange"
              animate={{ opacity: [0.25, 1, 0.25], y: [0, -2, 0] }}
              transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" }}
            />
          ),
        )}
      </span>
    </div>
  );
}

function MessageRow({ msg, reduce }: { msg: ChatMessage; reduce: boolean }) {
  const meta = AUTHOR_META[msg.author];
  const content = (
    <div className="flex gap-3">
      <Avatar author={msg.author} />
      <div className="min-w-0">
        <div className="flex items-baseline gap-2">
          <span className={cn("mono text-[0.72rem] font-semibold tracking-wide", meta.text)}>{msg.author}</span>
          <span className="mono text-[0.62rem] text-fg-muted">{msg.at}</span>
        </div>
        <p className="mt-1 break-words text-sm leading-relaxed text-fg-dim">{msg.body}</p>
      </div>
    </div>
  );
  if (reduce) return <li className="px-4 py-2.5">{content}</li>;
  return (
    <motion.li
      className="px-4 py-2.5"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
    >
      {content}
    </motion.li>
  );
}

/* ------------------------------ main ------------------------------- */

export function RemoteChat() {
  const reduce = useReducedMotion() ?? false;
  const [activeId, setActiveId] = useState<string>("troubleshooting");
  const threadRef = useRef<HTMLUListElement | null>(null);

  const active = useMemo(() => CHANNELS.find((c) => c.id === activeId) ?? CHANNELS[0], [activeId]);

  // Scroll thread to the latest message whenever the channel changes.
  useEffect(() => {
    const el = threadRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [activeId, reduce]);

  return (
    // Real DOM anchor for the toast's smooth-scroll target (#remote-collab).
    <div id="remote-collab" className="scroll-mt-20">
      <Section
        id={"remote-collab" as NodeId /* interlude, not a numbered nav node */}
        index="//"
        label="REMOTE COLLABORATION"
        title={
          <>
            Built to work <span className="text-orange-bright">remotely</span>, together.
          </>
        }
        intro={
          <>
            An illustrative look at how I operate inside distributed technical communities: clear explanations,
            reproducible fixes, and documentation so nobody has to rediscover the same problem twice. The interface
            below is original and the messages are generic examples — not a record of any employer or team.
          </>
        }
      >
        <div className="panel panel-glow overflow-hidden">
          {/* Header */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2">
              <span aria-hidden className="relative inline-flex h-2.5 w-2.5">
                <span className="pulse-node absolute inset-0 rounded-full bg-ok" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-ok" />
              </span>
              <span className="mono text-[0.72rem] uppercase tracking-[0.22em] text-fg-dim">
                REMOTE TEAM <span className="text-fg-muted">{"//"}</span>{" "}
                <span className="text-royal-bright"># {active.name}</span>
              </span>
            </div>
            <span className="hairline hidden flex-1 sm:block" />
            <span className="mono text-[0.68rem] text-fg-muted" aria-live="polite">
              <span className="text-ok">{active.online}</span> online
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[220px_1fr]">
            {/* Channel list */}
            <nav aria-label="Chat channels" className="border-b border-line md:border-b-0 md:border-r">
              {/* mobile: horizontal scroll row; md+: vertical list */}
              <ul
                className={cn(
                  "flex gap-1.5 overflow-x-auto p-2 md:flex-col md:gap-0.5 md:overflow-visible md:p-2.5",
                  "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                )}
              >
                {CHANNELS.map((ch) => {
                  const isActive = ch.id === active.id;
                  return (
                    <li key={ch.id} className="shrink-0 md:shrink">
                      <button
                        type="button"
                        onClick={() => setActiveId(ch.id)}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "group flex w-full items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-left transition-colors",
                          "focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-bright focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
                          isActive
                            ? "bg-royal/15 text-royal-bright"
                            : "text-fg-muted hover:bg-panel-2 hover:text-fg-dim",
                        )}
                      >
                        <TechIcon name={ch.icon} size={16} className={cn(isActive ? "opacity-100" : "opacity-60")} />
                        <span className="mono text-[0.78rem] tracking-tight">
                          <span className="text-fg-muted">#</span> {ch.name}
                        </span>
                        {ch.unread > 0 && (
                          <span
                            className="ml-auto inline-flex min-w-[1.05rem] items-center justify-center rounded-full bg-orange px-1 text-[0.6rem] font-semibold text-bg"
                            aria-label={`${ch.unread} unread`}
                          >
                            {ch.unread}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Thread */}
            <div className="flex min-w-0 flex-col">
              <div className="border-b border-line px-4 py-2.5 sm:px-5">
                <p className="mono text-[0.66rem] uppercase tracking-[0.2em] text-fg-muted">
                  <span className="text-orange-bright"># {active.name}</span> — {active.topic}
                </p>
              </div>

              <ul
                ref={threadRef}
                className="max-h-[420px] min-h-[280px] divide-y divide-line/60 overflow-y-auto"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduce ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {active.messages.map((m) => (
                      <MessageRow key={m.id} msg={m} reduce={reduce} />
                    ))}
                  </motion.div>
                </AnimatePresence>
              </ul>

              <div className="border-t border-line">
                <TypingIndicator reduce={reduce} />
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}

/* -------------------------- floating toast ------------------------- */

export function RemoteChatToast() {
  const reduce = useReducedMotion() ?? false;
  const [shown, setShown] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  // Appear once, shortly after mount.
  useEffect(() => {
    const t = window.setTimeout(() => setShown(true), 2600);
    return () => window.clearTimeout(t);
  }, []);

  const scrollToChat = () => {
    const target = document.getElementById("remote-collab");
    target?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    setDismissed(true);
  };

  const visible = shown && !dismissed;

  return (
    // Wrapper never intercepts clicks; only the chip does.
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-20 left-4 z-40 sm:bottom-6 sm:left-6"
    >
      <AnimatePresence>
        {visible && (
          <motion.div
            className="pointer-events-auto"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="panel panel-glow flex max-w-[calc(100vw-2rem)] items-center gap-3 px-3 py-2.5 shadow-lg sm:max-w-sm">
              <span aria-hidden className="relative inline-flex h-2.5 w-2.5 shrink-0">
                <span className="pulse-node absolute inset-0 rounded-full bg-orange" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-orange" />
              </span>
              <button
                type="button"
                onClick={scrollToChat}
                className="min-w-0 flex-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-bright focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <span className="mono block truncate text-[0.62rem] uppercase tracking-[0.2em] text-fg-muted">
                  REMOTE TEAM <span className="text-fg-muted">{"//"}</span>{" "}
                  <span className="text-orange-bright">New technical request</span>
                </span>
                <span className="mt-0.5 block truncate text-xs text-fg-dim">
                  Tap to open the collaboration thread
                </span>
              </button>
              <button
                type="button"
                onClick={() => setDismissed(true)}
                aria-label="Dismiss notification"
                className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-fg-muted transition-colors hover:bg-panel-2 hover:text-fg focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-bright"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
