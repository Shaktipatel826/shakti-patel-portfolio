import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HudFrame } from './HudFrame';

export function LoadingScreen({ progress, phaseLabel, visible, reducedMotion }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="system-sync-loader"
          role="status"
          aria-live="polite"
          aria-label={`Loading portfolio, ${progress}% complete`}
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={
            reducedMotion
              ? { opacity: 0, transition: { duration: 0.05 } }
              : {
                  opacity: 0,
                  scale: 1.04,
                  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                }
          }
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050B1F] px-6 hud-grid-bg"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[110px]"
          />

          <HudFrame
            label="SYSTEM.SYNC"
            className="w-full max-w-md border border-cyan-400/20 bg-[#08122E]/85 p-6 sm:p-8 backdrop-blur-xl shadow-[0_0_50px_rgba(0,229,255,0.12)]"
          >
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <div>
                <p className="font-display text-lg sm:text-xl font-bold tracking-[0.18em] text-[#E6F1FF]">
                  SHAKTI PATEL
                </p>
                <p className="mt-1 font-mono text-[11px] tracking-[0.16em] text-slate-400 uppercase">
                  {phaseLabel}
                </p>
              </div>
              <span className="font-mono text-lg sm:text-xl font-semibold text-cyan-300 tabular-nums">
                {progress}%
              </span>
            </div>

            {/* Real progress track */}
            <div
              className="relative h-2 w-full overflow-hidden rounded-full bg-slate-900/90 border border-cyan-400/25"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-cyan-200 shadow-[0_0_16px_rgba(0,229,255,0.8)] transition-[width] duration-200 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-4 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
              <span>WEBGL // UNIVERSE</span>
              <span>PORTFOLIO v1.0</span>
            </div>
          </HudFrame>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
