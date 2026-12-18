'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FROM_KEY } from '@/lib/scrollMemory';

/**
 * "Back to all posts". When the reader came from the home page it uses the browser's own
 * back step, which returns them to the exact spot they left. Otherwise it is a normal link.
 */
export default function BackLink({ children, className }) {
  const router = useRouter();

  const handleClick = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    try {
      const raw = window.sessionStorage.getItem(FROM_KEY);
      const info = raw ? JSON.parse(raw) : null;
      if (info && info.from === '/' && info.to === window.location.pathname) {
        event.preventDefault();
        router.back();
      }
    } catch {
      // Fall through to the normal link.
    }
  };

  return (
    <Link href="/" onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}