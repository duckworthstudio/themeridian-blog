import Link from 'next/link';
import { formatDate, readTimeLabel } from '@/lib/format';
import { cardImage } from '@/lib/image';
import { site } from '@/lib/site';

function FeaturedCard({ post }) {
  const img = post.coverImage?.url ? cardImage(post.coverImage.url) : null;

  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div
        aria-hidden="true"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--accent) 8%, var(--bg))',
          borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)',
        }}
        className="absolute inset-0 -rotate-3 rounded-2xl border"
      />

      <div className="relative z-10">
        <Link
          href={`/blog/${post.slug}`}
          style={{
            backgroundColor: 'var(--bg)',
            borderColor: 'color-mix(in srgb, var(--muted) 22%, transparent)',
          }}
          className="block rounded-2xl border p-3.5 shadow-xl transition hover:border-accent"
        >
          <div className="overflow-hidden rounded-xl bg-muted/10">
            {img ? (
              <img
                src={img.src}
                srcSet={img.srcSet}
                sizes="(min-width: 1024px) 384px, 90vw"
                width={640}
                height={360}
                alt=""
                loading="eager"
                decoding="async"
                className="aspect-video w-full object-cover"
              />
            ) : (
              <div className="aspect-video w-full bg-accent/15" />
            )}
          </div>

          <div className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted">
            <span className="rounded-md bg-accent px-2 py-0.5 font-semibold text-white">Latest</span>
            {post.category ? <span className="font-medium text-accent">{post.category}</span> : null}
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            <span>· {readTimeLabel(post.estimatedReadTime)}</span>
          </div>

          <p className="mt-2 font-heading text-xl font-bold leading-snug text-fg">{post.title}</p>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
          <span className="mt-2 inline-flex min-h-[44px] items-center text-sm font-medium text-accent">
            Read more →
          </span>
        </Link>
      </div>
    </div>
  );
}

export default function HomeHero({ posts }) {
  const featured = posts[0];
  const topics = new Set(posts.map((p) => p.category).filter(Boolean)).size;
  const average = posts.length
    ? Math.max(1, Math.round(posts.reduce((sum, p) => sum + (Number(p.estimatedReadTime) || 0), 0) / posts.length))
    : 0;

  const chips = [
    posts.length ? `${posts.length} ${posts.length === 1 ? 'post' : 'posts'}` : null,
    topics ? `${topics} ${topics === 1 ? 'topic' : 'topics'}` : null,
    average ? `${average} min average read` : null,
  ].filter(Boolean);

  return (
    <section
      aria-labelledby="hero-title"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--accent) 5%, var(--bg))',
        borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)',
      }}
      className="relative overflow-hidden border-b"
    >
      <div className="mx-auto grid w-full max-w-5xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="surface-tint inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-accent">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            Fresh writing, no pop-ups
          </p>

          <h1
            id="hero-title"
            className="mt-5 font-heading text-4xl font-bold leading-[1.1] tracking-tight text-fg sm:text-5xl lg:text-6xl"
          >
            {site.tagline}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            {site.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#posts"
              className="inline-flex min-h-[48px] items-center rounded-lg bg-accent px-6 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
            >
              Start reading ↓
            </a>
            <Link
              href="/about"
              style={{ borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)' }}
              className="inline-flex min-h-[48px] items-center rounded-lg border px-6 text-sm font-medium text-fg transition hover:border-accent hover:text-accent"
            >
              About {site.name}
            </Link>
          </div>

          {chips.length ? (
            <ul className="mt-8 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <li
                  key={chip}
                  style={{ borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)' }}
                  className="rounded-lg border px-3 py-1.5 text-xs font-medium text-muted"
                >
                  {chip}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {featured ? <FeaturedCard post={featured} /> : null}
      </div>
    </section>
  );
}
