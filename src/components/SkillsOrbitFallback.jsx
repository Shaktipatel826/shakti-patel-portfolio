import React from 'react';
import { IDENTITY, SKILL_CATEGORIES } from '../data/portfolioData';
import { CATEGORY_ACCENTS, SkillGlyph } from '../utils/skillIcons';

/**
 * Serves two modes cleanly:
 * 1. Mobile single-category orbit (`mode="mobile-single"`): shows ONE large category orbit at a time
 *    with category tabs above (per DEVICE TARGETS: Mobile 360px).
 * 2. Reduced-motion / No-WebGL fallback (`mode="full-fallback"`): concentric dashed 7-orbit CSS/SVG layout.
 */
export function SkillsOrbitFallback({
  mode = 'full-fallback',
  activeMobileCategoryId,
  onSelectMobileCategory,
  highlightedCategoryId,
  selectedSkill,
  onSelectSkill,
  reducedMotion = false,
}) {
  if (mode === 'mobile-single') {
    const activeCat =
      SKILL_CATEGORIES.find((c) => c.id === activeMobileCategoryId) || SKILL_CATEGORIES[0];
    const accentHex = CATEGORY_ACCENTS[activeCat.accent] || '#00E5FF';
    const radiusPx = 114;

    return (
      <div className="flex flex-col items-center">
        {/* Category selector tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mb-5 flex flex-wrap justify-center gap-1.5"
        >
          {SKILL_CATEGORIES.map((cat) => {
            const active = cat.id === activeCat.id;
            const catColor = CATEGORY_ACCENTS[cat.accent] || '#00E5FF';
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectMobileCategory(cat.id)}
                className={`rounded-lg border px-2.5 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase transition-all ${
                  active
                    ? 'bg-[#08122E] text-[#E6F1FF] shadow-[0_0_14px_rgba(0,229,255,0.28)]'
                    : 'border-cyan-400/20 bg-[#050B1F]/70 text-slate-400 hover:text-slate-200'
                }`}
                style={active ? { borderColor: catColor } : undefined}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Single large interactive orbit */}
        <div className="relative flex h-[290px] w-[290px] items-center justify-center">
          {/* Dashed orbit ring */}
          <div
            aria-hidden="true"
            className={`absolute h-[228px] w-[228px] rounded-full border-2 border-dashed ${
              reducedMotion ? '' : 'animate-[spin_36s_linear_infinite]'
            }`}
            style={{ borderColor: `${accentHex}88` }}
          />

          {/* Central SP Core */}
          <div className="z-10 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-cyan-400/55 bg-[#06102A]/90 text-center shadow-[0_0_30px_rgba(0,229,255,0.3)]">
            <span className="font-display text-base font-extrabold tracking-[0.18em] text-[#E6F1FF]">
              {IDENTITY.monogram}
            </span>
            <span className="font-mono text-[8px] tracking-[0.18em] text-cyan-300 uppercase">
              FULL-STACK
            </span>
          </div>

          {/* Orbiting skill discs */}
          {activeCat.skills.map((skillName, idx) => {
            const angle = (idx / activeCat.skills.length) * Math.PI * 2 - Math.PI / 2;
            const x = Math.cos(angle) * radiusPx;
            const y = Math.sin(angle) * radiusPx;
            const isSelected = selectedSkill?.name === skillName;

            return (
              <button
                key={skillName}
                type="button"
                aria-label={`${skillName} (${activeCat.name})`}
                onClick={() =>
                  onSelectSkill({
                    name: skillName,
                    category: activeCat.name,
                    accentHex,
                  })
                }
                className={`absolute z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-[#061028]/95 transition-transform ${
                  isSelected ? 'scale-120 shadow-[0_0_18px_rgba(0,229,255,0.55)]' : 'hover:scale-110'
                }`}
                style={{
                  left: `calc(50% + ${x.toFixed(1)}px)`,
                  top: `calc(50% + ${y.toFixed(1)}px)`,
                  borderColor: accentHex,
                }}
              >
                <SkillGlyph name={skillName} className="h-5 w-5" />
              </button>
            );
          })}
        </div>

        <p className="mt-2 font-mono text-[11px] text-slate-400">
          Tap any node on the <span className="text-cyan-300">{activeCat.name}</span> orbit
        </p>
      </div>
    );
  }

  // Full 7-orbit CSS/SVG fallback for desktop/tablet when reduced-motion or no-WebGL
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex h-[480px] w-full max-w-[540px] items-center justify-center overflow-hidden"
    >
      {/* Center SP Core */}
      <div className="z-20 flex h-16 w-16 flex-col items-center justify-center rounded-full border border-cyan-400/60 bg-[#06102A]/95 text-center shadow-[0_0_28px_rgba(0,229,255,0.35)]">
        <span className="font-display text-sm font-extrabold tracking-[0.16em] text-[#E6F1FF]">
          {IDENTITY.monogram}
        </span>
        <span className="font-mono text-[7px] tracking-[0.16em] text-cyan-300 uppercase">
          FULL-STACK
        </span>
      </div>

      {SKILL_CATEGORIES.map((cat, orbitIdx) => {
        const radius = 56 + orbitIdx * 28;
        const accentHex = CATEGORY_ACCENTS[cat.accent] || '#00E5FF';
        const isHighlighted = highlightedCategoryId === cat.id;
        const isDimmed = Boolean(highlightedCategoryId) && !isHighlighted;

        return (
          <div
            key={cat.id}
            className="pointer-events-none absolute rounded-full border border-dashed transition-opacity duration-300"
            style={{
              width: `${radius * 2}px`,
              height: `${radius * 2}px`,
              borderColor: accentHex,
              opacity: isDimmed ? 0.16 : isHighlighted ? 0.95 : 0.45,
            }}
          >
            {cat.skills.map((skillName, idx) => {
              const angle = orbitIdx * 0.6 + (idx / cat.skills.length) * Math.PI * 2;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <button
                  key={skillName}
                  type="button"
                  tabIndex={-1}
                  onClick={() =>
                    onSelectSkill({
                      name: skillName,
                      category: cat.name,
                      accentHex,
                    })
                  }
                  className="pointer-events-auto absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-[#061028]/95 transition-transform hover:scale-125"
                  style={{
                    left: `calc(50% + ${x.toFixed(1)}px)`,
                    top: `calc(50% + ${y.toFixed(1)}px)`,
                    borderColor: accentHex,
                  }}
                >
                  <SkillGlyph name={skillName} className="h-4 w-4" />
                </button>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
