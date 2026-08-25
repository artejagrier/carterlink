"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type ScreenId = 0 | 1 | 2 | 3 | 4 | 5;

const SCREENS: { id: ScreenId; label: string }[] = [
  { id: 0, label: "terminal" },
  { id: 1, label: "network topology" },
  { id: 2, label: "security stream" },
  { id: 3, label: "code / API" },
  { id: 4, label: "game logic" },
  { id: 5, label: "remote chat" },
];

/** Tiny stylised "screen" — a representation, not a real feature claim. */
function MiniScreen({ id }: { id: ScreenId }) {
  const reduce = useReducedMotion();

  const common = (
    <>
      {/* subtle CRT sweep overlay */}
      {!reduce && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[3px]">
          <div className="scan-sweep h-6 w-full bg-gradient-to-b from-transparent via-[rgba(59,123,255,0.10)] to-transparent" />
        </div>
      )}
    </>
  );

  switch (id) {
    case 0:
      return (
        <div className="relative h-full w-full overflow-hidden rounded-[3px] bg-[#05070d] p-2 font-mono text-[7px] leading-relaxed text-ok">
          <div className="text-fg-muted">cam@node:~$ <span className="text-fg">systemctl status</span></div>
          <div className="text-royal-bright">● node.service — active (running)</div>
          <div className="text-fg-dim">uptime 128d · load 0.14</div>
          <div>cam@node:~$ ping core.link</div>
          <div className="text-fg-dim">64 bytes · time=2.1ms</div>
          <div className="flex items-center">cam@node:~$ <span className="caret ml-0.5" aria-hidden /></div>
          {common}
        </div>
      );
    case 1:
      return (
        <div className="relative h-full w-full overflow-hidden rounded-[3px] bg-[#05070d] p-1">
          <svg viewBox="0 0 120 70" className="h-full w-full">
            <line x1="60" y1="35" x2="20" y2="15" stroke="var(--royal)" strokeWidth="1" />
            <line x1="60" y1="35" x2="100" y2="15" stroke="var(--royal)" strokeWidth="1" />
            <line x1="60" y1="35" x2="24" y2="58" stroke="var(--royal)" strokeWidth="1" />
            <line x1="60" y1="35" x2="98" y2="58" stroke="var(--orange)" strokeWidth="1" />
            {[[20, 15], [100, 15], [24, 58], [98, 58]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="4" fill="#0b1424" stroke="var(--royal-bright)" strokeWidth="1" />
            ))}
            <circle cx="60" cy="35" r="6" fill="#0d1830" stroke="var(--orange-bright)" strokeWidth="1.2" className={reduce ? "" : "pulse-node"} />
          </svg>
          {common}
        </div>
      );
    case 2:
      return (
        <div className="relative h-full w-full overflow-hidden rounded-[3px] bg-[#05070d] p-2 font-mono text-[7px] leading-relaxed">
          <div className="text-danger">! ALERT · port scan blocked</div>
          <div className="text-warn">⚠ auth · retry 3/5</div>
          <div className="text-ok">✓ firewall · rule sync ok</div>
          <div className="text-royal-bright">→ 12 events / min</div>
          <div className="text-fg-dim">threat level: low</div>
          {common}
        </div>
      );
    case 3:
      return (
        <div className="relative h-full w-full overflow-hidden rounded-[3px] bg-[#05070d] p-2 font-mono text-[7px] leading-relaxed">
          <div><span className="text-royal-bright">export</span> <span className="text-orange-bright">async</span> fn()</div>
          <div className="pl-2 text-fg-dim">const res = await</div>
          <div className="pl-2 text-ok">  api.get(&quot;/status&quot;)</div>
          <div className="pl-2 text-fg-dim">return res.ok</div>
          <div className="text-fg-muted">{"// 200 OK · 41ms"}</div>
          {common}
        </div>
      );
    case 4:
      return (
        <div className="relative h-full w-full overflow-hidden rounded-[3px] bg-[#05070d] p-1">
          <svg viewBox="0 0 120 70" className="h-full w-full">
            {[["on start", 8, 10], ["check", 46, 10], ["trigger", 46, 44], ["emit", 84, 44]].map(([t, x, y], i) => (
              <g key={i}>
                <rect x={x as number} y={y as number} width="30" height="14" rx="3" fill="#0b1424" stroke="var(--royal-bright)" strokeWidth="0.8" />
                <text x={(x as number) + 4} y={(y as number) + 9} fontSize="5" fill="var(--fg-dim)" className="mono">{t}</text>
              </g>
            ))}
            <path d="M38 17 H46" stroke="var(--orange)" strokeWidth="1" />
            <path d="M61 24 V44" stroke="var(--orange)" strokeWidth="1" />
            <path d="M76 51 H84" stroke="var(--orange)" strokeWidth="1" />
            <circle cx="99" cy="51" r="2" fill="var(--orange-bright)" className={reduce ? "" : "led-breathe"} />
          </svg>
          {common}
        </div>
      );
    case 5:
      return (
        <div className="relative h-full w-full overflow-hidden rounded-[3px] bg-[#05070d] p-2 font-mono text-[7px] leading-relaxed">
          <div className="flex justify-start"><span className="rounded bg-panel-2 px-1 py-0.5 text-fg-dim">need help w/ setup?</span></div>
          <div className="mt-1 flex justify-end"><span className="rounded bg-[#123] px-1 py-0.5 text-royal-bright">on it — sharing screen</span></div>
          <div className="mt-1 flex justify-start"><span className="rounded bg-panel-2 px-1 py-0.5 text-fg-dim">thanks!</span></div>
          <div className="mt-1 text-fg-muted">● remote session · secure</div>
          {common}
        </div>
      );
  }
}

export function MonitorSystem() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<ScreenId>(0);

  // Auto-cycle the primary monitor (paused under reduced motion).
  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => {
      setActive((p) => ((p + 1) % 6) as ScreenId);
    }, 3500);
    return () => window.clearInterval(t);
  }, [reduce]);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      {/* ---- Dual monitors ---- */}
      <div className="grid w-full max-w-[440px] grid-cols-2 gap-3 2xl:max-w-[520px] min-[2200px]:max-w-[600px]" aria-hidden>
        {/* Primary monitor (cycling) */}
        <div className="panel panel-glow relative aspect-[4/3] overflow-hidden p-1.5">
          <div className="absolute right-1.5 top-1 z-10 mono text-[6px] text-fg-muted">DISPLAY-A</div>
          <div className="h-full w-full">
            <MiniScreen id={active} />
          </div>
        </div>
        {/* Secondary monitor (ambient dashboard) */}
        <div className="panel relative aspect-[4/3] overflow-hidden p-1.5">
          <div className="absolute right-1.5 top-1 z-10 mono text-[6px] text-fg-muted">DISPLAY-B</div>
          <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-1 p-1">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="rounded-[3px] border border-line bg-[#05070d] p-1">
                <div className="mono text-[6px] text-fg-muted">M{i}</div>
                <div className={cn("mt-1 h-1 w-full rounded-full", i % 2 ? "bg-orange" : "bg-royal", reduce ? "" : "led-breathe")} />
                <div className="mt-1 h-0.5 w-2/3 rounded-full bg-line-bright" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monitor stands + desk edge */}
      <div className="relative -mt-2 flex w-full max-w-[440px] flex-col items-center 2xl:max-w-[520px] min-[2200px]:max-w-[600px]" aria-hidden>
        <div className="h-4 w-16 bg-gradient-to-b from-line-bright to-line" />
        <div className="h-1.5 w-40 rounded-full bg-line-bright" />
      </div>

      {/* ---- Screen selector dots ---- */}
      <div className="flex items-center gap-2" role="group" aria-label="Select display content">
        {SCREENS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActive(s.id)}
            aria-label={`Show ${s.label}`}
            aria-pressed={active === s.id}
            className={cn(
              "h-2.5 w-2.5 rounded-full border transition-colors",
              active === s.id ? "border-orange-bright bg-orange" : "border-line-bright bg-transparent hover:bg-line-bright",
            )}
          />
        ))}
      </div>
      <p aria-live="polite" className="mono text-[10px] uppercase tracking-[0.2em] text-fg-muted">
        {SCREENS[active].label}
      </p>

      {/* ---- Peripherals: mechanical LED keyboard + mouse + headset ---- */}
      <div className="flex w-full max-w-[440px] items-end justify-center gap-4 2xl:max-w-[520px] min-[2200px]:max-w-[600px]" aria-hidden>
        {/* Headset */}
        <svg viewBox="0 0 40 44" className="h-12 w-11 shrink-0">
          <path d="M8 24 V18 a12 12 0 0 1 24 0 V24" fill="none" stroke="var(--line-bright)" strokeWidth="2" />
          <rect x="5" y="23" width="7" height="12" rx="3" fill="#0b1424" stroke="var(--royal-bright)" strokeWidth="1" />
          <rect x="28" y="23" width="7" height="12" rx="3" fill="#0b1424" stroke="var(--royal-bright)" strokeWidth="1" />
          <circle cx="8.5" cy="29" r="1.6" fill="var(--orange)" className={reduce ? "" : "led-breathe"} />
        </svg>

        {/* Keyboard */}
        <MechKeyboard />

        {/* Mouse */}
        <svg viewBox="0 0 26 40" className="h-11 w-8 shrink-0">
          <rect x="3" y="2" width="20" height="36" rx="10" fill="#0b1424" stroke="var(--line-bright)" strokeWidth="1.2" />
          <line x1="13" y1="4" x2="13" y2="16" stroke="var(--line-bright)" strokeWidth="1" />
          <rect x="11" y="6" width="4" height="7" rx="2" fill="var(--orange)" className={reduce ? "" : "led-breathe"} />
        </svg>
      </div>
    </div>
  );
}

/** SVG mechanical keyboard with a royal → orange glow ripple across the keys. */
function MechKeyboard() {
  const reduce = useReducedMotion();
  const cols = 12;
  const rows = 4;
  const keys: { x: number; y: number; i: number }[] = [];
  const kw = 15;
  const kh = 13;
  const gap = 2.5;
  const pad = 6;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      keys.push({ x: pad + c * (kw + gap), y: pad + r * (kh + gap), i: r * cols + c });
    }
  }
  const w = pad * 2 + cols * (kw + gap) - gap;
  const h = pad * 2 + rows * (kh + gap) - gap;
  const total = rows * cols;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-24 w-full max-w-[260px]">
      <rect x="0" y="0" width={w} height={h} rx="8" fill="#080b14" stroke="var(--line-bright)" strokeWidth="1.2" />
      {keys.map((k) => {
        const phase = k.i / total;
        return (
          <g key={k.i}>
            <rect x={k.x} y={k.y} width={kw} height={kh} rx="2.5" fill="#0b101c" stroke="var(--line)" strokeWidth="0.8" />
            {reduce ? (
              <rect x={k.x + 2} y={k.y + kh - 3} width={kw - 4} height="1.6" rx="1" fill="var(--royal)" opacity="0.6" />
            ) : (
              <motion.rect
                x={k.x + 2}
                y={k.y + kh - 3}
                width={kw - 4}
                height="1.6"
                rx="1"
                fill="var(--orange)"
                initial={{ opacity: 0.25 }}
                animate={{ opacity: [0.25, 1, 0.25] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: phase * 2.4 }}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
