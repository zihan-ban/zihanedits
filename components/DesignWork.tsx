'use client';

import { useEffect, useRef, useState } from 'react';
import { DESIGN_PIECES } from '@/lib/content';

export default function DesignWork() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [broken, setBroken] = useState<Record<number, boolean>>({});
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  function openLightbox(i: number) {
    if (broken[i]) return;
    lastFocusedRef.current = document.activeElement as HTMLElement;
    setLightboxIndex(i);
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    setLightboxIndex(null);
    document.body.style.overflow = '';
    lastFocusedRef.current?.focus();
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') closeLightbox();
    }
    if (lightboxIndex !== null) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex]);

  const activePiece = lightboxIndex !== null ? DESIGN_PIECES[lightboxIndex] : null;

  return (
    <section className="design" id="design" aria-labelledby="design-heading">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow reveal">Design Work</span>
            <h2 className="display reveal" data-delay="1" id="design-heading">
              Static,<br /><span className="accent">not still.</span>
            </h2>
          </div>
          <div className="copy reveal" data-delay="2">
            <p className="body">
              Design that supports the edit — identity, banners, thumbnails.
            </p>
          </div>
        </div>

        <div className="design-grid" role="list">
          {DESIGN_PIECES.map((piece, i) => (
            <button
              key={piece.src}
              className="design-item reveal"
              data-delay={String((i % 3) + 1)}
              type="button"
              role="listitem"
              aria-label={`View ${piece.title} design`}
              onClick={() => openLightbox(i)}
            >
              {!broken[i] ? (
                <img
                  src={piece.src}
                  alt={piece.alt}
                  loading="lazy"
                  decoding="async"
                  onError={() => setBroken((b) => ({ ...b, [i]: true }))}
                />
              ) : (
                <span className="design-ph" aria-hidden="true">
                  <span className="ph-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="ph-title">{piece.title}</span>
                </span>
              )}
              <span className="tag d-tag">{piece.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Image Lightbox */}
      <div
        className="video-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Design preview"
        hidden={lightboxIndex === null}
        onClick={(e) => { if (e.target === e.currentTarget) closeLightbox(); }}
      >
        <button
          className="video-close"
          type="button"
          aria-label="Close design preview"
          onClick={closeLightbox}
        >
          <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M3 3L13 13M13 3L3 13" />
          </svg>
        </button>
        {activePiece && (
          <figure className="img-shell">
            <img src={activePiece.src} alt={activePiece.alt} decoding="async" />
            <figcaption className="tag">{activePiece.title}</figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
