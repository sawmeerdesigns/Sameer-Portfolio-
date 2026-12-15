import Link from 'next/link';
import { externalLink, Icon } from '@/components/ui/Icon/Icon';
import { urlFor } from '@/sanity/image';
import type { BUILD_QUERY_RESULT } from '@/sanity.types';

type Build = NonNullable<BUILD_QUERY_RESULT>;
type Screenshot = NonNullable<Build['screenshots']>[number];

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

// The build write-up: hero (title, summary, links, facts), then video or first screenshot, story and screenshots.
export function BuildPost({ b }: { b: Build }) {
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
    </>
  );
}
