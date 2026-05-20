'use client';

import { useEffect, useState, useCallback } from 'react';

const SECTIONS = ['work', 'services', 'about', 'proof', 'process', 'contact'];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  const onScroll = useCallback(() => {
    const y = window.scrollY;
    setScrolled(y > 60);

    let current = '';
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < 140) current = id;
    });
    setActive(current);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  function smoothScroll(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <nav className="nav" aria-label="Main navigation">
      <div className={`nav-inner${scrolled ? ' scrolled' : ''}`}>
        <a
          href="#top"
          className="brand"
          aria-label="Zihan Editor — Home"
          onClick={(e) => smoothScroll(e, '#top')}
        >
          <span className="brand-dot" aria-hidden="true" />
          ZIHAN
          <span className="brand-sub" aria-hidden="true">EDITOR</span>
        </a>

        <ul className="nav-links" role="list">
          {SECTIONS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                data-section={id}
                className={active === id ? 'active' : ''}
                onClick={(e) => smoothScroll(e, `#${id}`)}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="nav-cta"
          aria-label="Start a project with Zihan"
          onClick={(e) => smoothScroll(e, '#contact')}
        >
          Start Project
          <svg className="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M3 13L13 3M13 3H6M13 3V10" />
          </svg>
        </a>
      </div>
    </nav>
  );
}
