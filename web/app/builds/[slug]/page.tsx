import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { draftMode } from 'next/headers';
import { Suspense } from 'react';
import type { LivePerspective } from 'next-sanity/live';
import Loading from '@/app/loading';
import { Contact } from '@/components/Contact';
import { Icon } from '@/components/Icon';
import { urlFor } from '@/sanity/image';
import { cachedSanity, previewPerspective } from '@/sanity/live';
import { BUILD_META_QUERY, BUILD_QUERY, BUILD_SLUGS_QUERY } from '@/sanity/queries';
import type { BUILD_QUERY_RESULT } from '@/sanity.types';

export async function generateStaticParams() {
  const { data } = await cachedSanity({ query: BUILD_SLUGS_QUERY, perspective: 'published', stega: false });
  // Cache Components needs at least one param; until a build has a slug, prerender a 404 placeholder.
  return data.length ? data : [{ slug: 'none' }];
}

export async function generateMetadata({ params }: PageProps<'/builds/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await cachedSanity({ query: BUILD_META_QUERY, params: { slug }, perspective: 'published', stega: false });
  if (!data) return {};
  return {
    title: data.title,
    description: data.summary,
    alternates: { canonical: `/builds/${slug}` },
    openGraph: { type: 'article', siteName: 'Sameer Acharya', locale: 'en_US', title: data.title ?? undefined, description: data.summary ?? undefined },
  };
}

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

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
  const { data: b } = await cachedSanity({ query: BUILD_QUERY, params: { slug }, perspective, stega: false });
  if (!b) notFound();

  const meta = [['Status', b.status], ['Year', b.year], ['Language', b.language], ['Stack', b.stack?.join(' · ')]].filter(
    (m): m is [string, string] => Boolean(m[1]),
  );
  const shots = b.screenshots?.filter((s) => s.asset) ?? [];
  // Without a demo video, the first screenshot takes its place at the top.
  const preview = b.video?.url ? null : shots.shift();

  return (
    <>
      <section className="wrap cs-hero">
        <Link className="cs-back" href="/#builds"><Icon name="back" />Builds</Link>
        <h1>{b.title}</h1>
        <p className="cs-summary">{b.summary}</p>
        {(b.liveUrl || b.repositoryUrl) && (
          <div className="code-links">
            {b.liveUrl && <a className="text-link" href={b.liveUrl} {...ext}>Live demo</a>}
            {b.repositoryUrl && <a className="text-link" href={b.repositoryUrl} {...ext}>Repository</a>}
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
            {!b.story.trimStart().startsWith('## ') && <h2>Why I built it</h2>}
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
      <Contact label="Contact" />
    </>
  );
}
