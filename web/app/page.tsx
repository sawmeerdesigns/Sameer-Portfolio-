import { draftMode } from 'next/headers';
import { Suspense } from 'react';
import { JsonLd } from '@/components/JsonLd';
import { Hero } from '@/components/sections/Hero/Hero';
import { Process } from '@/components/sections/Process/Process';
import { Services } from '@/components/sections/Services/Services';
import { Builds } from '@/components/sections/Builds/Builds';
import { Showcase } from '@/components/sections/Showcase/Showcase';
import { Contact } from '@/components/sections/Contact/Contact';
import { homeGraph } from '@/lib/schema';
import { cachedSanity, previewPerspective } from '@/sanity/live';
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
  const [{ data: home }, { data: settings }] = await Promise.all([
    cachedSanity({ query: HOME_QUERY, perspective, stega: false }),
    cachedSanity({ query: SETTINGS_QUERY, perspective, stega: false }),
  ]);
  if (!home) return null;
  // Sections switched off in Studio (Homepage → Show or hide sections) are skipped; the rest number 01, 02… in order.
  const shown = { process: home.showProcess !== false, services: home.showServices !== false, builds: home.showBuilds !== false, showcase: home.showShowcase !== false, contact: home.showContact !== false };
  const order = (Object.keys(shown) as (keyof typeof shown)[]).filter((k) => shown[k]);
  const num = (k: keyof typeof shown) => String(order.indexOf(k) + 1).padStart(2, '0');

  const graph = homeGraph({
    description: settings?.seoDescription,
    socials: settings?.socialLinks ?? [],
    expertise: (shown.services ? home.services ?? [] : []).map((x) => x.title).filter((t): t is string => Boolean(t)),
  });

  return (
    <>
      <JsonLd data={graph} />
      <Hero home={home} settings={settings} />

      {shown.process && (
      <Process home={home} n={num('process')} />
      )}

      {shown.services && (
      <Services home={home} n={num('services')} />
      )}

      {shown.builds && (
      <Builds home={home} settings={settings} n={num('builds')} />
      )}

      {shown.showcase && (
      <Showcase home={home} n={num('showcase')} />
      )}

      {shown.contact && <Contact label={`${num('contact')} / Contact`} />}
    </>
  );
}
