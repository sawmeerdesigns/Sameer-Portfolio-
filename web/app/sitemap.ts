import type { MetadataRoute } from 'next';
import { cacheLife } from 'next/cache';
import { SITE_URL } from '@/lib/site';
import { sanityFetch } from '@/sanity/live';
import { BUILD_SLUGS_QUERY } from '@/sanity/queries';

// Live updates only refresh cached results for documents already in them, so a build that gets
// its first slug would never reach a list cached forever. The list re-reads Sanity every hour.
async function buildSlugs() {
  'use cache';
  cacheLife('hours');
  const { data } = await sanityFetch({ query: BUILD_SLUGS_QUERY, perspective: 'published', stega: false });
  return data;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    { url: SITE_URL, priority: 1 },
    ...(await buildSlugs()).map((b) => ({ url: `${SITE_URL}/builds/${b.slug}`, priority: 0.7 })),
  ];
}
