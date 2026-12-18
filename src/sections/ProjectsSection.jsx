import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { useReducedMotion } from '../utils/reducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function ProjectsSection({ lenis }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const lastTriggerRef = useRef(null);
  const carouselRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.proj-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.7,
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

  const handleOpenProject = useCallback((project, triggerEl) => {
    lastTriggerRef.current = triggerEl || document.activeElement;
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
    const trigger = lastTriggerRef.current;
    if (trigger && typeof trigger.focus === 'function') {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const scrollToSlide = (idx) => {
    const clamped = Math.max(0, Math.min(PROJECTS.length - 1, idx));
    setMobileIndex(clamped);
    const container = carouselRef.current;
    if (!container) return;
    const child = container.children[clamped];
    if (child) {
      container.scrollTo({
        left: child.offsetLeft - 16,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  useEffect(() => {
    const container = carouselRef.current;
    if (!container) return undefined;

    const onScroll = () => {
      const width = container.clientWidth || 1;
      const idx = Math.round(container.scrollLeft / (width * 0.85));
      setMobileIndex(Math.max(0, Math.min(PROJECTS.length - 1, idx)));
    };
    container.addEventListener('scroll', onScroll, { passive: true });
    return () => container.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-label="Featured Projects"
      className="relative overflow-hidden py-16 sm:py-22 lg:py-24"
    >
      {/* Subtle central cosmic glow behind floating project cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-blue-600/20 via-cyan-400/15 to-violet-500/20 blur-[110px] sm:h-[560px] sm:w-[560px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          index="03"
          eyebrow="WORK"
          title="Featured Projects"
          subtitle="Interactive full-stack builds. Click any card to inspect architecture highlights, live links, and sub-pages."
        />

        {/* Desktop & Tablet floating 3D grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PROJECTS.map((project, idx) => (
            <div key={project.id} className="proj-reveal h-full">
              <ProjectCard
                project={project}
                index={idx}
                onOpen={handleOpenProject}
                reducedMotion={reducedMotion}
              />
            </div>
          ))}
        </div>

        {/* Mobile swipeable carousel with lighter tilt */}
        <div className="md:hidden">
          <div
            ref={carouselRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 -mx-4 px-4 scroll-smooth"
            role="region"
            aria-label="Projects carousel"
          >
            {PROJECTS.map((project, idx) => (
              <div
                key={project.id}
                className="w-[88vw] max-w-[360px] shrink-0 snap-center"
              >
                <ProjectCard
                  project={project}
                  index={idx}
                  onOpen={handleOpenProject}
                  reducedMotion={reducedMotion}
                  lighterTilt
                />
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSlide(mobileIndex - 1)}
              disabled={mobileIndex === 0}
              aria-label="Previous project"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-[#08122E]/80 text-cyan-200 disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {PROJECTS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Show project ${idx + 1}: ${p.title}`}
                  aria-current={mobileIndex === idx ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all ${
                    mobileIndex === idx
                      ? 'w-6 bg-cyan-400 shadow-[0_0_10px_#00E5FF]'
                      : 'w-2 bg-slate-600'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToSlide(mobileIndex + 1)}
              disabled={mobileIndex === PROJECTS.length - 1}
              aria-label="Next project"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-[#08122E]/80 text-cyan-200 disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={handleCloseModal}
        reducedMotion={reducedMotion}
        lenis={lenis}
      />
    </section>
  );
}
