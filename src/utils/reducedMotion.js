import { useEffect, useState } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

export function getReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia(QUERY).matches;
}

export function subscribeReducedMotion(callback) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const media = window.matchMedia(QUERY);
  const handler = (event) => callback(event.matches);
  media.addEventListener('change', handler);
  return () => media.removeEventListener('change', handler);
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(getReducedMotion);

  useEffect(() => {
    setReduced(getReducedMotion());
    return subscribeReducedMotion(setReduced);
  }, []);

  return reduced;
}
