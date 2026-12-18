'use client';

import { useState } from 'react';

export default function CopyWatchLink({ path }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      const fullUrl = `${window.location.origin}${path}`;
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={copy}
      style={{ borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)' }}
      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 text-sm font-semibold text-fg transition hover:border-accent hover:text-accent"
    >
      {copied ? 'Link copied for Facebook / Social ✓' : 'Copy Watch Link'}
    </button>
  );
}
