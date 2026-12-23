import { externalLink } from '@/components/ui/Icon/Icon';
import { CopyEmail } from '@/components/sections/Hero/CopyEmail';

type Social = { _key: string; platform: string; url: string };
type Props = { label: string; heading: string; highlight?: string | null; email: string; socials: Social[] };

// Contact: one intro line, a big scrolling "Let's talk" band that opens a pre-filled email,
// the address (click to copy) and the social links. Owner's request 2026-12-23, mixing two references.
const BAND = ['Building something?', 'Let’s talk', '—', 'Let’s collaborate', '—'];

export function ContactSection({ label, heading, highlight, email, socials }: Props) {
  const mailto = `mailto:${email}?subject=${encodeURIComponent('Let’s work together')}&body=${encodeURIComponent('Hi Sameer,\n\nI’d like to talk about…')}`;
  const run = (hidden?: boolean) => (
    <span className="talk-run" aria-hidden={hidden || undefined}>
      {BAND.map((w, i) => <span key={i}>{w}</span>)}
    </span>
  );
  return (
    <section className="contact-talk" id="contact">
      <div className="wrap talk-top">
        <p className="section-label">{label}</p>
        <p className="talk-intro">{heading}{highlight && <> <a href={mailto}>{highlight}</a></>}</p>
      </div>

      {/* The whole band is one link; the run is repeated so the loop has no gap. */}
      <a className="talk-band" href={mailto} aria-label={`Let’s talk: email ${email}`}>
        <span className="talk-track">{run()}{run(true)}</span>
      </a>

      <div className="wrap talk-bottom">
        <CopyEmail email={email} className="talk-email" idle={email} />
        {socials.length > 0 && (
          <ul className="talk-socials">
            {socials.map((s) => <li key={s._key}><a href={s.url} {...externalLink}>{s.platform}</a></li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
