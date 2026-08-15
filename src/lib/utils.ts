export function cn(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

export function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

/** Deterministic pseudo-random from a seed — avoids Math.random hydration drift. */
export function seeded(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export const toneClass: Record<string, string> = {
  ok: "text-ok",
  royal: "text-royal-bright",
  orange: "text-orange-bright",
  warn: "text-warn",
  danger: "text-danger",
  dim: "text-fg-muted",
};
