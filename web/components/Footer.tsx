'use client';
import { useEffect, useState } from 'react';
import { SOCIALS } from '@/lib/site';
import { Icon } from './Icon';

const format = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kathmandu', hour: 'numeric', minute: '2-digit' });

export function Footer() {
  const [now, setNow] = useState<Date | null>(null);

  // Live Kathmandu time, re-rendered on each minute boundary.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const d = new Date();
      setNow(d);
      timer = setTimeout(tick, 60000 - (d.getTime() % 60000));
    };
    timer = setTimeout(tick, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <footer className="wrap footer">
      <span className="footer-left">
        <span className="local-time">Kathmandu<time dateTime={now?.toISOString()}>{now && format.format(now)}</time></span>
        <span>© {now?.getFullYear()} Sameer Acharya</span>
      </span>
      <div className="footer-links">
        <ul className="socials" aria-label="Social links">
          {SOCIALS.map((s) => {
            const external = !s.href.startsWith('mailto:');
            return (
              <li key={s.label}>
                <a href={s.href} title={s.label} aria-label={external ? `${s.label} (opens in a new tab)` : s.label}
                  {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
                  <Icon name={s.icon} />
                </a>
              </li>
            );
          })}
        </ul>
        <a href="#top">Back to top <Icon name="up" /></a>
      </div>
    </footer>
  );
}
