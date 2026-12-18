import { site } from './site';

/**
 * Builds a complete Next.js metadata object. Paths are relative; layout.js sets metadataBase
 * so canonical and OpenGraph URLs resolve to absolute URLs.
 */
export function buildMeta({
  title,
  description,
  path = '/',
  image,
  type = 'website',
  publishedTime,
  modifiedTime,
  absoluteTitle = false,
}) {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: 'en_US',
      type,
      ...(type === 'article' ? { publishedTime, modifiedTime } : {}),
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: title }] } : {}),
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}
