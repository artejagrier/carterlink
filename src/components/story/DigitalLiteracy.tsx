"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useState } from "react";
import type { NodeId } from "@/data/nav";
import { Section } from "@/components/ui/Section";
import { FadeIn, SplitReveal } from "@/components/ui/Reveal";
import { MorphText } from "@/components/motion/MorphText";
import { TechIcon, type IconName } from "@/components/motion/TechIcons";
import { PacketFlow } from "@/components/motion/Lines";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

interface FlowNode {
  id: string;
  label: string;
  icon: IconName;
  note: string;
}

/** USER → DEVICE → UNDERSTANDING → CONFIDENCE → INDEPENDENCE. */
const FLOW: readonly FlowNode[] = [
  { id: "user", label: "USER", icon: "education", note: "A person with a question." },
  { id: "device", label: "DEVICE", icon: "computer", note: "The thing that isn't cooperating." },
  { id: "understanding", label: "UNDERSTANDING", icon: "network", note: "What is actually happening." },
  { id: "confidence", label: "CONFIDENCE", icon: "remote", note: "\"Oh — I can do this.\"" },
  { id: "independence", label: "INDEPENDENCE", icon: "troubleshoot", note: "Next time, on their own." },
] as const;

interface Explanation {
  term: string;
  human: string;
}

/** "Explain it like a human" — technical term → plain-English translation. */
const EXPLANATIONS: readonly Explanation[] = [
  {
    term: "DHCP LEASE FAILURE",
    human: "Your computer asked the network for an address, but the network never gave it one.",
  },
  {
    term: "DNS RESOLUTION FAILURE",
    human:
      "Your internet connection may work, but your computer can't translate website names into the addresses it needs.",
  },
  {
    term: "PACKET LOSS",
    human:
      "Some of the little messages your device sends never arrive — like pages going missing from a letter, so parts have to be sent again.",
  },
  {
    term: "APIPA ADDRESS",
    human:
      "When no proper address arrives, your computer makes up a temporary one for itself — which is why it still can't reach the internet.",
  },
  {
    term: "FIREWALL RULE",
    human:
      "A doorkeeper for your connection: it decides which kinds of traffic are allowed in and out, and quietly turns the rest away.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function DigitalLiteracy() {
  const reduce = useReducedMotion();

  return (
    <Section
      id={"digital-literacy" as NodeId}
      index="//"
      label="DIGITAL LITERACY"
      title={
        <>
          Not just <span className="text-royal-bright">fixing it</span>. Helping people{" "}
          <span className="text-orange-bright">understand it</span>.
        </>
      }
      intro={
        <>
          The more I&rsquo;ve learned about technology, the more I&rsquo;ve noticed how intimidating it feels when
          nobody explains what&rsquo;s actually happening. I like helping people feel capable with the tools they use
          &mdash; a good explanation isn&rsquo;t about sounding clever, it&rsquo;s about leaving someone able to handle
          the next problem themselves.
        </>
      }
    >
      <div className="flex flex-col gap-20 lg:gap-28">
        <Headline reduce={reduce} />
        <ProgressionFlow />
        <ExplainLikeAHuman reduce={reduce} />
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Teaching progression headline                                    */
/* ------------------------------------------------------------------ */

function Headline({ reduce }: { reduce: boolean | null }) {
  return (
    <FadeIn className="max-w-4xl">
      <p className="kicker mb-5 text-royal-bright">THE PROGRESSION</p>
      <div className="font-display text-2xl font-bold leading-[1.15] tracking-tight sm:text-3xl lg:text-4xl">
        <SplitReveal
          as="p"
          text="Knowing how to use technology is good."
          className="text-fg"
        />
        <p className="mt-2 text-fg-dim">
          Understanding it is{" "}
          {reduce ? (
            <span className="text-orange-bright">power</span>
          ) : (
            <MorphText
              words={["power", "control", "freedom"]}
              interval={2400}
              className="align-baseline"
            />
          )}
          .
        </p>
        <SplitReveal
          as="p"
          text="Passing that knowledge on is what matters most."
          className="mt-2 text-fg"
        />
      </div>
    </FadeIn>
  );
}

/* ------------------------------------------------------------------ */
/* 2. USER → … → INDEPENDENCE flow                                     */
/* ------------------------------------------------------------------ */

function ProgressionFlow() {
  return (
    <FadeIn>
      <p className="kicker mb-8 text-orange-bright">WHAT SUPPORT SHOULD BUILD</p>
      <ol
        className="flex flex-col items-stretch gap-4 lg:flex-row lg:items-start lg:gap-2"
        aria-label="From user to independence"
      >
        {FLOW.map((node, i) => (
          <li key={node.id} className="contents">
            <div className="panel panel-glow flex flex-1 items-center gap-4 rounded-xl p-4 lg:flex-col lg:items-center lg:gap-3 lg:p-5 lg:text-center">
              <span
                className="pulse-node grid size-11 shrink-0 place-items-center rounded-lg border border-line-bright bg-panel-2"
                aria-hidden
              >
                <TechIcon name={node.icon} size={22} />
              </span>
              <div className="min-w-0">
                <p className="mono text-xs font-semibold tracking-widest text-fg">{node.label}</p>
                <p className="mt-1 text-sm leading-snug text-fg-muted">{node.note}</p>
              </div>
            </div>

            {i < FLOW.length - 1 && (
              <div
                className="flex shrink-0 items-center justify-center self-center lg:pt-6"
                aria-hidden
              >
                {/* horizontal packet on desktop, vertical on mobile */}
                <PacketFlow
                  vertical={false}
                  tone={i % 2 === 0 ? "royal" : "orange"}
                  length={28}
                  className="hidden lg:block"
                />
                <PacketFlow
                  vertical
                  tone={i % 2 === 0 ? "royal" : "orange"}
                  length={22}
                  className="lg:hidden"
                />
              </div>
            )}
          </li>
        ))}
      </ol>
    </FadeIn>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Explain it like a human                                          */
/* ------------------------------------------------------------------ */

type View = "technical" | "human";

function ExplainLikeAHuman({ reduce }: { reduce: boolean | null }) {
  const [index, setIndex] = useState(0);
  const [view, setView] = useState<View>("technical");

  const current = EXPLANATIONS[index];

  const select = useCallback((i: number) => {
    setIndex(i);
    setView("technical");
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      setIndex((v) => (v + dir + EXPLANATIONS.length) % EXPLANATIONS.length);
      setView("technical");
    },
    [],
  );

  const toggle = useCallback(() => {
    setView((v) => (v === "technical" ? "human" : "technical"));
  }, []);

  return (
    <FadeIn>
      <div className="panel panel-glow rounded-2xl p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="kicker text-royal-bright">EXPLAIN IT LIKE A HUMAN</p>
          <div className="flex items-center gap-2" aria-hidden>
            <span className="mono text-xs text-fg-muted">
              {String(index + 1).padStart(2, "0")} / {String(EXPLANATIONS.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* term chips */}
        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Technical terms">
          {EXPLANATIONS.map((e, i) => {
            const active = i === index;
            return (
              <button
                key={e.term}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => select(i)}
                className={cn(
                  "mono rounded-full border px-3 py-1.5 text-[11px] tracking-wider transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-bright focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
                  active
                    ? "border-royal-bright bg-royal/15 text-royal-bright"
                    : "border-line text-fg-muted hover:border-line-bright hover:text-fg",
                )}
              >
                {e.term}
              </button>
            );
          })}
        </div>

        {/* the card */}
        <div className="mt-6 overflow-hidden rounded-xl border border-line bg-bg-2 p-5 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <span
              className={cn(
                "mono text-[11px] tracking-widest",
                view === "technical" ? "text-danger" : "text-ok",
              )}
            >
              {view === "technical" ? "TECHNICAL" : "HUMAN"}
            </span>
            <span className="pulse-node size-2 rounded-full bg-orange" aria-hidden />
          </div>

          <div className="relative mt-4 min-h-[5.5rem] sm:min-h-[5rem]" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={`${index}-${view}`}
                initial={reduce ? false : { opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  view === "technical"
                    ? "mono text-lg font-semibold tracking-wide text-fg sm:text-xl"
                    : "font-display text-lg leading-relaxed text-fg-dim sm:text-xl",
                )}
              >
                {view === "technical" ? current.term : current.human}
              </motion.p>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={toggle}
            aria-pressed={view === "human"}
            className={cn(
              "mt-6 inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold tracking-wide transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-bright focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
              view === "human"
                ? "border-line-bright bg-panel-2 text-fg hover:text-fg"
                : "border-orange bg-orange/10 text-orange-bright hover:bg-orange/20",
            )}
          >
            {view === "human" ? "SHOW THE TECHNICAL VERSION" : "EXPLAIN IT LIKE A HUMAN"}
          </button>
        </div>

        {/* prev / next */}
        <div className="mt-5 flex items-center justify-between">
          <button
            type="button"
            onClick={() => step(-1)}
            className="mono rounded-md border border-line px-3 py-1.5 text-xs text-fg-muted transition-colors hover:border-line-bright hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-bright focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            &larr; PREV
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            className="mono rounded-md border border-line px-3 py-1.5 text-xs text-fg-muted transition-colors hover:border-line-bright hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-bright focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            NEXT &rarr;
          </button>
        </div>
      </div>
    </FadeIn>
  );
}
