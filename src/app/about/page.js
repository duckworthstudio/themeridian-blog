import Link from 'next/link';
import Icon from '@/components/Icon';
import PageHero from '@/components/PageHero';
import { buildMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = buildMeta({
  title: 'About',
  description: `${site.name} publishes clear, useful writing you can finish in five minutes. Here is what we believe, how we make money, and how we fix our mistakes.`,
  path: '/about',
});

const GLANCE = [
  { icon: 'clock', title: '5-minute reads', text: 'Short, finished and useful.' },
  { icon: 'ban', title: 'No pop-ups', text: 'Nothing jumps in front of the words.' },
  { icon: 'gift', title: 'Free to read', text: 'No paywall. No sign-up.' },
];

const PRINCIPLES = [
  {
    icon: 'target',
    title: 'Useful beats clever',
    text: 'Every piece has a job: leave you knowing something, or able to do something, that you could not a few minutes earlier.',
  },
  {
    icon: 'lines',
    title: 'Short on purpose',
    text: 'If a point takes one sentence, it gets one sentence. Your time is the scarcest thing on the page.',
  },
  {
    icon: 'pen',
    title: 'Plain words, always',
    text: 'No jargon to look smart, no padding to look thorough. If we cannot explain it simply, we are not finished writing it.',
  },
  {
    icon: 'refresh',
    title: 'Fixed in public',
    text: 'When we get something wrong, we correct it and say so. Trust is built on the second draft, not the first.',
  },
];

const TOPICS = ['Technology', 'Business', 'Lifestyle', 'Travel', 'Culture', 'Opinion'];

const SPEED_POINTS = [
  'Pages are pre-built, so nothing is calculated while you wait.',
  'System fonts, so there is nothing extra to download.',
  'Comments and video wait until you scroll to them.',
  'Built to feel quick on an older phone with a weak signal.',
];

const AD_RULES = [
  'Every ad is labelled as an advertisement.',
  'Ads sit beside the writing, never inside it.',
  'Advertisers never see drafts, pick topics or change a conclusion.',
];

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        badge="Independent and reader-first"
        title="Good ideas should not need an hour of your day."
        intro={`${site.name} is an independent publication of essays and guides that respect your time. Each one is written to be read in about five minutes, and used the same day.`}
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-lg bg-accent px-6 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
          >
            Read the latest posts →
          </Link>
          <Link
            href="/about#funding"
            style={{ borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)' }}
            className="inline-flex min-h-[44px] items-center rounded-lg border px-5 text-sm font-medium text-fg transition hover:border-accent hover:text-accent"
          >
            How we are funded
          </Link>
        </div>
      </PageHero>

      <div className="relative z-20 mx-auto -mt-10 w-full max-w-4xl px-4 sm:px-6">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {GLANCE.map((item) => (
            <li
              key={item.title}
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)',
              }}
              className="flex items-center gap-4 rounded-2xl border p-4 shadow-md"
            >
              <span className="surface-tint grid h-11 w-11 shrink-0 place-items-center rounded-xl text-accent">
                <Icon name={item.icon} size={22} />
              </span>
              <div>
                <p className="font-heading font-semibold text-fg">{item.title}</p>
                <p className="text-sm text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <section aria-labelledby="believe" className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
        <h2 id="believe" className="font-heading text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          What we believe
        </h2>
        <p className="mt-3 max-w-xl text-lg text-muted">Four promises that shape every post.</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {PRINCIPLES.map((item) => (
            <li key={item.title} className="surface-card rounded-2xl p-6 transition hover:border-accent">
              <span className="surface-tint grid h-11 w-11 place-items-center rounded-xl text-accent">
                <Icon name={item.icon} size={22} />
              </span>
              <h3 className="mt-4 font-heading text-xl font-bold text-fg">{item.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section
        aria-labelledby="topics"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--fg) 3%, var(--bg))',
          borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)',
        }}
        className="border-y"
      >
        <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
          <h2 id="topics" className="font-heading text-3xl font-bold tracking-tight text-fg sm:text-4xl">
            What you will find here
          </h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
            Original writing on the things people actually search for at lunchtime and read on the bus.
            Practical, honest and free of hype.
          </p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {TOPICS.map((name) => (
              <li
                key={name}
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)',
                }}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border px-5 text-sm font-medium text-fg"
              >
                <span className="h-2 w-2 rounded-full bg-accent" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="fast" className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 id="fast" className="font-heading text-3xl font-bold tracking-tight text-fg sm:text-4xl">
              Built to load before you blink
            </h2>
            <ul className="mt-6 space-y-3">
              {SPEED_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-base leading-relaxed text-muted sm:text-lg">
                  <span className="surface-tint mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full text-accent">
                    <Icon name="check" size={14} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div aria-hidden="true" className="relative mx-auto w-56">
            <div
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--fg)',
              }}
              className="rounded-[2rem] border-4 p-2.5 shadow-xl"
            >
              <div className="mx-auto h-1.5 w-12 rounded-full bg-muted/30" />
              <div className="space-y-4 p-2 pt-4">
                {[0, 1, 2].map((n) => (
                  <div key={n}>
                    <div className="aspect-video rounded-lg bg-accent/20" />
                    <div className="mt-2 h-2 w-4/5 rounded bg-fg/20" />
                    <div className="mt-1.5 h-2 w-3/5 rounded bg-muted/30" />
                  </div>
                ))}
              </div>
            </div>
            <span className="absolute -left-4 top-10 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white shadow">
              Loads fast
            </span>
          </div>
        </div>
      </section>

      <section
        id="funding"
        aria-labelledby="funding-title"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--fg) 3%, var(--bg))',
          borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)',
        }}
        className="scroll-mt-20 border-y"
      >
        <div className="mx-auto grid w-full max-w-4xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-2">
          <div>
            <h2 id="funding-title" className="font-heading text-3xl font-bold tracking-tight text-fg sm:text-4xl">
              How we pay the bills
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Reading is free. The site is supported by advertising, and we keep it honest:
            </p>
            <ul className="mt-4 space-y-3">
              {AD_RULES.map((rule) => (
                <li key={rule} className="flex items-start gap-3 text-base leading-relaxed text-fg sm:text-lg">
                  <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-white">
                    <Icon name="check" size={14} />
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-base text-muted">
              Details are in our{' '}
              <Link href="/privacy-policy" className="font-medium text-accent underline underline-offset-4">
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          <div
            aria-hidden="true"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)',
            }}
            className="rounded-2xl border p-5 shadow-md"
          >
            <div className="h-3 w-2/3 rounded bg-fg/20" />
            <div className="mt-2 h-3 w-full rounded bg-muted/15" />
            <div className="mt-2 h-3 w-5/6 rounded bg-muted/15" />
            <div className="surface-tint my-5 rounded-lg border border-dashed border-accent/60 px-4 py-3 text-center">
              <p className="text-xs font-medium text-accent">Advertisement</p>
              <div className="mx-auto mt-2 h-8 w-4/5 rounded bg-accent/20" />
            </div>
            <div className="h-3 w-full rounded bg-muted/15" />
            <div className="mt-2 h-3 w-3/4 rounded bg-muted/15" />
            <p className="mt-4 text-center text-xs text-muted">What an ad looks like here: labelled and kept apart.</p>
          </div>
        </div>
      </section>

      <section
        id="corrections"
        aria-labelledby="corrections-title"
        className="mx-auto w-full max-w-4xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20"
      >
        <div className="surface-tint rounded-3xl p-6 sm:p-10 sm:py-12">
          <h2 id="corrections-title" className="font-heading text-3xl font-bold tracking-tight text-fg sm:text-4xl">
            Found a mistake? Tell us.
          </h2>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">
            We would rather be corrected than be wrong. Send us the error and the source, and we will fix
            the article and note what changed.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            {site.contactEmail ? (
              <a
                href={`mailto:${site.contactEmail}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent px-6 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
              >
                <Icon name="mail" size={18} />
                {site.contactEmail}
              </a>
            ) : (
              <span
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)',
                }}
                className="inline-flex min-h-[44px] items-center rounded-lg border px-4 text-sm font-medium text-fg"
              >
                Leave a comment on the article itself.
              </span>
            )}
            <Link href="/" className="inline-flex min-h-[44px] items-center text-sm font-medium text-accent hover:underline">
              Read the latest posts →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
