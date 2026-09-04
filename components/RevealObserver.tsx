'use client';

import { useEffect } from 'react';

export default function RevealObserver() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
      return;
    }

    // Fires when an element's top crosses 85% of the viewport height,
    // and only once per element (unobserve = no replay on scroll-up).
    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            revealIO.unobserve(e.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -15% 0px' }
    );

    document.querySelectorAll('.reveal').forEach(el => revealIO.observe(el));

    return () => {
      revealIO.disconnect();
    };
  }, []);

  return null;
}
