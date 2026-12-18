import NewsletterBand from '@/components/NewsletterBand';
import WatchTheater from '@/components/WatchTheater';
import { getVideoPosts } from '@/lib/sanityClient';
import { buildMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = buildMeta({
  title: 'Watch — Video & Screening Room',
  description: `Watch documentaries, clips, and visual stories on ${site.name}.`,
  path: '/watch',
});

export default async function WatchPage() {
  const videos = await getVideoPosts();
  const current = videos[0];
  const queue = videos.slice(1);

  return (
    <main id="main" className="pb-6">
      {!current ? (
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <h1 className="font-editorial text-3xl font-bold text-fg">Watch</h1>
          <p className="mt-2 text-sm text-muted">
            No videos published yet. Add a YouTube, Vimeo, or .mp4 URL in Sanity Studio to start your screening room.
          </p>
        </div>
      ) : (
        <WatchTheater current={current} queue={queue} />
      )}
      <NewsletterBand />
    </main>
  );
}
