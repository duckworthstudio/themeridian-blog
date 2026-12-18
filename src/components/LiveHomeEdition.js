'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import BentoMagazineFeed from '@/components/BentoMagazineFeed';
import HeroSpotlightStrip from '@/components/HeroSpotlightStrip';
import NewsletterBand from '@/components/NewsletterBand';
import SlowLink from '@/components/SlowLink';
import { formatCommentCount, formatDate, readTimeLabel } from '@/lib/format';
import { cardImage, heroImage } from '@/lib/image';
import {
  fetchSanityLive,
  LIVE_JOBS_QUERY,
  LIVE_POSTS_QUERY,
  LIVE_VIDEOS_QUERY,
  readCache,
  subscribeToSanityChanges,
  writeCache,
} from '@/lib/liveSanity';
import { site } from '@/lib/site';

function MetaLine({ post }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
      <span className="font-semibold text-fg">{post.author || `${site.name} Desk`}</span>
      <span>·</span>
      <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
      <span>·</span>
      <span>{readTimeLabel(post.estimatedReadTime)}</span>
      <span>·</span>
      <span>{formatCommentCount(post.commentCount)}</span>
    </div>
  );
}

export default function LiveHomeEdition({ initialPosts = [], initialJobs = [], initialVideos = [] }) {
  const [posts, setPosts] = useState(initialPosts);
  const [jobs, setJobs] = useState(initialJobs);
  const [videos, setVideos] = useState(initialVideos);

  const syncAll = useCallback(async () => {
    const [freshPosts, freshJobs, freshVideos] = await Promise.all([
      fetchSanityLive(LIVE_POSTS_QUERY),
      fetchSanityLive(LIVE_JOBS_QUERY),
      fetchSanityLive(LIVE_VIDEOS_QUERY),
    ]);

    if (Array.isArray(freshPosts) && freshPosts.length > 0) {
      setPosts(freshPosts);
      writeCache('meridian_cache_posts', freshPosts);
    }
    if (Array.isArray(freshJobs)) {
      setJobs(freshJobs);
      writeCache('meridian_cache_jobs', freshJobs);
    }
    if (Array.isArray(freshVideos)) {
      setVideos(freshVideos);
      writeCache('meridian_cache_videos', freshVideos);
    }
  }, []);

  useEffect(() => {
    // 1. Hydrate immediately from browser cache if newer than build snapshot
    const cachedPosts = readCache('meridian_cache_posts');
    const cachedJobs = readCache('meridian_cache_jobs');
    const cachedVideos = readCache('meridian_cache_videos');
    if (Array.isArray(cachedPosts) && cachedPosts.length > 0) setPosts(cachedPosts);
    if (Array.isArray(cachedJobs)) setJobs(cachedJobs);
    if (Array.isArray(cachedVideos)) setVideos(cachedVideos);

    // 2. Revalidate in background + listen for real-time Sanity publishes
    syncAll();
    const unsubscribe = subscribeToSanityChanges(
      '*[_type in ["post", "video", "job", "comment"]]',
      syncAll
    );
    return unsubscribe;
  }, [syncAll]);

  // Top-down ordering: newest posts always appear first at the top, pushing older ones down
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime()
  );
  const pinned = sortedPosts.filter((p) => p.featured);
  const heroPool = [...pinned, ...sortedPosts.filter((p) => !p.featured)];

  const mainFeature = heroPool[0];
  const secondaryFeatures = heroPool.slice(1, 3);
  const heroSlugs = new Set([mainFeature, ...secondaryFeatures].filter(Boolean).map((p) => p.slug));

  const latestStories = sortedPosts.filter((p) => !heroSlugs.has(p.slug)).slice(0, 8);
  const bentoPosts = sortedPosts.filter((p) => !heroSlugs.has(p.slug));

  return (
    <main id="main" className="pb-6">
      <div style={{ borderColor: 'color-mix(in srgb, var(--muted) 22%, transparent)' }} className="border-b py-2.5 text-center lg:py-1.5">
        <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-muted">Editorial · Digital Magazine</p>
      </div>

      {mainFeature ? (
        <section aria-label="Featured stories" className="mx-auto w-full max-w-6xl px-4 pt-7 sm:px-6 sm:pt-10 lg:pt-6">
          <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr] lg:items-start">
            <article className="group relative flex flex-col">
              <div className="overflow-hidden rounded-2xl bg-muted/10">
                {mainFeature.coverImage?.url ? (
                  <img
                    src={heroImage(mainFeature.coverImage.url).src}
                    srcSet={heroImage(mainFeature.coverImage.url).srcSet}
                    sizes="(min-width: 1024px) 680px, 100vw"
                    width={1280}
                    height={720}
                    alt={mainFeature.coverImage.alt || ''}
                    loading="eager"
                    fetchPriority="high"
                    className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:brightness-[0.82] lg:aspect-[16/9] lg:max-h-[300px]"
                  />
                ) : (
                  <div className="aspect-[16/10] w-full bg-champagne/25 lg:aspect-[16/9] lg:max-h-[300px]" />
                )}
              </div>
              <div className="mt-5 lg:mt-3.5">
                {mainFeature.category ? (
                  <span className="inline-block rounded-md bg-accent px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    {mainFeature.category}
                  </span>
                ) : null}
                <h1 className="mt-3 font-editorial text-3xl font-bold leading-[1.12] tracking-tight text-fg group-hover:underline decoration-accent decoration-2 underline-offset-4 sm:text-4xl lg:mt-2 lg:text-[2rem]">
                  <SlowLink href={`/blog/${mainFeature.slug}`} className="after:absolute after:inset-0 after:content-['']">
                    {mainFeature.title}
                  </SlowLink>
                </h1>
                <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg lg:mt-2 lg:line-clamp-2 lg:text-sm">
                  {mainFeature.excerpt}
                </p>
                <div className="mt-2.5"><MetaLine post={mainFeature} /></div>
              </div>

              <HeroSpotlightStrip
                items={[
                  ...videos.slice(0, 4).map((v) => ({ ...v, kind: 'video' })),
                  ...bentoPosts.slice(0, 4).map((p) => ({ ...p, kind: 'post' })),
                ]}
              />
            </article>

            <div style={{ borderColor: 'color-mix(in srgb, var(--muted) 22%, transparent)' }} className="flex flex-col justify-between gap-4 lg:border-l lg:pl-6">
              {secondaryFeatures.map((post, idx) => {
                const img = post.coverImage?.url ? cardImage(post.coverImage.url) : null;
                return (
                  <article
                    key={post.slug}
                    style={{ borderColor: idx === 0 ? 'color-mix(in srgb, var(--muted) 22%, transparent)' : 'transparent' }}
                    className={`group relative flex flex-col gap-4 sm:flex-row lg:flex-col ${idx === 0 ? 'border-b pb-4' : ''}`}
                  >
                    <div className="overflow-hidden rounded-xl bg-muted/10 sm:w-44 sm:shrink-0 lg:w-full">
                      {img ? (
                        <img
                          src={img.src}
                          srcSet={img.srcSet}
                          sizes="(min-width: 1024px) 400px, 200px"
                          width={640}
                          height={360}
                          alt=""
                          loading="eager"
                          className="aspect-video w-full object-cover transition duration-300 group-hover:brightness-[0.82]"
                        />
                      ) : (
                        <div className="aspect-video w-full bg-champagne/20" />
                      )}
                    </div>
                    <div>
                      {post.category ? <p className="text-xs font-bold uppercase tracking-wider text-accent">{post.category}</p> : null}
                      <h2 className="mt-1.5 font-heading text-xl font-bold leading-snug text-fg group-hover:underline decoration-accent decoration-2 underline-offset-4">
                        <SlowLink href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">{post.title}</SlowLink>
                      </h2>
                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
                      <div className="mt-2.5"><MetaLine post={post} /></div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {latestStories.length > 0 ? (
        <section id="posts" aria-labelledby="latest-stories-title" style={{ borderColor: 'color-mix(in srgb, var(--muted) 22%, transparent)' }} className="mx-auto mt-12 w-full max-w-6xl scroll-mt-20 border-t pt-8 sm:px-6 sm:pt-10 lg:mt-8 lg:pt-6">
          <div className="flex items-center justify-between px-4 sm:px-0">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <h2 id="latest-stories-title" className="font-heading text-sm font-extrabold uppercase tracking-[0.18em] text-fg">Latest Stories</h2>
            </div>
            <span className="text-[11px] font-medium text-muted">Swipe →</span>
          </div>

          <div className="mt-4 flex flex-nowrap snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-0">
            {latestStories.map((post) => {
              const img = post.coverImage?.url ? cardImage(post.coverImage.url) : null;
              const isEditorial = post.category === 'Fashion' || post.category === 'Culture';
              return (
                <article
                  key={post.slug}
                  style={{ borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)' }}
                  className="surface-card group relative flex w-[82vw] max-w-[320px] shrink-0 snap-start items-center gap-3.5 rounded-xl border p-3 transition hover:border-accent sm:w-[330px] sm:max-w-none"
                >
                  <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-muted/10 sm:h-20 sm:w-24">
                    {img ? (
                      <img
                        src={img.src}
                        width={192}
                        height={160}
                        alt={post.coverImage?.alt || ''}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-300 group-hover:brightness-[0.82]"
                      />
                    ) : (
                      <div className="h-full w-full bg-champagne/25" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    {post.category ? (
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-accent">
                        {post.category}
                      </span>
                    ) : null}
                    <h3 className={`mt-0.5 line-clamp-2 text-sm font-bold leading-snug text-fg group-hover:underline decoration-accent decoration-2 underline-offset-4 ${isEditorial ? 'font-editorial' : 'font-heading'}`}>
                      <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-[11px] text-muted">
                      {readTimeLabel(post.estimatedReadTime)} · {formatCommentCount(post.commentCount)}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : null}

      <BentoMagazineFeed posts={bentoPosts} jobs={jobs} />

      <NewsletterBand />
    </main>
  );
}
