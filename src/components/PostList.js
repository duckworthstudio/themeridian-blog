'use client';

import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import SlowLink from '@/components/SlowLink';
import { trackEvent } from '@/lib/analytics';
import { formatDate, readTimeLabel } from '@/lib/format';
import { cardImage } from '@/lib/image';
import { FILTER_KEY, peekHistoryArrival } from '@/lib/scrollMemory';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// The whole card is clickable: the title link stretches (via ::after) to cover the card,
// so one real link serves mouse, touch and keyboard users.
function PostCard({ post, eager }) {
  const href = `/blog/${post.slug}`;
  const img = post.coverImage?.url ? cardImage(post.coverImage.url) : null;

  return (
    <article className="group relative flex h-full cursor-pointer flex-col rounded-md has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-8 has-[:focus-visible]:outline-accent">
      <div className="overflow-hidden rounded-md bg-wash">
        {img ? (
          <img
            src={img.src}
            srcSet={img.srcSet}
            sizes={img.sizes}
            width={640}
            height={360}
            alt=""
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div className="aspect-video w-full" />
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
        {post.category ? (
          <span className="rounded-full bg-wash px-2.5 py-0.5 font-medium text-accent">{post.category}</span>
        ) : null}
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        <span>{readTimeLabel(post.estimatedReadTime)}</span>
      </div>

      <h2 className="mt-2 font-serif text-[1.4rem] font-bold leading-snug tracking-tight">
        <SlowLink
          href={href}
          className="underline-offset-4 after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-hover:underline group-hover:decoration-accent"
        >
          {post.title}
        </SlowLink>
      </h2>

      <p className="mt-2 line-clamp-3 font-serif text-base leading-relaxed text-muted">{post.excerpt}</p>

      <span
        aria-hidden="true"
        className="mt-auto inline-flex min-h-[44px] items-center pt-2 font-medium text-accent group-hover:underline"
      >
        Read more&nbsp;
        <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
          →
        </span>
      </span>
    </article>
  );
}

export default function PostList({ posts }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => {
    const unique = new Set(posts.map((p) => p.category).filter(Boolean));
    return ['All', ...Array.from(unique).sort((a, b) => a.localeCompare(b))];
  }, [posts]);

  // Coming back with the Back button: bring the filter and search back too, so the list matches.
  useIsoLayoutEffect(() => {
    if (!peekHistoryArrival()) return;
    try {
      const saved = JSON.parse(window.sessionStorage.getItem(FILTER_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        if (typeof saved.category === 'string' && categories.includes(saved.category)) setCategory(saved.category);
        if (typeof saved.query === 'string') setQuery(saved.query);
      }
    } catch {
      // Ignore unreadable saved filters.
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(FILTER_KEY, JSON.stringify({ category, query }));
    } catch {
      // Ignore storage problems.
    }
  }, [category, query]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (category !== 'All' && post.category !== category) return false;
      if (!q) return true;
      return [post.title, post.excerpt, post.category].some((field) => field && field.toLowerCase().includes(q));
    });
  }, [posts, category, query]);

  const selectCategory = (next) => {
    setCategory(next);
    trackEvent('filter_category', { category: next });
  };

  const clearFilters = () => {
    setCategory('All');
    setQuery('');
  };

  if (posts.length === 0) {
    return (
      <p className="py-16 font-serif text-lg text-muted">
        No posts have been published yet. Publish one in the Studio and rebuild the site.
      </p>
    );
  }

  return (
    <section aria-label="Posts" className="pb-8">
      <div className="flex flex-col gap-4 border-b border-rule pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {categories.map((name) => {
            const active = name === category;
            return (
              <button
                key={name}
                type="button"
                onClick={() => selectCategory(name)}
                aria-pressed={active}
                className={`min-h-[44px] rounded-full border px-4 text-sm font-medium transition-colors ${
                  active
                    ? 'border-accent bg-accent text-white'
                    : 'border-rule bg-bg text-ink hover:border-accent hover:text-accent'
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>

        <div className="w-full sm:w-64">
          <label htmlFor="post-search" className="sr-only">
            Search posts
          </label>
          <input
            id="post-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts"
            autoComplete="off"
            enterKeyHint="search"
            className="min-h-[44px] w-full rounded-md border border-rule bg-bg px-3 text-base placeholder:text-muted focus:border-accent"
          />
        </div>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {visible.length} {visible.length === 1 ? 'post' : 'posts'} shown
      </p>

      {visible.length > 0 ? (
        <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((post, index) => (
            <li key={post._id} className="min-w-0">
              <PostCard post={post} eager={index === 0} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="py-16">
          <p className="font-serif text-lg text-muted">No posts match your search.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-2 inline-flex min-h-[44px] items-center font-medium text-accent hover:underline"
          >
            Show all posts
          </button>
        </div>
      )}
    </section>
  );
}