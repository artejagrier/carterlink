"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { FadeIn, SplitReveal } from "@/components/ui/Reveal";
import { SERVICES, type Service } from "@/data/services";

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const reduce = useReducedMotion();

  return (
    <FadeIn delay={reduce ? 0 : 0.05 * (index % 3)} className="h-full">
      <motion.div
        tabIndex={0}
        role="group"
        aria-label={service.title}
        className={[
          "panel group relative flex h-full flex-col gap-4 px-6 py-6 outline-none",
          "border-line transition-colors duration-300",
          "hover:border-royal focus-visible:border-royal",
          "hover:shadow-[0_0_0_1px_var(--royal),0_18px_50px_-24px_rgba(19,93,255,0.55)]",
          "focus-visible:shadow-[0_0_0_1px_var(--royal),0_18px_50px_-24px_rgba(19,93,255,0.55)]",
        ].join(" ")}
        whileHover={reduce ? undefined : { y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      >
        {/* Header: index + micro status pill */}
        <div className="flex items-start justify-between gap-3">
          <span className="mono text-sm text-orange-bright">{service.index}</span>
          <span
            className={[
              "inline-flex items-center gap-1.5 rounded-full border border-orange/40 bg-orange/10 px-2.5 py-1",
              "kicker text-[0.62rem] text-orange-bright",
              "opacity-0 translate-y-1 transition-all duration-300",
              "group-hover:opacity-100 group-hover:translate-y-0",
              "group-focus-visible:opacity-100 group-focus-visible:translate-y-0",
            ].join(" ")}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="pulse-node absolute inset-0 rounded-full bg-orange" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-orange-bright" />
            </span>
            {service.micro}
          </span>
        </div>

        <h3 className="font-display text-xl font-bold leading-tight tracking-tight text-fg">
          {service.title}
        </h3>

        <p className="text-sm leading-relaxed text-fg-dim">{service.body}</p>

        <span className="hairline mt-1 w-full" aria-hidden />

        <ul className="mt-auto flex flex-col gap-2">
          {service.capabilities.map((cap) => (
            <li key={cap} className="flex items-start gap-2 text-sm text-fg-muted">
              <span
                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-royal-bright"
                aria-hidden
              />
              <span>{cap}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </FadeIn>
  );
}

export function WhatIDo() {
  return (
    <Section
      id="services"
      index="03"
      label="WHAT I DO"
      title={<SplitReveal text="Modules I bring online." />}
      intro={
        <>
          Seven interlocking capabilities — from the desk-side diagnostic to the backend service. Hover or
          focus any module to bring its status online.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, i) => (
          <ServiceCard key={service.id} service={service} index={i} />
        ))}
      </div>
    </Section>
  );
}
