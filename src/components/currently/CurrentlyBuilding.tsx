"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/Reveal";
import { BUILDING, STATE_META, type BuildItem } from "@/data/building";
import { cn, toneClass } from "@/lib/utils";

const TONE_BG: Record<string, string> = {
  ok: "bg-ok",
  royal: "bg-royal-bright",
  orange: "bg-orange-bright",
  warn: "bg-warn",
  dim: "bg-fg-muted",
};

const TONE_BORDER: Record<string, string> = {
  ok: "border-ok/40",
  royal: "border-royal-bright/40",
  orange: "border-orange-bright/40",
  warn: "border-warn/40",
  dim: "border-line-bright",
};

function Equalizer({ tone }: { tone: string }) {
  const reduce = useReducedMotion();
  const bars = [0, 1, 2, 3];
  const bg = TONE_BG[tone] ?? "bg-fg-muted";
  return (
    <span aria-hidden className="flex h-4 items-end gap-0.5">
      {bars.map((i) =>
        reduce ? (
          <span key={i} className={cn("w-0.5 rounded-full", bg)} style={{ height: `${6 + ((i * 3) % 10)}px` }} />
        ) : (
          <motion.span
            key={i}
            className={cn("w-0.5 rounded-full", bg)}
            initial={{ height: 3 }}
            animate={{ height: [3, 14, 6, 12, 3] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut", delay: i * 0.14 }}
          />
        ),
      )}
    </span>
  );
}

function BuildRow({ item, index }: { item: BuildItem; index: number }) {
  const tone = STATE_META[item.state].tone;
  return (
    <FadeIn delay={index * 0.05}>
      <div className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-1 border-b border-line px-4 py-4 last:border-b-0 sm:grid-cols-[7rem_9rem_1fr] sm:items-center">
        <Equalizer tone={tone} />
        <div className="col-start-2 flex items-center gap-2 sm:col-start-2">
          <span
            className={cn(
              "kicker inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5",
              TONE_BORDER[tone] ?? "border-line-bright",
              toneClass[tone],
            )}
          >
            <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", TONE_BG[tone] ?? "bg-fg-muted")} />
            {item.state}
          </span>
        </div>
        <div className="col-span-2 sm:col-span-1 sm:col-start-3">
          <p className="font-display text-sm font-bold tracking-tight text-fg">{item.name}</p>
          <p className="mt-0.5 text-sm leading-relaxed text-fg-dim">{item.detail}</p>
        </div>
      </div>
    </FadeIn>
  );
}

export function CurrentlyBuilding() {
  const reduce = useReducedMotion();
  return (
    <Section
      id="building"
      index="09"
      label="CURRENTLY BUILDING"
      title="Live developer activity."
      intro="What is actively in motion right now — described by qualitative state, not fabricated progress numbers. Real projects, real labs, honest status."
    >
      <FadeIn>
        <div className="panel overflow-hidden rounded-xl border border-line">
          {/* faux process-monitor header */}
          <div className="flex items-center justify-between gap-3 border-b border-line-bright bg-panel-2 px-4 py-3">
            <div className="mono flex items-center gap-2 text-xs text-fg-dim">
              {reduce ? (
                <span aria-hidden className="h-2 w-2 rounded-full bg-ok" />
              ) : (
                <motion.span
                  aria-hidden
                  className="h-2 w-2 rounded-full bg-ok"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
              <span className="text-fg">cam@dev</span>
              <span className="text-fg-muted">{"//"}</span>
              <span className="text-fg-dim">active processes</span>
            </div>
            <span className="mono text-xs text-fg-muted">{BUILDING.length} running</span>
          </div>

          <div>
            {BUILDING.map((item, i) => (
              <BuildRow key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
