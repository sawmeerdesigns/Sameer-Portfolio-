import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { Contact } from '@/components/Contact';
import { Icon } from '@/components/Icon';
import { studies } from '@/content/studies';

export const generateStaticParams = () => studies.map(({ slug }) => ({ slug }));

const find = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  const index = studies.findIndex((s) => s.slug === slug);
  if (index === -1) notFound();
  return index;
};

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const s = studies[await find(params)];
  return {
    title: s.title,
    description: s.summary,
    alternates: { canonical: `/work/${s.slug}` },
    openGraph: { type: 'article', title: s.title, description: s.summary },
  };
}

const num = (i: number) => String(i + 1).padStart(2, '0');
const List = ({ items }: { items: string[] }) => <ul className="cs-list">{items.map((i) => <li key={i}>{i}</li>)}</ul>;
const Block = ({ label, children }: { label: string; children: ReactNode }) => (
  <section className="cs-block"><h2 className="cs-label">{label}</h2><div className="cs-body">{children}</div></section>
);

export default async function CaseStudy({ params }: PageProps<'/work/[slug]'>) {
  const index = await find(params);
  const s = studies[index];
  const next = studies[(index + 1) % studies.length];

  return (
    <>
      <section className="wrap cs-hero">
        <Link className="cs-back" href="/#work"><Icon name="back" />Selected work</Link>
        <p className="section-label">Case study {num(index)} / {num(studies.length - 1)}</p>
        <h1>{s.title}</h1>
        <p className="cs-summary">{s.summary}</p>
        <dl className="cs-meta">{s.meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>
      <div className="wrap"><div className="project-art cs-cover" aria-hidden="true">{s.cover}</div></div>
      <div className="wrap cs-content">
        <Block label="Context">{s.context.map((p) => <p key={p}>{p}</p>)}</Block>
        <Block label="Goals and constraints">
          <div className="cs-two"><div><h3>Goals</h3><List items={s.goals} /></div><div><h3>Constraints</h3><List items={s.constraints} /></div></div>
        </Block>
        <Block label="Process">
          <ol className="cs-steps">
            {s.process.map(([t, d], i) => <li key={t}><span className="mono">{num(i)}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}
          </ol>
        </Block>
        <Block label="Key decisions">
          <figure className="cs-detail"><div className="cs-detail-stage">{s.detail.node}</div><figcaption className="mono">{s.detail.caption}</figcaption></figure>
          <div className="cs-decisions">
            {s.decisions.map(([t, d], i) => <article key={t}><span className="mono">{num(i)}</span><h3>{t}</h3><p>{d}</p></article>)}
          </div>
        </Block>
        <Block label="The solution">
          <dl className="cs-screens">{s.solution.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        </Block>
        <Block label="Outcomes and learnings">
          <div className="cs-two"><div><h3>What I’d measure</h3><List items={s.measure} /></div><div><h3>What I learned</h3><p>{s.learned}</p></div></div>
          <p className="cs-note">This is a concept project, so there are no shipped results yet.</p>
        </Block>
      </div>
      <section className="wrap cs-next">
        <Link href={`/work/${next.slug}`}>
          <span className="section-label">Next case study</span>
          <span className="cs-next-title">{next.title}<Icon name="arrow" /></span>
        </Link>
      </section>
      <Contact label="Contact" />
    </>
  );
}
