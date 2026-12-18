'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SearchModal from '@/components/SearchModal';
import SubscribeModal from '@/components/SubscribeModal';
import { site } from '@/lib/site';

const SECTIONS = [
  { label: 'Technology', href: '/category/technology' },
  { label: 'Business', href: '/category/business' },
  { label: 'Fashion', href: '/category/fashion' },
  { label: 'Culture', href: '/category/culture' },
  { label: 'Watch', href: '/watch' },
  { label: 'Jobs', href: '/jobs' },
];

export default function Navbar({ posts = [] }) {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const [dark, setDark] = useState(false);

  const progressRef = useRef(null);
  const lastScrollY = useRef(0);
  const isArticle = pathname?.startsWith('/blog/');

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      window.localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {}
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    let raf = 0;
    const handleScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY.current;

        if (mobileOpen || currentY < 80) {
          setHidden(false);
        } else if (delta > 8) {
          setHidden(true);
        } else if (delta < -6) {
          setHidden(false);
        }
        lastScrollY.current = currentY;

        if (progressRef.current) {
          const article = document.getElementById('article-root');
          if (article) {
            const rect = article.getBoundingClientRect();
            const total = Math.max(1, rect.height - window.innerHeight * 0.6);
            const done = Math.min(1, Math.max(0, (64 - rect.top) / total));
            progressRef.current.style.transform = `scaleX(${done})`;
          } else {
            progressRef.current.style.transform = 'scaleX(0)';
          }
        }
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname, mobileOpen]);

  return (
    <>
      <header
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg) 90%, transparent)',
          borderColor: 'color-mix(in srgb, var(--muted) 22%, transparent)',
        }}
        className={`sticky top-0 z-50 border-b backdrop-blur-md transition-transform duration-300 ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6"
        >
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2.5 font-editorial text-2xl font-bold tracking-tight text-fg"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
            {site.name}
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {SECTIONS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-semibold tracking-wide transition ${pathname === item.href ? 'text-accent underline decoration-accent decoration-2 underline-offset-8' : 'text-fg/85 hover:text-accent'}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search publication (Ctrl+K)"
              title="Search (Ctrl+K)"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-fg/80 transition hover:bg-muted/10 hover:text-accent sm:w-auto sm:gap-2 sm:px-2.5"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
              </svg>
              <span className="hidden text-sm font-medium text-muted lg:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to Ivory light mode' : 'Switch to Midnight dark mode'}
              title={dark ? 'Ivory mode' : 'Midnight mode'}
              className="hidden h-10 w-10 items-center justify-center rounded-lg text-fg/80 transition hover:bg-muted/10 hover:text-accent md:inline-flex"
            >
              {dark ? (
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" strokeLinecap="round" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={() => setSubscribeOpen(true)}
              className="inline-flex min-h-[38px] items-center rounded-lg bg-accent px-4 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              Subscribe
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-fg hover:bg-muted/10 md:hidden"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </nav>

        {isArticle ? (
          <div aria-hidden="true" className="h-[3px] w-full bg-transparent">
            <div
              ref={progressRef}
              className="h-full w-full origin-left bg-accent"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        ) : null}
      </header>
      {mobileOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          style={{ backgroundColor: 'color-mix(in srgb, var(--fg) 45%, transparent)' }}
          className="fixed inset-0 z-50 flex justify-end backdrop-blur-sm md:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            style={{ backgroundColor: 'var(--bg)' }}
            className="flex h-full w-72 max-w-[85vw] flex-col justify-between p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div
                style={{ borderColor: 'color-mix(in srgb, var(--muted) 22%, transparent)' }}
                className="flex items-center justify-between border-b pb-3"
              >
                <span className="font-editorial text-xl font-bold text-fg">{site.name}</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="grid h-11 w-11 place-items-center rounded-lg text-muted hover:bg-muted/10 hover:text-fg"
                >
                  ✕
                </button>
              </div>

              <p className="mt-4 px-3 text-xs font-bold uppercase tracking-wider text-muted">Sections</p>
              <ul className="mt-1 space-y-1">
                {SECTIONS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-semibold text-fg hover:bg-muted/10 hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div
                style={{ borderColor: 'color-mix(in srgb, var(--muted) 22%, transparent)' }}
                className="mt-4 border-t pt-4"
              >
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-muted hover:text-fg"
                >
                  Start Here
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-muted hover:text-fg"
                >
                  About Us
                </Link>
              </div>
            </div>

            <div
              style={{ borderColor: 'color-mix(in srgb, var(--muted) 22%, transparent)' }}
              className="space-y-2 border-t pt-4"
            >
              <button
                type="button"
                onClick={toggleTheme}
                style={{ borderColor: 'color-mix(in srgb, var(--muted) 22%, transparent)' }}
                className="flex min-h-[44px] w-full items-center justify-between rounded-lg border px-3.5 text-sm font-medium text-fg hover:bg-muted/10"
              >
                <span>{dark ? 'Ivory Light Mode' : 'Midnight Dark Mode'}</span>
                <span>{dark ? '☀️' : '🌙'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setSubscribeOpen(true);
                }}
                className="min-h-[44px] w-full rounded-lg bg-accent px-4 text-sm font-semibold text-white"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} posts={posts} />
      <SubscribeModal open={subscribeOpen} onClose={() => setSubscribeOpen(false)} />
    </>
  );
}
