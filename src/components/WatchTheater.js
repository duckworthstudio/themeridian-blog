'use client';

import { fetchSanityLive, LIVE_VIDEOS_QUERY, readCache, subscribeToSanityChanges, writeCache } from '@/lib/liveSanity';

import CommentSection from '@/components/CommentSection';
import EngagementBar from '@/components/EngagementBar';

import { useEffect, useRef, useState } from 'react';
import AdBanner from '@/components/AdBanner';
import Link from 'next/link';
import TrackedVideo, { getYouTubeId } from '@/components/TrackedVideo';
import { trackEvent } from '@/lib/analytics';
import { cardImage, heroImage } from '@/lib/image';
import { site } from '@/lib/site';

function timeAgo(isoDate) {
  if (!isoDate) return '';
  const diffSec = Math.max(1, Math.floor((Date.now() - new Date(isoDate).getTime()) / 1000));
  if (diffSec < 60) return 'Just now';
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins} min${mins === 1 ? '' : 's'} ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hour${hrs === 1 ? '' : 's'} ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`;
  const weeks = Math.floor(days / 7);
  if (weeks < 5) return `${weeks} week${weeks === 1 ? '' : 's'} ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months === 1 ? '' : 's'} ago`;
  const years = Math.floor(days / 365);
  return `${years} year${years === 1 ? '' : 's'} ago`;
}

function detectSource(rawUrl) {
  if (!rawUrl) return null;
  try {
    const host = new URL(rawUrl).hostname.replace(/^www\./, '').toLowerCase();
    if (host.includes('youtube') || host === 'youtu.be') return 'YouTube';
    if (host.includes('vimeo')) return 'Vimeo';
    if (host.includes('facebook') || host.includes('fb.watch')) return 'Facebook';
    if (host.includes('tiktok')) return 'TikTok';
    if (host.includes('instagram')) return 'Instagram';
    if (host.includes('x.com') || host.includes('twitter')) return 'X (Twitter)';
    return `${site.name} Original`;
  } catch {
    return null;
  }
}

export default function WatchTheater({ current, queue: initialQueue = [] }) {
  const [queue, setQueue] = useState(initialQueue);

  useEffect(() => {
    const cached = readCache("meridian_cache_videos");
    if (Array.isArray(cached) && cached.length > 0) {
      setQueue(cached.filter((v) => v.slug !== current.slug));
    }
    const syncVideos = async () => {
      const fresh = await fetchSanityLive(LIVE_VIDEOS_QUERY);
      if (Array.isArray(fresh) && fresh.length > 0) {
        writeCache("meridian_cache_videos", fresh);
        setQueue(fresh.filter((v) => v.slug !== current.slug));
      }
    };
    syncVideos();
    return subscribeToSanityChanges("*[_type in ['video', 'post']]", syncVideos);
  }, [current.slug]);
  const [liked, setLiked] = useState(false);
  const [loved, setLoved] = useState(false);
  const [likeCount, setLikeCount] = useState(24);
  const [loveCount, setLoveCount] = useState(11);
  const [copied, setCopied] = useState(false);
  const [descOpen, setDescOpen] = useState(true);
  const [switching, setSwitching] = useState(false);
  const [visibleQueueCount, setVisibleQueueCount] = useState(4);
  const queueSentinelRef = useRef(null);
  useEffect(() => {
    setSwitching(false);
    setVisibleQueueCount(4);
  }, [current.slug]);

  const hasMoreQueue = visibleQueueCount < queue.length;
  const visibleQueue = queue.slice(0, visibleQueueCount);

  useEffect(() => {
    if (!hasMoreQueue) return;
    const el = queueSentinelRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setTimeout(() => {
            setVisibleQueueCount((prev) => Math.min(queue.length, prev + 4));
          }, 350);
        }
      },
      { rootMargin: "200px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [hasMoreQueue, queue.length]);

  const storageKey = `meridian_watch_react_${current.slug}`;

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(storageKey) || '{}');
      setLiked(Boolean(saved.liked));
      setLoved(Boolean(saved.loved));
      setLikeCount(24 + (saved.liked ? 1 : 0));
      setLoveCount(11 + (saved.loved ? 1 : 0));
    } catch {
      setLiked(false);
      setLoved(false);
      setLikeCount(24);
      setLoveCount(11);
    }
  }, [storageKey]);

  const toggleLike = () => {
    const next = !liked;
    setLiked(next);
    setLikeCount(24 + (next ? 1 : 0));
    trackEvent('watch_like', { slug: current.slug, active: next });
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ liked: next, loved }));
    } catch {}
  };

  const toggleLove = () => {
    const next = !loved;
    setLoved(next);
    setLoveCount(11 + (next ? 1 : 0));
    trackEvent('watch_love', { slug: current.slug, active: next });
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ liked, loved: next }));
    } catch {}
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/watch/${current.slug}`;
    trackEvent('watch_share', { slug: current.slug });
    try {
      if (navigator.share) {
        await navigator.share({ title: current.title, text: current.excerpt, url: shareUrl });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  const sourceLabel = current.sourceName || detectSource(current.videoUrl);
  const postedAgo = timeAgo(current.publishedAt);
  const posterName = current.author || `${site.name} Desk`;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px]">
        {/* Left Column: Video Player + YouTube-Style Info Bar + Description */}
        <div className="min-w-0">
          <TrackedVideo
            src={current.videoUrl}
            poster={current.coverImage?.url ? heroImage(current.coverImage.url).src : undefined}
            title={current.title}
            slug={current.slug}
            switching={switching}
          />

          <h1 className="mt-4 font-heading text-xl font-extrabold leading-snug text-fg sm:text-2xl">
            {current.title}
          </h1>

          {/* Channel / Poster Info & Like / Love / Share Action Pill Bar */}
          <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="surface-tint grid h-10 w-10 shrink-0 place-items-center rounded-full font-heading text-sm font-bold text-accent">
                {posterName.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-bold text-fg">{posterName}</p>
                <div className="flex flex-wrap items-center gap-x-1.5 text-xs text-muted">
                  {postedAgo ? <span>{postedAgo}</span> : null}
                  {sourceLabel ? (
                    <>
                      <span>·</span>
                      <span className="font-medium text-accent">Source: {sourceLabel}</span>
                    </>
                  ) : null}
                </div>
              </div>
            </div>

            <EngagementBar
              targetId={current._id}
              slug={current.slug}
              title={current.title}
              sharePath={`/watch/${current.slug}`}
              initialLikes={current.likes}
              initialLoves={current.loves}
              initialDislikes={current.dislikes}
              initialShares={current.shares}
            />
          </div>
          {/* Expandable YouTube-Style Description Box */}
          <div className="surface-card mt-4 rounded-2xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-fg">
              <div className="flex flex-wrap items-center gap-2">
                {current.category ? (
                  <span className="rounded bg-accent px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                    {current.category}
                  </span>
                ) : null}
                {postedAgo ? <span>Posted {postedAgo}</span> : null}
                {sourceLabel ? <span>· Via {sourceLabel}</span> : null}
              </div>
              <button
                type="button"
                onClick={() => setDescOpen(!descOpen)}
                className="text-xs font-bold text-accent hover:underline"
              >
                {descOpen ? 'Show less' : 'Show more'}
              </button>
            </div>

            <p className={`mt-2.5 text-sm leading-relaxed text-fg/90 ${descOpen ? '' : 'line-clamp-2'}`}>
              {current.excerpt}
            </p>

            {descOpen && current.videoCaption ? (
              <p className="mt-2 text-xs italic text-muted">{current.videoCaption}</p>
            ) : null}

            {current._type === 'post' ? (
              <div className="mt-4">
                <Link
                  href={`/blog/${current.slug}`}
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-accent hover:underline"
                >
                  Read Full Companion Article →
                </Link>
              </div>
            ) : null}
          </div>

          <AdBanner position="middle" />

          <CommentSection targetId={current._id} heading="Video Comments" />
        </div>

        {/* Right Column: Up Next Video Queue */}
        <aside aria-label="Up next videos" className="min-w-0">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-sm font-extrabold uppercase tracking-[0.16em] text-fg">
              Up Next
            </h2>
            <span className="text-xs text-muted">{queue.length} videos</span>
          </div>

          {queue.length === 0 ? (
            <p className="surface-card mt-3 rounded-xl p-4 text-xs text-muted">
              Publish more posts with a Video URL in Sanity Studio to fill the Up Next queue.
            </p>
          ) : (
            <div className="mt-3 space-y-3">
              {visibleQueue.map((item) => {
                const ytThumbId = getYouTubeId(item.videoUrl);
                const thumbSrc = item.coverImage?.url ? cardImage(item.coverImage.url).src : (ytThumbId ? "https://ytimg.com" + "/vi/" + ytThumbId + "/mqdefault.jpg" : "https://pixabay.com" + "/photo/2016/02/16/21/07/books-1204029_1280.jpg");
                const itemSource = detectSource(item.videoUrl);
                return (
                  <article
                    key={item.slug}
                    className="group relative flex gap-3 rounded-xl p-1.5 transition hover:bg-muted/10"
                  >
                    <div className="relative aspect-video w-40 shrink-0 overflow-hidden rounded-lg bg-black">
                      <img src={thumbSrc} width={320} height={180} alt="" loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover:brightness-[0.82]" />
                      <span className="absolute bottom-1.5 right-1.5 rounded bg-black/80 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        {item.duration || '▶ Watch'}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 font-heading text-sm font-bold leading-snug text-fg group-hover:text-fg group-hover:underline decoration-accent decoration-2 underline-offset-4">
                        <Link
                          href={`/watch/${item.slug}`}
                          onClick={() => setSwitching(true)}
                          className="after:absolute after:inset-0 after:content-['']"
                        >
                          {item.title}
                        </Link>
                      </h3>
                      <p className="mt-1 truncate text-xs text-muted">
                        {item.author || `${site.name} Desk`}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted">
                        {timeAgo(item.publishedAt)}
                        {(item.sourceName || itemSource) ? ` · ${item.sourceName || itemSource}` : ''}
                      </p>
                    </div>
                  </article>
                );
              })}

              {hasMoreQueue ? (
                <div ref={queueSentinelRef} role="status" aria-label="Loading more videos" className="space-y-3 pt-1">
                  {[0, 1].map((n) => (
                    <div key={n} aria-hidden="true" className="flex gap-3 p-1.5">
                      <div className="sk aspect-video w-36 shrink-0 rounded-lg sm:w-40" />
                      <div className="flex-1 space-y-2 py-1">
                        <div className="sk h-4 w-full" />
                        <div className="sk h-4 w-3/4" />
                        <div className="sk h-3 w-1/2" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
