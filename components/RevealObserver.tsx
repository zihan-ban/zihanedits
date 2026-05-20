'use client';

import { useEffect } from 'react';

export default function RevealObserver() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
      document.getElementById('processLine')?.classList.add('drawn');
      return;
    }

    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            revealIO.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal').forEach(el => revealIO.observe(el));

    const processList = document.getElementById('processList');
    const processLine = document.getElementById('processLine');
    let lineIO: IntersectionObserver | null = null;

    if (processList && processLine) {
      lineIO = new IntersectionObserver(
        (entries) => {
          entries.forEach(e => {
            if (e.isIntersecting) {
              processLine.classList.add('drawn');
              lineIO!.unobserve(e.target);
            }
          });
        },
        { threshold: 0.3 }
      );
      lineIO.observe(processList);
    }

    return () => {
      revealIO.disconnect();
      lineIO?.disconnect();
    };
  }, []);

  return null;
}
