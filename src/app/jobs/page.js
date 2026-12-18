import AdBanner from '@/components/AdBanner';
import JobsBoard from '@/components/JobsBoard';
import NewsletterBand from '@/components/NewsletterBand';
import { getAllJobs } from '@/lib/sanityClient';
import { buildMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = buildMeta({
  title: 'Jobs & Careers Board',
  description: `Curated global roles in technology, business, fashion, and culture—published on ${site.name}.`,
  path: '/jobs',
});

export default async function JobsPage() {
  const jobs = await getAllJobs();

  return (
    <main id="main" className="pb-6">
      <header
        style={{
          backgroundColor: 'color-mix(in srgb, var(--champagne) 16%, var(--bg))',
          borderColor: 'color-mix(in srgb, var(--muted) 22%, transparent)',
        }}
        className="border-b py-12 sm:py-16"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-end sm:px-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
              {site.name} Careers
            </p>
            <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight text-fg sm:text-5xl">
              Jobs Board
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Open opportunities across technology, business, fashion, and culture from forward-thinking teams worldwide.
            </p>
          </div>

          {site.contactEmail ? (
            <a
              href={`mailto:${site.contactEmail}?subject=Post%20a%20Job%20on%20${encodeURIComponent(site.name)}`}
              style={{ borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)' }}
              className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg border bg-bg px-5 text-sm font-semibold text-fg transition hover:border-accent hover:text-accent"
            >
              Hiring? List a Role →
            </a>
          ) : null}
        </div>
      </header>

      <div className="mx-auto w-full max-w-5xl px-4 pt-10 sm:px-6">
        <JobsBoard jobs={jobs} />
        <AdBanner position="middle" />
      </div>

      <NewsletterBand />
    </main>
  );
}
