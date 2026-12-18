'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

function getBrowserSummary() {
  if (typeof navigator === 'undefined') return '';
  const ua = navigator.userAgent || '';
  let browser = 'Browser';
  if (ua.includes('Edg/')) browser = 'Edge';
  else if (ua.includes('Chrome/')) browser = 'Chrome';
  else if (ua.includes('Safari/') && !ua.includes('Chrome')) browser = 'Safari';
  else if (ua.includes('Firefox/')) browser = 'Firefox';

  let os = 'OS';
  if (ua.includes('Windows')) os = 'Windows';
  else if (ua.includes('Mac OS')) os = 'macOS';
  else if (ua.includes('Android')) os = 'Android';
  else if (ua.includes('iPhone') || ua.includes('iPad')) os = 'iOS';
  else if (ua.includes('Linux')) os = 'Linux';

  return `${browser} on ${os}`;
}

export default function TelemetryTracker() {
  const pathname = usePathname();
  const lastLoggedPath = useRef('');

  // 1. Log page visits (path, referrer, browser/OS; Cloudflare adds country & city)
  useEffect(() => {
    if (!pathname || lastLoggedPath.current === pathname) return;
    lastLoggedPath.current = pathname;

    const timer = setTimeout(() => {
      fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'visit',
          path: pathname,
          browser: getBrowserSummary(),
          referrer: typeof document !== 'undefined' ? document.referrer || 'Direct' : 'Direct',
        }),
      }).catch(() => {});
    }, 1200);

    return () => clearTimeout(timer);
  }, [pathname]);

  // 2. Capture any client-side JS errors or issues visitors hit
  useEffect(() => {
    const sendError = (errorType, message) => {
      if (!message) return;
      fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'error',
          errorType,
          message: String(message).slice(0, 1000),
          path: window.location.pathname,
          device: getBrowserSummary(),
        }),
      }).catch(() => {});
    };

    const onError = (event) => {
      sendError('JS Error', event?.message || 'Script error');
    };

    const onRejection = (event) => {
      const reason = event?.reason?.message || String(event?.reason || 'Unhandled promise rejection');
      sendError('Promise Error', reason);
    };

    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onRejection);
    return () => {
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onRejection);
    };
  }, []);

  return null;
}
