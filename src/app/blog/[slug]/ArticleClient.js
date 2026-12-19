'use client';

import CareerPromptModal from '@/components/CareerPromptModal';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import AdBanner from '@/components/AdBanner';
import ArticleTags from '@/components/ArticleTags';
import BackLink from '@/components/BackLink';
import ArticleFaqSection from '@/components/ArticleFaqSection';
import CommentSection from '@/components/CommentSection';
import EngagementBar from '@/components/EngagementBar';
import PostInteractions from '@/components/PostInteractions';
import TrackedVideo from '@/components/TrackedVideo';
import { trackEvent } from '@/lib/analytics';
import { formatDate, readTimeLabel } from '@/lib/format';
import { bodyImage, heroImage } from '@/lib/image';
import { comments, site } from '@/lib/site';

const DAY = 24 * 60 * 60 * 1000;

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');
}

function Caption({ caption, credit }) {
  if (!caption && !credit) return null;
  return (
    <figcaption className="mt-2 px-1 text-sm leading-relaxed text-muted">
      {caption}
      {caption && credit ? ' ' : null}
      {credit ? <span className="opacity-80">{credit}</span> : null}
    </figcaption>
  );
}

export default function ArticleClient({ post, toc = [], related = [], url, children }) {
  const hero = post.coverImage?.url ? heroImage(post.coverImage.url) : null;
  const closing = post.closingImage?.url ? bodyImage(post.closingImage.url) : null;
  const showUpdated =
    post.updatedAt && Date.parse(post.updatedAt) - Date.parse(post.publishedAt) > DAY;

  const bodyRef = useRef(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [subEmail, setSubEmail] = useState('');
  const [subDone, setSubDone] = useState(false);

  // Inject one-click "Copy" button onto every <pre> code block
  useEffect(() => {
    const root = bodyRef.current;
    if (!root) return;
    const blocks = root.querySelectorAll('pre');
    blocks.forEach((pre) => {
      if (pre.dataset.copyAttached) return;
      pre.dataset.copyAttached = 'true';
      pre.style.position = 'relative';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = 'Copy';
      btn.setAttribute('aria-label', 'Copy code');
      btn.style.cssText =
        'position:absolute;top:0.6rem;right:0.6rem;padding:0.25rem 0.6rem;font-size:0.75rem;border-radius:0.375rem;border:1px solid color-mix(in srgb, var(--muted) 30%, transparent);background:var(--bg);color:var(--fg);cursor:pointer;';
      btn.onclick = async () => {
        const code = pre.querySelector('code')?.innerText || pre.innerText || '';
        try {
          await navigator.clipboard.writeText(code);
          btn.textContent = 'Copied!';
          setTimeout(() => {
            btn.textContent = 'Copy';
          }, 1800);
        } catch {}
      };
      pre.appendChild(btn);
    });
  }, [children]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(url || window.location.href);
      setCopiedLink(true);
      trackEvent('article_share_copy', { post_slug: post.slug });
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {}
  };

  const handleArticleClick = (event) => {
    const target = event.target;
    const link = target instanceof Element ? target.closest('a') : null;
    if (!link || !event.currentTarget.contains(link)) return;

    let outbound = false;
    try {
      outbound = new URL(link.href, window.location.href).origin !== window.location.origin;
    } catch {
      outbound = false;
    }

    trackEvent('article_link_clicked', {
      link_url: link.href.slice(0, 100),
      link_text: (link.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 100),
      link_type: outbound ? 'outbound' : 'internal',
      post_slug: post.slug,
    });
  };

  const handleInlineSubscribe = (e) => {
    e.preventDefault();
    if (!subEmail.trim()) return;
    trackEvent('newsletter_subscribe', { source: 'article_footer', post_slug: post.slug });
    setSubDone(true);
    setSubEmail('');
  };

  return (
    <main id="main" className="mx-auto w-full max-w-[700px] px-5 pb-14 pt-6">
      <nav aria-label="Article navigation" className="flex flex-wrap items-center justify-between gap-4">
        <BackLink className="inline-flex min-h-[44px] items-center text-sm font-medium text-accent hover:underline">
          ← All posts
        </BackLink>
        <div className="flex items-center gap-3">
          {comments.enabled ? (
            <a
              href="#comments"
              onClick={() => trackEvent('jump_to_comments_clicked', { post_slug: post.slug })}
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-muted hover:text-accent"
            >
              Comments ↓
            </a>
          ) : null}
          <button
            type="button"
            onClick={handleCopyUrl}
            style={{ borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)' }}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium text-fg transition hover:border-accent hover:text-accent"
          >
            {copiedLink ? 'Copied link ✓' : 'Share'}
          </button>
        </div>
      </nav>

      <article id="article-root" onClick={handleArticleClick} className="mt-6">
        <header>
          <div className="flex flex-wrap items-center gap-2.5 text-sm">
            {post.category ? (
              <span className="surface-tint rounded-lg px-2.5 py-1 text-xs font-semibold text-accent">
                {post.category}
              </span>
            ) : null}
            {post.kicker ? (
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                {post.kicker}
              </span>
            ) : null}
          </div>

          <h1 className="mt-4 font-heading text-3xl font-bold leading-[1.15] tracking-tight text-fg sm:text-[2.65rem]">
            {post.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-muted sm:text-xl">
            {post.excerpt}
          </p>

          <div
            style={{ borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)' }}
            className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y py-3.5 text-sm text-muted"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-xs font-bold text-white">
                {initials(post.author || site.name)}
              </span>
              <div>
                <p className="font-semibold text-fg">{post.author || site.name}</p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  {showUpdated ? <span>· Updated {formatDate(post.updatedAt)}</span> : null}
                  <span>· {readTimeLabel(post.estimatedReadTime)}</span>
                </div>
              </div>
            </div>
          </div>
        </header>
        {post.videoUrl ? (
          <figure className="mt-8">
            <TrackedVideo
              src={post.videoUrl}
              poster={hero ? hero.src : undefined}
              title={post.title}
              slug={post.slug}
            />
            <Caption caption={post.videoCaption} />
          </figure>
        ) : hero ? (
          <figure className="mt-8">
            <img
              src={hero.src}
              srcSet={hero.srcSet}
              sizes="(min-width: 740px) 700px, 100vw"
              width={1280}
              height={720}
              alt={post.coverImage.alt}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="aspect-video w-full rounded-xl object-cover"
            />
            <Caption caption={post.coverImage.caption} credit={post.coverImage.credit} />
          </figure>
        ) : null}

        {post.keyPoints?.length ? (
          <aside aria-label="Key points" className="surface-card mt-8 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-accent">Key Takeaways</h2>
            <ul className="mt-3 space-y-2.5">
              {post.keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-base leading-relaxed text-fg">
                  <span aria-hidden="true" className="mt-1 font-bold text-accent">•</span>
                  {point}
                </li>
              ))}
            </ul>
          </aside>
        ) : null}

        {toc.length ? (
          <nav aria-label="In this article" className="mt-6">
            <details className="surface-card group rounded-2xl">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between px-5 text-sm font-semibold text-fg">
                In this article ({toc.length})
                <span aria-hidden="true" className="text-muted transition-transform group-open:rotate-180">▾</span>
              </summary>
              <ol className="space-y-1 px-5 pb-4">
                {toc.map((item, index) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="inline-flex min-h-[44px] items-center gap-3 text-[0.95rem] text-fg/85 hover:text-accent"
                    >
                      <span className="font-mono text-xs font-bold text-accent">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {item.text}
                    </a>
                  </li>
                ))}
              </ol>
            </details>
          </nav>
        ) : null}

        <AdBanner position="top" />

        <div ref={bodyRef} className="article-body mt-8">
          {children}
        </div>

        <AdBanner position="middle" />

        {closing ? (
          <figure className="mt-12">
            <img
              src={closing.src}
              srcSet={closing.srcSet}
              sizes="(min-width: 740px) 700px, 100vw"
              width={post.closingImage.width || 1600}
              height={post.closingImage.height || 900}
              alt={post.closingImage.alt || ''}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-xl"
            />
            <Caption caption={post.closingImage.caption} credit={post.closingImage.credit} />
          </figure>
        ) : null}

        <ArticleTags tags={post.tags} />
        <PostInteractions slug={post.slug} title={post.title} url={url} />

        <aside aria-label="About the author" className="surface-card mt-10 flex items-start gap-4 rounded-2xl p-5 sm:p-6">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-white">
            {initials(post.author || site.name)}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Written by</p>
            <h2 className="mt-0.5 font-heading text-lg font-bold text-fg">
              {post.author || `${site.name} Editorial`}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Publishing clear, practical essays and guides you can read in five minutes and use the same day.
            </p>
          </div>
        </aside>

        <section aria-labelledby="article-subscribe-title" className="surface-tint mt-8 rounded-2xl p-6 sm:p-8">
          {subDone ? (
            <div>
              <p className="font-heading text-lg font-bold text-fg">You&apos;re subscribed ✓</p>
              <p className="mt-1 text-sm text-muted">
                Thanks for reading {site.name}. New five-minute dispatches will arrive straight to your inbox.
              </p>
            </div>
          ) : (
            <>
              <p className="text-xs font-bold uppercase tracking-wider text-accent">Stay Updated</p>
              <h2 id="article-subscribe-title" className="mt-1 font-heading text-xl font-bold text-fg sm:text-2xl">
                Enjoyed this piece? Get the next one by email.
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                One practical essay a week. Zero spam, no pop-ups, unsubscribe anytime.
              </p>
              <form onSubmit={handleInlineSubscribe} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <label htmlFor="article-subscribe-email" className="sr-only">Email address</label>
                <input
                  id="article-subscribe-email"
                  type="email"
                  required
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  placeholder="you@example.com"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)',
                  }}
                  className="min-h-[44px] flex-1 rounded-lg border px-3.5 text-base text-fg placeholder:text-muted focus:border-accent focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[44px] rounded-lg bg-accent px-5 text-sm font-medium text-white transition hover:opacity-90"
                >
                  Subscribe
                </button>
              </form>
            </>
          )}
        </section>

        {related.length > 0 ? (
          <section aria-labelledby="related-posts-title" className="mt-12">
            <h2 id="related-posts-title" className="font-heading text-xl font-bold text-fg">
              Keep Reading
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="surface-card group flex flex-col justify-between rounded-2xl p-5 transition hover:border-accent"
                >
                  <div>
                    <p className="text-xs font-semibold text-accent">{item.category}</p>
                    <h3 className="mt-1.5 font-heading text-base font-bold text-fg group-hover:text-accent">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs text-muted">{readTimeLabel(item.estimatedReadTime)}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
        <CareerPromptModal />
    </article>

      <AdBanner position="bottom" />
      <CommentSection slug={post.slug} title={post.title} />
    </main>
  );
}
