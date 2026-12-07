import { notFound } from 'next/navigation';
import { ogImage, ogSize } from '@/lib/og';
import { cachedSanity } from '@/sanity/live';
import { CASE_STUDY_META_QUERY, CASE_STUDY_SLUGS_QUERY } from '@/sanity/queries';

export const alt = 'Case study by Sameer Acharya';
export const size = ogSize;
export const contentType = 'image/png';
export async function generateStaticParams() {
  const { data } = await cachedSanity({ query: CASE_STUDY_SLUGS_QUERY, perspective: 'published', stega: false });
  return data;
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { data: study } = await cachedSanity({ query: CASE_STUDY_META_QUERY, params: { slug }, perspective: 'published', stega: false });
  if (!study) notFound();
  return ogImage('Case study', study.title);
}
