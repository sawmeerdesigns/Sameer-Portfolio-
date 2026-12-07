import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { cachedSanity } from '@/sanity/live';
import { BUILD_SLUGS_QUERY, CASE_STUDY_SLUGS_QUERY } from '@/sanity/queries';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { data: studies } = await cachedSanity({ query: CASE_STUDY_SLUGS_QUERY, perspective: 'published', stega: false });
  const { data: builds } = await cachedSanity({ query: BUILD_SLUGS_QUERY, perspective: 'published', stega: false });
  return [
    { url: SITE_URL, priority: 1 },
    ...studies.map((s) => ({ url: `${SITE_URL}/work/${s.slug}`, priority: 0.8 })),
    ...builds.map((b) => ({ url: `${SITE_URL}/builds/${b.slug}`, priority: 0.7 })),
  ];
}
