import LiveHomeEdition from '@/components/LiveHomeEdition';
import { getAllJobs, getAllPosts, getVideoPosts } from '@/lib/sanityClient';
import { buildMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = buildMeta({
  title: `${site.name} — Digital Magazine`,
  description: site.description,
  path: '/',
  absoluteTitle: true,
});

export default async function HomePage() {
  const [posts, jobs, videos] = await Promise.all([
    getAllPosts(),
    getAllJobs(),
    getVideoPosts(),
  ]);

  return (
    <LiveHomeEdition
      initialPosts={posts}
      initialJobs={jobs}
      initialVideos={videos}
    />
  );
}
