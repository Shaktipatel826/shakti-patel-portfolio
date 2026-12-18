import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, BadgeCheck, Medal, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { GlassCard } from '../components/GlassCard';
import { HudFrame } from '../components/HudFrame';
import { SectionHeading } from '../components/SectionHeading';
import { useReducedMotion } from '../utils/reducedMotion';

gsap.registerPlugin(ScrollTrigger);

const TYPE_ICONS = {
  Certification: BadgeCheck,
  'Academic Recognition': Trophy,
  Scholarship: Award,
  Achievement: Medal,
};

export function AchievementsSection() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.ach-card', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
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

  return (
    <section
      id="achievements"
      ref={sectionRef}
      aria-label="Achievements and Certifications"
      className="relative overflow-hidden py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          index="05"
          eyebrow="MILESTONES"
          title="Achievements & Certifications"
          subtitle="Verified academic honors, scholarships, and technical certification."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item) => {
            const Icon = TYPE_ICONS[item.type] || Award;
            const isCertification = item.type === 'Certification';

            return (
              <GlassCard
                key={item.id}
                hoverGlow
                className="ach-card flex flex-col justify-between p-5 sm:p-6"
              >
                <HudFrame label={item.type}>
                  <div className="mt-3 flex items-start gap-3.5">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        isCertification
                          ? 'border-cyan-400/50 bg-cyan-500/15 text-cyan-300 shadow-[0_0_20px_rgba(0,229,255,0.2)]'
                          : 'border-blue-400/40 bg-blue-500/10 text-blue-300'
                      }`}
                    >
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>

                    <div>
                      <h3 className="font-display text-sm sm:text-base font-bold leading-snug text-[#E6F1FF]">
                        {item.title}
                      </h3>

                      {item.issuer ? (
                        <p className="mt-1.5 font-mono text-xs text-cyan-300">
                          Issuer: {item.issuer}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </HudFrame>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
