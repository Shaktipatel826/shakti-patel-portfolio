import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Calendar, X } from 'lucide-react';
import { HudFrame } from './HudFrame';
import { ProjectActions, ProjectPreviewImage } from './ProjectCard';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function ProjectModal({
  project,
  onClose,
  reducedMotion = false,
  lenis = null,
}) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button once modal opens
    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [project, onClose, lenis]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030714]/85 p-4 backdrop-blur-md"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="hud-scroll relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-cyan-400/35 bg-[#07112B]/95 p-5 sm:p-7 shadow-[0_24px_80px_rgba(0,229,255,0.2)]"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-cyan-300 uppercase">
                <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{project.period}</span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/35 bg-[#050B1F]/80 text-slate-200 transition-colors hover:border-cyan-300 hover:text-cyan-200"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <HudFrame className="mb-5">
              <ProjectPreviewImage project={project} className="aspect-[16/9]" />
            </HudFrame>

            <h3
              id="project-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#E6F1FF]"
            >
              {project.title}
            </h3>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-200">
              {project.description}
            </p>

            {project.techStack?.length > 0 ? (
              <div className="mt-5">
                <p className="font-mono text-[11px] tracking-[0.18em] text-cyan-300 uppercase">
                  Tech Stack
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-cyan-400/30 bg-[#050B1F]/80 px-2.5 py-1 font-mono text-xs text-cyan-100"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {project.details?.length > 0 ? (
              <div className="mt-5 rounded-xl border border-cyan-400/15 bg-[#050B1F]/65 p-4">
                <p className="font-mono text-[11px] tracking-[0.18em] text-cyan-300 uppercase">
                  Key Highlights
                </p>
                <ul className="mt-2.5 space-y-2 text-xs sm:text-sm leading-relaxed text-slate-300">
                  {project.details.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {project.role || project.whatILearned ? (
              <div className="mt-5 space-y-3 rounded-xl border border-blue-400/20 bg-[#050B1F]/65 p-4">
                {project.role ? (
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.18em] text-blue-300 uppercase">
                      My Role
                    </p>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-[#E6F1FF]">
                      {project.role}
                    </p>
                  </div>
                ) : null}

                {project.whatILearned ? (
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.18em] text-cyan-300 uppercase">
                      What I Learned
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-200">
                      {project.whatILearned}
                    </p>
                  </div>
                ) : null}
              </div>
            ) : null}

            {project.extraLinks?.length > 0 ? (
              <div className="mt-5">
                <p className="font-mono text-[11px] tracking-[0.18em] text-cyan-300 uppercase">
                  Explore pages
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.extraLinks.map((item) => (
                    <a
                      key={item.url}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-blue-400/35 bg-blue-500/10 px-3 py-1.5 font-mono text-xs text-blue-100 transition-colors hover:border-cyan-300 hover:bg-cyan-500/15 hover:text-cyan-100"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="mt-6 border-t border-cyan-400/15 pt-5">
              <ProjectActions project={project} />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
