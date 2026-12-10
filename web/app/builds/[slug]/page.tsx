import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { draftMode } from 'next/headers';
import { Suspense } from 'react';
import type { LivePerspective } from 'next-sanity/live';
import Loading from '@/app/loading';
import { Contact } from '@/components/sections/Contact/Contact';
import { externalLink, Icon } from '@/components/ui/Icon/Icon';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildGraph } from '@/lib/structured-data';
import { OG_BASE } from '@/lib/site';
import { urlFor } from '@/sanity/image';
import { cachedSanity, previewPerspective, PUBLISHED } from '@/sanity/live';
import { BUILD_META_QUERY, BUILD_QUERY, BUILD_SLUGS_QUERY, SETTINGS_QUERY } from '@/sanity/queries';
import type { BUILD_QUERY_RESULT } from '@/sanity.types';
import './build.css';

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

type Screenshot = NonNullable<NonNullable<BUILD_QUERY_RESULT>['screenshots']>[number];
function Shot({ s, eager }: { s: Screenshot; eager?: boolean }) {
  return (
    <figure className="build-media">
      {/* eslint-disable-next-line @next/next/no-img-element -- Sanity CDN resizes */}
      <img src={urlFor(s).width(1600).url()} alt={s.alt ?? ''} loading={eager ? 'eager' : 'lazy'} />
      {s.caption && <figcaption className="mono">{s.caption}</figcaption>}
    </figure>
  );
}

// The story is plain text: blank lines split blocks, "## " starts a heading, lines starting "- " form a list.
function Story({ text }: { text: string }) {
  return text.split(/\n\s*\n/).map((block, i) => {
    if (block.startsWith('## ')) return <h2 key={i}>{block.slice(3).trim()}</h2>;
    const lines = block.split('\n');
    if (lines.every((l) => l.startsWith('- '))) return <ul key={i}>{lines.map((l) => <li key={l}>{l.slice(2)}</li>)}</ul>;
    return <p key={i}>{block}</p>;
  });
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

  const meta = [['Status', b.status], ['Year', b.year], ['Language', b.language], ['Stack', b.stack?.join(' · ')]].filter(
    (m): m is [string, string] => Boolean(m[1]),
  );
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
    video: b.video?.url ? { url: b.video.url, mimeType: b.video.mimeType, uploadDate: b.video._createdAt } : null,
  });
  // Without a demo video, the first screenshot takes its place at the top.
  const preview = b.video?.url ? null : shots.shift();

  return (
    <>
      <JsonLd data={graph} />
      <section className="wrap cs-hero">
        <Link className="cs-back" href="/#builds"><Icon name="back" />Builds</Link>
        <h1>{b.title}</h1>
        <p className="cs-summary">{b.summary}</p>
        {(b.liveUrl || b.repositoryUrl) && (
          <div className="code-links">
            {b.liveUrl && <a className="text-link" href={b.liveUrl} {...externalLink}>Live demo</a>}
            {b.repositoryUrl && <a className="text-link" href={b.repositoryUrl} {...externalLink}>Repository</a>}
          </div>
        )}
        <dl className="cs-meta">{meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>
      <article className="wrap build-post">
        {b.video?.url && (
          <figure className="build-media">
            <video controls playsInline preload="metadata" aria-label={`Demo of ${b.title}`}>
              <source src={b.video.url} type={b.video.mimeType ?? undefined} />
            </video>
          </figure>
        )}
        {preview && <Shot s={preview} eager />}
        {b.story && (
          <section>
            {/* A story without its own headings gets one; a story with headings may open with a lead paragraph. */}
            {!/^## /m.test(b.story) && <h2>Why I built it</h2>}
            <Story text={b.story} />
          </section>
        )}
        {shots.length > 0 && (
          <section>
            <h2>What I built</h2>
            {shots.map((s) => <Shot key={s._key} s={s} />)}
          </section>
        )}
      </article>
      <Contact label="Contact" settings={settings} />
    </>
  );
}
