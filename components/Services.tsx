'use client';

import { useEffect, useRef } from 'react';

const SERVICES = [
  {
    id: 'svc1',
    eyebrow: '01 / Short-Form',
    title: 'Short-form',
    accent: 'editing.',
    desc: 'Reels, TikToks, Shorts, talking-head, and podcast clips — retention-focused, with platform-native pacing. White-label available for agencies.',
    variant: '',
    object: 'timeline',
  },
  {
    id: 'svc2',
    eyebrow: '02 / Long-Form',
    eyebrowWarm: true,
    title: 'Long-form',
    accent: 'editing.',
    desc: 'Full YouTube videos edited end-to-end — pacing, structure, sound design, and retention editing from raw footage to publish-ready.',
    variant: 'warm',
    object: 'wave',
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

export default function Services() {
  const waveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wave = waveRef.current;
    if (!wave) return;

    // Static waveform — heights vary, no animation
    let html = '';
    for (let i = 0; i < 34; i++) {
      const baseH = 10 + Math.abs(Math.sin(i * 0.62) * 78) + Math.random() * 28;
      const h = Math.min(baseH, 120).toFixed(1);
      const opacity = (0.55 + (i % 3) * 0.13).toFixed(2);
      html += `<div class="bar" style="height:${h}px;opacity:${opacity};"></div>`;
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
              Two lanes of editing — short-form and long-form — with design support on tap.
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

        <div className="design-strip reveal" data-delay="3">
          <span className="eyebrow design-strip-eyebrow">+ Design Support</span>
          <p>
            Thumbnails, banners, and brand visuals available as an add-on to any editing engagement.
          </p>
          <a href="#design" className="design-strip-link" aria-label="See design work">
            <span className="icon-btn" aria-hidden="true"><ArrowIcon /></span>
            See design work
          </a>
        </div>
      </div>
    </section>
  );
}
