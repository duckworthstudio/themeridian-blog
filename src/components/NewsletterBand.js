'use client';

import { useState } from 'react';
import { trackEvent } from '@/lib/analytics';
import { site } from '@/lib/site';

export default function NewsletterBand() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    trackEvent('newsletter_subscribe', { source: 'homepage_magazine_band' });
    setDone(true);
    setEmail('');
  };

  return (
    <section
      aria-labelledby="newsletter-band-title"
      className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6"
    >
      <div className="surface-tint rounded-3xl px-6 py-10 sm:px-12 sm:py-14">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            The Weekly Edition
          </p>
          <h2
            id="newsletter-band-title"
            className="mt-2 font-editorial text-3xl font-bold tracking-tight text-fg sm:text-4xl"
          >
            {site.name}, delivered every Sunday.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
            Essential stories across technology, business, fashion, and culture—curated for readers who value clarity over noise.
          </p>

          {done ? (
            <p className="mt-6 font-heading text-base font-bold text-accent">
              You&apos;re subscribed ✓ Welcome to {site.name}.
            </p>
          ) : (
            <form onSubmit={onSubmit} className="mx-auto mt-6 flex max-w-md flex-col gap-2.5 sm:flex-row">
              <label htmlFor="home-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="home-newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)',
                }}
                className="min-h-[46px] flex-1 rounded-lg border px-4 text-base text-fg placeholder:text-muted focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[46px] rounded-lg bg-accent px-6 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
