import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { draftMode } from 'next/headers';
import { Suspense } from 'react';
import type { LivePerspective } from 'next-sanity/live';
import Loading from '@/app/loading';
import { Contact } from '@/components/sections/Contact/Contact';
import { BuildPost } from '@/components/build/BuildPost';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildGraph } from '@/lib/structured-data';
import { OG_BASE } from '@/lib/site';
import { urlFor } from '@/sanity/image';
import { cachedSanity, previewPerspective, PUBLISHED } from '@/sanity/live';
import { BUILD_META_QUERY, BUILD_QUERY, BUILD_SLUGS_QUERY, SETTINGS_QUERY } from '@/sanity/queries';

export async function generateStaticParams() {
  const { data } = await cachedSanity({ query: BUILD_SLUGS_QUERY, ...PUBLISHED });
  // Cache Components needs at least one param; until a build has a slug, prerender a 404 placeholder.
  return data.length ? data : [{ slug: 'none' }];
}

export async function generateMetadata({ params }: PageProps<'/builds/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await cachedSanity({ query: BUILD_META_QUERY, params: { slug }, ...PUBLISHED });
  // Unknown slug: 404 here, before the page streams, so the response status is a real 404 (not a 200 "soft 404").
  if (!data) notFound();
  // Search results show about 160 characters: the optional SEO description, else the summary.
  const description = data.seoDescription ?? data.summary;
  return {
    title: data.title,
    description,
    alternates: { canonical: `/builds/${slug}` },
    openGraph: { ...OG_BASE, type: 'article', title: data.title, description },
    twitter: { card: 'summary_large_image', title: data.title, description },
  };
}

export default function Build({ params }: PageProps<'/builds/[slug]'>) {
  return <Suspense fallback={<Loading />}><BuildRoute params={params} /></Suspense>;
}

async function BuildRoute({ params }: Pick<PageProps<'/builds/[slug]'>, 'params'>) {
  const { slug } = await params;
  const perspective = (await draftMode()).isEnabled ? await previewPerspective() : 'published';
  return <BuildContent slug={slug} perspective={perspective} />;
}

async function BuildContent({ slug, perspective }: { slug: string; perspective: LivePerspective }) {
  const [{ data: b }, { data: settings }] = await Promise.all([
    cachedSanity({ query: BUILD_QUERY, params: { slug }, perspective, stega: false }),
    cachedSanity({ query: SETTINGS_QUERY, ...PUBLISHED }), // for Contact
  ]);
  if (!b) notFound();

  const shots = b.screenshots?.filter((s) => s.asset) ?? [];
  const graph = buildGraph({
    slug,
    title: b.title,
    description: b.seoDescription ?? b.summary,
    year: b.year,
    language: b.language,
    repositoryUrl: b.repositoryUrl,
    liveUrl: b.liveUrl,
    images: shots.map((s) => urlFor(s).width(1600).url()),
    video: b.video?.url ? { url: b.video.url, mimeType: b.video.mimeType, uploadDate: b.video._createdAt, seconds: b.videoSeconds } : null,
  });
  return (
    <>
      <JsonLd data={graph} />
      <BuildPost b={b} />
      <Contact settings={settings} />
    </>
  );
}
