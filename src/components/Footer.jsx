import React from 'react';
import { Github, Linkedin, Mail, Code2 } from 'lucide-react';
import { IDENTITY, NAV_ITEMS } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';

export function Footer({ lenis }) {
  return (
    <footer className="relative border-t border-cyan-400/15 bg-[#030714]/90 backdrop-blur-md">
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-sm font-bold tracking-[0.2em] text-[#E6F1FF] uppercase">
              {IDENTITY.name}
            </p>
            <p className="mt-1 font-mono text-xs text-slate-400">
              {IDENTITY.title} &bull; {IDENTITY.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id, lenis);
                }}
                className="font-mono text-xs tracking-[0.12em] text-slate-400 uppercase transition-colors hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={IDENTITY.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/25 bg-[#08122E]/80 text-slate-300 transition-colors hover:border-cyan-300 hover:text-cyan-200"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={IDENTITY.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/25 bg-[#08122E]/80 text-slate-300 transition-colors hover:border-cyan-300 hover:text-cyan-200"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={IDENTITY.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/25 bg-[#08122E]/80 text-slate-300 transition-colors hover:border-cyan-300 hover:text-cyan-200"
            >
              <Code2 className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${IDENTITY.email}`}
              aria-label="Send email to Shakti Patel"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/25 bg-[#08122E]/80 text-slate-300 transition-colors hover:border-cyan-300 hover:text-cyan-200"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-cyan-400/10 pt-6 font-mono text-[11px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {IDENTITY.name}. Built with React, Three.js &amp; Tailwind CSS.</p>
          <p>Languages: {IDENTITY.languages.join(' / ')}</p>
        </div>
      </div>
    </footer>
  );
}
