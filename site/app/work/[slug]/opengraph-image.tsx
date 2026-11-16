import { studies } from '@/content/studies';
import { ogImage, ogSize } from '@/lib/og';

export const alt = 'Case study by Sameer Acharya';
export const size = ogSize;
export const contentType = 'image/png';
export const generateStaticParams = () => studies.map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = studies.find((x) => x.slug === slug);
  return ogImage('Case study', s?.title ?? 'Case study');
}
