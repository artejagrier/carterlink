"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { Section } from "@/components/ui/Section";
import { SplitReveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { PROJECTS, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function Projects() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (i: number) => emblaApi?.scrollTo(i),
    [emblaApi],
  );

  const onSelect = useCallback((api: NonNullable<typeof emblaApi>) => {
    setSelectedIndex(api.selectedScrollSnap());
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    // Sync initial carousel state from the Embla instance (external system).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    onSelect(emblaApi);
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <Section
      id="projects"
      index="06"
      label="PROJECTS"
      title={<SplitReveal text="CASE FILES" />}
      intro={
        <p>
          Selected build work — the contribution scope, responsibilities and
          stack for each. Swipe, use the arrows, or jump with the markers.
        </p>
      }
    >
      <div className="relative">
        {/* Viewport */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y gap-5">
            {PROJECTS.map((project, i) => (
              <div
                key={project.id}
                className="min-w-0 shrink-0 grow-0 basis-[85%] sm:basis-[70%] lg:basis-[55%]"
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${PROJECTS.length}: ${project.name}`}
                aria-hidden={selectedIndex !== i}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-3">
            <Button
              variant="outline"
              cursorLabel="PREV"
              onClick={scrollPrev}
              disabled={!canPrev}
              aria-label="Previous project"
            >
              <span aria-hidden>←</span> Prev
            </Button>
            <Button
              variant="outline"
              cursorLabel="NEXT"
              onClick={scrollNext}
              disabled={!canNext}
              aria-label="Next project"
            >
              Next <span aria-hidden>→</span>
            </Button>
          </div>

          <div className="flex items-center gap-2" role="tablist" aria-label="Select project">
            {PROJECTS.map((project, i) => {
              const active = selectedIndex === i;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Go to ${project.name}`}
                  onClick={() => scrollTo(i)}
                  className={cn(
                    "h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange",
                    active
                      ? "w-8 bg-orange shadow-[0_0_16px_rgba(255,90,0,0.4)]"
                      : "w-2.5 bg-line-bright hover:bg-royal",
                  )}
                />
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="panel group flex h-full flex-col rounded-[18px] transition-colors hover:border-royal">
      {/* Header strip */}
      <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-3">
        <span className="mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
          CASE FILE{" "}
          <span className="text-royal-bright transition-colors group-hover:text-royal-bright">
            {"// "}
            {project.name}
          </span>
        </span>
        <span className="pulse-node" aria-hidden />
      </div>

      <div className="flex flex-1 flex-col gap-6 p-6 sm:p-8">
        <div>
          <h3 className="font-display text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">
            {project.name}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full border border-line-bright bg-panel-2/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">
              {project.role}
            </span>
            <span className="rounded-full border border-orange/40 bg-orange/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-orange-bright">
              {project.tag}
            </span>
          </div>
        </div>

        <p className="max-w-xl text-sm leading-relaxed text-fg-dim sm:text-base">
          {project.summary}
        </p>

        {/* Responsibilities checklist */}
        <div>
          <p className="kicker mb-3">RESPONSIBILITIES</p>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {project.responsibilities.map((r, i) => (
              <li key={r} className="flex items-start gap-2.5 text-sm text-fg">
                <span
                  aria-hidden
                  className={cn(
                    "mono mt-0.5 text-xs leading-none",
                    i % 2 === 0 ? "text-orange-bright" : "text-royal-bright",
                  )}
                >
                  ▹
                </span>
                <span className="leading-snug">{r}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack chips */}
        <div className="mt-auto">
          <p className="kicker mb-3">STACK</p>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span
                key={s}
                className="rounded-md border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted transition-colors group-hover:border-line-bright"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {project.disclaimer && (
          <p className="border-t border-line pt-4 text-xs italic leading-relaxed text-fg-muted">
            {project.disclaimer}
          </p>
        )}
      </div>
    </article>
  );
}
