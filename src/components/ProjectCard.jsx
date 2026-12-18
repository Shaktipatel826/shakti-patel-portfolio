import React, { useRef, useState } from 'react';
import { ExternalLink, Github, Layers, Maximize2 } from 'lucide-react';
import { HudFrame } from './HudFrame';

export function ProjectPreviewImage({ project, className = 'aspect-video' }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showPlaceholder = !project.screenshot || imgFailed;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-cyan-400/20 bg-[#040A1C] ${className}`}
    >
      {!showPlaceholder ? (
        <img
          src={project.screenshot}
          alt={`${project.title} preview`}
          width={640}
          height={360}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center p-4 text-center hud-grid-bg">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/15 via-blue-600/10 to-violet-600/15"
          />
          <div className="relative z-10 flex flex-col items-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/45 bg-[#08122E]/90 text-cyan-300 shadow-[0_0_20px_rgba(0,229,255,0.25)]">
              <Layers aria-hidden="true" className="h-5 w-5" />
            </span>
            <p className="mt-2.5 font-display text-xs sm:text-sm font-bold tracking-[0.1em] text-[#E6F1FF] line-clamp-1">
              {project.title.split(':')[0]}
            </p>
            <p className="mt-1 font-mono text-[10px] tracking-[0.16em] text-cyan-300/85 uppercase">
              SCREENSHOT PLACEHOLDER // {project.period}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export function ProjectActions({ project, compact = false }) {
  const hasGithub = Boolean(project.githubUrl);

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2.5">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={`inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/65 bg-gradient-to-r from-cyan-500/20 to-blue-600/25 font-mono uppercase tracking-[0.1em] text-cyan-50 shadow-[0_0_16px_rgba(0,229,255,0.2)] transition-all hover:border-cyan-300 hover:shadow-[0_0_24px_rgba(0,229,255,0.38)] ${
              compact ? 'px-3 py-1.5 text-[11px]' : 'px-4 py-2 text-xs'
            }`}
          >
            <span>Live Demo</span>
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        ) : null}

        {hasGithub ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={`inline-flex items-center gap-1.5 rounded-lg border border-blue-400/40 bg-[#08122E]/85 font-mono uppercase tracking-[0.1em] text-slate-100 transition-all hover:border-cyan-300 hover:text-cyan-100 ${
              compact ? 'px-3 py-1.5 text-[11px]' : 'px-4 py-2 text-xs'
            }`}
          >
            <Github aria-hidden="true" className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
        ) : (
          <a
            role="link"
            aria-disabled="true"
            tabIndex={0}
            title="Repository link not added yet"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
              }
            }}
            className={`group/gh relative inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-slate-600/50 bg-slate-900/60 font-mono uppercase tracking-[0.1em] text-slate-400 opacity-55 ${
              compact ? 'px-3 py-1.5 text-[11px]' : 'px-4 py-2 text-xs'
            }`}
          >
            <Github aria-hidden="true" className="h-3.5 w-3.5" />
            <span>GitHub</span>
            <span
              role="tooltip"
              className="pointer-events-none absolute -top-9 left-1/2 z-20 hidden -translate-x-1/2 whitespace-nowrap rounded border border-slate-600 bg-[#050B1F] px-2 py-1 text-[10px] normal-case tracking-normal text-slate-200 shadow-lg group-hover/gh:block group-focus-visible/gh:block"
            >
              Repository link not added yet
            </span>
          </a>
        )}
      </div>

      {project.liveUrl ? (
        <p className="font-mono text-[10px] text-slate-400">
          Hosted on Render. First load may take 30-60 seconds.
        </p>
      ) : null}
    </div>
  );
}

export function ProjectCard({
  project,
  index,
  onOpen,
  reducedMotion = false,
  lighterTilt = false,
}) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handlePointerMove = (e) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    const maxAngle = lighterTilt ? 4 : 9;
    setTilt({
      rx: (0.5 - py) * maxAngle * 2,
      ry: (px - 0.5) * maxAngle * 2,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  };

  const floatClass = reducedMotion
    ? ''
    : index % 3 === 0
      ? 'animate-[projectFloatA_6s_ease-in-out_infinite]'
      : index % 3 === 1
        ? 'animate-[projectFloatB_7s_ease-in-out_infinite]'
        : 'animate-[projectFloatC_6.5s_ease-in-out_infinite]';

  return (
    <div className={`${floatClass} h-full`}>
      <article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onClick={(e) => onOpen(project, e.currentTarget)}
        style={{
          transform: reducedMotion
            ? undefined
            : `perspective(1100px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateZ(${tilt.hovered ? '10px' : '0px'})`,
        }}
        className={`group relative flex h-full cursor-pointer flex-col justify-between rounded-2xl border bg-[#08122E]/75 p-5 backdrop-blur-md transition-[transform,border-color,box-shadow] duration-200 ease-out ${
          tilt.hovered
            ? 'border-cyan-300/70 shadow-[0_20px_50px_rgba(0,229,255,0.2),inset_0_1px_0_rgba(0,229,255,0.22)]'
            : 'border-cyan-400/20 shadow-[0_14px_40px_rgba(3,7,20,0.7),inset_0_1px_0_rgba(255,255,255,0.06)]'
        }`}
      >
        {/* Specular hover sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(0, 229, 255, 0.14), transparent 55%)`,
          }}
        />

        <div className="relative z-10">
          <HudFrame label={`PROJECT 0${index + 1}`} className="mb-3">
            <ProjectPreviewImage project={project} />
          </HudFrame>

          <p className="font-mono text-[10px] tracking-[0.16em] text-cyan-300/90 uppercase">
            {project.period}
          </p>

          <h3 className="mt-1.5 font-display text-base sm:text-lg font-bold leading-snug text-[#E6F1FF] group-hover:text-cyan-100">
            {project.title}
          </h3>

          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">
            {project.description}
          </p>

          {project.techStack?.length > 0 ? (
            <ul className="mt-3.5 flex flex-wrap gap-1.5" aria-label="Technology stack">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-cyan-400/25 bg-[#050B1F]/75 px-2 py-0.5 font-mono text-[10px] text-cyan-200"
                >
                  {tech}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="relative z-10 mt-5 space-y-3 border-t border-cyan-400/15 pt-4">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpen(project, e.currentTarget);
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-cyan-200 uppercase transition-colors hover:border-cyan-300 hover:bg-cyan-400/20"
            >
              <Maximize2 aria-hidden="true" className="h-3 w-3" />
              <span>View Details</span>
            </button>

            {project.extraLinks?.length > 0 ? (
              <span className="font-mono text-[10px] text-blue-300">
                +{project.extraLinks.length} pages
              </span>
            ) : null}
          </div>

          <ProjectActions project={project} compact />
        </div>
      </article>
    </div>
  );
}
