import React from 'react';
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiJavascript,
} from 'react-icons/si';
import { HERO_TECH_ICONS } from '../data/portfolioData';

const ICON_MAP = {
  react: { Icon: SiReact, color: '#22D3EE' },
  node: { Icon: SiNodedotjs, color: '#38BDF8' },
  express: { Icon: SiExpress, color: '#E2E8F0' },
  mongodb: { Icon: SiMongodb, color: '#34D399' },
  javascript: { Icon: SiJavascript, color: '#FACC15' },
};

export function HeroTechIcons() {
  return (
    <div
      className="mt-4 sm:mt-5 grid grid-cols-5 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-4"
      role="list"
      aria-label="Core technologies"
    >
      {HERO_TECH_ICONS.map((item) => {
        const entry = ICON_MAP[item.id];
        if (!entry) return null;
        const { Icon, color } = entry;

        return (
          <div
            key={item.id}
            role="listitem"
            className="group flex flex-col items-center gap-1 sm:gap-1.5"
          >
            <div className="relative flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#060F26]/85 shadow-[0_0_20px_rgba(0,229,255,0.12)] transition-transform duration-300 group-hover:scale-110 group-hover:shadow-[0_0_28px_rgba(0,229,255,0.34)]">
              {/* Animated dashed HUD reticle ring on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-cyan-400/55 transition-transform duration-700 ease-out group-hover:rotate-90 group-hover:border-cyan-300"
              />
              {/* Inner solid hairline */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 sm:inset-1.5 rounded-full border border-blue-400/25"
              />
              <Icon
                aria-hidden="true"
                className="relative z-10 h-4 w-4 sm:h-6 sm:w-6 transition-transform duration-300 group-hover:scale-110"
                style={{ color }}
              />
            </div>
            <span className="text-center font-mono text-[8px] sm:text-[10px] tracking-[0.04em] sm:tracking-[0.14em] text-slate-300 uppercase transition-colors group-hover:text-cyan-200">
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
