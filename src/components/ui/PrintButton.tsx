"use client";

export function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="rounded-lg bg-orange px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-black transition-colors hover:bg-orange-bright print:hidden"
    >
      ⎙ PRINT / SAVE PDF
    </button>
  );
}
