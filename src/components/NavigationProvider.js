'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const SlowNavContext = createContext(() => {});

export function NavigationProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, setPending] = useState(false);
  const timerRef = useRef(null);

  const go = useCallback(
    (href) => {
      if (!href || href === pathname) return;
      setPending(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setPending(false), 6000);
      router.push(href);
    },
    [pathname, router]
  );

  useEffect(() => {
    clearTimeout(timerRef.current);
    setPending(false);
  }, [pathname]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <SlowNavContext.Provider value={go}>
      {children}

      {pending ? (
        <div
          role="status"
          aria-live="polite"
          style={{ backgroundColor: 'var(--bg)' }}
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-hidden px-4 pt-8 sm:px-6"
        >
          <span className="sr-only">Loading article…</span>
          <div className="mx-auto max-w-3xl">
            <div className="sk h-4 w-28 rounded" />
            <div className="sk mt-4 h-10 w-full rounded-lg" />
            <div className="sk mt-2.5 h-10 w-4/5 rounded-lg" />
            <div className="sk mt-4 h-5 w-full rounded" />
            <div className="sk mt-2 h-5 w-2/3 rounded" />
            <div className="sk mt-5 h-4 w-48 rounded" />
            <div className="sk mt-8 aspect-[16/9] w-full rounded-2xl" />
            <div className="mt-8 space-y-3">
              <div className="sk h-4 w-full rounded" />
              <div className="sk h-4 w-full rounded" />
              <div className="sk h-4 w-5/6 rounded" />
            </div>
          </div>
        </div>
      ) : null}
    </SlowNavContext.Provider>
  );
}

export function useSlowNavigate() {
  return useContext(SlowNavContext);
}

export default NavigationProvider;
