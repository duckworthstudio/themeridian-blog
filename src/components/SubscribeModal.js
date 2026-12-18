'use client';

import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics';
import { site } from '@/lib/site';

export default function SubscribeModal({ open, onClose }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
      return undefined;
    }
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    trackEvent('newsletter_subscribe', { source: 'navbar_modal' });
    setSubmitted(true);
    setEmail('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Subscribe to ${site.name}`}
      style={{ backgroundColor: 'color-mix(in srgb, var(--fg) 45%, transparent)' }}
      className="fixed inset-0 z-50 flex items-center justify-center px-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'var(--bg)',
          borderColor: 'color-mix(in srgb, var(--muted) 20%, transparent)',
        }}
        className="relative w-full max-w-md rounded-2xl border p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close subscribe modal"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-muted/10 hover:text-fg"
        >
          ✕
        </button>

        {submitted ? (
          <div className="py-4 text-center">
            <div className="surface-tint mx-auto grid h-12 w-12 place-items-center rounded-full font-bold text-accent">
              ✓
            </div>
            <h2 className="mt-4 font-heading text-2xl font-bold text-fg">
              You&apos;re on the list
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Thanks for subscribing to {site.name}. Expect short, practical 5-minute reads—never spam.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-accent px-6 text-sm font-medium text-white transition hover:opacity-90"
            >
              Back to reading
            </button>
          </div>
        ) : (
          <>
            <p className="text-xs font-bold uppercase tracking-wider text-accent">
              Free Weekly Dispatch
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight text-fg">
              Get {site.name} in your inbox
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Clear, useful essays you can finish in five minutes. No fluff, no pop-ups, unsubscribe in one click.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              <label htmlFor="subscribe-email" className="sr-only">
                Email address
              </label>
              <input
                ref={inputRef}
                id="subscribe-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)',
                }}
                className="min-h-[44px] w-full rounded-lg border px-3.5 text-base text-fg placeholder:text-muted focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[44px] w-full rounded-lg bg-accent px-5 text-sm font-medium text-white transition hover:opacity-90"
              >
                Subscribe
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
