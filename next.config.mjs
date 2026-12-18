/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  // Pre-render everything to plain HTML in ./out for Cloudflare Pages.
  output: 'export',
  // No image optimisation server exists on a static host; Sanity's CDN resizes images instead.
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
