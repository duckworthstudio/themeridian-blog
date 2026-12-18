import { notFound } from 'next/navigation';
import { toPlainText } from '@portabletext/react';
import PortableBody from '@/components/PortableBody';
import { slugify } from '@/lib/format';
import { socialImage } from '@/lib/image';
import { getAllPosts, getAllSlugs, getPostBySlug } from '@/lib/sanityClient';
import { buildMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import ArticleClient from './ArticleClient';

// Only the slugs returned below exist; everything else is a 404 on the static host.
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  // Next.js refuses to export a dynamic route with zero params, so when no posts exist yet
  // we generate one placeholder page. It renders the 404 view below.
  if (slugs.length === 0) return [{ slug: 'no-posts-yet' }];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: 'Post not found' };

  return buildMeta({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.coverImage?.url ? socialImage(post.coverImage.url) : undefined,
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post._updatedAt,
  });
}

// "In this article" list: only for longer stories with three or more sections.
function buildToc(body) {
  const items = (body || [])
    .filter((block) => block._type === 'block' && block.style === 'h2')
    .map((block) => {
      const text = toPlainText(block);
      return { id: slugify(text), text };
    })
    .filter((item) => item.id && item.text);
  return items.length >= 3 ? items : [];
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const url = `${site.url}/blog/${post.slug}`;
  const allPosts = await getAllPosts();
  const related = allPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => (a.category === post.category ? -1 : 1))
    .slice(0, 2)
    .map((p) => ({ slug: p.slug, title: p.title, category: p.category, estimatedReadTime: p.estimatedReadTime }));
  const tags = (post.tags || []).filter((tag) => tag && tag.label);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post._updatedAt || post.publishedAt,
    mainEntityOfPage: url,
    image: post.coverImage?.url ? [socialImage(post.coverImage.url)] : undefined,
    articleSection: post.category,
    keywords: tags.length ? tags.map((tag) => tag.label).join(', ') : undefined,
    about: tags
      .filter((tag) => tag.kind === 'person' || tag.kind === 'organisation')
      .map((tag) => ({ '@type': tag.kind === 'person' ? 'Person' : 'Organization', name: tag.label })),
    author: post.author
      ? { '@type': 'Person', name: post.author }
      : { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name },
  };

  // Only plain fields cross the server/client boundary; the body is rendered here as HTML.
  const clientPost = {
    slug: post.slug,
    title: post.title,
    kicker: post.kicker || null,
    author: post.author || null,
    excerpt: post.excerpt,
    category: post.category,
    publishedAt: post.publishedAt,
    updatedAt: post._updatedAt || null,
    estimatedReadTime: post.estimatedReadTime,
    videoUrl: post.videoUrl || null,
    videoCaption: post.videoCaption || null,
    keyPoints: (post.keyPoints || []).filter(Boolean),
    tags,
    coverImage: post.coverImage?.url
      ? {
          url: post.coverImage.url,
          alt: post.coverImage.alt || '',
          caption: post.coverImage.caption || null,
          credit: post.coverImage.credit || null,
        }
      : null,
    closingImage: post.closingImage?.url
      ? {
          url: post.closingImage.url,
          alt: post.closingImage.alt || '',
          caption: post.closingImage.caption || null,
          credit: post.closingImage.credit || null,
          width: post.closingImage.width || null,
          height: post.closingImage.height || null,
        }
      : null,
  };

  return (
    <>
      <script
        type="application/ld+json"
        // "<" is escaped so post content can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
 k     />
      <ArticleClient post={clientPost} toc={buildToc(post.body)} related={related} url={url}>
        <PortableBody value={post.body} slug={post.slug} />
      </ArticleClient>
    </>
  );
}