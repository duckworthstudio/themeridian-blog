import { getAllPosts, getVideoPosts } from '@/lib/sanityClient';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default async function sitemap() {
  const baseUrl = site.url.replace(/\/$/, '');
  const [posts, videos] = await Promise.all([getAllPosts(), getVideoPosts()]);

  const staticRoutes = [
    '',
    '/category/technology',
    '/category/business',
    '/category/fashion',
    '/category/culture',
    '/watch',
    '/jobs',
    '/about',
    '/privacy-policy',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
  }));

  const postRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.publishedAt || new Date().toISOString(),
  }));

  const videoRoutes = videos.map((video) => ({
    url: `${baseUrl}/watch/${video.slug}`,
    lastModified: video.publishedAt || new Date().toISOString(),
  }));

  return [...staticRoutes, ...postRoutes, ...videoRoutes];
}
