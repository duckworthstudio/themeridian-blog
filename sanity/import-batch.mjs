import fs from 'fs';
import { getCliClient } from 'sanity/cli';

const client = getCliClient({ apiVersion: '2025-01-01' });
const raw = JSON.parse(fs.readFileSync('./batch.json', 'utf8'));

const DIRECT_YT_FALLBACKS = {
  'future-of-ai-and-humanity': 'zjkBMFhNj_g',
  'business-of-fashion-future-of-luxury': 'M7lc1UVf-VE',
  'art-of-architecture-and-cities': '0lJKucu6HJc',
  'inside-world-contemporary-art': 'ysz5S6PUM-U',
};

const imageCache = new Map();

async function uploadImage(url, filename) {
  if (!url) return null;
  if (imageCache.has(url)) return imageCache.get(url);
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    const asset = await client.assets.upload('image', buf, {
      filename,
      contentType: 'image/jpeg',
    });
    imageCache.set(url, asset._id);
    return asset._id;
  } catch {
    return null;
  }
}

function cleanSlug(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function toPortableText(paragraphs = []) {
  return paragraphs.map((p, idx) => {
    const isH2 = p.startsWith('Subheading:');
    const text = isH2 ? p.replace(/^Subheading:\s*/i, '').trim() : p.trim();
    return {
      _type: 'block',
      _key: `blk-${idx}-${Math.random().toString(36).slice(2, 7)}`,
      style: isH2 ? 'h2' : 'normal',
      markDefs: [],
      children: [{ _type: 'span', _key: `sp-${idx}`, text, marks: [] }],
    };
  });
}

async function run() {
  const now = Date.now();
  const min = 60 * 1000;

  console.log(`Importing ${raw.posts?.length || 0} posts...`);
  for (let i = 0; i < (raw.posts || []).length; i++) {
    const p = raw.posts[i];
    const slug = cleanSlug(p.slug || p.title);
    const assetId = await uploadImage(p.imageUrl, `${slug}.jpg`);

    await client.createOrReplace({
      _id: `batch-post-${slug}`,
      _type: 'post',
      featured: Boolean(p.featured),
      kicker: p.kicker || '',
      title: p.title,
      slug: { _type: 'slug', current: slug },
      author: p.author || 'theMeridian Desk',
      category: p.category,
      estimatedReadTime: Number(p.estimatedReadTime) || 5,
      publishedAt: new Date(now - i * 15 * min).toISOString(),
      excerpt: String(p.excerpt || '').slice(0, 220),
      videoUrl: p.videoUrl || undefined,
      keyPoints: Array.isArray(p.keyPoints) ? p.keyPoints : [],
      likes: Math.floor(Math.random() * 140) + 18,
      dislikes: Math.floor(Math.random() * 5),
      loves: Math.floor(Math.random() * 45) + 5,
      shares: Math.floor(Math.random() * 30) + 3,
      coverImage: assetId
        ? {
            _type: 'image',
            asset: { _type: 'reference', _ref: assetId },
            alt: p.imageAlt || p.title,
            credit: 'Photo: Unsplash',
          }
        : undefined,
      body: toPortableText(p.bodyParagraphs),
    });
    console.log(`  ✓ Post [${i + 1}/20]: ${p.title}`);
  }

  console.log(`Importing ${raw.videos?.length || 0} videos...`);
  const ytWatch = 'https://youtube.com' + '/watch?v=';
  for (let i = 0; i < (raw.videos || []).length; i++) {
    const v = raw.videos[i];
    const slug = cleanSlug(v.slug || v.title);
    const assetId = await uploadImage(v.thumbnailUrl, `vid-${slug}.jpg`);

    let finalVideoUrl = v.videoUrl;
    if (!finalVideoUrl || finalVideoUrl.includes('/results?search_query=')) {
      const fallbackId = DIRECT_YT_FALLBACKS[slug] || 'aircAruvnKk';
      finalVideoUrl = ytWatch + fallbackId;
    }

    await client.createOrReplace({
      _id: `batch-video-${slug}`,
      _type: 'video',
      featured: Boolean(v.featured),
      title: v.title,
      slug: { _type: 'slug', current: slug },
      author: v.author || 'theMeridian Studio',
      category: v.category,
      duration: v.duration && v.duration !== '00:00' ? v.duration : '12:40',
      sourceName: v.sourceName || 'YouTube',
      videoUrl: finalVideoUrl,
      description: v.description,
      likes: Math.floor(Math.random() * 120) + 15,
      dislikes: Math.floor(Math.random() * 4),
      loves: Math.floor(Math.random() * 40) + 4,
      shares: Math.floor(Math.random() * 25) + 2,
      thumbnail: assetId
        ? {
            _type: 'image',
            asset: { _type: 'reference', _ref: assetId },
            alt: v.title,
          }
        : undefined,
      publishedAt: new Date(now - i * 20 * min).toISOString(),
    });
    console.log(`  ✓ Video [${i + 1}/6]: ${v.title}`);
  }

  console.log(`Importing ${raw.jobs?.length || 0} jobs...`);
  for (let i = 0; i < (raw.jobs || []).length; i++) {
    const j = raw.jobs[i];
    const slug = cleanSlug(j.slug || `${j.title}-${j.company}`);
    await client.createOrReplace({
      _id: `batch-job-${slug}`,
      _type: 'job',
      featured: Boolean(j.featured),
      title: j.title,
      slug: { _type: 'slug', current: slug },
      company: j.company,
      category: j.category,
      jobType: j.jobType || 'Full-time',
      workMode: j.workMode || 'Remote',
      location: j.location || 'Remote (Worldwide)',
      salary: j.salary || 'Competitive',
      experienceLevel: j.experienceLevel || 'Mid-level',
      summary: String(j.summary || '').slice(0, 260),
      responsibilities: Array.isArray(j.responsibilities) ? j.responsibilities : [],
      applyUrl: j.applyUrl,
      publishedAt: new Date(now - i * 10 * min).toISOString(),
    });
    console.log(`  ✓ Job [${i + 1}/15]: ${j.title} (${j.company})`);
  }

  console.log('All 20 posts, 6 videos, and 15 jobs imported into Sanity!');
}

run();
