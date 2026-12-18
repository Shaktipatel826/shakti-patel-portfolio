import React, { Suspense, lazy, useMemo, useRef, useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { CATEGORY_ACCENTS, SkillGlyph } from '../utils/skillIcons';
import { GlassCard } from '../components/GlassCard';
import { HudFrame } from '../components/HudFrame';
import { SectionHeading } from '../components/SectionHeading';
import { SkillsOrbitFallback } from '../components/SkillsOrbitFallback';
import { useVisibilityPause } from '../utils/visibilityPause';
import { useReducedMotion } from '../utils/reducedMotion';

const SkillsOrbitCanvas = lazy(() => import('../three/SkillsOrbitCanvas'));

export function SkillsSection({ deviceTier, webglSupported }) {
  const sectionRef = useRef(null);
  const isVisible = useVisibilityPause(sectionRef);
  const reducedMotion = useReducedMotion();

  const [highlightedCategoryId, setHighlightedCategoryId] = useState(null);
  const [activeMobileCategoryId, setActiveMobileCategoryId] = useState(SKILL_CATEGORIES[0].id);
  const [selectedSkill, setSelectedSkill] = useState(null);

  const totalSkillCount = useMemo(
    () => SKILL_CATEGORIES.reduce((sum, cat) => sum + cat.skills.length, 0),
    []
  );

  const isMobile = deviceTier.tier === 'mobile';
  const useWebGLOrbit = webglSupported && !reducedMotion && !isMobile;

  const handleToggleCategory = (categoryId) => {
    setHighlightedCategoryId((prev) => (prev === categoryId ? null : categoryId));
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-label="Skills Orbit Universe"
      className="relative overflow-hidden py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            eyebrow="ARSENAL"
            title="Skills Orbit Universe"
            subtitle={`${totalSkillCount} skills across ${SKILL_CATEGORIES.length} concentric orbits. Hover to inspect, click for burst telemetry, or drag to tilt.`}
          />
          {highlightedCategoryId ? (
            <button
              type="button"
              onClick={() => setHighlightedCategoryId(null)}
              className="mb-8 self-start lg:self-auto rounded-lg border border-cyan-400/40 bg-[#08122E]/80 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-cyan-200 uppercase transition-colors hover:border-cyan-300"
            >
              Reset Orbit Filter
            </button>
          ) : null}
        </div>

        <div className="grid items-center gap-6 lg:grid-cols-12">
          {/* Interactive Multi-Orbit Visual (aria-hidden; DOM legend + list provides full a11y) */}
          <div className="lg:col-span-7">
            <GlassCard className="relative overflow-hidden p-3 sm:p-4">
              {isMobile ? (
                <SkillsOrbitFallback
                  mode="mobile-single"
                  activeMobileCategoryId={activeMobileCategoryId}
                  onSelectMobileCategory={setActiveMobileCategoryId}
                  selectedSkill={selectedSkill}
                  onSelectSkill={setSelectedSkill}
                  reducedMotion={reducedMotion}
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="h-[420px] sm:h-[460px] lg:h-[clamp(440px,60vh,580px)] w-full"
                >
                  {useWebGLOrbit ? (
                    <Suspense
                      fallback={
                        <SkillsOrbitFallback
                          mode="full-fallback"
                          highlightedCategoryId={highlightedCategoryId}
                          onSelectSkill={setSelectedSkill}
                          reducedMotion={reducedMotion}
                        />
                      }
                    >
                      <SkillsOrbitCanvas
                        deviceTier={deviceTier}
                        isActive={isVisible}
                        reducedMotion={reducedMotion}
                        highlightedCategoryId={highlightedCategoryId}
                        onSelectSkill={setSelectedSkill}
                      />
                    </Suspense>
                  ) : (
                    <SkillsOrbitFallback
                      mode="full-fallback"
                      highlightedCategoryId={highlightedCategoryId}
                      onSelectSkill={setSelectedSkill}
                      reducedMotion={reducedMotion}
                    />
                  )}
                </div>
              )}

              {/* Selected skill detail chip (name + category only, no invented metrics) */}
              {selectedSkill ? (
                <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-cyan-400/35 bg-[#050B1F]/90 px-4 py-2.5">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-lg border bg-[#08122E]"
                      style={{ borderColor: selectedSkill.accentHex || '#00E5FF' }}
                    >
                      <SkillGlyph name={selectedSkill.name} className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-xs sm:text-sm font-semibold text-[#E6F1FF]">
                        {selectedSkill.name}
                      </p>
                      <p
                        className="font-mono text-[10px] tracking-[0.14em] uppercase"
                        style={{ color: selectedSkill.accentHex || '#00E5FF' }}
                      >
                        {selectedSkill.category}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedSkill(null)}
                    aria-label="Clear selected skill"
                    className="rounded border border-cyan-400/25 px-2 py-1 font-mono text-[10px] text-slate-300 hover:border-cyan-300 hover:text-cyan-200"
                  >
                    CLEAR
                  </button>
                </div>
              ) : (
                <p className="mt-2 text-center font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                  {isMobile
                    ? 'Select a tab above to inspect each category orbit'
                    : 'Drag to tilt orbit plane • Click any node or legend category'}
                </p>
              )}
            </GlassCard>
          </div>

          {/* Real accessible DOM Category Legend + Full 35-Skill Directory */}
          <div className="lg:col-span-5">
            <GlassCard className="p-5 sm:p-6">
              <HudFrame label="ORBIT LEGEND // ALL 35 SKILLS">
                <div
                  className="mt-3 flex flex-wrap gap-2"
                  role="group"
                  aria-label="Highlight skill orbit by category"
                >
                  {SKILL_CATEGORIES.map((cat) => {
                    const accentHex = CATEGORY_ACCENTS[cat.accent] || '#00E5FF';
                    const isActive = highlightedCategoryId === cat.id;

                    return (
                      <button
                        key={cat.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => handleToggleCategory(cat.id)}
                        className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition-all ${
                          isActive
                            ? 'bg-cyan-500/15 text-[#E6F1FF] shadow-[0_0_14px_rgba(0,229,255,0.28)]'
                            : 'border-cyan-400/20 bg-[#050B1F]/70 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-100'
                        }`}
                        style={isActive ? { borderColor: accentHex } : undefined}
                      >
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: accentHex }}
                        />
                        <span>{cat.name}</span>
                        <span className="text-[10px] text-slate-400">({cat.skills.length})</span>
                      </button>
                    );
                  })}
                </div>

                {/* Accessible DOM list of all 35 skills grouped by category */}
                <div className="hud-scroll mt-4 max-h-[340px] space-y-3 overflow-y-auto pr-1.5">
                  {SKILL_CATEGORIES.map((cat) => {
                    const accentHex = CATEGORY_ACCENTS[cat.accent] || '#00E5FF';
                    const isDimmed =
                      Boolean(highlightedCategoryId) && highlightedCategoryId !== cat.id;

                    return (
                      <div
                        key={cat.id}
                        className={`rounded-xl border border-cyan-400/15 bg-[#050B1F]/65 p-3 transition-opacity ${
                          isDimmed ? 'opacity-40' : 'opacity-100'
                        }`}
                      >
                        <h3
                          className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase"
                          style={{ color: accentHex }}
                        >
                          {cat.name}
                        </h3>
                        <ul className="mt-2 flex flex-wrap gap-1.5">
                          {cat.skills.map((skill) => (
                            <li key={skill}>
                              <button
                                type="button"
                                onClick={() =>
                                  setSelectedSkill({
                                    name: skill,
                                    category: cat.name,
                                    accentHex,
                                  })
                                }
                                className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/70 bg-[#08122E]/85 px-2 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-100"
                              >
                                <SkillGlyph name={skill} className="h-3.5 w-3.5 shrink-0" />
                                <span>{skill}</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </HudFrame>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
