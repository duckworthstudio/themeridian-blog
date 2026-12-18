'use client';

import { useEffect, useRef, useState } from 'react';
import AdBanner from '@/components/AdBanner';
import SlowLink from '@/components/SlowLink';
import { formatCommentCount, formatDate } from '@/lib/format';
import { cardImage, heroImage } from '@/lib/image';
import { site } from '@/lib/site';

const BATCH_SIZE = 13; // 3 full rows of 3 cards each (2+1+1, 1+1+2, 2+1+1)

function BentoSkeletonRow() {
  return (
    <div aria-hidden="true" className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[0, 1, 2, 3].map((n) => (
        <div key={n} className="surface-card rounded-2xl p-3">
          <div className="sk aspect-[16/10] w-full rounded-xl" />
          <div className="sk mt-3 h-3 w-20" />
          <div className="sk mt-2 h-5 w-full" />
          <div className="sk mt-1.5 h-5 w-3/4" />
        </div>
      ))}
    </div>
  );
}

function isWideFeature(index) {
  // First 3 rows (indices 0..8) use alternating Bento layout:
  // Row 1: idx 0 wide (2+1+1) | Row 2: idx 5 wide (1+1+2) | Row 3: idx 6 wide (2+1+1)
  // Row 4+ (idx >= 9): uniform 4-column thumbnail cards (1+1+1+1)
  if (index >= 9) return false;
  return index === 0 || index === 5 || index === 6;
}

export default function BentoMagazineFeed({ posts = [], jobs = [] }) {
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const sentinelRef = useRef(null);

  const hasMore = visibleCount < posts.length;
  const visiblePosts = posts.slice(0, visibleCount);

  useEffect(() => {
    if (!hasMore) return;
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setTimeout(() => {
            setVisibleCount((prev) => Math.min(posts.length, prev + BATCH_SIZE));
          }, 380);
        }
      },
      { rootMargin: '220px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, posts.length]);

  if (posts.length === 0) return null;

  return (
    <section
      aria-label="Magazine feed"
      style={{ borderColor: 'color-mix(in srgb, var(--muted) 22%, transparent)' }}
      className="mx-auto mt-10 w-full max-w-6xl border-t px-4 pt-8 sm:px-6"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-fg">
            Discover
          </span>
          <span className="text-muted">·</span>
          <SlowLink href="/category/technology" className="rounded-full bg-muted/10 px-3 py-1 text-xs font-semibold text-fg hover:bg-accent hover:text-white">
            Technology
          </SlowLink>
          <SlowLink href="/category/business" className="rounded-full bg-muted/10 px-3 py-1 text-xs font-semibold text-fg hover:bg-accent hover:text-white">
            Business
          </SlowLink>
          <SlowLink href="/category/fashion" className="rounded-full bg-muted/10 px-3 py-1 text-xs font-semibold text-fg hover:bg-accent hover:text-white">
            Fashion
          </SlowLink>
          <SlowLink href="/category/culture" className="rounded-full bg-muted/10 px-3 py-1 text-xs font-semibold text-fg hover:bg-accent hover:text-white">
            Culture
          </SlowLink>
        </div>
      </div>

      {/* Rows 1-3: Asymmetrical Bento Grid (indices 0..8) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visiblePosts.slice(0, 9).map((post, idx) => {
          const wide = isWideFeature(idx);
          const isEditorial = post.category === "Fashion" || post.category === "Culture";
          const likes = Number(post.likes) || 0;
          const dislikes = Number(post.dislikes) || 0;
          const commentsLabel = formatCommentCount(post.commentCount);

          if (idx === 4 && jobs.length > 0) {
            return (
              <div
                key="bento-jobs-widget"
                style={{
                  backgroundColor: "#15191F",
                  color: "#F7F7F5",
                  borderColor: "rgba(214, 181, 140, 0.35)",
                }}
                className="fx-fade flex h-[320px] flex-col justify-between overflow-hidden rounded-2xl border p-4 shadow-sm sm:h-auto sm:max-h-[340px]"
              >
                <div className="flex items-center justify-between border-b border-[#F7F7F5]/15 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#C65D43]" />
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#D6B58C]">
                      Open Jobs ({jobs.length})
                    </span>
                  </div>
                  <SlowLink href="/jobs" className="text-[11px] font-bold text-[#F7F7F5]/80 hover:text-[#D6B58C]">
                    All →
                  </SlowLink>
                </div>

                <div className="my-2.5 flex-1 space-y-2 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {jobs.map((job) => (
                    <SlowLink
                      key={job._id}
                      href="/jobs"
                      className="block rounded-xl border border-[#F7F7F5]/10 bg-[#F7F7F5]/[0.04] p-2.5 transition hover:border-[#D6B58C] hover:bg-[#F7F7F5]/[0.08]"
                    >
                      <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-[#D6B58C]">
                        <span>{job.category}</span>
                        <span className="text-[#F7F7F5]/65">{job.workMode}</span>
                      </div>
                      <p className="mt-0.5 line-clamp-1 font-heading text-xs font-bold text-[#F7F7F5]">
                        {job.title}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-[#F7F7F5]/70">
                        {job.company} · {job.location}
                      </p>
                    </SlowLink>
                  ))}
                </div>

                <SlowLink
                  href="/jobs"
                  className="inline-flex min-h-[36px] w-full items-center justify-center rounded-lg bg-[#C65D43] px-3 text-xs font-bold text-white transition hover:opacity-90"
                >
                  Explore All Jobs ↗
                </SlowLink>
              </div>
            );
          }

          if (wide) {
            const img = post.coverImage?.url ? heroImage(post.coverImage.url) : null;
            return (
              <article
                key={`${post.slug}-${idx}`}
                className="fx-fade group relative min-h-[260px] overflow-hidden rounded-2xl bg-[#15191F] shadow-sm sm:col-span-2 sm:min-h-[300px]"
              >
                {img ? (
                  <img
                    src={img.src}
                    srcSet={img.srcSet}
                    sizes="(min-width: 1024px) 580px, 100vw"
                    width={800}
                    height={500}
                    alt={post.coverImage?.alt || ""}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:brightness-[0.82]"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#15191F] to-[#2c333e]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#15191F]/95 via-[#15191F]/50 to-transparent transition duration-300 group-hover:from-black/95 group-hover:via-black/65" />
                <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#D6B58C]">
                    <span className="inline-block rounded bg-[#C65D43] px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                      {post.category || site.name}
                    </span>
                    <span className="text-[#F7F7F5]/85">{post.author || site.name}</span>
                    {post.publishedAt ? (
                      <span className="font-normal text-[#F7F7F5]/65">· {formatDate(post.publishedAt)}</span>
                    ) : null}
                  </div>
                  <h3 className={`mt-2 text-xl font-bold leading-snug text-[#F7F7F5] group-hover:text-white group-hover:underline decoration-[#D6B58C] decoration-2 underline-offset-4 sm:text-2xl ${isEditorial ? "font-editorial" : "font-heading"}`}>
                    <SlowLink href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
                      {post.title}
                    </SlowLink>
                  </h3>
                  <div className="mt-3 flex items-center gap-4 text-xs font-medium text-[#F7F7F5]/85">
                    <span>👍 {likes}</span>
                    <span>👎 {dislikes}</span>
                    <span>💬 {commentsLabel}</span>
                  </div>
                </div>
              </article>
            );
          }

          const img = post.coverImage?.url ? cardImage(post.coverImage.url) : null;
          return (
            <article
              key={`${post.slug}-${idx}`}
              className="fx-fade surface-card group relative flex flex-col overflow-hidden rounded-2xl transition hover:border-accent"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/10">
                {img ? (
                  <img
                    src={img.src}
                    srcSet={img.srcSet}
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                    width={480}
                    height={300}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:brightness-[0.82]"
                  />
                ) : (
                  <div className="h-full w-full bg-champagne/25" />
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-accent">
                    <span>{post.category || site.name}</span>
                    {post.publishedAt ? (
                      <span className="font-normal text-muted">· {formatDate(post.publishedAt)}</span>
                    ) : null}
                  </div>
                  <h3 className={`mt-1.5 line-clamp-3 text-[15px] font-bold leading-snug text-fg group-hover:text-fg group-hover:underline decoration-accent decoration-2 underline-offset-4 sm:text-base ${isEditorial ? "font-editorial" : "font-heading"}`}>
                    <SlowLink href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
                      {post.title}
                    </SlowLink>
                  </h3>
                </div>
                <div className="mt-4 flex items-center gap-4 pt-2 text-xs font-medium text-muted">
                  <span>👍 {likes}</span>
                  <span>👎 {dislikes}</span>
                  <span>💬 {commentsLabel}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Row 4+: Equal-width rows (1, 2, 3, or max 4 cards sharing full row width equally) */}
      {(() => {
        const extra = visiblePosts.slice(9);
        const rows = [];
        for (let i = 0; i < extra.length; i += 4) {
          rows.push(extra.slice(i, i + 4));
        }
        return rows.map((rowPosts, rIdx) => {
          const colsClass =
            rowPosts.length === 1
              ? "grid-cols-1"
              : rowPosts.length === 2
                ? "grid-cols-1 sm:grid-cols-2"
                : rowPosts.length === 3
                  ? "grid-cols-1 sm:grid-cols-3"
                  : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";
          return (
            <div key={`row-${rIdx}`} className={`mt-4 grid gap-4 ${colsClass}`}>
              {rowPosts.map((post, idx) => {
                const isEditorial = post.category === "Fashion" || post.category === "Culture";
                const likes = Number(post.likes) || 0;
                const dislikes = Number(post.dislikes) || 0;
                const commentsLabel = formatCommentCount(post.commentCount);
                const img = post.coverImage?.url ? cardImage(post.coverImage.url) : null;
                return (
                  <article
                    key={`${post.slug}-extra-${idx}`}
                    className="fx-fade surface-card group relative flex flex-col overflow-hidden rounded-2xl transition hover:border-accent"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/10">
                      {img ? (
                        <img
                          src={img.src}
                          srcSet={img.srcSet}
                          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                          width={480}
                          height={300}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-300 group-hover:brightness-[0.82]"
                        />
                      ) : (
                        <div className="h-full w-full bg-champagne/25" />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-accent">
                          <span>{post.category || site.name}</span>
                          {post.publishedAt ? (
                            <span className="font-normal text-muted">· {formatDate(post.publishedAt)}</span>
                          ) : null}
                        </div>
                        <h3 className={`mt-1.5 line-clamp-3 text-[15px] font-bold leading-snug text-fg group-hover:text-fg group-hover:underline decoration-accent decoration-2 underline-offset-4 sm:text-base ${isEditorial ? "font-editorial" : "font-heading"}`}>
                          <SlowLink href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
                            {post.title}
                          </SlowLink>
                        </h3>
                      </div>
                      <div className="mt-4 flex items-center gap-4 pt-2 text-xs font-medium text-muted">
                        <span>👍 {likes}</span>
                        <span>👎 {dislikes}</span>
                        <span>💬 {commentsLabel}</span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          );
        });
      })()}

      <AdBanner position="top" />

      {hasMore ? (
        <div ref={sentinelRef} role="status" aria-live="polite">
          <span className="sr-only">Loading more stories…</span>
          <BentoSkeletonRow />
        </div>
      ) : null}
    </section>
  );
}
