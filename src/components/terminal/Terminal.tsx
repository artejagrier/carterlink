"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Section } from "@/components/ui/Section";
import { useNav } from "@/components/navigation/NavProvider";
import {
  runCommand,
  INITIAL_STATE,
  INCIDENT,
  type Line,
  type TermState,
  type Tone,
} from "./engine";
import { cn } from "@/lib/utils";

const toneClass: Record<Tone, string> = {
  default: "text-fg-dim",
  royal: "text-royal-bright",
  orange: "text-orange-bright",
  ok: "text-ok",
  warn: "text-warn",
  danger: "text-danger",
  muted: "text-fg-muted",
  heading: "text-fg font-bold",
};

const TRY = [
  "ipconfig",
  "ping gateway",
  "nslookup example.com",
  "diagnose network",
  "hardware",
  "pc status",
  "teach",
  "ticket open",
  "whoami",
  "hire cam",
];

interface Entry {
  prompt?: string; // the command that was typed
  line: Line;
}

const PROMPT = "cam@remote-node:~$";

export function Terminal() {
  const { navigate } = useNav();
  const [entries, setEntries] = useState<Entry[]>([
    { line: { text: "CARTER LINK // SIMULATED TERMINAL — type `help` to begin.", tone: "heading" } },
    { line: { text: "Controlled simulation. No host access. No eval. Your input is parsed, never executed.", tone: "muted" } },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIndex, setHistIndex] = useState<number>(-1);
  const stateRef = useRef<TermState>({ ...INITIAL_STATE });
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);

  const push = useCallback((newEntries: Entry[]) => {
    setEntries((prev) => [...prev, ...newEntries]);
  }, []);

  const execute = useCallback(
    (raw: string) => {
      const cmd = raw.trim();
      const echo: Entry = { line: { text: `${PROMPT} ${raw}`, tone: "default" }, prompt: raw };
      const result = runCommand(raw, stateRef.current);

      if (result.state) stateRef.current = { ...stateRef.current, ...result.state };

      if (result.effect === "clear") {
        setEntries([]);
        return;
      }
      if (result.effect === "reset") {
        stateRef.current = { ...INITIAL_STATE };
        setEntries([
          { line: { text: "SESSION RESET // state cleared.", tone: "orange" } },
          { line: { text: "Type `help` to begin again.", tone: "muted" } },
        ]);
        return;
      }

      // expand multiline lines
      const outEntries: Entry[] = result.lines.flatMap((l) =>
        l.text.split("\n").map((t) => ({ line: { text: t, tone: l.tone } })),
      );
      push([echo, ...outEntries]);

      if (result.effect && typeof result.effect === "object" && "navigate" in result.effect) {
        const target = result.effect.navigate;
        setTimeout(() => navigate(target), 450);
      }
      if (cmd) {
        setHistory((h) => [...h, cmd]);
      }
    },
    [navigate, push],
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    execute(value);
    setValue("");
    setHistIndex(-1);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = histIndex < 0 ? history.length - 1 : Math.max(0, histIndex - 1);
      setHistIndex(next);
      setValue(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIndex < 0) return;
      const next = histIndex + 1;
      if (next >= history.length) {
        setHistIndex(-1);
        setValue("");
      } else {
        setHistIndex(next);
        setValue(history[next]);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    }
  };

  // auto-scroll internal panel only (never the page)
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  const runExample = (cmd: string) => {
    execute(cmd);
    inputRef.current?.focus();
  };

  return (
    <Section
      id="terminal"
      index="05"
      label="TERMINAL"
      title={
        <>
          A terminal that <span className="text-royal-bright">actually runs</span>.
        </>
      }
      intro={
        <>
          Not decorative. Type a command and it executes against a controlled simulation. Solve the live network
          incident below, or just poke around — <span className="mono text-orange-bright">whoami</span>,{" "}
          <span className="mono text-orange-bright">coffee</span>,{" "}
          <span className="mono text-orange-bright">hire cam</span>.
        </>
      }
    >
      {/* incident briefing */}
      <div className="mb-4 grid gap-4 lg:grid-cols-[1fr_2fr]">
        <div className="panel p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.22em] text-orange-bright">NETWORK INCIDENT {INCIDENT.id}</span>
            <span className="rounded bg-danger/15 px-2 py-0.5 font-mono text-[9px] text-danger">OPEN</span>
          </div>
          <p className="mt-3 text-sm text-fg-dim">Internet access unavailable on <span className="mono text-fg">{INCIDENT.device}</span>.</p>
          <dl className="mt-3 space-y-1 font-mono text-[11px]">
            <Row k="OBJECTIVE" v="Find the network failure" tone="orange" />
            <Row k="IPv4" v={INCIDENT.ipv4} />
            <Row k="GATEWAY" v={INCIDENT.gateway} />
            <Row k="DNS" v={INCIDENT.dns} tone="warn" />
          </dl>
          <p className="mt-3 text-xs text-fg-muted">
            <span className="mono text-ok">ping gateway</span> passes ·{" "}
            <span className="mono text-danger">nslookup example.com</span> fails. Then{" "}
            <span className="mono text-orange-bright">diagnose network</span>.
          </p>
        </div>

        {/* terminal window */}
        <div
          className={cn(
            "panel relative flex h-[420px] min-w-0 flex-col overflow-hidden transition-shadow",
            focused && "shadow-[0_0_0_1px_var(--royal),0_0_36px_rgba(19,93,255,0.25)]",
          )}
        >
          <div className="flex items-center gap-2 border-b border-line px-3 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-warn/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-ok/70" />
            <span className="ml-2 font-mono text-[10px] tracking-widest text-fg-muted">cam@remote-node — /bin/sim</span>
            <button
              onClick={() => execute("reset")}
              className="ml-auto rounded px-2 py-0.5 font-mono text-[10px] text-fg-muted hover:text-orange-bright"
            >
              RESET
            </button>
          </div>

          <div
            ref={scrollRef}
            className="mono min-w-0 flex-1 touch-pan-y space-y-0.5 overflow-y-auto overscroll-contain px-3 py-3 text-[12.5px] leading-relaxed"
            aria-live="polite"
          >
            {entries.map((e, i) => (
              <div key={i} className={cn("whitespace-pre-wrap break-words", toneClass[e.line.tone ?? "default"])}>
                {e.line.text || " "}
              </div>
            ))}
          </div>

          <form onSubmit={onSubmit} className="flex min-w-0 items-center gap-2 border-t border-line px-3 py-2.5">
            <span className="mono shrink-0 text-[12.5px] text-ok">{PROMPT}</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              aria-label="Terminal command input"
              className="mono min-w-0 flex-1 bg-transparent text-[12.5px] text-fg outline-none placeholder:text-fg-muted"
              placeholder="type a command…"
            />
          </form>
        </div>
      </div>

      {/* clickable TRY examples — large touch targets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] tracking-[0.24em] text-fg-muted">TRY:</span>
        {TRY.map((cmd) => (
          <button
            key={cmd}
            onClick={() => runExample(cmd)}
            data-cursor="EXEC"
            className="rounded-lg border border-line-bright bg-panel-2/60 px-3 py-2 font-mono text-[11px] text-fg-dim transition-colors hover:border-orange hover:text-orange-bright"
          >
            {cmd}
          </button>
        ))}
      </div>
    </Section>
  );
}

function Row({ k, v, tone }: { k: string; v: string; tone?: Tone }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-fg-muted">{k}</dt>
      <dd className={toneClass[tone ?? "default"]}>{v}</dd>
    </div>
  );
}
