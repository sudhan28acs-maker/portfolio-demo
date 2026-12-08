import { useEffect } from 'react';

/**
 * Fallback scroll-reveal observer for browsers without native
 * CSS `animation-timeline: view()` and `animation-range: entry` support.
 * Respects `prefers-reduced-motion: reduce`.
 */
export function useScrollRevealFallback(selector = '.reveal-on-scroll') {
  useEffect(() => {
    const supportsScrollDriven =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

    const prefersNoMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (supportsScrollDriven || prefersNoMotion) {
      return;
    }

    const elements = document.querySelectorAll<HTMLElement>(selector);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => {
      el.classList.add('reveal-fallback-init');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [selector]);
}
