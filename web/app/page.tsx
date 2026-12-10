import { draftMode } from 'next/headers';
import { Suspense } from 'react';
import { JsonLd } from '@/components/seo/JsonLd';
import { Hero, visibleSections } from '@/components/sections';
import { homeGraph } from '@/lib/structured-data';
import { cachedSanity, previewPerspective, PUBLISHED } from '@/sanity/live';
import type { LivePerspective } from 'next-sanity/live';
import { HOME_QUERY, SETTINGS_QUERY } from '@/sanity/queries';

export const metadata = { alternates: { canonical: '/' } };

export default async function Home() {
  if ((await draftMode()).isEnabled) return <Suspense><DraftHome /></Suspense>;
  return <HomeContent perspective="published" />;
}

async function DraftHome() {
  return <HomeContent perspective={await previewPerspective()} />;
}

async function HomeContent({ perspective }: { perspective: LivePerspective }) {
  const [{ data: home }, { data: settings }, { data: publishedSettings }] = await Promise.all([
    cachedSanity({ query: HOME_QUERY, perspective, stega: false }),
    cachedSanity({ query: SETTINGS_QUERY, perspective, stega: false }),
    cachedSanity({ query: SETTINGS_QUERY, ...PUBLISHED }), // for Contact; the same cached read when not previewing
  ]);
  if (!home) return null;
  const sections = visibleSections(home);

  const graph = homeGraph({
    description: settings?.seoDescription,
    socials: settings?.socialLinks ?? [],
    expertise: (sections.some((s) => s.key === 'services') ? home.services ?? [] : []).map((x) => x.title).filter((t): t is string => Boolean(t)),
  });

  return (
    <>
      <JsonLd data={graph} />
      <Hero home={home} settings={settings} />
      {sections.map(({ key, Component, n }) => <Component key={key} home={home} settings={settings} publishedSettings={publishedSettings} n={n} />)}
    </>
  );
}
