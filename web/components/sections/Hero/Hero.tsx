import { CopyEmail } from '@/components/ui/CopyEmail/CopyEmail';
import { externalLink, Icon, NewTab } from '@/components/ui/Icon/Icon';
import type { HOME_QUERY_RESULT, SETTINGS_QUERY_RESULT } from '@/sanity.types';
import './Hero.css';

export function Hero({ home, settings }: { home: NonNullable<HOME_QUERY_RESULT>; settings: SETTINGS_QUERY_RESULT }) {
  return (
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
  );
}
