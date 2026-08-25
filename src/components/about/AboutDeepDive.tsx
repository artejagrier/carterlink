"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { Section } from "@/components/ui/Section";
import { FadeIn, SplitReveal } from "@/components/ui/Reveal";
import { MorphText } from "@/components/motion/MorphText";
import { Portrait } from "./Portrait";
import { cn } from "@/lib/utils";
import {
  CHAPTERS,
  QUICK_READ,
  CAM_EQUATION,
  CAM_NARRATIVE,
  type Chapter,
} from "@/data/about";

/* ------------------------------------------------------------------ */
/*  Small shared helpers                                               */
/* ------------------------------------------------------------------ */

/** Smooth-scroll to any anchor id, respecting reduced-motion. */
function scrollToId(id: string, reduce: boolean): void {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

/** Technical labels orbiting the portrait. */
const PORTRAIT_LABELS = [
  "IT SUPPORT",
  "CYBERSECURITY",
  "BACKEND",
  "NETWORKING",
  "TROUBLESHOOTING",
] as const;

/* ------------------------------------------------------------------ */
/*  Read-mode segmented control                                        */
/* ------------------------------------------------------------------ */

type ReadMode = "quick" | "deep";

function ReadModeToggle({
  mode,
  onChange,
}: {
  mode: ReadMode;
  onChange: (m: ReadMode) => void;
}) {
  const options: { id: ReadMode; label: string }[] = [
    { id: "quick", label: "QUICK READ" },
    { id: "deep", label: "DEEP DIVE" },
  ];
  return (
    <div
      role="group"
      aria-label="Reading mode"
      className="inline-flex items-center gap-1 rounded-full border border-line bg-panel p-1 font-mono text-[11px] tracking-[0.18em]"
    >
      {options.map((o) => {
        const active = mode === o.id;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.id)}
            className={cn(
              "relative rounded-full px-4 py-2 uppercase transition-colors focus-visible:outline-none",
              active ? "text-bg" : "text-fg-dim hover:text-fg",
            )}
          >
            {active && (
              <motion.span
                layoutId="read-mode-pill"
                aria-hidden
                className="absolute inset-0 rounded-full bg-royal-bright"
                transition={{ type: "spring", stiffness: 400, damping: 34 }}
              />
            )}
            <span className="relative z-10">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Portrait with orbiting technical labels                            */
/* ------------------------------------------------------------------ */

function PortraitCluster() {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* connective SVG behind the portrait */}
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {[18, 38, 58, 78].map((y, i) => (
          <motion.line
            key={y}
            x1="0"
            y1={y}
            x2="100"
            y2={y}
            stroke={i % 2 === 0 ? "var(--royal)" : "var(--orange)"}
            strokeWidth={0.4}
            strokeOpacity={0.35}
            initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 }}
          />
        ))}
      </svg>

      <div className="relative z-10">
        <Portrait />
      </div>

      {/* label chips connected to the frame */}
      <ul
        aria-label="Technical focus areas"
        className="mt-6 flex flex-wrap justify-center gap-2"
      >
        {PORTRAIT_LABELS.map((label, i) => (
          <motion.li
            key={label}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.45, delay: 0.15 + i * 0.08 }}
            className="flex items-center gap-1.5 rounded-full border border-line bg-panel/70 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-fg-dim"
          >
            <span
              aria-hidden
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                i % 2 === 0 ? "bg-royal-bright" : "bg-orange-bright",
              )}
            />
            {label}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Chapter sub-blocks: flow / branches / lists / note / cta           */
/* ------------------------------------------------------------------ */

/** Connected arrow sequence with a thin animated packet line. */
function FlowSequence({ steps }: { steps: string[] }) {
  const reduce = useReducedMotion();
  return (
    <div
      className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-3"
      aria-label="Process flow"
    >
      {steps.map((step, i) => (
        <div key={step + i} className="flex items-center gap-2">
          <motion.span
            initial={reduce ? false : { opacity: 0, scale: 0.9 }}
            whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            className="rounded-md border border-line-bright bg-panel-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg"
          >
            {step}
          </motion.span>
          {i < steps.length - 1 && (
            <svg
              width="26"
              height="10"
              viewBox="0 0 26 10"
              aria-hidden
              className="shrink-0"
            >
              <line
                x1="0"
                y1="5"
                x2="20"
                y2="5"
                stroke="var(--line-bright)"
                strokeWidth="1"
              />
              <path
                d="M18 2 L24 5 L18 8"
                fill="none"
                stroke={i % 2 === 0 ? "var(--royal)" : "var(--orange)"}
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {!reduce && (
                <circle
                  r="1.8"
                  fill={i % 2 === 0 ? "var(--royal-bright)" : "var(--orange-bright)"}
                >
                  <animateMotion
                    dur="1.8s"
                    repeatCount="indefinite"
                    path="M0 5 L24 5"
                  />
                </circle>
              )}
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

/** A central node fanning out into branch nodes (career tree / roadmap). */
function BranchCluster({ branches }: { branches: string[] }) {
  const reduce = useReducedMotion();
  return (
    <div className="mt-6">
      <div className="relative rounded-lg border border-line bg-panel/50 p-4 sm:p-6">
        {/* central trunk marker */}
        <div className="mb-4 flex items-center gap-2">
          <span
            aria-hidden
            className="h-2 w-2 rounded-full bg-royal-bright pulse-node"
          />
          <span className="font-mono text-[10px] tracking-[0.2em] text-royal-bright">
            BRANCHES OUT
          </span>
        </div>
        <ul className="flex flex-col gap-2">
          {branches.map((b, i) => (
            <motion.li
              key={b}
              initial={reduce ? false : { opacity: 0, x: -12 }}
              whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex items-center gap-3"
            >
              <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden className="shrink-0">
                <path
                  d="M1 0 V8 H21"
                  fill="none"
                  stroke={i % 2 === 0 ? "var(--royal)" : "var(--orange)"}
                  strokeWidth="1"
                  strokeOpacity="0.7"
                />
              </svg>
              <span className="rounded-md border border-line-bright/60 bg-panel-2 px-3 py-1.5 font-mono text-[11px] tracking-wide text-fg-dim">
                {b}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Titled chip / pill groups. */
function ListGroups({
  lists,
}: {
  lists: NonNullable<Chapter["lists"]>;
}) {
  return (
    <div className="mt-6 flex flex-col gap-5">
      {lists.map((group, gi) => (
        <div key={group.heading ?? gi}>
          {group.heading && (
            <div className="mb-2 font-mono text-[10px] tracking-[0.22em] text-fg-muted">
              {group.heading}
            </div>
          )}
          <ul className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li
                key={item}
                className="rounded-full border border-line bg-panel px-3 py-1.5 text-xs text-fg-dim"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Honesty caption — must always remain visible. */
function HonestyNote({ note }: { note: string }) {
  return (
    <p className="mt-6 flex gap-2 rounded-md border border-warn/30 bg-warn/[0.06] px-4 py-3 text-sm italic leading-relaxed text-fg-dim max-sm:w-full max-sm:max-w-full max-sm:min-w-0 max-sm:[overflow-wrap:anywhere]">
      <span aria-hidden className="not-italic font-mono text-warn">
        {"⚠ //"}
      </span>
      <span className="max-sm:min-w-0">{note}</span>
    </p>
  );
}

function ChapterCta({
  cta,
}: {
  cta: NonNullable<Chapter["cta"]>;
}) {
  const reduce = useReducedMotion();
  return (
    <button
      type="button"
      onClick={() => scrollToId(`node-${cta.target}`, !!reduce)}
      className="group mt-6 inline-flex items-center gap-2 rounded-md border border-royal/50 bg-royal/10 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-royal-bright transition-colors hover:border-royal hover:bg-royal/20 focus-visible:outline-none"
    >
      {cta.label}
      <span
        aria-hidden
        className="transition-transform group-hover:translate-x-1"
      >
        →
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  A single chapter block                                             */
/* ------------------------------------------------------------------ */

const chapterVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

function ChapterBlock({
  chapter,
  registerRef,
}: {
  chapter: Chapter;
  registerRef: (id: string, el: HTMLElement | null) => void;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      id={`about-chapter-${chapter.id}`}
      ref={(el) => registerRef(chapter.id, el)}
      variants={reduce ? undefined : chapterVariants}
      initial={reduce ? false : "hidden"}
      whileInView={reduce ? undefined : "show"}
      viewport={{ once: true, amount: 0.25 }}
      className="scroll-mt-28 border-t border-line py-12 first:border-t-0 first:pt-0 lg:py-16"
    >
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-sm text-orange-bright">{chapter.num}</span>
        <span className="hairline flex-1" />
        <span className="font-mono text-[10px] tracking-[0.22em] text-fg-muted">
          {chapter.navLabel}
        </span>
      </div>

      <h3 className="mt-4 max-w-3xl font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
        {reduce ? chapter.title : <SplitReveal text={chapter.title} />}
      </h3>

      {chapter.lead && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-royal-bright/90 max-sm:w-full max-sm:max-w-full max-sm:min-w-0 max-sm:[overflow-wrap:anywhere] sm:text-lg">
          {chapter.lead}
        </p>
      )}

      <div className="mt-5 max-w-2xl space-y-4 max-sm:w-full max-sm:max-w-full max-sm:min-w-0 max-sm:[overflow-wrap:anywhere]">
        {chapter.body.map((para, i) => (
          <p key={i} className="text-sm leading-relaxed text-fg-dim max-sm:max-w-full max-sm:min-w-0 max-sm:[overflow-wrap:anywhere] sm:text-base">
            {para}
          </p>
        ))}
      </div>

      {chapter.flow && <FlowSequence steps={chapter.flow} />}
      {chapter.branches && <BranchCluster branches={chapter.branches} />}
      {chapter.lists && <ListGroups lists={chapter.lists} />}
      {chapter.cta && <ChapterCta cta={chapter.cta} />}
      {chapter.note && <HonestyNote note={chapter.note} />}
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/*  Sticky chapter navigation                                          */
/* ------------------------------------------------------------------ */

function ChapterNav({
  activeId,
  onJump,
}: {
  activeId: string | null;
  onJump: (id: string) => void;
}) {
  return (
    <>
      {/* Desktop: sticky vertical indicator */}
      <nav
        aria-label="Chapter navigation"
        className="sticky top-24 hidden lg:block"
      >
        <div className="mb-4 flex items-center gap-2">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-orange-bright pulse-node" />
          <span className="font-mono text-[10px] tracking-[0.24em] text-fg-muted">
            CAM // PROFILE
          </span>
        </div>
        <ul className="flex flex-col gap-0.5">
          {CHAPTERS.map((c) => {
            const active = activeId === c.id;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  aria-current={active ? "true" : undefined}
                  onClick={() => onJump(c.id)}
                  className={cn(
                    "group flex w-full items-center gap-3 rounded-md px-2 py-1.5 text-left transition-colors focus-visible:outline-none",
                    active ? "bg-royal/10" : "hover:bg-panel",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "h-4 w-px shrink-0 transition-colors",
                      active ? "bg-orange-bright" : "bg-line-bright group-hover:bg-royal",
                    )}
                  />
                  <span
                    className={cn(
                      "font-mono text-[11px] tracking-widest transition-colors",
                      active ? "text-fg" : "text-fg-muted group-hover:text-fg-dim",
                    )}
                  >
                    <span className={active ? "text-orange-bright" : "text-fg-muted"}>
                      {c.num}
                    </span>{" "}
                    {c.navLabel}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile: horizontal scrollable chip row */}
      <nav
        aria-label="Chapter navigation"
        className="sticky top-16 z-20 -mx-5 mb-8 border-y border-line bg-bg/85 px-5 py-2 backdrop-blur sm:-mx-8 sm:px-8 lg:hidden"
      >
        <ul className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CHAPTERS.map((c) => {
            const active = activeId === c.id;
            return (
              <li key={c.id} className="shrink-0">
                <button
                  type="button"
                  aria-current={active ? "true" : undefined}
                  onClick={() => onJump(c.id)}
                  className={cn(
                    "whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-widest transition-colors focus-visible:outline-none",
                    active
                      ? "border-royal bg-royal/15 text-fg"
                      : "border-line bg-panel text-fg-muted",
                  )}
                >
                  <span className={active ? "text-orange-bright" : "text-fg-muted"}>
                    {c.num}
                  </span>{" "}
                  {c.navLabel}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Closing equation beat                                              */
/* ------------------------------------------------------------------ */

function ClosingBeat() {
  const reduce = useReducedMotion();
  return (
    <FadeIn className="mt-16 border-t border-line pt-12 lg:mt-20 lg:pt-16">
      <div className="rounded-xl panel p-6 sm:p-10">
        <div className="mb-6 font-mono text-[10px] tracking-[0.24em] text-fg-muted">
          THE DIFFERENTIATOR
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-4 font-display text-lg font-bold tracking-tight sm:text-2xl">
          {CAM_EQUATION.map((term, i) => (
            <div key={term} className="flex items-center gap-3">
              <motion.span
                initial={reduce ? false : { opacity: 0, y: 10 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className={i % 2 === 0 ? "text-royal-bright" : "text-orange-bright"}
              >
                {term}
              </motion.span>
              {i < CAM_EQUATION.length - 1 && (
                <span aria-hidden className="text-fg-muted">
                  +
                </span>
              )}
            </div>
          ))}
          <span aria-hidden className="text-fg-muted">
            =
          </span>
          <motion.span
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: CAM_EQUATION.length * 0.1 }}
            className="text-fg text-glow-royal"
          >
            CAMERON CARTER
          </motion.span>
        </div>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg-dim max-sm:w-full max-sm:max-w-full max-sm:min-w-0 max-sm:[overflow-wrap:anywhere] sm:text-lg">
          {CAM_NARRATIVE}
        </p>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6">
          <div className="font-mono text-sm tracking-[0.16em] text-fg">
            IT Support • Cybersecurity • Backend Development
          </div>
          <div className="font-mono text-[11px] tracking-[0.14em] text-fg-muted">
            <MorphText
              words={["INVESTIGATE", "UNDERSTAND", "BUILD", "SECURE", "SOLVE"]}
            />
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

/* ------------------------------------------------------------------ */
/*  Quick-read panel                                                   */
/* ------------------------------------------------------------------ */

function QuickRead() {
  return (
    <div className="grid gap-10 max-sm:min-w-0 max-sm:grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,20rem)_1fr] lg:items-start lg:gap-14">
      <PortraitCluster />
      <div className="max-sm:min-w-0">
        <div className="font-mono text-[10px] tracking-[0.24em] text-fg-muted">
          RECRUITER SUMMARY
        </div>
        <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
          Cameron Carter
        </h3>
        <p className="mt-1 font-mono text-[11px] tracking-[0.16em] text-orange-bright">
          IT SUPPORT // CYBERSECURITY // BACKEND · ATLANTA / REMOTE
        </p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg-dim max-sm:w-full max-sm:max-w-full max-sm:min-w-0 max-sm:[overflow-wrap:anywhere] sm:text-lg">
          {QUICK_READ}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Deep-dive panel                                                    */
/* ------------------------------------------------------------------ */

function DeepDive() {
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(CHAPTERS[0]?.id ?? null);
  const refs = useRef<Map<string, HTMLElement>>(new Map());

  const registerRef = useCallback((id: string, el: HTMLElement | null) => {
    if (el) refs.current.set(id, el);
    else refs.current.delete(id);
  }, []);

  useEffect(() => {
    const elements = Array.from(refs.current.values());
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // pick the entry nearest the top that is intersecting
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          const id = visible[0].target.id.replace("about-chapter-", "");
          setActiveId(id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleJump = useCallback(
    (id: string) => {
      setActiveId(id);
      scrollToId(`about-chapter-${id}`, !!reduce);
    },
    [reduce],
  );

  return (
    <div className="max-sm:w-full max-sm:max-w-full max-sm:min-w-0">
      {/* Portrait / identity opening (chapter 01 area) */}
      <FadeIn className="mb-14 grid gap-10 max-sm:min-w-0 max-sm:grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,20rem)_1fr] lg:items-center lg:gap-14">
        <PortraitCluster />
        <div className="max-sm:min-w-0">
          <div className="font-mono text-[10px] tracking-[0.24em] text-fg-muted">
            CAM // PROFILE — DEEP DIVE
          </div>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-fg-dim max-sm:w-full max-sm:max-w-full max-sm:min-w-0 max-sm:[overflow-wrap:anywhere] sm:text-lg">
            Nine chapters on how Cameron thinks, what he has actually built, and
            where he is headed — labs marked as labs, training marked as training,
            proposals marked as proposals.
          </p>
          <p className="mt-4 max-w-xl font-mono text-[11px] tracking-[0.14em] text-royal-bright">
            SCROLL, OR JUMP VIA CAM // PROFILE →
          </p>
        </div>
      </FadeIn>

      <div className="grid gap-10 max-sm:w-full max-sm:max-w-full max-sm:min-w-0 max-sm:grid-cols-[minmax(0,1fr)] lg:grid-cols-[13rem_1fr] lg:gap-14">
        <div className="max-sm:min-w-0 lg:col-start-1">
          <ChapterNav activeId={activeId} onJump={handleJump} />
        </div>
        <div className="max-sm:w-full max-sm:max-w-full max-sm:min-w-0 lg:col-start-2">
          {CHAPTERS.map((c) => (
            <ChapterBlock key={c.id} chapter={c} registerRef={registerRef} />
          ))}
          <ClosingBeat />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Root                                                               */
/* ------------------------------------------------------------------ */

export function AboutDeepDive() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<ReadMode>("deep");

  return (
    <Section
      id="about"
      index="02"
      label="CAMERON PROFILE"
      title={
        <>
          The system behind{" "}
          <span className="text-royal-bright">Cameron Carter</span>
        </>
      }
      intro={
        <>
          An early-career technologist across IT support, cybersecurity, and
          backend development. Read the recruiter summary, or dive the full
          chaptered profile.
        </>
      }
    >
      <div className="mb-10 flex items-center justify-between gap-4">
        <ReadModeToggle mode={mode} onChange={setMode} />
        <span
          aria-live="polite"
          className="hidden font-mono text-[10px] tracking-[0.18em] text-fg-muted sm:inline"
        >
          {mode === "quick" ? "MODE: QUICK READ" : "MODE: DEEP DIVE"}
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={mode}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="max-sm:w-full max-sm:max-w-full max-sm:min-w-0"
        >
          {mode === "quick" ? <QuickRead /> : <DeepDive />}
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}
