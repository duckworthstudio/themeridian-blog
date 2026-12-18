import { notFound } from 'next/navigation';
import NewsletterBand from '@/components/NewsletterBand';
import WatchTheater from '@/components/WatchTheater';
import { socialImage } from '@/lib/image';
import { getVideoBySlug, getVideoPosts } from '@/lib/sanityClient';
import { buildMeta } from '@/lib/seo';

export const dynamicParams = false;

export async function generateStaticParams() {
  const videos = await getVideoPosts();
  if (videos.length === 0) return [{ slug: 'no-videos-yet' }];
  return videos.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const video = await getVideoBySlug(slug);
  if (!video || !video.videoUrl) return { title: 'Video not found' };

  return buildMeta({
    title: `Watch: ${video.title}`,
    description: video.excerpt,
    path: `/watch/${video.slug}`,
    image: video.coverImage?.url ? socialImage(video.coverImage.url) : undefined,
  });
}

export default async function WatchSinglePage({ params }) {
  const { slug } = await params;
  const video = await getVideoBySlug(slug);
  if (!video || !video.videoUrl) notFound();

  const allVideos = await getVideoPosts();
  const queue = allVideos.filter((v) => v.slug !== video.slug);

  return (
    <main id="main" className="pb-6">
      <WatchTheater current={video} queue={queue} />
      <NewsletterBand />
    </main>
  );
}
