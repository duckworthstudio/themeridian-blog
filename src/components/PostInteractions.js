'use client';

import { useEffect, useState } from 'react';
import { trackEvent } from '@/lib/analytics';

const INITIAL = { like: false, love: false, helpful: null };
const storageKey = (slug) => `blog:reactions:${slug}`;

function readStored(slug) {
  try {
    const raw = window.localStorage.getItem(storageKey(slug));
    const parsed = raw ? JSON.parse(raw) : null;
    if (!parsed || typeof parsed !== 'object') return INITIAL;
    return {
      like: parsed.like === true,
      love: parsed.love === true,
      helpful: parsed.helpful === 'yes' || parsed.helpful === 'no' ? parsed.helpful : null,
    };
  } catch {
    return INITIAL;
  }
}

function writeStored(slug, value) {
  try {
    window.localStorage.setItem(storageKey(slug), JSON.stringify(value));
  } catch {
    // Storage can be unavailable (private mode, quota). The in-memory state still works.
  }
}

function Icon({ path }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" focusable="false">
      <path d={path} />
    </svg>
  );
}

const ICONS = {
  like: 'M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z',
  love: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
  share:
    'M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z',
};

const buttonBase =
  'inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors';
const buttonOff = 'border-rule bg-bg text-ink hover:border-accent hover:text-accent';
const buttonOn = 'border-accent bg-accent text-white';

export default function PostInteractions({ slug, title, url }) {
  const [state, setState] = useState(INITIAL);
  const [status, setStatus] = useState('');

  // Read saved reactions after mount so server and client HTML match.
  useEffect(() => {
    setState(readStored(slug));
  }, [slug]);

  useEffect(() => {
    if (!status) return undefined;
    const timer = setTimeout(() => setStatus(''), 3500);
    return () => clearTimeout(timer);
  }, [status]);

  const react = (type) => {
    if (state[type]) return; // one reaction per visitor per post
    const next = { ...state, [type]: true };
    setState(next);
    writeStored(slug, next);
    trackEvent('post_reaction', { reaction_type: type, post_slug: slug });
  };

  const answerHelpful = (answer) => {
    if (state.helpful) return;
    const next = { ...state, helpful: answer };
    setState(next);
    writeStored(slug, next);
    trackEvent('post_helpful_vote', { helpful: answer, post_slug: slug });
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setStatus('Link copied to clipboard');
      trackEvent('post_share', { method: 'clipboard', post_slug: slug });
    } catch {
      setStatus('Could not copy automatically. Copy the link from your address bar.');
      trackEvent('post_share_failed', { post_slug: slug });
    }
  };

  const share = async () => {
    const data = { title, text: title, url };
    const canNativeShare =
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      (typeof navigator.canShare !== 'function' || navigator.canShare(data));

    if (!canNativeShare) {
      await copyLink();
      return;
    }

    try {
      await navigator.share(data);
      trackEvent('post_share', { method: 'native', post_slug: slug });
    } catch (error) {
      if (error && error.name === 'AbortError') return; // the reader closed the share sheet
      await copyLink();
    }
  };

  return (
    <section aria-label="Reactions and sharing" className="mt-12 border-t border-rule pt-6">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => react('like')}
          aria-pressed={state.like}
          className={`${buttonBase} ${state.like ? buttonOn : buttonOff}`}
        >
          <Icon path={ICONS.like} />
          {state.like ? 'Liked' : 'Like'}
        </button>
        <button
          type="button"
          onClick={() => react('love')}
          aria-pressed={state.love}
          className={`${buttonBase} ${state.love ? buttonOn : buttonOff}`}
        >
          <Icon path={ICONS.love} />
          {state.love ? 'Loved' : 'Love'}
        </button>
        <button type="button" onClick={share} className={`${buttonBase} ${buttonOff}`}>
          <Icon path={ICONS.share} />
          Share
        </button>
      </div>

      <div role="group" aria-label="Was this helpful?" className="mt-5 flex flex-wrap items-center gap-3">
        <span className="text-sm font-medium">Was this helpful?</span>
        {state.helpful ? (
          <span className="text-sm text-muted">Thanks for the feedback.</span>
        ) : (
          <>
            <button type="button" onClick={() => answerHelpful('yes')} className={`${buttonBase} ${buttonOff}`}>
              Yes
            </button>
            <button type="button" onClick={() => answerHelpful('no')} className={`${buttonBase} ${buttonOff}`}>
              No
            </button>
          </>
        )}
      </div>

      <p role="status" aria-live="polite" className="mt-3 min-h-[1.25rem] text-sm text-muted">
        {status}
      </p>
    </section>
  );
}
