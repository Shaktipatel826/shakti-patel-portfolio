import React from 'react';
import { ArrowLeft, Compass } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { HudFrame } from './HudFrame';
import { GlowButton } from './GlowButton';

export function NotFoundPage({ onBackHome }) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050B1F] px-4 py-16 hud-grid-bg">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-cyan-500/12 blur-[110px]"
      />

      <GlassCard className="relative z-10 w-full max-w-lg p-7 sm:p-10 text-center">
        <HudFrame label="NAVIGATION // 404">
          <div className="mx-auto mt-3 flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/50 bg-cyan-500/10 text-cyan-300 shadow-[0_0_28px_rgba(0,229,255,0.25)]">
            <Compass aria-hidden="true" className="h-8 w-8" />
          </div>

          <h1 className="mt-5 font-display text-4xl sm:text-5xl font-extrabold tracking-[0.14em] text-[#E6F1FF] hud-text-glow">
            404
          </h1>

          <p className="mt-2 font-mono text-xs tracking-[0.22em] text-cyan-300 uppercase">
            SECTOR NOT FOUND
          </p>

          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            The coordinates you requested do not exist in this universe. Return to the main orbital hub to explore Shakti Patel&apos;s portfolio.
          </p>

          <div className="mt-7 flex justify-center">
            <GlowButton variant="primary" onClick={onBackHome}>
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              <span>Back to Home</span>
            </GlowButton>
          </div>
        </HudFrame>
      </GlassCard>
    </main>
  );
}
