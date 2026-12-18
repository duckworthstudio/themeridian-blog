/**
 * Fire a GA4 custom event. Safe to call anywhere: it does nothing on the server,
 * when GA is not configured, or when an ad blocker prevented gtag from loading.
 */
export function trackEvent(name, params = {}) {
  try {
    if (typeof window === 'undefined') return;
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', name, params);
  } catch {
    // Analytics must never break the page.
  }
}
