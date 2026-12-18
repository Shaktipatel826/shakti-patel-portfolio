import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, GraduationCap, Languages, MapPin, User } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION, IDENTITY } from '../data/portfolioData';
import { GlassCard } from '../components/GlassCard';
import { HudFrame } from '../components/HudFrame';
import { SectionHeading } from '../components/SectionHeading';
import { useReducedMotion } from '../utils/reducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: root,
          start: 'top 78%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const bca = EDUCATION[0];
  const ccc = ACHIEVEMENTS[0];

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Me"
      className="relative overflow-hidden py-16 sm:py-22 lg:py-24"
    >
      {/* Subtle floating glass shapes (decorative, static when reducedMotion) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -left-16 top-24 h-56 w-56 rounded-3xl border border-cyan-400/15 bg-gradient-to-br from-cyan-400/10 to-blue-600/5 backdrop-blur-sm rotate-12 ${
          reducedMotion ? '' : 'animate-[pulse_8s_ease-in-out_infinite]'
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-4%] bottom-16 h-64 w-64 rounded-full border border-violet-400/15 bg-gradient-to-tr from-blue-500/10 via-cyan-400/5 to-violet-500/10 blur-[1px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          index="01"
          eyebrow="IDENTITY"
          title="About Me"
          subtitle="Full-stack web developer focused on responsive interfaces, scalable MongoDB models, and clean RESTful APIs."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left column: Profile card + quick telemetry */}
          <GlassCard
            hoverGlow
            className="about-reveal lg:col-span-4 flex flex-col justify-between p-6 sm:p-7"
          >
            <div>
              <HudFrame label="IDENTITY // PROFILE" className="p-4 border border-cyan-400/15 bg-[#050B1F]/70">
                <div className="flex flex-col items-center py-3 text-center">
                  {/* Profile photo with HUD ring & fallback */}
                  <div className="relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-2 border-cyan-400/55 bg-gradient-to-br from-[#0B1E48] via-[#061028] to-[#030714] shadow-[0_0_36px_rgba(0,229,255,0.22)]">
                    {IDENTITY.profilePhoto && !photoFailed ? (
                      <img
                        src={IDENTITY.profilePhoto}
                        alt={IDENTITY.name}
                        width={128}
                        height={128}
                        loading="lazy"
                        onError={() => setPhotoFailed(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex flex-col items-center">
                        <User aria-hidden="true" className="h-9 w-9 text-cyan-300/90" />
                        <span className="mt-1 font-display text-sm font-bold tracking-[0.2em] text-[#E6F1FF]">
                          {IDENTITY.monogram}
                        </span>
                      </div>
                    )}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-cyan-300/40"
                    />
                  </div>

                  <p className="mt-4 font-display text-base font-bold tracking-[0.12em] text-[#E6F1FF] uppercase">
                    {IDENTITY.name}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-cyan-300/90">
                    {IDENTITY.title}
                  </p>
                </div>
              </HudFrame>

              <dl className="mt-5 space-y-3 font-mono text-xs">
                <div className="flex items-start gap-3 rounded-xl border border-cyan-400/15 bg-[#050B1F]/65 px-3.5 py-2.5">
                  <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <div>
                    <dt className="text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                      Location
                    </dt>
                    <dd className="mt-0.5 text-slate-200">{IDENTITY.location}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-cyan-400/15 bg-[#050B1F]/65 px-3.5 py-2.5">
                  <Languages aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <div>
                    <dt className="text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                      Languages
                    </dt>
                    <dd className="mt-0.5 text-slate-200">{IDENTITY.languages.join(', ')}</dd>
                  </div>
                </div>
              </dl>
            </div>
          </GlassCard>

          {/* Right column: Bio + verified Education/Certification quick facts */}
          <GlassCard
            hoverGlow
            className="about-reveal lg:col-span-8 flex flex-col justify-between p-6 sm:p-8"
          >
            <div>
              <HudFrame label="PROFILE // OVERVIEW" className="p-4 sm:p-5 border border-cyan-400/15 bg-[#050B1F]/55">
                <p className="text-sm sm:text-base leading-[1.8] text-slate-200">
                  {IDENTITY.aboutMe}
                </p>
              </HudFrame>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-cyan-400/20 bg-[#050B1F]/70 p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-cyan-300 uppercase">
                  <GraduationCap aria-hidden="true" className="h-4 w-4" />
                  <span>Current Degree</span>
                </div>
                <p className="mt-2 font-display text-sm font-bold text-[#E6F1FF]">
                  {bca.degree}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  {bca.institution} &bull; {bca.period}
                </p>
                <p className="mt-1.5 font-mono text-xs text-cyan-300">
                  {bca.score}
                </p>
              </div>

              <div className="rounded-xl border border-blue-400/20 bg-[#050B1F]/70 p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-blue-300 uppercase">
                  <Award aria-hidden="true" className="h-4 w-4" />
                  <span>Certification</span>
                </div>
                <p className="mt-2 font-display text-sm font-bold text-[#E6F1FF]">
                  {ccc.title}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Issued by {ccc.issuer}
                </p>
                <p className="mt-1.5 font-mono text-xs text-blue-300">
                  {ccc.type}
                </p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
