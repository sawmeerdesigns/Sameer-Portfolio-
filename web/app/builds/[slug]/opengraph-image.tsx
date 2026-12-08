import { ogImage, ogSize } from '@/lib/og';
import { cachedSanity } from '@/sanity/live';
import { BUILD_META_QUERY } from '@/sanity/queries';

// Share image per build, in the same layout as the homepage's: status and year top right, the build's name large.
// The build collects image metadata once without a slug, so a missing slug reads nothing.
const meta = async (slug?: string) =>
  slug ? (await cachedSanity({ query: BUILD_META_QUERY, params: { slug }, perspective: 'published', stega: false })).data : null;

// Next 16: generateImageMetadata gets params as a plain object; the image function gets a promise.
export async function generateImageMetadata({ params }: { params: { slug?: string } }) {
  const b = await meta(params?.slug);
  return [{ id: 'og', size: ogSize, contentType: 'image/png', alt: b?.title ? `${b.title}, a build by Sameer Acharya` : 'A build by Sameer Acharya' }];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const b = await meta((await params).slug);
  return ogImage([b?.status, b?.year].filter(Boolean).join(' · ') || 'Build', b?.title ?? 'Sameer Acharya');
}
