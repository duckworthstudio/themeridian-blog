'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { trackEvent } from '@/lib/analytics';
import { readTimeLabel } from '@/lib/format';

export default function SearchModal({ open, onClose, posts = [] }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) {
      setQuery('');
      return undefined;
    }
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts.slice(0, 6);
    return posts
      .filter((p) =>
        [p.title, p.excerpt, p.category, ...(p.tags || [])].some(
          (f) => f && f.toLowerCase().includes(q)
        )
      )
      .slice(0, 8);
  }, [posts, query]);

  if (!open) return null;

  const go = (slug) => {
    trackEvent('navbar_search_select', { post_slug: slug, query: query.slice(0, 60) });
    onClose();
    router.push(`/blog/${slug}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search articles"
      style={{ backgroundColor: 'color-mix(in srgb, var(--fg) 45%, transparent)' }}
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 backdrop-blur-sm sm:pt-24"
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'var(--bg)',
          borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)',
        }}
        className="w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{ borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)' }}
          className="flex items-center gap-3 border-b px-4 py-3"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-muted">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search essays, guides, or topics..."
            className="w-full bg-transparent text-base text-fg placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            style={{ borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)' }}
            className="rounded-md border px-2 py-1 font-mono text-xs font-medium text-muted hover:text-fg"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          <p className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
            {query.trim() ? `Results (${results.length})` : 'Recent & Popular'}
          </p>
          {results.length > 0 ? (
            <ul className="space-y-1">
              {results.map((post) => (
                <li key={post.slug}>
                  <button
                    type="button"
                    onClick={() => go(post.slug)}
                    className="flex min-h-[48px] w-full flex-col rounded-xl px-3 py-2.5 text-left transition hover:bg-muted/10"
                  >
                    <div className="flex items-center gap-2 text-xs text-muted">
                      {post.category ? (
                        <span className="font-semibold text-accent">{post.category}</span>
                      ) : null}
                      <span>·</span>
                      <span>{readTimeLabel(post.estimatedReadTime)}</span>
                    </div>
                    <span className="mt-0.5 font-heading text-base font-bold text-fg">
                      {post.title}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3 py-8 text-center text-sm text-muted">
              No matching articles found for &ldquo;{query}&rdquo;.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
