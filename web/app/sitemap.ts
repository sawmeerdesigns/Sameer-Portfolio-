import type { MetadataRoute } from 'next';
import { studies } from '@/content/studies';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    ...studies.map((s) => ({ url: `${SITE_URL}/work/${s.slug}`, priority: 0.8 })),
  ];
}
