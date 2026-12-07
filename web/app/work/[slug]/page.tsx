import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { draftMode } from 'next/headers';
import { Suspense, type ReactNode } from 'react';
import type { LivePerspective } from 'next-sanity/live';
import Loading from '@/app/loading';
import { Contact } from '@/components/Contact';
import { Cover } from '@/components/Cover';
import { Icon } from '@/components/Icon';
import { DETAILS } from '@/components/mocks';
import { cachedSanity, previewPerspective } from '@/sanity/live';
import { CASE_STUDY_META_QUERY, CASE_STUDY_QUERY, CASE_STUDY_SLUGS_QUERY } from '@/sanity/queries';

// Prerender every published case study; unknown slugs render on request and hit notFound().
export async function generateStaticParams() {
  const { data } = await cachedSanity({ query: CASE_STUDY_SLUGS_QUERY, perspective: 'published', stega: false });
  return data;
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await cachedSanity({ query: CASE_STUDY_META_QUERY, params: { slug }, perspective: 'published', stega: false });
  if (!data) return {};
  return {
    title: data.title,
    description: data.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { type: 'article', siteName: 'Sameer Acharya', locale: 'en_US', title: data.title, description: data.summary },
  };
}

const num = (i: number) => String(i + 1).padStart(2, '0');
const List = ({ items }: { items?: string[] | null }) => <ul className="cs-list">{items?.map((i) => <li key={i}>{i}</li>)}</ul>;
const Block = ({ label, children }: { label: string; children: ReactNode }) => (
  <section className="cs-block"><h2 className="cs-label">{label}</h2><div className="cs-body">{children}</div></section>
);

// Reading the slug inside Suspense keeps client navigation instant; known slugs are still fully prerendered.
export default function CaseStudy({ params }: PageProps<'/work/[slug]'>) {
  return <Suspense fallback={<Loading />}><CaseStudyRoute params={params} /></Suspense>;
}

async function CaseStudyRoute({ params }: Pick<PageProps<'/work/[slug]'>, 'params'>) {
  const { slug } = await params;
  const perspective = (await draftMode()).isEnabled ? await previewPerspective() : 'published';
  return <CaseStudyContent slug={slug} perspective={perspective} />;
}

async function CaseStudyContent({ slug, perspective }: { slug: string; perspective: LivePerspective }) {
  const { data } = await cachedSanity({ query: CASE_STUDY_QUERY, params: { slug }, perspective, stega: false });
  const s = data.study;
  if (!s) notFound();

  // Number and "next" follow the homepage order; a study not on the homepage gets no number.
  const order = data.order ?? [];
  const index = order.findIndex((o) => o.slug === slug);
  const next = order.length > 1 && index !== -1 ? order[(index + 1) % order.length] : null;
  const meta = [['Role', s.role], ['Type', s.projectType], ['Platform', s.platform], ['Year', s.year]].filter(
    (m): m is [string, string] => Boolean(m[1]),
  );

  return (
    <>
      <section className="wrap cs-hero">
        <Link className="cs-back" href="/#work"><Icon name="back" />Selected work</Link>
        {index !== -1 && <p className="section-label">Case study {num(index)} / {num(order.length - 1)}</p>}
        <h1>{s.title}</h1>
        <p className="cs-summary">{s.summary}</p>
        <dl className="cs-meta">{meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>
      <div className="wrap"><div className="project-art cs-cover" aria-hidden="true"><Cover illustration={s.illustration} coverImage={s.coverImage} width={2400} /></div></div>
      <div className="wrap cs-content">
        {s.context && <Block label="Context">{s.context.split(/\n\s*\n/).map((p) => <p key={p}>{p}</p>)}</Block>}
        {!!(s.goals?.length || s.constraints?.length) && (
          <Block label="Goals and constraints">
            <div className="cs-two"><div><h3>Goals</h3><List items={s.goals} /></div><div><h3>Constraints</h3><List items={s.constraints} /></div></div>
          </Block>
        )}
        {!!s.process?.length && (
          <Block label="Process">
            <ol className="cs-steps">
              {s.process.map((p, i) => <li key={p._key}><span className="mono">{num(i)}</span><div><h3>{p.title}</h3><p>{p.description}</p></div></li>)}
            </ol>
          </Block>
        )}
        {!!s.decisions?.length && (
          <Block label="Key decisions">
            {s.illustration && (
              <figure className="cs-detail">
                <div className="cs-detail-stage">{DETAILS[s.illustration]}</div>
                {s.detailCaption && <figcaption className="mono">{s.detailCaption}</figcaption>}
              </figure>
            )}
            <div className="cs-decisions">
              {s.decisions.map((d, i) => <article key={d._key}><span className="mono">{num(i)}</span><h3>{d.title}</h3><p>{d.description}</p></article>)}
            </div>
          </Block>
        )}
        {!!s.solution?.length && (
          <Block label="The solution">
            <dl className="cs-screens">{s.solution.map((x) => <div key={x._key}><dt>{x.title}</dt><dd>{x.description}</dd></div>)}</dl>
          </Block>
        )}
        {!!(s.measures?.length || s.learnings) && (
          <Block label="Outcomes and learnings">
            <div className="cs-two">
              <div><h3>What I’d measure</h3><List items={s.measures} /></div>
              <div><h3>What I learned</h3><p>{s.learnings}</p></div>
            </div>
            {s.isConcept && <p className="cs-note">This is a concept project, so there are no shipped results yet</p>}
          </Block>
        )}
      </div>
      {next && (
        <section className="wrap cs-next">
          <Link href={`/work/${next.slug}`}>
            <span className="section-label">Next case study</span>
            <span className="cs-next-title">{next.title}<Icon name="arrow" /></span>
          </Link>
        </section>
      )}
      <Contact label="Contact" />
    </>
  );
}
