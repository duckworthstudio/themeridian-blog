// Remembers where the reader was, so "Back" returns to the exact spot.

export const FROM_KEY = 'blog:came-from';
export const FILTER_KEY = 'blog:filters';
const SCROLL_PREFIX = 'blog:scroll:';
const ARRIVAL_MAX_AGE = 10000; // ms: a back/forward arrival is only honoured briefly

export function saveScroll(path) {
  try {
    window.sessionStorage.setItem(SCROLL_PREFIX + path, String(Math.round(window.scrollY)));
  } catch {
    // Storage can be unavailable (private mode); back then simply opens at the top.
  }
}

export function readScroll(path) {
  try {
    const raw = window.sessionStorage.getItem(SCROLL_PREFIX + path);
    if (raw === null) return null;
    const value = Number(raw);
    return Number.isFinite(value) && value >= 0 ? value : null;
  } catch {
    return null;
  }
}

// Set when the browser's back/forward moved the reader to another page.
let historyArrivalAt = null;

export function markHistoryArrival() {
  historyArrivalAt = Date.now();
}

const arrivalIsFresh = () => historyArrivalAt !== null && Date.now() - historyArrivalAt < ARRIVAL_MAX_AGE;

/** Looks without clearing the flag. */
export function peekHistoryArrival() {
  return arrivalIsFresh();
}

/** Reads and clears the flag. */
export function consumeHistoryArrival() {
  const fresh = arrivalIsFresh();
  historyArrivalAt = null;
  return fresh;
}