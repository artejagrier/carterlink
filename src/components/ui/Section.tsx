"use client";

import type { NodeId } from "@/data/nav";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: NodeId;
  index: string;
  label: string;
  title?: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  full?: boolean; // full-height (hero-style) section
}

/** Every primary destination is a Section with a stable anchor + data-node
 *  hook that the NavProvider observer uses to compute the current node. */
export function Section({ id, index, label, title, intro, children, className, full }: SectionProps) {
  return (
    <section
      id={`node-${id}`}
      data-node={id}
      aria-label={label}
      className={cn(
        "relative w-full scroll-mt-20",
        full ? "min-h-[100svh]" : "py-24 sm:py-28 lg:py-32",
        className,
      )}
    >
      <div className="mx-auto w-full min-w-0 max-w-7xl px-5 sm:px-8 lg:px-12 2xl:max-w-[112rem] min-[2200px]:max-w-[132rem]">
        {!full && (
          <header className="mb-12 lg:mb-16">
            <div className="flex items-center gap-4">
              <span className="kicker text-orange-bright">{index}</span>
              <span className="hairline flex-1" />
              <span className="kicker">{label}</span>
            </div>
            {title && (
              <h2 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                {title}
              </h2>
            )}
            {intro && <div className="mt-5 max-w-2xl text-base leading-relaxed text-fg-dim sm:text-lg">{intro}</div>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
