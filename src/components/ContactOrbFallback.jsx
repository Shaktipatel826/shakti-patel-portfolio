import React from 'react';

export function ContactOrbFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-cyan-400/50 bg-gradient-to-br from-[#0B224D] via-[#050E24] to-[#030714] shadow-[0_0_48px_rgba(0,229,255,0.28)]">
        <span className="absolute -inset-4 rounded-full border border-dashed border-cyan-400/40" />
        <span className="absolute -inset-8 rounded-full border border-violet-400/25" />
        <span className="h-24 w-24 rounded-full bg-gradient-to-tr from-cyan-400/15 to-transparent" />
      </div>
    </div>
  );
}
