import { getAllPosts } from '@/lib/sanityClient';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default async function sitemap() {
  const posts = await getAllPosts();
  const now = new Date();

  return [
    {
      url: `${site.url}/`,
      lastModified: posts[0]?._updatedAt ? new Date(posts[0]._updatedAt) : now,
      changeFrequency: 'daily',
      priority: 1,
    },
    { url: `${site.url}/about`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${site.url}/privacy-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    ...posts.map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      lastModified: new Date(post._updatedAt || post.publishedAt),
      changeFrequency: 'monthly',
      priority: 0.7,
    })),
  ];
}
