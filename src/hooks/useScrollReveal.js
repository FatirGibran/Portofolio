import { useEffect } from 'react';

/**
 * Native IntersectionObserver + MutationObserver Scroll Reveal hook.
 * Progressively reveals elements with .scroll-reveal class, including dynamically filtered items.
 */
export function useScrollReveal(dependency) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.scroll-reveal').forEach((el) => {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -32px 0px',
        threshold: 0.06,
      }
    );

    const observeElements = () => {
      document.querySelectorAll('.scroll-reveal:not(.is-visible)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          el.classList.add('is-visible');
        } else {
          observer.observe(el);
        }
      });
    };

    const rafId = requestAnimationFrame(observeElements);
    const timer = setTimeout(observeElements, 80);

    // Watch for dynamically added/filtered elements (e.g., Projects category switch)
    const mutationObserver = new MutationObserver(() => {
      observeElements();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, [dependency]);
}
