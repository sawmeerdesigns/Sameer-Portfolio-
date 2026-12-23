import type { HOME_QUERY_RESULT } from '@/sanity.types';

// "What I do". n is the section number shown in the label (01, 02…).
export function Services({ home, n }: { home: NonNullable<HOME_QUERY_RESULT>; n: string }) {
  return (
    <section className="wrap section" id="services">
      <div className="section-head"><div><p className="section-label">{n} / {home.servicesLabel ?? 'What I do'}</p><h2 className="section-title">{home.servicesTitle ?? 'From first question to final detail'}</h2></div></div>
      <div className="services">
        {home.services?.map((x) => <div key={x._key} className="service"><span>{x.title}</span><span>{x.description}</span></div>)}
      </div>
    </section>
  );
}
