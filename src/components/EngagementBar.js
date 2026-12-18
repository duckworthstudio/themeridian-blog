'use client';

import { useEffect, useState } from 'react';
import { trackEvent } from '@/lib/analytics';

const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

export default function EngagementBar({
  targetId,
  slug,
  title,
  sharePath,
  initialLikes = 0,
  initialLoves = 0,
  initialDislikes = 0,
  initialShares = 0,
}) {
  const [liked, setLiked] = useState(false);
  const [loved, setLoved] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [likes, setLikes] = useState(Number(initialLikes) || 0);
  const [loves, setLoves] = useState(Number(initialLoves) || 0);
  const [dislikes, setDislikes] = useState(Number(initialDislikes) || 0);
  const [shares, setShares] = useState(Number(initialShares) || 0);
  const [copied, setCopied] = useState(false);

  const storageKey = `meridian_react_${slug}`;

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(storageKey) || '{}');
      setLiked(Boolean(saved.liked));
      setLoved(Boolean(saved.loved));
      setDisliked(Boolean(saved.disliked));
    } catch {}

    if (!targetId || !/^[a-z0-9-]+$/.test(PROJECT_ID)) return;
    const query = encodeURIComponent(
      `*[_id == "${targetId}"][0]{ "likes": coalesce(likes, 0), "loves": coalesce(loves, 0), "dislikes": coalesce(dislikes, 0), "shares": coalesce(shares, 0) }`
    );
    fetch(`https://${PROJECT_ID}.apicdn.sanity.io/v2025-01-01/data/query/${DATASET}?query=${query}`)
      .then((r) => r.json())
      .then((d) => {
        if (d?.result) {
          setLikes(Number(d.result.likes) || 0);
          setLoves(Number(d.result.loves) || 0);
          setDislikes(Number(d.result.dislikes) || 0);
          setShares(Number(d.result.shares) || 0);
        }
      })
      .catch(() => {});
  }, [targetId, storageKey]);

  const sendReaction = (field, delta) => {
    if (!targetId) return;
    fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'reaction', targetId, title, field, delta }),
    }).catch(() => {});
  };

  const persist = (nextLiked, nextLoved, nextDisliked) => {
    try {
      window.localStorage.setItem(
        storageKey,
        JSON.stringify({ liked: nextLiked, loved: nextLoved, disliked: nextDisliked })
      );
    } catch {}
  };

  const toggleLike = () => {
    const next = !liked;
    const delta = next ? 1 : -1;
    setLiked(next);
    setLikes((c) => Math.max(0, c + delta));
    sendReaction('likes', delta);
    let nextDisliked = disliked;
    if (next && disliked) {
      nextDisliked = false;
      setDisliked(false);
      setDislikes((c) => Math.max(0, c - 1));
      sendReaction('dislikes', -1);
    }
    trackEvent('content_like', { slug, active: next });
    persist(next, loved, nextDisliked);
  };

  const toggleDislike = () => {
    const next = !disliked;
    const delta = next ? 1 : -1;
    setDisliked(next);
    setDislikes((c) => Math.max(0, c + delta));
    sendReaction('dislikes', delta);
    let nextLiked = liked;
    if (next && liked) {
      nextLiked = false;
      setLiked(false);
      setLikes((c) => Math.max(0, c - 1));
      sendReaction('likes', -1);
    }
    trackEvent('content_dislike', { slug, active: next });
    persist(nextLiked, loved, next);
  };

  const toggleLove = () => {
    const next = !loved;
    const delta = next ? 1 : -1;
    setLoved(next);
    setLoves((c) => Math.max(0, c + delta));
    sendReaction('loves', delta);
    trackEvent('content_love', { slug, active: next });
    persist(liked, next, disliked);
  };

  const handleShare = async () => {
    const fullUrl = `${window.location.origin}${sharePath}`;
    setShares((c) => c + 1);
    sendReaction('shares', 1);
    trackEvent('content_share', { slug });
    try {
      if (navigator.share) {
        await navigator.share({ title, url: fullUrl });
        return;
      }
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={toggleLike}
        aria-pressed={liked}
        style={{
          borderColor: liked ? 'var(--accent)' : 'color-mix(in srgb, var(--muted) 25%, transparent)',
          backgroundColor: liked ? 'color-mix(in srgb, var(--accent) 12%, var(--bg))' : 'var(--bg)',
        }}
        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold text-fg transition hover:border-accent"
      >
        <span>{liked ? '👍' : '👍🏻'}</span>
        <span>Like</span>
        <span className="text-muted">({likes})</span>
      </button>

      <button
        type="button"
        onClick={toggleLove}
        aria-pressed={loved}
        style={{
          borderColor: loved ? 'var(--accent)' : 'color-mix(in srgb, var(--muted) 25%, transparent)',
          backgroundColor: loved ? 'color-mix(in srgb, var(--accent) 12%, var(--bg))' : 'var(--bg)',
        }}
        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold text-fg transition hover:border-accent"
      >
        <span>{loved ? '❤️' : '🤍'}</span>
        <span>Love</span>
        <span className="text-muted">({loves})</span>
      </button>

      <button
        type="button"
        onClick={toggleDislike}
        aria-pressed={disliked}
        style={{
          borderColor: disliked ? 'var(--accent)' : 'color-mix(in srgb, var(--muted) 25%, transparent)',
          backgroundColor: disliked ? 'color-mix(in srgb, var(--accent) 12%, var(--bg))' : 'var(--bg)',
        }}
        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold text-fg transition hover:border-accent"
      >
        <span>{disliked ? '👎' : '👎🏻'}</span>
        <span>Dislike</span>
        <span className="text-muted">({dislikes})</span>
      </button>

      <button
        type="button"
        onClick={handleShare}
        style={{ borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)' }}
        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border bg-bg px-3.5 text-xs font-semibold text-fg transition hover:border-accent hover:text-accent"
      >
        <span>↗</span>
        <span>{copied ? 'Link Copied ✓' : `Share (${shares})`}</span>
      </button>
    </div>
  );
}
