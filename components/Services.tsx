'use client';

import { useEffect, useRef } from 'react';

const SERVICES = [
  {
    id: 'svc1',
    eyebrow: '01 / Editing',
    title: 'Short-form',
    accent: 'editing.',
    desc: 'Sharp, polished Instagram Reels, TikToks, and YouTube Shorts built for maximum retention and scroll-stopping hooks.',
    variant: '',
    object: 'timeline',
  },
  {
    id: 'svc2',
    eyebrow: '02 / Founder',
    eyebrowWarm: true,
    title: 'Talking head',
    accent: '& founder.',
    desc: 'Clean pacing, punch-in cuts, precision captions, and authority-focused structure for coaches, founders, and personal brands.',
    variant: 'warm',
    object: 'wave',
  },
  {
    id: 'svc3',
    eyebrow: '03 / Repurpose',
    title: 'Podcast',
    accent: 'repurposing.',
    desc: 'Turn long-form podcast footage into high-performing short-form clips. Smart clip selection, captions, and platform-native pacing.',
    variant: 'dark',
    object: 'stack',
  },
  {
    id: 'svc4',
    eyebrow: '04 / Agency',
    title: 'Agency',
    accent: 'white-label.',
    desc: 'Reliable agency white-label video editing support for studios that need more output without compromising quality or turnaround.',
    variant: '',
    object: 'cards',
  },
];

function ArrowIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 13L13 3M13 3H6M13 3V10" />
    </svg>
  );
}

function TimelineObject() {
  return (
    <div className="object obj-timeline" aria-hidden="true">
      <div className="strip s1" /><div className="strip s2" /><div className="strip s3" />
      <div className="strip s4" /><div className="strip s5" />
    </div>
  );
}

function WaveObject({ waveRef }: { waveRef: React.RefObject<HTMLDivElement | null> }) {
  return <div className="object obj-wave" id="objWave" ref={waveRef} aria-hidden="true" />;
}

function StackObject() {
  return (
    <div className="object obj-stack" aria-hidden="true">
      <div className="frame f1" /><div className="frame f2" /><div className="frame f3" />
    </div>
  );
}

function CardsObject() {
  return (
    <div className="object obj-cards" aria-hidden="true">
      <div className="card c1" /><div className="card c2" />
      <div className="card c3" /><div className="card c4" />
    </div>
  );
}

export default function Services() {
  const waveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wave = waveRef.current;
    if (!wave) return;

    let html = '';
    for (let i = 0; i < 34; i++) {
      const baseH = 10 + Math.abs(Math.sin(i * 0.62) * 78) + Math.random() * 28;
      const h = Math.min(baseH, 120).toFixed(1);
      const delay = (i * 0.055).toFixed(2);
      const dur = (1.4 + Math.random() * 0.9).toFixed(2);
      const opacity = (0.55 + (i % 3) * 0.13).toFixed(2);
      html += `<div class="bar" style="height:${h}px;opacity:${opacity};animation-delay:${delay}s;animation-duration:${dur}s;"></div>`;
    }
    wave.innerHTML = html;
  }, []);

  return (
    <section id="services" aria-labelledby="services-heading">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow reveal">What I Do</span>
            <h2 className="display reveal" data-delay="1" id="services-heading">
              A short menu.<br />Built for output.
            </h2>
          </div>
          <div className="copy reveal" data-delay="2">
            <p className="body">
              Four lanes of short-form video editing — each with its own pacing logic, hook structure,
              and platform behavior. Pick the one that fits the brief, or combine them into a content system.
            </p>
          </div>
        </div>

        <div className="services-grid">
          {SERVICES.map((svc, i) => (
            <article
              key={svc.id}
              className={`service${svc.variant ? ` ${svc.variant}` : ''} reveal`}
              aria-labelledby={`${svc.id}-title`}
              data-delay={String(i + 1)}
            >
              {svc.object === 'timeline' && <TimelineObject />}
              {svc.object === 'wave' && <WaveObject waveRef={waveRef} />}
              {svc.object === 'stack' && <StackObject />}
              {svc.object === 'cards' && <CardsObject />}

              <div className="service-head">
                <span className={`eyebrow service-eyebrow${svc.eyebrowWarm ? ' warm' : ''}`}>
                  {svc.eyebrow}
                </span>
                <h3 className="label" id={`${svc.id}-title`}>
                  {svc.title}<br />
                  <span className="accent">{svc.accent}</span>
                </h3>
              </div>
              <p className="desc">{svc.desc}</p>
              <a
                href="#contact"
                className={`learn${svc.variant === 'warm' ? ' cream' : ''}`}
                aria-label={`Learn more about ${svc.title} ${svc.accent} services`}
              >
                <span className="icon-btn" aria-hidden="true"><ArrowIcon /></span>
                Learn more
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
