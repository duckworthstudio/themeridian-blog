'use client';

import { useEffect, useRef } from 'react';

/** A thin bar under the header that fills as you read the article. */
export default function ReadingProgress({ targetId }) {
  const bar = useRef(null);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = target.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight * 0.6);
      const done = Math.min(1, Math.max(0, (56 - rect.top) / total));
      if (bar.current) bar.current.style.transform = `scaleX(${done})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [targetId]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-14 z-30 h-1">
      <div ref={bar} className="h-full w-full origin-left bg-accent" style={{ transform: 'scaleX(0)' }} />
    </div>
  );
}