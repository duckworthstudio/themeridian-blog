// Central, build-time site configuration. Every value comes from NEXT_PUBLIC_* env vars,
// which Next.js inlines into both server and client bundles.

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const site = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || 'theMeridian',
  tagline: 'Clear writing worth five minutes',
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION ||
    'A global digital magazine covering technology, business, fashion, and culture for curious readers everywhere.',
  url: rawUrl.replace(/\/+$/, ''),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
};

export const analyticsIds = {
  ga: process.env.NEXT_PUBLIC_GA_ID || '',
  clarity: process.env.NEXT_PUBLIC_CLARITY_ID || '',
};

export const ads = {
  client: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || '',
  slotTop: process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOP || '',
  slotBottom: process.env.NEXT_PUBLIC_ADSENSE_SLOT_BOTTOM || '',
};

const giscus = {
  repo: process.env.NEXT_PUBLIC_GISCUS_REPO || '',
  repoId: process.env.NEXT_PUBLIC_GISCUS_REPO_ID || '',
  category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY || '',
  categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID || '',
};

const cusdis = {
  appId: process.env.NEXT_PUBLIC_CUSDIS_APP_ID || '',
  host: (process.env.NEXT_PUBLIC_CUSDIS_HOST || 'https://cusdis.com').replace(/\/+$/, ''),
};

const giscusReady = Boolean(giscus.repo && giscus.repoId && giscus.category && giscus.categoryId);
const cusdisReady = Boolean(cusdis.appId);

export const comments = {
  provider: giscusReady ? 'giscus' : cusdisReady ? 'cusdis' : null,
  enabled: giscusReady || cusdisReady,
  giscus,
  cusdis,
};
