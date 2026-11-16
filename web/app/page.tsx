import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Contact } from '@/components/Contact';
import { CopyEmail } from '@/components/CopyEmail';
import { Icon, NewTab } from '@/components/Icon';
import { studies } from '@/content/studies';
import { GITHUB, RESUME } from '@/lib/site';

const PROCESS = [
  ['Understand the real problem', 'Get close to users, business context and the friction behind the brief before jumping to solutions'],
  ['Find the simplest path', 'Make the complexity visible, explore alternatives and turn the strongest direction into a clear flow'],
  ['Design, test, refine', 'Prototype the important moments, validate assumptions and polish the details that build trust'],
];

const SERVICES = [
  ['Product and UX design', 'Flows, journeys, wireframes'],
  ['Interface design', 'Responsive, considered UI'],
  ['Design systems', 'Tokens, components, governance'],
  ['AI product experiences', 'Human-centred AI workflows'],
  ['Prototyping and validation', 'Test ideas before they scale'],
  ['Design collaboration', 'Clear handoff, shared decisions'],
];

// Illustrative heatmap levels (0–4), 26 weeks × 7 days. Not live data.
const HEAT = '00201001010013002411403000020120100021011022011320401201022130211134120224301201000200130113230103400001100101421120323211020000000000031000003411000030041010143200021200243222010000';

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;
const w = (px: number) => ({ width: `${px}px` }) as CSSProperties;

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <p className="eyebrow">Product designer in Kathmandu</p>
        <h1>Clear interfaces for complex products, <span>designed through to code</span></h1>
        <p className="intro">I’m Sameer. I shape flows, interfaces and design systems for products with a lot going on, and I prototype in code so the handoff holds up.</p>
        <div className="hero-actions">
          <CopyEmail />
          <a className="button" href={RESUME} target="_blank" rel="noopener">Resume <Icon name="arrow" /><NewTab text=" (PDF, opens in a new tab)" /></a>
        </div>
      </section>

      <section className="wrap section" id="work">
        <div className="section-head">
          <div><p className="section-label">01 / Selected work</p><h2 className="section-title">A few things I’ve shaped</h2></div>
          <p className="section-note">Product explorations and interface systems</p>
        </div>
        <div className="work-grid">
          {studies.map((s) => (
            <article key={s.slug} className={s.wide ? 'project project-wide' : 'project'}>
              <Link href={`/work/${s.slug}`} aria-label={s.cardLabel}>
                <div className="project-art" aria-hidden="true">{s.cover}</div>
                <div className="project-meta">
                  <div><div className="project-name">{s.title}</div><div className="project-type">{s.tags}</div></div>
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
          {PROCESS.map(([t, d], i) => (
            <article key={t} className="process"><div className="process-num">0{i + 1}</div><h3>{t}</h3><p>{d}</p></article>
          ))}
        </div>
      </section>

      <section className="wrap section" id="services">
        <div className="section-head"><div><p className="section-label">03 / What I do</p><h2 className="section-title">From first question to final detail</h2></div></div>
        <div className="services">
          {SERVICES.map(([t, d]) => <div key={t} className="service"><span>{t}</span><span>{d}</span></div>)}
        </div>
      </section>

      <section className="wrap section" id="builds">
        <div className="section-head">
          <div><p className="section-label">04 / Design meets code</p><h2 className="section-title">I design it, and I understand how it ships</h2></div>
          <p className="section-note">Two builds I designed and wrote, both open on GitHub</p>
        </div>
        <div className="code-grid">
          <article className="code-project">
            <div className="code-top mono"><span>Open source · 2026</span><span>TypeScript</span></div>
            <div className="heat" aria-hidden="true">{[...HEAT].map((l, i) => <i key={i} className={`l${l}`} />)}</div>
            <h3>Figma Contributions</h3>
            <p>GitHub’s contribution graph, for Figma. A local-first app that turns your files’ version history into a heatmap with streaks and per-project stats. Your token and data never leave your machine.</p>
            <div className="stack mono">Next.js · TypeScript · Figma REST API</div>
            <div className="code-links">
              <a className="text-link" href="https://figma-contributions.vercel.app" {...ext}>Live demo<NewTab /></a>
              <a className="text-link" href="https://github.com/sawmeerdesigns/Figma-Contributions" {...ext}>Repository<NewTab /></a>
            </div>
          </article>
          <article className="code-project">
            <div className="code-top mono"><span>Prototype · 2026</span><span>JavaScript</span></div>
            <div className="roles" aria-label="Roles in the prototype">
              {['Patient', 'Doctor', 'Reception', 'HR', 'Management'].map((r) => <span key={r}>{r}</span>)}
            </div>
            <h3>Clinica</h3>
            <p>A clickable prototype of a patient appointment and hospital management system for City Hospital. One shared day plays out across every role: a visit the doctor completes shows up on the patient’s phone, and a walk-in the front desk registers lands in the doctor’s queue.</p>
            <div className="stack mono">React 19 · Vite · Playwright flow checks</div>
            <div className="code-links"><a className="text-link" href="https://github.com/sawmeerdesigns/Clinica" {...ext}>Repository<NewTab /></a></div>
          </article>
        </div>
        <div className="code-foot">
          <p>More experiments and source on GitHub</p>
          <a className="button" href={GITHUB} {...ext}>GitHub profile <Icon name="arrow" /><NewTab /></a>
        </div>
      </section>

      <section className="section" aria-labelledby="details-title">
        <div className="wrap section-head">
          <div><p className="section-label">05 / In the details</p><h2 className="section-title" id="details-title">A few things in progress</h2></div>
          <p className="section-note">Interfaces, systems and small moments of craft</p>
        </div>
        <div className="showcase" tabIndex={0} aria-label="UI details, scrolls sideways">
          <div className="tile" aria-label="Button states">
            <div className="tile-states"><span className="st">Default</span><span className="st st-hover">Hover</span><span className="st st-focus">Focus</span></div>
            <div className="tile-cap">Button states</div>
          </div>
          <div className="tile" aria-label="Brand colour ramp">
            <div className="tile-ramp">{['#f1cc70', '#e4b64e', '#c9a24b', '#9a7628', '#765a1b'].map((c) => <i key={c} style={{ background: c }} />)}</div>
            <div className="tile-hex mono">{['300', '400', '500', '700', '800'].map((n) => <span key={n}>{n}</span>)}</div>
            <div className="tile-cap">Brand ramp</div>
          </div>
          <div className="tile" aria-label="Type scale">
            <div className="tile-type">{[40, 24, 16].map((s) => <span key={s} style={{ fontSize: s }}>Aa</span>)}</div>
            <div className="tile-cap">Manrope · 40 / 24 / 16</div>
          </div>
          <div className="tile" aria-label="Form field error state">
            <div className="tile-field"><span className="tf-label">Email</span><span className="tf-input">sameer@</span><span className="tf-error">Enter a full email address</span></div>
            <div className="tile-cap">Error state</div>
          </div>
          <div className="tile" aria-label="Spacing scale">
            <div className="tile-space">{[4, 8, 12, 16, 24, 32, 48].map((px) => <i key={px} style={w(px)} />)}</div>
            <div className="tile-cap">Spacing · 4px grid</div>
          </div>
          <div className="tile" aria-label="Segmented control">
            <div className="tile-seg"><span>Day</span><span className="is-on">Week</span><span>Month</span></div>
            <div className="tile-cap">Segmented control</div>
          </div>
        </div>
        <div className="wrap showcase-caption mono"><span>Selected UI details, 2025–26</span><span>Scroll sideways</span></div>
      </section>

      <Contact label="06 / Contact" />
    </>
  );
}
