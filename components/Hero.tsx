'use client';

import { useEffect, useRef, useState } from 'react';

const months = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
];

const CHIPS = [
  { cls: 'chip chip-1 round', videoId: 'YFxIHP_t-H0', type: 'play' },
  { cls: 'chip chip-2', videoId: 'rlUiR-QDzL0', type: 'label', label: 'REEL · 9:16' },
  { cls: 'chip chip-3', videoId: 'HbC2eY89vKQ', type: 'play' },
  { cls: 'chip chip-4 round', videoId: 'zZ9c_4B0ZWc', type: 'play' },
  { cls: 'chip chip-5 round', videoId: 'DfuHyIoAUDI', type: 'play' },
];

export default function Hero() {
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRowRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement[]>([]);

  const [availMonth, setAvailMonth] = useState('Available Now');
  useEffect(() => {
    const d = new Date();
    setAvailMonth(`Available — ${months[d.getMonth()]} ${d.getFullYear()}`);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ctx: { revert: () => void } | null = null;

    async function init() {
      const gsap = (await import('gsap')).default;

      ctx = gsap.context(() => {
        const tl = gsap.timeline({ delay: 0.9 });

        // Use fromTo so toVars explicitly set opacity:1, overriding CSS opacity:0
        tl.fromTo(eyebrowRef.current,
          { opacity: 0, y: 20, filter: 'blur(4px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.65, ease: 'power3.out' },
        0)
        .fromTo(headlineRef.current,
          { opacity: 0, y: 28, filter: 'blur(6px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, ease: 'power3.out' },
        0.12)
        .fromTo(subtitleRef.current,
          { opacity: 0, y: 20, filter: 'blur(3px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.65, ease: 'power3.out' },
        0.32)
        .fromTo(ctaRowRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        0.48)
        .fromTo(metaRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
        0.62);

        // Chips: only animate opacity to avoid conflicting with CSS float transforms
        const chips = document.querySelectorAll('.chip');
        gsap.fromTo(chips,
          { opacity: 0 },
          { opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out', delay: 0.95 }
        );
      });
    }

    init();
    return () => { ctx?.revert(); };
  }, []);

  function smoothScroll(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <section className="hero" id="top" aria-labelledby="hero-h1">
      <div className="wrap hero-inner">

        {/* Floating chips */}
        {CHIPS.map((chip, i) => (
          <div
            key={chip.videoId}
            className={chip.cls}
            aria-hidden="true"
            ref={(el) => { if (el) chipsRef.current[i] = el; }}
          >
            <img
              src={`https://i.ytimg.com/vi/${chip.videoId}/hqdefault.jpg`}
              alt=""
              decoding="async"
            />
            {chip.type === 'play' && <div className="play" aria-hidden="true" />}
            {chip.type === 'label' && <span className="label">{chip.label}</span>}
          </div>
        ))}

        <div className="hero-eyebrow-wrap" ref={eyebrowRef}>
          <span className="eyebrow">Short-Form Content Operator</span>
        </div>

        <h1 className="display hero-display hero-headline" id="hero-h1" ref={headlineRef}>
          <span className="line"><em>Short-form videos</em></span>
          <span className="line">built to <span className="accent">hold attention.</span></span>
        </h1>

        <p className="hero-sub" ref={subtitleRef}>
          Retention-focused short-form video editing for creators, personal brands, and agencies.
          Instagram Reels, TikToks, and YouTube Shorts that look premium, feel sharp,
          and keep people watching.
        </p>

        <div className="hero-cta-row" ref={ctaRowRef}>
          <a
            href="#work"
            className="btn btn-primary"
            aria-label="View Zihan&apos;s selected video editing work"
            onClick={(e) => smoothScroll(e, '#work')}
          >
            View Selected Work
            <svg className="arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M3 13L13 3M13 3H6M13 3V10" />
            </svg>
          </a>
          <a
            href="#contact"
            className="btn btn-ghost"
            onClick={(e) => smoothScroll(e, '#contact')}
          >
            Start a Project
          </a>
          <span className="hand-note" aria-hidden="true">editing with retention in mind →</span>
        </div>

        <div className="hero-meta" aria-label="Availability and formats" ref={metaRef}>
          <span>
            <span className="dot" aria-hidden="true" />
            <span>{availMonth}</span>
          </span>
          <span>Reels · TikTok · Shorts</span>
          <span>Retention-focused · 48hr turnaround</span>
        </div>
      </div>
    </section>
  );
}
