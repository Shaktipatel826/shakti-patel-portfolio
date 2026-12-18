import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, GraduationCap, Sparkles } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { GlassCard } from '../components/GlassCard';
import { HudFrame } from '../components/HudFrame';
import { SectionHeading } from '../components/SectionHeading';
import { useReducedMotion } from '../utils/reducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function EducationSection() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.edu-spine', {
        scaleY: 0,
        transformOrigin: 'top center',
        duration: 0.9,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: root,
          start: 'top 75%',
          once: true,
        },
      });

      gsap.from('.edu-item', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: root,
          start: 'top 75%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="education"
      ref={sectionRef}
      aria-label="Education"
      className="relative overflow-hidden py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          index="04"
          eyebrow="ACADEMICS"
          title="Education Timeline"
          subtitle="Academic progression from foundational schooling to full-stack web development."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical glowing timeline spine */}
          <div
            aria-hidden="true"
            className="edu-spine absolute left-5 top-3 bottom-3 w-px bg-gradient-to-b from-cyan-400 via-blue-500/70 to-violet-500/20 md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-8 sm:space-y-10">
            {EDUCATION.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <li
                  key={item.id}
                  className="edu-item relative grid grid-cols-1 items-center gap-4 pl-14 md:grid-cols-2 md:gap-10 md:pl-0"
                >
                  {/* Timeline node marker */}
                  <span
                    aria-hidden="true"
                    className="absolute left-5 top-6 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-cyan-300 bg-[#050B1F] shadow-[0_0_16px_rgba(0,229,255,0.75)] md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  </span>

                  {/* Card placed left or right on md+ */}
                  <div className={isEven ? 'md:pr-4' : 'md:col-start-2 md:pl-4'}>
                    <GlassCard hoverGlow className="p-5 sm:p-6">
                      <HudFrame label={`STAGE 0${EDUCATION.length - idx}`}>
                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-200">
                            <Calendar aria-hidden="true" className="h-3 w-3" />
                            <span>{item.period}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-300">
                            <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                            <span>{item.score}</span>
                          </span>
                        </div>

                        <h3 className="mt-3 flex items-center gap-2 font-display text-base sm:text-lg font-bold text-[#E6F1FF]">
                          <GraduationCap aria-hidden="true" className="h-5 w-5 shrink-0 text-cyan-400" />
                          <span>{item.degree}</span>
                        </h3>

                        <p className="mt-1.5 text-sm text-slate-300">
                          {item.institution}
                        </p>
                      </HudFrame>
                    </GlassCard>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
