import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { IDENTITY, NAV_ITEMS } from '../data/portfolioData';
import { scrollToSection } from '../utils/scroll';

export function Navbar({ activeId, lenis }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavigate = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToSection(id, lenis);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-cyan-400/20 bg-[#050B1F]/85 backdrop-blur-xl shadow-[0_8px_32px_rgba(3,7,20,0.6)]'
          : 'border-b border-cyan-400/10 bg-[#050B1F]/55 backdrop-blur-md'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => handleNavigate(e, 'home')}
          className="group flex items-center gap-3 rounded-lg px-1 py-1 focus-visible:outline-2 focus-visible:outline-cyan-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/50 bg-cyan-500/10 font-display text-xs font-bold tracking-wider text-cyan-300 shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all group-hover:border-cyan-300 group-hover:shadow-[0_0_20px_rgba(0,229,255,0.4)]">
            {IDENTITY.monogram}
          </span>
          <span className="hidden sm:flex flex-col">
            <span className="font-display text-xs font-bold tracking-[0.18em] text-[#E6F1FF]">
              {IDENTITY.shortName}
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-cyan-300/80">
              FULL STACK // DEV
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavigate(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-md px-3.5 py-2 font-mono text-xs tracking-[0.14em] uppercase transition-colors ${
                    isActive
                      ? 'text-cyan-300 bg-cyan-400/10 border border-cyan-400/35'
                      : 'text-slate-300 border border-transparent hover:text-cyan-200 hover:bg-cyan-400/5'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu toggle */}
        <button
          ref={toggleBtnRef}
          type="button"
          className="inline-flex lg:hidden items-center justify-center rounded-lg border border-cyan-400/30 bg-[#08122E]/80 p-2 text-cyan-200 hover:border-cyan-300 hover:bg-cyan-400/10"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-cyan-400/20 bg-[#050B1F]/95 backdrop-blur-xl px-4 py-4"
        >
          <ul className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavigate(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block rounded-lg px-4 py-2.5 font-mono text-xs tracking-[0.16em] uppercase transition-colors ${
                      isActive
                        ? 'border border-cyan-400/40 bg-cyan-400/15 text-cyan-200'
                        : 'border border-transparent text-slate-300 hover:bg-cyan-400/10 hover:text-cyan-100'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
