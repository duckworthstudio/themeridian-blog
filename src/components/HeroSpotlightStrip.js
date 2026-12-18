'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { getYouTubeId } from '@/components/TrackedVideo';
import { cardImage } from '@/lib/image';

const FALLBACK_IMG = 'https://pixabay.com' + '/photo/2016/02/16/21/07/books-1204029_1280.jpg';

export default function HeroSpotlightStrip({ items = [] }) {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (items.length <= 3 || paused) return;
    const el = trackRef.current;
    if (!el) return;

    const interval = setInterval(() => {
      const firstCard = el.firstElementChild;
      if (!firstCard) return;
      const step = firstCard.offsetWidth + 12; // card width + gap-3 (12px)
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;

      if (atEnd) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: step, behavior: 'smooth' });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [items.length, paused]);

  if (items.length === 0) return null;

  return (
    <div
      style={{ borderColor: 'color-mix(in srgb, var(--muted) 22%, transparent)' }}
      className="mt-4 hidden border-t pt-4 lg:block"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mb-2.5 flex items-center justify-between">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-accent">
          Watch &amp; Highlights
        </span>
        <span className="text-[11px] text-muted">Auto-updating</span>
      </div>

      <div
        ref={trackRef}
        className="flex flex-nowrap gap-3 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => {
          const isVideo = item.kind === 'video';
          const href = isVideo ? `/watch/${item.slug}` : `/blog/${item.slug}`;
          const ytId = isVideo ? getYouTubeId(item.videoUrl) : null;
          const ytThumb = ytId ? 'https://ytimg.com' + '/vi/' + ytId + '/mqdefault.jpg' : null;
          const thumbSrc = item.coverImage?.url
            ? cardImage(item.coverImage.url).src
            : ytThumb || FALLBACK_IMG;

          return (
            <article
              key={`${item.kind}-${item.slug}`}
              className="surface-card group relative w-[calc((100%-1.5rem)/3)] shrink-0 overflow-hidden rounded-xl transition hover:border-accent"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#15191F]">
                <img
                  src={thumbSrc}
                  width={320}
                  height={200}
                  alt={item.title || ''}
                  loading="lazy"
                  onError={(e) => {
                    if (e.currentTarget.src !== FALLBACK_IMG) e.currentTarget.src = FALLBACK_IMG;
                  }}
                  className="h-full w-full object-cover transition duration-300 group-hover:brightness-[0.82]"
                />
                {isVideo ? (
                  <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-1 rounded bg-[#C65D43] px-1.5 py-0.5 text-[10px] font-bold text-white shadow">
                    ▶ Watch
                  </span>
                ) : null}
              </div>

              <div className="p-2.5">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-accent">
                  {item.category || (isVideo ? 'Video' : 'Story')}
                </span>
                <h3 className="mt-0.5 line-clamp-2 font-heading text-xs font-bold leading-snug text-fg group-hover:underline decoration-accent decoration-2 underline-offset-2">
                  <Link href={href} className="after:absolute after:inset-0 after:content-['']">
                    {item.title}
                  </Link>
                </h3>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
