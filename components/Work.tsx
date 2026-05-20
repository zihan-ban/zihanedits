'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

const CARDS = [
  {
    index: 0,
    videoId: 'YFxIHP_t-H0',
    tag: 'Featured Drop',
    title: 'Featured Drop',
    desc: 'Flagship YouTube Short — hook-first, clean payoff.',
    alt: 'Featured YouTube Short by Zihan — flagship hook-driven edit',
  },
  {
    index: 1,
    videoId: 'rlUiR-QDzL0',
    tag: 'Retention Edit',
    title: 'Retention Edit',
    desc: 'Pacing tuned for watch-time, no wasted frames.',
    alt: 'Retention-focused short-form edit by Zihan',
  },
  {
    index: 2,
    videoId: 'HbC2eY89vKQ',
    tag: 'Short-Form System',
    title: 'Short-Form System',
    desc: 'Series-level edit. Repeatable, scales cleanly.',
    alt: 'Short-form video editing system by Zihan — series-level work',
  },
  {
    index: 3,
    videoId: 'zZ9c_4B0ZWc',
    tag: 'Talking Head',
    title: 'Talking Head',
    desc: 'Punch-ins, precision captions, authority pacing.',
    alt: 'Retention-focused talking-head edit by Zihan',
  },
  {
    index: 4,
    videoId: 'DfuHyIoAUDI',
    tag: 'Creator Edit',
    title: 'Creator Edit',
    desc: 'Feed-native rhythm. Emphasis, zooms, silence.',
    alt: 'Creator-style short-form edit by Zihan — rhythm and emphasis',
  },
];

const N = CARDS.length;

function getPos(cardIndex: number, active: number): number {
  let diff = cardIndex - active;
  if (diff > N / 2) diff -= N;
  if (diff < -N / 2) diff += N;
  return Math.max(-2, Math.min(2, diff));
}

export default function Work() {
  const [active, setActive] = useState(0);
  const [modalVideoId, setModalVideoId] = useState<string | null>(null);
  const autoTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isHoveringRef = useRef(false);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const goTo = useCallback((i: number) => {
    setActive(((i % N) + N) % N);
  }, []);

  const resetAuto = useCallback(() => {
    if (autoTimerRef.current) clearInterval(autoTimerRef.current);
    if (isHoveringRef.current) return;
    autoTimerRef.current = setInterval(() => {
      if (!isHoveringRef.current) {
        setActive((prev) => (prev + 1) % N);
      }
    }, 6000);
  }, []);

  useEffect(() => {
    resetAuto();
    return () => {
      if (autoTimerRef.current) clearInterval(autoTimerRef.current);
    };
  }, [resetAuto]);

  // Pause auto when modal is open
  useEffect(() => {
    if (modalVideoId) {
      if (autoTimerRef.current) clearInterval(autoTimerRef.current);
    } else {
      resetAuto();
    }
  }, [modalVideoId, resetAuto]);

  // Keyboard navigation
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(active - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); goTo(active + 1); }
      else if (e.key === 'Escape' && modalVideoId) closeModal();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, goTo, modalVideoId]);

  function openModal(videoId: string) {
    lastFocusedRef.current = document.activeElement as HTMLElement;
    setModalVideoId(videoId);
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    setModalVideoId(null);
    document.body.style.overflow = '';
    lastFocusedRef.current?.focus();
  }

  // Touch swipe
  const touchStartRef = useRef({ x: 0, y: 0 });
  function onTouchStart(e: React.TouchEvent) {
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    isHoveringRef.current = true;
    if (autoTimerRef.current) clearInterval(autoTimerRef.current);
  }
  function onTouchEnd(e: React.TouchEvent) {
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goTo(active + 1);
      else goTo(active - 1);
    }
    isHoveringRef.current = false;
    resetAuto();
  }

  return (
    <section className="work" id="work" aria-labelledby="work-heading">
      <div className="work-bg" aria-hidden="true" />
      <div className="wrap" style={{ position: 'relative' }}>

        <div className="sec-head">
          <div>
            <span className="eyebrow reveal">Selected Work</span>
            <h2 className="display reveal" data-delay="1" id="work-heading">
              Not just edits.<br /><span className="accent">Case studies.</span>
            </h2>
          </div>
          <div className="copy reveal" data-delay="2">
            <p className="body">
              Every project is built around the viewer&apos;s attention — hook, rhythm, captions, pacing,
              silence, and payoff. Below: a sampling of recent short-form video editing projects and
              the strategic role I played in each.
            </p>
          </div>
        </div>

        <div className="carousel-wrap">
          <div
            className="carousel reveal"
            id="carousel"
            role="region"
            aria-label={`Selected work carousel — showing ${CARDS[active].title}`}
            aria-live="polite"
            tabIndex={0}
            onMouseEnter={() => { isHoveringRef.current = true; if (autoTimerRef.current) clearInterval(autoTimerRef.current); }}
            onMouseLeave={() => { isHoveringRef.current = false; resetAuto(); }}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {CARDS.map((card) => {
              const pos = getPos(card.index, active);
              return (
                <article
                  key={card.videoId}
                  className="work-card"
                  data-pos={String(pos)}
                  data-index={card.index}
                  data-video-id={card.videoId}
                  aria-label={`${card.tag} — ${card.desc}`}
                  aria-hidden={pos !== 0 ? 'true' : undefined}
                  tabIndex={pos !== 0 ? -1 : undefined}
                  onClick={() => {
                    if (card.index !== active) goTo(card.index);
                  }}
                >
                  <div className="thumb">
                    <img
                      src={`https://i.ytimg.com/vi/${card.videoId}/hqdefault.jpg`}
                      alt={card.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <span className="tag">{card.tag}</span>
                  <button
                    className="play-btn"
                    type="button"
                    aria-label={`Play ${card.title} video`}
                    onClick={(e) => {
                      e.stopPropagation();
                      openModal(card.videoId);
                    }}
                  >
                    <span className="play-tri" aria-hidden="true" />
                  </button>
                  <div className="meta-bottom">
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="carousel-footer">
            <div className="carousel-controls">
              <button
                className="ctrl"
                type="button"
                aria-label="Previous project"
                onClick={() => goTo(active - 1)}
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M10 3L5 8L10 13" />
                </svg>
              </button>
              <button
                className="ctrl"
                type="button"
                aria-label="Next project"
                onClick={() => goTo(active + 1)}
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M6 3L11 8L6 13" />
                </svg>
              </button>
            </div>

            <div className="carousel-dots" role="tablist" aria-label="Select project">
              {CARDS.map((card) => (
                <button
                  key={card.videoId}
                  className={`cdot${active === card.index ? ' active' : ''}`}
                  type="button"
                  role="tab"
                  aria-label={`Project ${card.index + 1}: ${card.tag}`}
                  aria-selected={active === card.index}
                  onClick={() => goTo(card.index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      <div
        className="video-modal"
        id="videoModal"
        role="dialog"
        aria-modal="true"
        aria-label="Video player"
        hidden={!modalVideoId}
        onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
      >
        <button
          className="video-close"
          type="button"
          aria-label="Close video player"
          onClick={closeModal}
        >
          <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M3 3L13 13M13 3L3 13" />
          </svg>
        </button>
        <div className="video-shell">
          <div className="video-frame" id="videoFrame">
            {modalVideoId && (
              <iframe
                loading="lazy"
                src={`https://www.youtube.com/embed/${modalVideoId}?autoplay=1&rel=0&playsinline=1`}
                title="Video by Zihan"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
