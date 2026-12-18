'use client';

const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'l8o3bm91';
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

export const LIVE_POSTS_QUERY = `*[_type == "post" && defined(slug.current) && publishedAt <= now()]
  | order(publishedAt desc){
    _id,
    featured,
    title,
    "slug": slug.current,
    publishedAt,
    excerpt,
    category,
    author,
    estimatedReadTime,
    videoUrl,
    "likes": coalesce(likes, 0),
    "dislikes": coalesce(dislikes, 0),
    "loves": coalesce(loves, 0),
    "shares": coalesce(shares, 0),
    "commentCount": count(*[_type == "comment" && references(^._id) && approved == true]),
    coverImage{ alt, "url": asset->url }
  }`;

export const LIVE_JOBS_QUERY = `*[_type == "job" && publishedAt <= now()]
  | order(coalesce(featured, false) desc, publishedAt desc){
    _id, featured, title, "slug": slug.current, company,
    "logoUrl": companyLogo.asset->url, category, jobType, workMode,
    location, salary, experienceLevel, summary, responsibilities, applyUrl, deadline, publishedAt
  }`;

export const LIVE_VIDEOS_QUERY = `*[
  (_type == "video" && defined(slug.current) && (defined(videoUrl) || defined(videoFile.asset)) && publishedAt <= now()) ||
  (_type == "post" && defined(slug.current) && defined(videoUrl) && videoUrl != "" && publishedAt <= now())
] | order(publishedAt desc){
  _id, _type, featured, title, "slug": slug.current, publishedAt,
  "excerpt": coalesce(description, excerpt), category, author, duration, sourceName,
  "likes": coalesce(likes, 0), "dislikes": coalesce(dislikes, 0),
  "loves": coalesce(loves, 0), "shares": coalesce(shares, 0),
  "commentCount": count(*[_type == "comment" && references(^._id) && approved == true]),
  "videoUrl": coalesce(videoUrl, videoFile.asset->url), videoCaption,
  "coverImage": coalesce(thumbnail{ alt, "url": asset->url }, coverImage{ alt, "url": asset->url })
}`;

export async function fetchSanityLive(query) {
  if (!/^[a-z0-9-]+$/.test(PROJECT_ID)) return null;
  const url = `https://${PROJECT_ID}.apicdn.sanity.io/v2025-01-01/data/query/${DATASET}?query=${encodeURIComponent(query)}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) return null;
  const json = await res.json();
  return json?.result ?? null;
}

export function readCache(key) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function writeCache(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

/** Subscribes to Sanity real-time mutations and triggers onUpdate() immediately on publish. */
export function subscribeToSanityChanges(groqFilter, onUpdate) {
  if (typeof window === 'undefined' || !/^[a-z0-9-]+$/.test(PROJECT_ID)) return () => {};

  const listenUrl = `https://${PROJECT_ID}.apicdn.sanity.io/v2025-01-01/data/listen/${DATASET}?query=${encodeURIComponent(groqFilter)}&includeResult=false`;
  let es;
  try {
    es = new EventSource(listenUrl);
    es.addEventListener('mutation', () => {
      onUpdate();
    });
  } catch {}

  const poll = setInterval(onUpdate, 20000);

  return () => {
    if (es) es.close();
    clearInterval(poll);
  };
}
