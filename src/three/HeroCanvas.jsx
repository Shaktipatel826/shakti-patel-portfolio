import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import { SECTION_ACCENT_COLORS } from '../data/portfolioData';
import { StarfieldBackdrop } from './StarfieldBackdrop';
import { CyberPlanet } from './CyberPlanet';
import { PortalBeam } from './PortalBeam';
import { OrbitNavPlanets } from './OrbitNavPlanets';

export default function HeroCanvas({
  deviceTier,
  activeSection = 'home',
  isActive = true,
  reducedMotion = false,
  onNavigateSection,
}) {
  const [dpr, setDpr] = useState(deviceTier.dprCap);
  const [perfFactor, setPerfFactor] = useState(1);

  const tier = deviceTier.tier;
  const accentHex = SECTION_ACCENT_COLORS[activeSection] || '#00E5FF';

  const isDesktop = tier === 'desktop';
  const isLaptop = tier === 'laptop';
  const isTablet = tier === 'tablet';
  const isMobile = tier === 'mobile';
  const isPortraitTablet = isTablet && deviceTier.width < 1024;

  // Quality tiers matching PORTFOLIO_PROMPT.md (keep network & orbits on >=768px so split-screen laptops look rich)
  const starCount = isDesktop ? 1300 : isLaptop ? 850 : isTablet ? 500 : 280;
  const networkLevel = isDesktop ? 'full' : isLaptop || isTablet ? 'half' : 'none';
  const beamParticles = isDesktop
    ? Math.round(1050 * perfFactor)
    : isLaptop
      ? Math.round(650 * perfFactor)
      : isTablet
        ? 360
        : 0; // Mobile uses simple CSS light beam
  const ringCount = isMobile ? 1 : isTablet ? 3 : 4;
  const showOrbitPlanets = !isMobile;
  const showWebglBeam = !isMobile;

  // Keep >=1024px desktop/laptop placement pixel-identical; place mobile & portrait tablet (<1024px) planet cleanly below the text block
  const planetPos = isMobile
    ? [0, -1.35, -0.75]
    : isPortraitTablet
      ? [0, -1.08, -0.35]
      : isTablet
        ? [1.35, 0.28, -0.2]
        : [1.85, 0.38, -0.1];
  const portalPos = isMobile
    ? [0, -2.42, -0.6]
    : isPortraitTablet
      ? [0, -2.52, 0.45]
      : isTablet
        ? [1.35, -1.9, 1.15]
        : [1.85, -1.92, 1.48];
  const planetScale = isMobile
    ? 0.56
    : isPortraitTablet
      ? 0.62
      : isTablet
        ? 0.86
        : 1.02;
  const orbitScale = isPortraitTablet ? 0.72 : 1;

  return (
    <Canvas
      dpr={[1, Math.min(deviceTier.dprCap, dpr)]}
      camera={{ position: [0, 0.28, 7.1], fov: 42, near: 0.1, far: 60 }}
      frameloop={isActive && !reducedMotion ? 'always' : 'demand'}
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      className="h-full w-full touch-pan-y"
    >
      <PerformanceMonitor
        onDecline={() => {
          setDpr((prev) => Math.max(1, prev - 0.25));
          setPerfFactor(0.75);
        }}
        onIncline={() => {
          setDpr(deviceTier.dprCap);
          setPerfFactor(1);
        }}
      />

      <ambientLight intensity={0.38} color="#1E3A8A" />
      <directionalLight position={[-6, 5, 4]} intensity={2.6} color="#E0F2FE" />
      <pointLight position={[2.2, -1.6, 2.5]} intensity={1.8} color={accentHex} distance={10} />
      {!isMobile ? (
        <pointLight position={[-2.5, 2.4, -2]} intensity={0.9} color="#8B5CF6" distance={12} />
      ) : null}

      <StarfieldBackdrop
        starCount={starCount}
        enableParallax={!deviceTier.isTouchCapable && !reducedMotion && !isMobile}
        showNebula={!isMobile}
      />

      <CyberPlanet
        position={planetPos}
        scale={planetScale}
        accentHex={accentHex}
        networkLevel={networkLevel}
        useTransmissionGlass={isDesktop && perfFactor >= 1}
      />

      <PortalBeam
        position={portalPos}
        ringCount={ringCount}
        beamParticleCount={beamParticles}
        showBeam={showWebglBeam}
        accentHex={accentHex}
      />

      {showOrbitPlanets ? (
        <OrbitNavPlanets
          position={planetPos}
          scale={orbitScale}
          onNavigateSection={onNavigateSection}
        />
      ) : null}
    </Canvas>
  );
}
