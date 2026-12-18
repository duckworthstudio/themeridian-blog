'use client';

import { usePathname } from 'next/navigation';
import SkeletonGate from './SkeletonGate';
import { AboutSkeleton, ArticleSkeleton, HomeSkeleton, PolicySkeleton } from './Skeletons';

function pick(pathname) {
  if (pathname === '/') return { skeleton: <HomeSkeleton />, label: 'page' };
  if (pathname.startsWith('/about')) return { skeleton: <AboutSkeleton />, label: 'page' };
  if (pathname.startsWith('/privacy-policy')) return { skeleton: <PolicySkeleton />, label: 'page' };
  if (pathname.startsWith('/blog/')) return { skeleton: <ArticleSkeleton />, label: 'article', allowSkip: true };
  return null;
}

/** Wraps each page in a skeleton that matches that page's layout. */
export default function RouteGate({ children }) {
  const pathname = usePathname() || '/';
  const config = pick(pathname);
  if (!config) return children;

  return (
    <SkeletonGate
      key={pathname}
      skeleton={config.skeleton}
      label={config.label}
      allowSkip={Boolean(config.allowSkip)}
      isPage
    >
      {children}
    </SkeletonGate>
  );
}