import type { HOME_QUERY_RESULT } from '@/sanity.types';
import './Process.css';

// "How I work". n is the section number shown in the label (01, 02…).
export function Process({ home, n }: { home: NonNullable<HOME_QUERY_RESULT>; n: string }) {
  return (
    <section className="wrap section" id="process">
      <div className="section-head">
        <div><p className="section-label">{n} / How I work</p><h2 className="section-title">Understand, simplify, refine</h2></div>
        <p className="section-note">A process shaped around the problem</p>
      </div>
      <div className="process-grid">
        {home.processSteps?.map((p, i) => (
          <article key={p._key} className="process"><div className="process-num">{String(i + 1).padStart(2, '0')}</div><h3>{p.title}</h3><p>{p.description}</p></article>
        ))}
      </div>
    </section>
  );
}
