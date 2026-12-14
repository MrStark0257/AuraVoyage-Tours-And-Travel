import { useEffect } from 'react';

const STAGGER_MS = 70;
const MAX_STAGGER_STEPS = 5;
const ENTRANCE_MS = 750;

/**
 * Fades and slides `[data-reveal]` elements in as they scroll into view.
 * Elements added later (filters, "Show more") are picked up automatically.
 * Does nothing for visitors who prefer reduced motion.
 */
export function useScrollReveal() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

    const root = document.documentElement;
    root.classList.add('reveal-ready');
    const timers = new Set<number>();

    const finish = (el: HTMLElement) => {
      // Hand transitions back to the element's own styles (e.g. card hover lift).
      el.removeAttribute('data-reveal');
      el.classList.remove('is-revealed');
      el.style.removeProperty('--reveal-delay');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        // Reveal in reading order so a row of cards cascades left to right.
        const entering = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);

        entering.forEach((entry, i) => {
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          const delay = Math.min(i, MAX_STAGGER_STEPS) * STAGGER_MS;
          el.style.setProperty('--reveal-delay', `${delay}ms`);
          el.classList.add('is-revealed');
          const t = window.setTimeout(() => {
            timers.delete(t);
            finish(el);
          }, delay + ENTRANCE_MS);
          timers.add(t);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    const observeWithin = (node: ParentNode) => {
      node.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)').forEach((el) => observer.observe(el));
    };
    observeWithin(document);

    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches('[data-reveal]:not(.is-revealed)')) observer.observe(node);
          observeWithin(node);
        });
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      // Without `reveal-ready` every [data-reveal] element is fully visible again;
      // keep the markers so a remount (e.g. StrictMode) can still animate them.
      root.classList.remove('reveal-ready');
      document.querySelectorAll<HTMLElement>('[data-reveal].is-revealed').forEach((el) => {
        el.classList.remove('is-revealed');
        el.style.removeProperty('--reveal-delay');
      });
    };
  }, []);
}
