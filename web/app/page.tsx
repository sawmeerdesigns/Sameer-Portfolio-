import Link from 'next/link';
import { draftMode } from 'next/headers';
import { Suspense, type CSSProperties } from 'react';
import { Contact } from '@/components/Contact';
import { CopyEmail } from '@/components/CopyEmail';
import { Icon, NewTab } from '@/components/Icon';
import { Cover } from '@/components/Cover';
import { cachedSanity, previewPerspective } from '@/sanity/live';
import type { LivePerspective } from 'next-sanity/live';
import { HOME_QUERY, SETTINGS_QUERY } from '@/sanity/queries';
import { urlFor } from '@/sanity/image';

// Illustrative heatmap levels (0–4), 26 weeks × 7 days. Not live data.
const HEAT = '00201001010013002411403000020120100021011022011320401201022130211134120224301201000200130113230103400001100101421120323211020000000000031000003411000030041010143200021200243222010000';

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;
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

  return (
    <>
      <section className="wrap hero">
        {home.heroEyebrow && <p className="eyebrow">{home.heroEyebrow}</p>}
        <h1>{home.heroHeadline}{home.heroHighlight && <> <span>{home.heroHighlight}</span></>}</h1>
        <p className="intro">{home.heroIntro}</p>
        <div className="hero-actions">
          {settings?.contactEmail && <CopyEmail email={settings.contactEmail} />}
          {settings?.resumeUrl && (
            <a className="button" href={settings.resumeUrl} target="_blank" rel="noopener">Resume <Icon name="arrow" /><NewTab text=" (PDF, opens in a new tab)" /></a>
          )}
        </div>
      </section>

      <section className="wrap section" id="work">
        <div className="section-head">
          <div><p className="section-label">01 / Selected work</p><h2 className="section-title">A few things I’ve shaped</h2></div>
          <p className="section-note">Product explorations and interface systems</p>
        </div>
        <div className="work-grid">
          {home.selectedWork?.filter((s) => s?.slug).map((s, i) => (
            // Rows alternate wide, narrow, narrow, wide…
            <article key={s._id} className={i % 3 === 0 ? 'project project-wide' : 'project'}>
              <Link href={`/work/${s.slug}`} aria-label={`Read the ${s.title} case study`}>
                <div className="project-art" aria-hidden="true"><Cover illustration={s.illustration} coverImage={s.coverImage} width={1200} /></div>
                <div className="project-meta">
                  <div><div className="project-name">{s.title}</div><div className="project-type">{s.disciplines?.join(' · ')}</div></div>
                  <span className="project-year">{s.year}</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section" id="process">
        <div className="section-head">
          <div><p className="section-label">02 / How I work</p><h2 className="section-title">Understand, simplify, refine</h2></div>
          <p className="section-note">A process shaped around the problem</p>
        </div>
        <div className="process-grid">
          {home.processSteps?.map((p, i) => (
            <article key={p._key} className="process"><div className="process-num">{String(i + 1).padStart(2, '0')}</div><h3>{p.title}</h3><p>{p.description}</p></article>
          ))}
        </div>
      </section>

      <section className="wrap section" id="services">
        <div className="section-head"><div><p className="section-label">03 / What I do</p><h2 className="section-title">From first question to final detail</h2></div></div>
        <div className="services">
          {home.services?.map((x) => <div key={x._key} className="service"><span>{x.title}</span><span>{x.description}</span></div>)}
        </div>
      </section>

      <section className="wrap section" id="builds">
        <div className="section-head">
          <div><p className="section-label">04 / Design meets code</p><h2 className="section-title">I design it, and I understand how it ships</h2></div>
          <p className="section-note">Builds I designed and wrote, open on GitHub</p>
        </div>
        <div className="code-grid">
          {home.builds?.map((b) => (
            <article key={b._id} className="code-project">
              <div className="code-top mono"><span>{b.status} · {b.year}</span>{b.language && <span>{b.language}</span>}</div>
              {b.roles?.length ? (
                <div className="roles" role="group" aria-label="Roles in the product">{b.roles.map((r) => <span key={r}>{r}</span>)}</div>
              ) : (
                <div className="heat" aria-hidden="true">{[...HEAT].map((l, i) => <i key={i} className={`l${l}`} />)}</div>
              )}
              <h3>{b.title}</h3>
              <p>{b.summary}</p>
              {b.stack && <div className="stack mono">{b.stack.join(' · ')}</div>}
              <div className="code-links">
                {b.slug && <Link className="text-link" href={`/builds/${b.slug}`}>Read the story</Link>}
                {b.liveUrl && <a className="text-link" href={b.liveUrl} {...ext}>Live demo<NewTab /></a>}
                {b.repositoryUrl && <a className="text-link" href={b.repositoryUrl} {...ext}>Repository<NewTab /></a>}
              </div>
            </article>
          ))}
        </div>
        <div className="code-foot">
          <p>More experiments and source on GitHub</p>
          {githubUrl && <a className="button" href={githubUrl} {...ext}>GitHub profile <Icon name="arrow" /><NewTab /></a>}
        </div>
      </section>

      <section className="section" aria-labelledby="details-title">
        <div className="wrap section-head">
          <div><p className="section-label">05 / In the details</p><h2 className="section-title" id="details-title">A few things in progress</h2></div>
          <p className="section-note">Interfaces, systems and small moments of craft</p>
        </div>
        <div className="showcase" role="region" tabIndex={0} aria-label="UI details, scrolls sideways">
          {home.showcase?.some((x) => x.asset) ? home.showcase.filter((x) => x.asset).map((x) => (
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
          </>}
        </div>
        <div className="wrap showcase-caption mono"><span>Selected UI details, 2025–26</span><span>Scroll sideways</span></div>
      </section>

      <Contact label="06 / Contact" />
    </>
  );
}
