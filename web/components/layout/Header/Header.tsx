'use client';
import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { externalLink, Icon, NewTab } from '@/components/ui/Icon/Icon';

type Theme = 'light' | 'dark';
// The theme lives on <html data-theme>; the server always renders the dark default, and React
// re-renders with the saved theme right after hydration.
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
};
const getTheme = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

export function Header({ availability, githubUrl, showServices = true, showBuilds = true }: { availability?: string | null; githubUrl?: string; showServices?: boolean; showBuilds?: boolean }) {
  const [open, setOpen] = useState(false);
  const theme = useSyncExternalStore(subscribe, getTheme, () => 'dark' as Theme);
  const menuRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const setMenu = (next: boolean, refocus = true) => {
    setOpen(next);
    document.documentElement.classList.toggle('menu-open', next);
    if (refocus) (next ? menuRef.current?.querySelector('a') : toggleRef.current)?.focus({ preventScroll: true });
  };

  // Small screens: once the visitor scrolls past the hero, the bar moves to the bottom, within thumb reach (CSS decides when it applies).
  useEffect(() => {
    const onScroll = () => document.documentElement.classList.toggle('nav-bottom', scrollY > 160);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return setMenu(false);
      // Keep Tab inside the header while the menu is open: the bar and the menu panel.
      const items = headerRef.current?.querySelectorAll<HTMLElement>('a, button');
      if (e.key !== 'Tab' || !items?.length || getComputedStyle(menuRef.current!).position !== 'fixed') return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const toggleTheme = () => {
    const next: Theme = theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#faf9f7' : '#121110');
    try { localStorage.setItem('theme', next); } catch { /* storage blocked: theme still applies for this visit */ }
  };

  return (
    <header className="site-header" ref={headerRef}>
      <div className="wrap nav">
        <Link className="brand" href="/" onClick={(e) => {
          // Already on the homepage: Next won't scroll for the same URL, so go to the top here (smooth unless reduced motion, via CSS).
          if (location.pathname !== '/') return;
          e.preventDefault();
          if (open) setMenu(false, false);
          history.replaceState(history.state, '', '/');
          scrollTo({ top: 0 });
        }}>Sameer Acharya <span>Product designer</span></Link>
        <nav className="nav-links" id="site-menu" aria-label="Main navigation" ref={menuRef}
          onClick={(e) => { if ((e.target as Element).closest('a')) setMenu(false, false); }}>
          {showServices && <Link href="/#services">What I do<Icon name="right" /></Link>}
          {showBuilds && <Link href="/#builds">Builds<Icon name="right" /></Link>}
          {githubUrl && <a href={githubUrl} {...externalLink}>GitHub<NewTab /><Icon name="arrow" /></a>}
        </nav>
        <div className="header-tools">
          {availability && <span className="availability mono">{availability}</span>}
          <button className="theme-toggle" type="button" aria-pressed={theme === 'light'} onClick={toggleTheme}>
            {/* Small screens show only the icon; the label stays as the button's name */}
            <Icon name={theme === 'light' ? 'moon' : 'sun'} />
            <span className="theme-label">{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
          </button>
          <button className="menu-toggle" type="button" aria-controls="site-menu" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}
            ref={toggleRef} onClick={() => setMenu(!open)}><Icon name={open ? 'x' : 'menu'} /></button>
        </div>
      </div>
    </header>
  );
}
