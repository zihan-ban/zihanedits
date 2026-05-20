'use client';

import { useEffect, useRef } from 'react';

export default function Background() {
  const glow1Ref = useRef<HTMLDivElement>(null);
  const glow2Ref = useRef<HTMLDivElement>(null);
  const glow3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      const factor = y * 0.04;
      if (glow1Ref.current) glow1Ref.current.style.transform = `translateY(${factor * 0.4}px)`;
      if (glow2Ref.current) glow2Ref.current.style.transform = `translateY(${factor * -0.6}px)`;
      if (glow3Ref.current) glow3Ref.current.style.transform = `translateY(${factor * 0.25}px)`;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="bg-layer" aria-hidden="true">
        <div className="bg-glow bg-glow-1" ref={glow1Ref} />
        <div className="bg-glow bg-glow-2" ref={glow2Ref} />
        <div className="bg-glow bg-glow-3" ref={glow3Ref} />
      </div>
      <div className="bg-grain" aria-hidden="true" />
    </>
  );
}
