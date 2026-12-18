'use client';

import { Component, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ERROR_MS, SKELETON_MS, SKIP_KEY } from '@/lib/loading';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// Catches a crash inside the section so it can be reported as "something went wrong".
class CrashCatcher extends Component {
  state = { crashed: false };
  static getDerivedStateFromError() {
    return { crashed: true };
  }
  componentDidCatch() {
    this.props.onCrash();
  }
  render() {
    return this.state.crashed ? null : this.props.children;
  }
}

/**
 * Shows `skeleton` for at least `minMs`, then reveals the content.
 * If something is wrong (the browser is offline or the section crashed) it keeps waiting and,
 * after `timeoutMs`, shows an error message with a Try again button.
 * The real content stays in the page HTML (hidden), so search engines still read it.
 */
export default function SkeletonGate({
  skeleton,
  children,
  label = 'content',
  allowSkip = false,
  isPage = false,
  minMs = SKELETON_MS,
  timeoutMs = ERROR_MS,
}) {
  const [phase, setPhase] = useState('loading'); // loading | ready | error
  const [attempt, setAttempt] = useState(0);
  const crashed = useRef(false);

  // Arriving from the "Read more" loader: that already waited, so skip the second skeleton.
  useIsoLayoutEffect(() => {
    if (!allowSkip) return;
    try {
      if (window.sessionStorage.getItem(SKIP_KEY) === window.location.pathname) {
        window.sessionStorage.removeItem(SKIP_KEY);
        setPhase('ready');
      }
    } catch {
      // Storage may be unavailable; the skeleton simply shows as normal.
    }
  }, [allowSkip]);

  // A new page always starts at the top (anchors like #funding are handled below).
  useIsoLayoutEffect(() => {
    if (!isPage) return undefined;
    const toTop = () => {
      if (window.location.hash) return;
      const root = document.documentElement;
      const previous = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto'; // smooth scrolling would animate and can be cut short
      window.scrollTo(0, 0);
      root.style.scrollBehavior = previous;
    };
    toTop();
    const t1 = setTimeout(toTop, 0);
    const t2 = setTimeout(toTop, 150); // runs after Next.js has done its own scrolling
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isPage]);

  // The content is hidden while loading, so jump to the #anchor once it appears.
  useEffect(() => {
    if (!isPage || phase !== 'ready' || !window.location.hash) return;
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) target.scrollIntoView();
  }, [isPage, phase]);

  useEffect(() => {
    if (phase !== 'loading') return undefined;
    const start = Date.now();
    const id = setInterval(() => {
      const elapsed = Date.now() - start;
      const healthy = !crashed.current && (typeof navigator === 'undefined' || navigator.onLine !== false);
      if (healthy && elapsed >= minMs) setPhase('ready');
      else if (elapsed >= timeoutMs) setPhase(healthy ? 'ready' : 'error');
    }, 200);
    return () => clearInterval(id);
  }, [phase, attempt, minMs, timeoutMs]);

  const retry = () => {
    crashed.current = false;
    setAttempt((n) => n + 1);
    setPhase('loading');
  };

  return (
    <div aria-busy={phase === 'loading'}>
      {phase === 'loading' ? (
        <div role="status" className="sk-gate-skeleton">
          <span className="sr-only">Loading {label}…</span>
          <div aria-hidden="true">{skeleton}</div>
        </div>
      ) : null}

      {phase === 'error' ? (
        <div role="alert" className="mx-auto my-12 w-full max-w-md px-4">
          <div className="rounded-2xl border border-rule bg-wash p-6 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-accent/10 text-accent">
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M12 9v4 M12 17h.01 M10.3 3.9L2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
              </svg>
            </span>
            <h2 className="mt-4 font-serif text-xl font-bold">We couldn&rsquo;t load the {label}</h2>
            <p className="mt-2 text-muted">Check your internet connection, then try again.</p>
            <button
              type="button"
              onClick={retry}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-accent px-6 font-medium text-white hover:opacity-90"
            >
              Try again
            </button>
          </div>
        </div>
      ) : null}

      <div hidden={phase !== 'ready'} className={`sk-gate-content${phase === 'ready' ? ' fx-fade' : ''}`}>
        <CrashCatcher
          key={attempt}
          onCrash={() => {
            crashed.current = true;
          }}
        >
          {children}
        </CrashCatcher>
      </div>
    </div>
  );
}