import type { CSSProperties } from 'react';
import type { HOME_QUERY_RESULT } from '@/sanity.types';
import { urlFor } from '@/sanity/image';
import './Showcase.css';

const w = (px: number) => ({ width: `${px}px` }) as CSSProperties;

// "Designed by me": the endless strip of design tiles. n is the section number shown in the label (01, 02…).
export function Showcase({ home, n }: { home: NonNullable<HOME_QUERY_RESULT>; n: string }) {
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

  return (
    <section className="section" aria-labelledby="details-title">
      <div className="wrap section-head">
        <div><p className="section-label">{n} / {home.showcaseLabel ?? 'Designed by me'}</p><h2 className="section-title" id="details-title">{home.showcaseTitle ?? 'A few things I designed'}</h2></div>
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
  );
}
