const dateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC', // same output on server and client, so no hydration mismatch
});

export function formatDate(iso) {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? '' : dateFormatter.format(date);
}

export function readTimeLabel(minutes) {
  const n = Math.max(1, Math.round(Number(minutes) || 1));
  return `${n} min read`;
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatCommentCount(count = 0) {
  const n = Number(count) || 0;
  if (n >= 1000000) return `${(n / 1000000).toFixed(1).replace(/\.0$/, "")}m comments`;
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k comments`;
  return `${n} ${n === 1 ? "comment" : "comments"}`;
}
