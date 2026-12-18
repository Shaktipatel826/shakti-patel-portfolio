import { useEffect, useState } from 'react';
import { detectWebGL } from './webgl';

export function detectDeviceTier() {
  if (typeof window === 'undefined') {
    return {
      tier: 'desktop',
      dprCap: 2,
      particleBudget: 1500,
      isTouchCapable: false,
      width: 1920,
      height: 1080,
      lowEndGpu: false,
    };
  }

  const width = window.innerWidth;
  const height = window.innerHeight;
  const isTouchCapable =
    'ontouchstart' in window || (navigator.maxTouchPoints ?? 0) > 0;

  const webgl = detectWebGL();
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = navigator.deviceMemory ?? 8;
  const lowEndGpu = webgl.isSoftwareRenderer || cores <= 2 || memory <= 2;

  let tier = 'desktop';
  let dprCap = 2;
  let particleBudget = 1500;

  if (width < 768) {
    tier = 'mobile';
    dprCap = 1.25;
    particleBudget = 300;
  } else if (width < 1280) {
    tier = 'tablet';
    dprCap = 1.5;
    particleBudget = 600;
  } else if (width < 1920) {
    tier = 'laptop';
    dprCap = 1.5;
    particleBudget = 600;
  } else {
    tier = 'desktop';
    dprCap = 2;
    particleBudget = 1500;
  }

  if (lowEndGpu) {
    dprCap = Math.min(dprCap, 1.25);
    particleBudget = Math.min(particleBudget, 300);
  }

  return {
    tier,
    dprCap,
    particleBudget,
    isTouchCapable,
    width,
    height,
    lowEndGpu,
  };
}

export function useDeviceTier() {
  const [device, setDevice] = useState(detectDeviceTier);

  useEffect(() => {
    let timeoutId = null;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setDevice(detectDeviceTier());
      }, 150);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return device;
}
