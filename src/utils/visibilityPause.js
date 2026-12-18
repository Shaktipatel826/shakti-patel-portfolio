import { useEffect, useState } from 'react';

/**
 * Returns true when rendering should stay active (tab visible AND target element in viewport).
 * Helps laptops and mobile devices save battery when canvases are off-screen or backgrounded.
 */
export function useVisibilityPause(elementRef, rootMargin = '120px') {
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : document.visibilityState !== 'hidden'
  );
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const onVisibilityChange = () => {
      setIsTabVisible(document.visibilityState !== 'hidden');
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  useEffect(() => {
    const el = elementRef?.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [elementRef, rootMargin]);

  return isTabVisible && isInView;
}
