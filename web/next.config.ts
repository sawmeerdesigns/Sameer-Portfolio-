import type { NextConfig } from 'next';
import { sanity } from 'next-sanity/live/cache-life';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Sanity content is cached until <SanityLive /> revalidates it on publish.
  cacheLife: { default: sanity },
};

export default nextConfig;
