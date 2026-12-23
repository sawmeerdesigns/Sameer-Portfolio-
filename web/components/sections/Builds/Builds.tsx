import Link from 'next/link';
import { externalLink, Icon, NewTab } from '@/components/ui/Icon/Icon';
import type { HOME_QUERY_RESULT, SETTINGS_QUERY_RESULT } from '@/sanity.types';

// "Design meets code": the build cards. n is the section number shown in the label (01, 02…).
export function Builds({ home, settings, n }: { home: NonNullable<HOME_QUERY_RESULT>; settings: SETTINGS_QUERY_RESULT; n: string }) {
  const githubUrl = settings?.socialLinks?.find((s) => s.platform === 'GitHub')?.url;
  return (
    <section className="wrap section" id="builds">
      <div className="section-head">
        <div><p className="section-label">{n} / {home.buildsLabel ?? 'Design meets code'}</p><h2 className="section-title">{home.buildsTitle ?? 'I design it, and I understand how it ships'}</h2></div>
        {home.buildsNote && <p className="section-note">{home.buildsNote}</p>}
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
  );
}
