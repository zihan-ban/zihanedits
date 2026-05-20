'use client';

import { useRef } from 'react';

export default function Contact() {
  const shareBtnRef = useRef<HTMLButtonElement>(null);

  async function handleShare() {
    const shareData = {
      title: 'Zihan — Short-Form Video Editor',
      text: 'Retention-focused short-form video editing for creators, personal brands, and agencies.',
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        const btn = shareBtnRef.current;
        if (btn) {
          const orig = btn.getAttribute('aria-label');
          btn.setAttribute('aria-label', 'Link copied!');
          btn.style.color = 'var(--glow)';
          setTimeout(() => {
            btn.setAttribute('aria-label', orig || 'Share this profile');
            btn.style.color = '';
          }, 1500);
        }
      }
    } catch {
      // user cancelled — no-op
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className="wrap">
        <div className="contact-head reveal">
          <span className="eyebrow">Contact</span>
          <h2 className="display" id="contact-heading">
            Need content that feels<br />
            <span className="accent">sharper than your competitors?</span>
          </h2>
          <p>
            Send the project details. I&apos;ll tell you what I&apos;d improve and how I&apos;d structure the edit.
            Available for remote short-form editing projects with creators, brands, agencies, coaches,
            and businesses worldwide.
          </p>
        </div>

        <div className="contact-card reveal" data-delay="1">
          <div className="contact-top">
            <div className="avatar-lg">
              <img
                src="/assets/zihan-profile.jpg"
                alt="Sayeed Sabit Zihan — Short-form video editor"
                loading="lazy"
                decoding="async"
              />
            </div>
            <button
              className="share-btn"
              type="button"
              aria-label="Share this profile"
              ref={shareBtnRef}
              onClick={handleShare}
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M8 11V2M8 2L4.5 5.5M8 2L11.5 5.5M2.5 9V12.5C2.5 13.3 3.2 14 4 14H12C12.8 14 13.5 13.3 13.5 12.5V9" />
              </svg>
            </button>
          </div>

          <h3 className="display contact-name">Sayeed Sabit Zihan</h3>
          <div className="role">Short-Form Content Operator &amp; Video Editor</div>

          <div className="tags" role="list">
            {['Retention Editing','Reels','TikTok','Shorts','Agency Support'].map((t) => (
              <span key={t} className="t" role="listitem">{t}</span>
            ))}
          </div>

          <div className="stats" aria-label="Quick stats">
            <div className="stat">
              <div className="v"><span className="star" aria-hidden="true">★</span>4.8+</div>
              <div className="k">Quality Rating</div>
            </div>
            <div className="stat">
              <div className="v">48hr</div>
              <div className="k">Typical Turnaround</div>
            </div>
            <div className="stat">
              <div className="v">9:16</div>
              <div className="k">Native Format</div>
            </div>
          </div>

          <div className="contact-cta-row">
            <a
              href="https://cal.com/zihanedits/strategy"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cream"
              aria-label="Book a strategy call with Zihan"
            >
              Book a Call
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M3 13L13 3M13 3H6M13 3V10" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/zihan.canedit/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-contact-pill"
              aria-label="Zihan on Instagram"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              Instagram
            </a>
            <a
              href="mailto:12zihan34@gmail.com"
              className="btn-contact-pill"
              aria-label="Email Zihan"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M2 7l10 7 10-7" />
              </svg>
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
