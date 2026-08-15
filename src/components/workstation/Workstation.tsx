"use client";

import { useState } from "react";
import { Section } from "@/components/ui/Section";
import type { NodeId } from "@/data/nav";
import { cn } from "@/lib/utils";
import { PCTower, type ComponentId } from "./PCTower";
import { MonitorSystem } from "./MonitorSystem";

/** Generic, educational descriptions — NOT a spec sheet for a specific machine. */
const INFO: Record<ComponentId, { name: string; role: string; blurb: string; temp: string }> = {
  cpu: {
    name: "CPU",
    role: "Processing / logic",
    blurb: "The processor executes instructions — the decision-maker that runs the operating system and every program.",
    temp: "NOMINAL",
  },
  gpu: {
    name: "GPU",
    role: "Graphics / compute",
    blurb: "Renders visuals and accelerates parallel workloads — from displays to compute-heavy tasks.",
    temp: "NOMINAL",
  },
  ram: {
    name: "RAM",
    role: "Working memory",
    blurb: "Fast, temporary memory the system uses for whatever it is actively working on right now.",
    temp: "COOL",
  },
  ssd: {
    name: "SSD",
    role: "Fast storage",
    blurb: "Solid-state storage that keeps the OS, apps and files — quick to read and write, no moving parts.",
    temp: "COOL",
  },
  motherboard: {
    name: "MOTHERBOARD",
    role: "System backbone",
    blurb: "The board every component plugs into — it wires power and data between the parts.",
    temp: "NOMINAL",
  },
  cooling: {
    name: "COOLING",
    role: "Thermal management",
    blurb: "Fans and heatsinks move heat away from the components so the system stays stable under load.",
    temp: "NOMINAL",
  },
  power: {
    name: "POWER",
    role: "Power delivery",
    blurb: "The power supply converts wall power into the clean, regulated voltages each component needs.",
    temp: "NOMINAL",
  },
  network: {
    name: "NETWORK",
    role: "Connectivity",
    blurb: "The network interface connects the machine to the local network and the wider internet.",
    temp: "COOL",
  },
};

const ORDER: ComponentId[] = ["cpu", "gpu", "ram", "ssd", "motherboard", "cooling", "power", "network"];

export function Workstation() {
  const [activeId, setActiveId] = useState<ComponentId>("cpu");
  // Under reduced motion, present the exploded/labelled diagram statically by default.
  const [exploded, setExploded] = useState<boolean>(false);

  const info = INFO[activeId];

  return (
    <Section
      id={"workstation" as NodeId}
      index="//"
      label="THE WORKSTATION"
      title={
        <>
          I wanted to understand{" "}
          <span className="text-glow-orange text-orange-bright">what&apos;s inside</span>.
        </>
      }
      intro={
        <>
          A machine is not a black box. Hover or select a part to see what it does — or explode the view to see how it
          all fits together. This is a stylised representation for learning, not a spec sheet.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
        {/* ---- LEFT: the tower ---- */}
        <div className="panel relative flex flex-col items-center gap-4 overflow-hidden p-5 sm:p-6">
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-[0.35]" />
          <div className="relative flex w-full items-center justify-between">
            <span className="kicker text-royal-bright">TOWER</span>
            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              aria-pressed={exploded}
              className={cn(
                "mono rounded-md border px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] transition-colors",
                exploded
                  ? "border-orange-bright bg-[rgba(255,90,0,0.12)] text-orange-bright"
                  : "border-line-bright text-fg-dim hover:border-royal-bright hover:text-fg",
              )}
            >
              {exploded ? "Reassemble" : "Explode View"}
            </button>
          </div>

          <div className="relative flex w-full justify-center">
            <PCTower activeId={activeId} onSelect={setActiveId} exploded={exploded} />
          </div>

          {/* Exploded assembly order — shown when exploded (or always under reduced motion once toggled) */}
          {exploded && (
            <div className="relative flex flex-wrap items-center justify-center gap-1.5">
              {["CASE", "MOTHERBOARD", "CPU", "RAM", "GPU", "STORAGE", "COOLING"].map((l, i, a) => (
                <span key={l} className="mono flex items-center gap-1.5 text-[9px] uppercase tracking-[0.15em] text-fg-muted">
                  {l}
                  {i < a.length - 1 && <span className="text-royal-bright">→</span>}
                </span>
              ))}
            </div>
          )}

          {/* Component picker (also drives the tower for full keyboard access) */}
          <div className="relative flex w-full flex-wrap justify-center gap-1.5">
            {ORDER.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveId(id)}
                aria-pressed={activeId === id}
                className={cn(
                  "mono rounded border px-2 py-1 text-[9px] uppercase tracking-[0.15em] transition-colors",
                  activeId === id
                    ? "border-orange-bright bg-[rgba(255,90,0,0.1)] text-orange-bright"
                    : "border-line text-fg-muted hover:border-line-bright hover:text-fg-dim",
                )}
              >
                {INFO[id].name}
              </button>
            ))}
          </div>
        </div>

        {/* ---- RIGHT: monitors + info readout ---- */}
        <div className="flex flex-col gap-8">
          <div className="panel relative overflow-hidden p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="kicker text-royal-bright">DESK</span>
              <span className="mono text-[10px] text-fg-muted">DUAL-DISPLAY · PERIPHERALS</span>
            </div>
            <MonitorSystem />
          </div>

          {/* Component info readout — reacts to activeId, announced politely */}
          <div className="panel panel-glow relative overflow-hidden p-5 sm:p-6" aria-live="polite">
            <div className="mb-3 flex items-center gap-3">
              <span className="pulse-node inline-block h-2.5 w-2.5 rounded-full bg-orange" aria-hidden />
              <h3 className="font-display text-xl font-bold text-fg">{info.name}</h3>
            </div>
            <p className="mb-5 max-w-prose text-sm leading-relaxed text-fg-dim">{info.blurb}</p>
            <dl className="grid grid-cols-3 gap-3">
              <Readout k="STATUS" v="ONLINE" tone="ok" />
              <Readout k="ROLE" v={info.role} tone="royal" />
              <Readout k="TEMP" v={info.temp} tone={info.temp === "COOL" ? "royal" : "orange"} />
            </dl>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Readout({ k, v, tone }: { k: string; v: string; tone: "ok" | "royal" | "orange" }) {
  const color = tone === "ok" ? "text-ok" : tone === "royal" ? "text-royal-bright" : "text-orange-bright";
  return (
    <div className="rounded-md border border-line bg-[#05070d] p-3">
      <dt className="mono text-[9px] uppercase tracking-[0.2em] text-fg-muted">{k}</dt>
      <dd className={cn("mono mt-1 text-xs font-medium uppercase tracking-wide", color)}>{v}</dd>
    </div>
  );
}
