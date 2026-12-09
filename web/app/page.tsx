import Link from 'next/link';
import { draftMode } from 'next/headers';
import { Suspense, type CSSProperties } from 'react';
import { Contact } from '@/components/Contact';
import { CopyEmail } from '@/components/CopyEmail';
import { externalLink, Icon, NewTab } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { homeGraph } from '@/lib/schema';
import { cachedSanity, previewPerspective } from '@/sanity/live';
import type { LivePerspective } from 'next-sanity/live';
import { HOME_QUERY, SETTINGS_QUERY } from '@/sanity/queries';
import { urlFor } from '@/sanity/image';

const w = (px: number) => ({ width: `${px}px` }) as CSSProperties;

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
  const githubUrl = settings?.socialLinks?.find((s) => s.platform === 'GitHub')?.url;
  // Sections switched off in Studio (Homepage → Show or hide sections) are skipped; the rest number 01, 02… in order.
  const shown = { process: home.showProcess !== false, services: home.showServices !== false, builds: home.showBuilds !== false, showcase: home.showShowcase !== false, contact: home.showContact !== false };
  const order = (Object.keys(shown) as (keyof typeof shown)[]).filter((k) => shown[k]);
  const num = (k: keyof typeof shown) => String(order.indexOf(k) + 1).padStart(2, '0');

  const showcaseTiles = home.showcase?.some((x) => x.asset) ? home.showcase.filter((x) => x.asset).map((x) => (
            <figure key={x._key} className={x.caption ? 'tile tile-img has-cap' : 'tile tile-img'}>
              {/* eslint-disable-next-line @next/next/no-img-element -- Sanity CDN resizes */}
              <img src={urlFor(x).width(576).height(304).url()} alt={x.alt ?? ''} loading="lazy" />
              {x.caption && <figcaption className="tile-cap">{x.caption}</figcaption>}
            </figure>
          )) : <>
          <div className="tile" role="img" aria-label="Button states">
            <div className="tile-states"><span className="st">Default</span><span className="st st-hover">Hover</span><span className="st st-focus">Focus</span></div>
            <div className="tile-cap">Button states</div>
          </div>
          <div className="tile" role="img" aria-label="Brand colour ramp">
            <div className="tile-ramp">{['#f1cc70', '#e4b64e', '#c9a24b', '#9a7628', '#765a1b'].map((c) => <i key={c} style={{ background: c }} />)}</div>
            <div className="tile-hex mono">{['300', '400', '500', '700', '800'].map((n) => <span key={n}>{n}</span>)}</div>
            <div className="tile-cap">Brand ramp</div>
          </div>
          <div className="tile" role="img" aria-label="Type scale">
            <div className="tile-type">{[40, 24, 16].map((s) => <span key={s} style={{ fontSize: s }}>Aa</span>)}</div>
            <div className="tile-cap">Manrope · 40 / 24 / 16</div>
          </div>
          <div className="tile" role="img" aria-label="Form field error state">
            <div className="tile-field"><span className="tf-label">Email</span><span className="tf-input">sameer@</span><span className="tf-error">Enter a full email address</span></div>
            <div className="tile-cap">Error state</div>
          </div>
          <div className="tile" role="img" aria-label="Spacing scale">
            <div className="tile-space">{[4, 8, 12, 16, 24, 32, 48].map((px) => <i key={px} style={w(px)} />)}</div>
            <div className="tile-cap">Spacing · 4px grid</div>
          </div>
          <div className="tile" role="img" aria-label="Segmented control">
            <div className="tile-seg"><span>Day</span><span className="is-on">Week</span><span>Month</span></div>
            <div className="tile-cap">Segmented control</div>
          </div>
          </>;

  const graph = homeGraph({
    description: settings?.seoDescription,
    socials: settings?.socialLinks ?? [],
    expertise: (shown.services ? home.services ?? [] : []).map((x) => x.title).filter((t): t is string => Boolean(t)),
  });

  return (
    <>
      <JsonLd data={graph} />
      <section className="wrap hero">
        {home.heroEyebrow && <p className="eyebrow">{home.heroEyebrow}</p>}
        <h1>{home.heroHeadline}{home.heroHighlight && <> <span>{home.heroHighlight}</span></>}</h1>
        <p className="intro">{home.heroIntro}</p>
        <div className="hero-actions">
          {settings?.contactEmail && <CopyEmail email={settings.contactEmail} />}
          {settings?.resumeUrl && (
            <a className="button" href={settings.resumeUrl} {...externalLink}>Resume <Icon name="arrow" /><NewTab text=" (PDF, opens in a new tab)" /></a>
          )}
        </div>
      </section>

      {shown.process && (
      <section className="wrap section" id="process">
        <div className="section-head">
          <div><p className="section-label">{num('process')} / How I work</p><h2 className="section-title">Understand, simplify, refine</h2></div>
          <p className="section-note">A process shaped around the problem</p>
        </div>
        <div className="process-grid">
          {home.processSteps?.map((p, i) => (
            <article key={p._key} className="process"><div className="process-num">{String(i + 1).padStart(2, '0')}</div><h3>{p.title}</h3><p>{p.description}</p></article>
          ))}
        </div>
      </section>
      )}

      {shown.services && (
      <section className="wrap section" id="services">
        <div className="section-head"><div><p className="section-label">{num('services')} / What I do</p><h2 className="section-title">From first question to final detail</h2></div></div>
        <div className="services">
          {home.services?.map((x) => <div key={x._key} className="service"><span>{x.title}</span><span>{x.description}</span></div>)}
        </div>
      </section>
      )}

      {shown.builds && (
      <section className="wrap section" id="builds">
        <div className="section-head">
          <div><p className="section-label">{num('builds')} / Design meets code</p><h2 className="section-title">I design it, and I understand how it ships</h2></div>
          <p className="section-note">Builds I designed and wrote, open on GitHub</p>
        </div>
        <div className="code-grid">
          {home.builds?.map((b) => (
            <article key={b._id} className="code-project">
              <div className="code-top mono"><span>{b.status} · {b.year}</span>{b.language && <span>{b.language}</span>}</div>
              <h3>{b.slug ? <Link className="card-link" href={`/builds/${b.slug}`}>{b.title}</Link> : b.title}</h3>
              <p>{b.summary}</p>
              {b.stack && <div className="stack mono">{b.stack.join(' · ')}</div>}
              <div className="code-links">
                {b.liveUrl && <a className="text-link" href={b.liveUrl} {...externalLink}>Live demo<NewTab /></a>}
                {b.repositoryUrl && <a className="text-link" href={b.repositoryUrl} {...externalLink}>Repository<NewTab /></a>}
              </div>
            </article>
          ))}
        </div>
        <div className="code-foot">
          <p>More experiments and source on GitHub</p>
          {githubUrl && <a className="button" href={`${githubUrl.replace(/\/$/, '')}?tab=repositories`} aria-label="View all repositories on GitHub (opens in a new tab)" {...externalLink}>View all <Icon name="arrow" /></a>}
        </div>
      </section>
      )}

      {shown.showcase && (
      <section className="section" aria-labelledby="details-title">
        <div className="wrap section-head">
          <div><p className="section-label">{num('showcase')} / {home.showcaseLabel ?? 'Designed by me'}</p><h2 className="section-title" id="details-title">{home.showcaseTitle ?? 'A few things I designed'}</h2></div>
          {home.showcaseNote && <p className="section-note">{home.showcaseNote}</p>}
        </div>
        {/* Endless strip: the tiles run twice so the loop is seamless; the copy is hidden from assistive tech.
            Hover or focus pauses it; with reduced motion it stops and scrolls sideways instead. */}
        <div className="showcase" role="region" tabIndex={0} aria-label={home.showcaseTitle ?? 'Designs'}>
          <div className="showcase-track">
            <div className="showcase-set">{showcaseTiles}</div>
            <div className="showcase-set" aria-hidden="true" inert>{showcaseTiles}</div>
          </div>
        </div>
        {home.showcaseCaption && <div className="wrap showcase-caption mono"><span>{home.showcaseCaption}</span></div>}
      </section>
      )}

      {shown.contact && <Contact label={`${num('contact')} / Contact`} />}
    </>
  );
}
