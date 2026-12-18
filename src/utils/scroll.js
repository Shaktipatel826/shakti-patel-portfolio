import { getReducedMotion } from './reducedMotion';

export function scrollToSection(id, lenisInstance) {
  const target = document.getElementById(id);
  if (!target) return;

  const reduced = getReducedMotion();
  const offset = -72; // Sticky navbar offset

  if (lenisInstance && !reduced) {
    lenisInstance.scrollTo(target, { offset, duration: 1.1 });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: reduced ? 'auto' : 'smooth',
    });
  }
}
