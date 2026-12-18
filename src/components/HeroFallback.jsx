import React from 'react';

/**
 * Static CSS/SVG Planet Universe fallback for reduced-motion, no-WebGL,
 * and Suspense pre-mount state.
 */
export function HeroFallback({ accentHex = '#00E5FF' }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle nebula glow */}
      <div
        className="absolute right-[8%] top-[18%] h-[420px] w-[420px] rounded-full opacity-35 blur-[110px]"
        style={{
          background: `radial-gradient(circle, ${accentHex} 0%, #2563EB 45%, #7C3AED 75%, transparent 100%)`,
        }}
      />

      {/* Static SVG Planet + Constellation + Portal Rings */}
      <svg
        viewBox="0 0 800 700"
        className="absolute right-[-8%] top-1/2 h-[88%] w-auto -translate-y-1/2 opacity-90 sm:right-[2%]"
      >
        <defs>
          <radialGradient id="planetCore" cx="35%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.65" />
            <stop offset="45%" stopColor="#07122D" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#030714" stopOpacity="1" />
          </radialGradient>
          <radialGradient id="rimFlare" cx="25%" cy="25%" r="55%">
            <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#00E5FF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="beamGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Stars */}
        <g fill="#BAE6FD" opacity="0.75">
          <circle cx="95" cy="110" r="1.4" />
          <circle cx="210" cy="68" r="1.8" />
          <circle cx="660" cy="95" r="1.6" />
          <circle cx="725" cy="210" r="1.4" />
          <circle cx="140" cy="480" r="1.5" />
          <circle cx="680" cy="460" r="1.9" />
        </g>

        {/* Orbital rings */}
        <ellipse
          cx="430"
          cy="315"
          rx="275"
          ry="110"
          transform="rotate(-14 430 315)"
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.24"
          strokeDasharray="6 6"
        />
        <ellipse
          cx="430"
          cy="315"
          rx="315"
          ry="128"
          transform="rotate(12 430 315)"
          fill="none"
          stroke="#00E5FF"
          strokeOpacity="0.2"
        />

        {/* Planet body */}
        <circle cx="430" cy="310" r="185" fill="url(#planetCore)" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5" />
        <circle cx="370" cy="245" r="145" fill="url(#rimFlare)" opacity="0.5" />

        {/* Constellation nodes */}
        <g stroke="#00E5FF" strokeOpacity="0.38" strokeWidth="1">
          <line x1="335" y1="230" x2="415" y2="205" />
          <line x1="415" y1="205" x2="495" y2="255" />
          <line x1="415" y1="205" x2="435" y2="305" />
          <line x1="335" y1="230" x2="365" y2="335" />
          <line x1="365" y1="335" x2="435" y2="305" />
          <line x1="435" y1="305" x2="525" y2="345" />
          <line x1="495" y1="255" x2="545" y2="295" />
        </g>
        <g fill="#E0F2FE">
          <circle cx="335" cy="230" r="3" />
          <circle cx="415" cy="205" r="3.5" />
          <circle cx="495" cy="255" r="3" />
          <circle cx="365" cy="335" r="2.8" />
          <circle cx="435" cy="305" r="3.6" />
          <circle cx="525" cy="345" r="2.8" />
          <circle cx="545" cy="295" r="2.5" />
        </g>

        {/* Portal concentric rings */}
        <g transform="translate(430 570)">
          <ellipse cx="0" cy="0" rx="175" ry="44" fill="none" stroke="#00E5FF" strokeOpacity="0.28" strokeWidth="1.5" />
          <ellipse cx="0" cy="0" rx="130" ry="32" fill="none" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5" />
          <ellipse cx="0" cy="0" rx="82" ry="20" fill="none" stroke="#00E5FF" strokeOpacity="0.7" strokeWidth="2" />
          <ellipse cx="0" cy="0" rx="34" ry="9" fill="#67E8F9" fillOpacity="0.55" />
        </g>

        {/* Vertical light beam */}
        <rect x="421" y="255" width="18" height="315" fill="url(#beamGrad)" rx="9" />
      </svg>
    </div>
  );
}
