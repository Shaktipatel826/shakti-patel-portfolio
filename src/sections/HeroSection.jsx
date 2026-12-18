import React, { Suspense, lazy, useRef } from 'react';
import { ArrowDown, Download, Github, Linkedin, Code2 } from 'lucide-react';
import { IDENTITY, SECTION_ACCENT_COLORS } from '../data/portfolioData';
import { HudFrame } from '../components/HudFrame';
import { GlowButton } from '../components/GlowButton';
import { HeroTechIcons } from '../components/HeroTechIcons';
import { HeroFallback } from '../components/HeroFallback';
import { useVisibilityPause } from '../utils/visibilityPause';
import { useReducedMotion } from '../utils/reducedMotion';
import { scrollToSection } from '../utils/scroll';

const HeroCanvas = lazy(() => import('../three/HeroCanvas'));

export function HeroSection({ lenis, deviceTier, webglSupported, activeSection = 'home' }) {
  const sectionRef = useRef(null);
  const isVisible = useVisibilityPause(sectionRef);
  const reducedMotion = useReducedMotion();

  const useWebGL = webglSupported && !reducedMotion;
  const accentHex = SECTION_ACCENT_COLORS[activeSection] || '#00E5FF';

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Hero"
      className="relative flex min-h-[clamp(580px,calc(100svh-4rem),1040px)] items-start pt-5 pb-[250px] sm:pt-6 sm:pb-[270px] md:pt-8 md:pb-[360px] lg:items-center lg:py-6 xl:py-10 overflow-hidden"
    >
      {/* Full-bleed WebGL Planet Universe (or static CSS/SVG fallback) */}
      <div className="absolute inset-0 z-[2]">
        {useWebGL ? (
          <Suspense fallback={<HeroFallback accentHex={accentHex} />}>
            <HeroCanvas
              deviceTier={deviceTier}
              activeSection={activeSection}
              isActive={isVisible}
              reducedMotion={reducedMotion}
              onNavigateSection={(id) => scrollToSection(id, lenis)}
            />
          </Suspense>
        ) : (
          <HeroFallback accentHex={accentHex} />
        )}

        {/* Mobile tier: simple CSS light beam rising upward from lower portal center */}
        {useWebGL && deviceTier.tier === 'mobile' ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[4%] left-1/2 h-24 w-1.5 -translate-x-1/2 rounded-full bg-gradient-to-t from-cyan-300/85 via-sky-400/40 to-transparent blur-[2px]"
          />
        ) : null}
      </div>

      {/* Readability scrim: top-down on mobile/tablet (<lg), left-column only on desktop (lg+) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[72%] bg-gradient-to-b from-[#050B1F]/95 via-[#050B1F]/80 to-transparent lg:inset-y-0 lg:right-auto lg:h-auto lg:w-[56%] lg:bg-gradient-to-r lg:from-[#050B1F]/92 lg:via-[#050B1F]/70 lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-24 bg-gradient-to-t from-[#050B1F] to-transparent"
      />

      {/* Foreground HUD UI */}
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <div className="pointer-events-auto inline-block">
            <HudFrame
              label={IDENTITY.roleBadge}
              className="mb-3 sm:mb-4 border border-cyan-400/25 bg-[#08122E]/65 px-3.5 py-2 backdrop-blur-md"
            >
              <p className="font-mono text-xs text-slate-200">
                Hello, I&apos;m {IDENTITY.name}.
              </p>
            </HudFrame>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[0.11em] text-[#E6F1FF] uppercase hud-text-glow leading-[1.06]">
            {IDENTITY.shortName}
          </h1>

          <p className="mt-2 font-mono text-[11px] sm:text-xs tracking-[0.34em] text-cyan-300 uppercase">
            SOFTWARE DEVELOPER
          </p>

          <p className="mt-2.5 text-xs sm:text-sm font-medium text-slate-200">
            {IDENTITY.title}
          </p>

          <p className="mt-2 max-w-xl text-xs sm:text-sm leading-relaxed text-slate-300">
            {IDENTITY.shortIntro}
          </p>

          {/* Circular HUD Tech Icons */}
          <div className="pointer-events-auto">
            <HeroTechIcons />
          </div>

          {/* Code panel (hidden on mobile per QUALITY TIERS) */}
          <div className="pointer-events-auto mt-3.5 xl:mt-5 hidden md:block max-w-md">
            <HudFrame className="border border-cyan-400/20 bg-[#040A1C]/80 px-3.5 py-2 backdrop-blur-md">
              <pre className="whitespace-pre-wrap font-mono text-[10.5px] leading-[1.42] text-slate-300">
                <code>
                  <span className="text-violet-300">const</span>{' '}
                  <span className="text-cyan-300">engineer</span>{' '}
                  <span className="text-slate-400">=</span> {'{\n'}
                  {'  '}<span className="text-sky-300">stack:</span>{' '}
                  <span className="text-emerald-300">&apos;MERN&apos;</span>,{' '}
                  <span className="text-sky-300">focus:</span>{' '}
                  <span className="text-emerald-300">&apos;full-stack&apos;</span>,{'\n'}
                  {'  '}<span className="text-sky-300">status:</span>{' '}
                  <span className="text-emerald-300">&apos;open to internships&apos;</span>{'\n'}
                  {'}'};
                </code>
              </pre>
            </HudFrame>
          </div>

          {/* Actions & Social links */}
          <div className="pointer-events-auto mt-4 xl:mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
            <GlowButton
              variant="primary"
              className="w-full sm:w-auto"
              onClick={() => scrollToSection('projects', lenis)}
            >
              Explore My Work
            </GlowButton>

            {IDENTITY.hasResume ? (
              <GlowButton
                variant="secondary"
                className="w-full sm:w-auto"
                href={IDENTITY.resumePath}
                download="Shakti_Patel_Resume.pdf"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </GlowButton>
            ) : (
              <GlowButton
                variant="secondary"
                className="w-full sm:w-auto"
                disabled
                disabledReason="Resume PDF not added to /public/resume.pdf yet"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </GlowButton>
            )}

            <div className="flex items-center justify-center sm:justify-start gap-2 pt-0.5 sm:pt-0">
              <a
                href={IDENTITY.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-400/30 bg-[#08122E]/85 text-slate-200 transition-all hover:border-cyan-300 hover:text-cyan-200 hover:shadow-[0_0_16px_rgba(0,229,255,0.3)]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={IDENTITY.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-400/30 bg-[#08122E]/85 text-slate-200 transition-all hover:border-cyan-300 hover:text-cyan-200 hover:shadow-[0_0_16px_rgba(0,229,255,0.3)]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={IDENTITY.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode profile"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-400/30 bg-[#08122E]/85 text-slate-200 transition-all hover:border-cyan-300 hover:text-cyan-200 hover:shadow-[0_0_16px_rgba(0,229,255,0.3)]"
              >
                <Code2 className="h-4 w-4" />
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('about', lenis)}
            className="pointer-events-auto mt-4 sm:mt-5 flex w-full items-center justify-center sm:inline-flex sm:w-auto sm:justify-start gap-2 font-mono text-[11px] tracking-[0.24em] text-slate-400 uppercase transition-colors hover:text-cyan-300"
          >
            <ArrowDown className="h-3.5 w-3.5 text-cyan-400 animate-bounce" />
            <span>SCROLL TO EXPLORE</span>
          </button>
        </div>
      </div>
    </section>
  );
}
