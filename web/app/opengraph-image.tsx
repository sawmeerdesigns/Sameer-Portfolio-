import { ogImage, ogSize } from '@/lib/share-image';
import { cachedSanity, PUBLISHED } from '@/sanity/live';
import { HOME_QUERY } from '@/sanity/queries';

export const alt = 'Sameer Acharya, product designer in Kathmandu';
export const size = ogSize;
export const contentType = 'image/png';

// The title is the homepage headline from Sanity (same cached read as the page), so it changes with the hero.
export default async function Image() {
  const { data: home } = await cachedSanity({ query: HOME_QUERY, ...PUBLISHED });
  const title = [home?.heroHeadline, home?.heroHighlight].filter(Boolean).join(' ');
  return ogImage('Product designer in Kathmandu', title || 'Sameer Acharya');
}
