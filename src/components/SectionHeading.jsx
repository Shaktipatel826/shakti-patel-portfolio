import React from 'react';

export function SectionHeading({ index, eyebrow, title, subtitle, align = 'left' }) {
  const centered = align === 'center';

  return (
    <div className={`mb-10 sm:mb-12 ${centered ? 'text-center mx-auto max-w-2xl' : 'max-w-3xl'}`}>
      <div
        className={`mb-3 inline-flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-cyan-300/90 uppercase ${
          centered ? 'justify-center' : ''
        }`}
      >
        <span className="rounded border border-cyan-400/35 bg-cyan-400/10 px-2 py-0.5 text-cyan-300">
          {index}
        </span>
        <span>{eyebrow}</span>
        <span
          aria-hidden="true"
          className="hidden sm:inline-block h-px w-14 bg-gradient-to-r from-cyan-400/70 to-transparent"
        />
      </div>

      <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[0.08em] text-[#E6F1FF] uppercase hud-text-glow">
        {title}
      </h2>

      {subtitle ? (
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300/90">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
