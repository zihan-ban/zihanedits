'use client';

import { useEffect, useRef, useState } from 'react';
import { LONG_FORM_VIDEOS } from '@/lib/content';

export default function LongForm() {
  const [modalVideoId, setModalVideoId] = useState<string | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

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

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') closeModal();
    }
    if (modalVideoId) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalVideoId]);

  return (
    <section className="longform" id="longform" aria-labelledby="longform-heading">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow reveal">Long-Form Work</span>
            <h2 className="display reveal" data-delay="1" id="longform-heading">
              Long-form,<br /><span className="accent">same obsession.</span>
            </h2>
          </div>
          <div className="copy reveal" data-delay="2">
            <p className="body">
              Full YouTube videos edited end-to-end — structure, pacing, sound design, and retention.
            </p>
          </div>
        </div>

        <div className="lf-grid">
          {LONG_FORM_VIDEOS.map((video, i) => (
            <article
              key={video.videoId}
              className="lf-card reveal"
              data-delay={String((i % 2) + 1)}
              aria-label={`${video.title} — ${video.desc}`}
            >
              <button
                className="lf-thumb"
                type="button"
                aria-label={`Play ${video.title} video`}
                onClick={() => openModal(video.videoId)}
              >
                <img
                  src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
                  alt={video.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="tag lf-tag">{video.tag}</span>
                <span className="lf-play" aria-hidden="true">
                  <span className="play-tri" />
                </span>
              </button>
              <div className="lf-meta">
                <h3>{video.title}</h3>
                <p>{video.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 16:9 Video Modal */}
      <div
        className="video-modal"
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
        <div className="video-shell wide">
          <div className="video-frame">
            {modalVideoId && (
              <iframe
                loading="lazy"
                src={`https://www.youtube.com/embed/${modalVideoId}?autoplay=1&rel=0&playsinline=1`}
                title="Long-form video by Zihan"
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
