import type { MetadataRoute } from 'next';
import { cacheLife } from 'next/cache';
import { SITE_URL } from '@/lib/site';
import { sanityFetch } from '@/sanity/live';
import { SITEMAP_QUERY } from '@/sanity/queries';

// Live updates only refresh cached results for documents already in them, so a build that gets
// its first slug would never reach a list cached forever. The list re-reads Sanity every hour.
async function sitemapData() {
  'use cache';
  cacheLife('hours');
  const { data } = await sanityFetch({ query: SITEMAP_QUERY, perspective: 'published', stega: false });
  return data;
}

// lastmod = when the content was last edited in Sanity, never the build time.
const latest = (dates: string[]) => (dates.length ? new Date(dates.reduce((a, b) => (a > b ? a : b))) : undefined);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { home, builds } = await sitemapData();
  return [
    { url: SITE_URL, lastModified: latest(home), priority: 1 },
    ...builds.map((b) => ({ url: `${SITE_URL}/builds/${b.slug}`, lastModified: new Date(b._updatedAt), priority: 0.7 })),
  ];
}
