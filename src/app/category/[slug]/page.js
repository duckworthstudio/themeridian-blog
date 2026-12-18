import { notFound } from 'next/navigation';
import NewsletterBand from '@/components/NewsletterBand';
import SlowLink from '@/components/SlowLink';
import { formatDate, readTimeLabel } from '@/lib/format';
import { cardImage, heroImage } from '@/lib/image';
import { getPostsByCategory } from '@/lib/sanityClient';
import { buildMeta } from '@/lib/seo';
import { site } from '@/lib/site';

const SECTIONS = {
  technology: {
    name: 'Technology',
    title: 'Technology',
    description: 'Artificial intelligence, software architecture, and the digital infrastructure shaping modern work.',
    editorialFont: false,
  },
  business: {
    name: 'Business',
    title: 'Business',
    description: 'Markets, startups, leadership, and the economics behind enduring companies.',
    editorialFont: false,
  },
  fashion: {
    name: 'Fashion',
    title: 'Fashion & Style',
    description: 'Designers, craftsmanship, contemporary aesthetics, and the business of style.',
    editorialFont: true,
  },
  culture: {
    name: 'Culture',
    title: 'Culture',
    description: 'Books, cities, art, ideas, and the stories defining contemporary life.',
    editorialFont: true,
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(SECTIONS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const sec = SECTIONS[slug];
  if (!sec) return { title: 'Section not found' };
  return buildMeta({
    title: sec.title,
    description: sec.description,
    path: `/category/${slug}`,
  });
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const sec = SECTIONS[slug];
  if (!sec) notFound();

  const posts = await getPostsByCategory(sec.name);
  const lead = posts[0];
  const rest = posts.slice(1);

  return (
    <main id="main" className="pb-6">
      <header
        style={{
          backgroundColor: 'color-mix(in srgb, var(--champagne) 16%, var(--bg))',
          borderColor: 'color-mix(in srgb, var(--muted) 22%, transparent)',
        }}
        className="border-b py-12 sm:py-16"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
            {site.name} Section
          </p>
          <h1
            className={`mt-2 text-4xl font-bold tracking-tight text-fg sm:text-5xl ${
              sec.editorialFont ? 'font-editorial' : 'font-heading'
            }`}
          >
            {sec.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {sec.description}
          </p>
        </div>
      </header>

      <div className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6">
        {posts.length === 0 ? (
          <p className="py-16 text-lg text-muted">
            No stories published in {sec.title} yet. Publish one in Sanity Studio to feature it here.
          </p>
        ) : (
          <>
            {lead ? (
              <article className="group relative grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-center">
                <div className="overflow-hidden rounded-2xl bg-muted/10">
                  {lead.coverImage?.url ? (
                    <img
                      src={heroImage(lead.coverImage.url).src}
                      srcSet={heroImage(lead.coverImage.url).srcSet}
                      sizes="(min-width: 1024px) 640px, 100vw"
                      width={1280}
                      height={720}
                      alt={lead.coverImage.alt || ''}
                      loading="eager"
                      className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="aspect-[16/10] w-full bg-champagne/25" />
                  )}
                </div>

                <div>
                  <span className="inline-block rounded-md bg-accent px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    Lead Story
                  </span>
                  <h2
                    className={`mt-3 text-3xl font-bold leading-tight text-fg group-hover:text-accent sm:text-4xl ${
                      sec.editorialFont ? 'font-editorial' : 'font-heading'
                    }`}
                  >
                    <SlowLink href={`/blog/${lead.slug}`} className="after:absolute after:inset-0 after:content-['']">
                      {lead.title}
                    </SlowLink>
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
                    {lead.excerpt}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-2 text-xs text-muted">
                    <span className="font-semibold text-fg">{lead.author || `${site.name} Desk`}</span>
                    <span>·</span>
                    <time dateTime={lead.publishedAt}>{formatDate(lead.publishedAt)}</time>
                    <span>·</span>
                    <span>{readTimeLabel(lead.estimatedReadTime)}</span>
                  </div>
                </div>
              </article>
            ) : null}

            {rest.length > 0 ? (
              <div
                style={{ borderColor: 'color-mix(in srgb, var(--muted) 22%, transparent)' }}
                className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 border-t pt-10 sm:grid-cols-2 lg:grid-cols-3"
              >
                {rest.map((post) => {
                  const img = post.coverImage?.url ? cardImage(post.coverImage.url) : null;
                  return (
                    <article key={post.slug} className="group relative flex flex-col">
                      <div className="overflow-hidden rounded-xl bg-muted/10">
                        {img ? (
                          <img
                            src={img.src}
                            srcSet={img.srcSet}
                            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                            width={640}
                            height={360}
                            alt=""
                            loading="lazy"
                            className="aspect-video w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                          />
                        ) : (
                          <div className="aspect-video w-full bg-champagne/20" />
                        )}
                      </div>
                      <h3
                        className={`mt-4 text-xl font-bold leading-snug text-fg group-hover:text-accent ${
                          sec.editorialFont ? 'font-editorial' : 'font-heading'
                        }`}
                      >
                        <SlowLink href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
                          {post.title}
                        </SlowLink>
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-2 text-xs text-muted">
                        <span className="font-semibold text-fg">{post.author || `${site.name} Desk`}</span>
                        <span>·</span>
                        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                        <span>·</span>
                        <span>{readTimeLabel(post.estimatedReadTime)}</span>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : null}
          </>
        )}
      </div>

      <NewsletterBand />
    </main>
  );
}
