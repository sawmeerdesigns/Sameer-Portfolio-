import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// Open to every crawler, AI search and training bots included: the policy the site launched with, kept for
// visibility in AI answers (see docs/seo/GEO-STRATEGY.md to opt out of training). API routes are not pages.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${SITE_URL}/sitemap.xml` };
}
