import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { IDENTITY, NAV_ITEMS } from './data/portfolioData';
import { useLenis } from './hooks/useLenis';
import { useAssetLoader } from './hooks/useAssetLoader';
import { useActiveSection } from './hooks/useActiveSection';
import { useReducedMotion } from './utils/reducedMotion';
import { useDeviceTier } from './utils/deviceTier';
import { detectWebGL } from './utils/webgl';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { NotFoundPage } from './components/NotFoundPage';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { EducationSection } from './sections/EducationSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { ContactSection } from './sections/ContactSection';

const ASSET_URLS = [IDENTITY.profilePhoto].filter(Boolean);

function isKnownHomePath(pathname) {
  return pathname === '/' || pathname === '/index.html';
}

export default function App() {
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();
  const deviceTier = useDeviceTier();
  const webgl = useMemo(() => detectWebGL(), []);
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeId = useActiveSection(sectionIds);

  const [isNotFound, setIsNotFound] = useState(() =>
    typeof window !== 'undefined' ? !isKnownHomePath(window.location.pathname) : false
  );

  const { progress, phaseLabel, isReady } = useAssetLoader(ASSET_URLS);
  const [loaderVisible, setLoaderVisible] = useState(true);

  useEffect(() => {
    const onPopState = () => {
      setIsNotFound(!isKnownHomePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!isReady) return undefined;
    const delay = reducedMotion || isNotFound ? 40 : 260;
    const id = setTimeout(() => setLoaderVisible(false), delay);
    return () => clearTimeout(id);
  }, [isReady, reducedMotion, isNotFound]);

  const handleBackHome = useCallback(() => {
    window.history.pushState({}, '', '/');
    setIsNotFound(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  if (isNotFound) {
    return (
      <div className="relative min-h-screen bg-[#050B1F] text-[#E6F1FF]">
        <NotFoundPage onBackHome={handleBackHome} />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#050B1F] text-[#E6F1FF]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <LoadingScreen
        progress={progress}
        phaseLabel={phaseLabel}
        visible={loaderVisible}
        reducedMotion={reducedMotion}
      />

      <Navbar activeId={activeId} lenis={lenis} />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection
          lenis={lenis}
          deviceTier={deviceTier}
          webglSupported={webgl.supported}
          activeSection={activeId}
        />
        <AboutSection />
        <SkillsSection
          deviceTier={deviceTier}
          webglSupported={webgl.supported}
        />
        <ProjectsSection lenis={lenis} />
        <EducationSection />
        <AchievementsSection />
        <ContactSection
          deviceTier={deviceTier}
          webglSupported={webgl.supported}
        />
      </main>

      <Footer lenis={lenis} />
    </div>
  );
}
