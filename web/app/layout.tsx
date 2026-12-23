import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { Bebas_Neue, Manrope, Roboto_Mono } from 'next/font/google';
import { draftMode } from 'next/headers';
import { cacheLife } from 'next/cache';
// Global CSS first, so tokens, base and layout come before every component's own CSS.
import '@/styles/globals.css';
import { DraftBar } from '@/components/layout/DraftBar/DraftBar';
import { Header } from '@/components/layout/Header/Header';
import { Footer } from '@/components/layout/Footer/Footer';
import { IconSprite } from '@/components/ui/Icon/Icon';
import { OG_BASE, SITE_URL } from '@/lib/site';
import { cachedSanity, SanityLive, PUBLISHED } from '@/sanity/live';
import { NAV_QUERY, SETTINGS_QUERY } from '@/sanity/queries';

const sans = Manrope({ variable: '--font-sans', subsets: ['latin'] });
const mono = Roboto_Mono({ variable: '--font-mono', subsets: ['latin'] });
const display = Bebas_Neue({ variable: '--font-display', subsets: ['latin'], weight: '400' });

// A Sanity outage must not take down every page: header and footer fall back to their empty states.
const getSettings = async () => {
  try {
    return (await cachedSanity({ query: SETTINGS_QUERY, ...PUBLISHED })).data;
  } catch {
    return null;
  }
};
const getNav = async () => {
  try {
    return (await cachedSanity({ query: NAV_QUERY, ...PUBLISHED })).data;
  } catch {
    return null;
  }
};

// The year for the footer's copyright, in the server HTML so crawlers see it. Rechecked daily.
async function currentYear() {
  'use cache';
  cacheLife('days');
  return new Date().getFullYear();
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: 'Sameer Acharya, product designer', template: '%s · Sameer Acharya' },
    description: settings?.seoDescription ?? undefined,
    openGraph: { ...OG_BASE, type: 'website' },
    twitter: { card: 'summary_large_image' },
  };
}

// viewportFit cover exposes the iPhone home-indicator inset, which the bottom bar pads for.
export const viewport: Viewport = { themeColor: '#121110', viewportFit: 'cover' };

// Apply the saved theme before first paint to avoid a flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;if(t==="light")document.querySelector('meta[name="theme-color"]')?.setAttribute("content","#faf9f7")}}catch(e){}`;

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const [settings, nav] = await Promise.all([getSettings(), getNav()]);
  const socials = settings?.socialLinks ?? [];
  const { isEnabled: isDraft } = await draftMode();
  const year = await currentYear();
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#top">Skip to content</a>
        <IconSprite />
        <Header availability={settings?.availability} githubUrl={socials.find((s) => s.platform === 'GitHub')?.url}
          showServices={nav?.showServices !== false} showBuilds={nav?.showBuilds !== false} />
        <main id="top">{children}</main>
        <Footer socials={socials} email={settings?.contactEmail ?? undefined} year={year} />
        <SanityLive includeDrafts={isDraft} />
        {isDraft && <DraftBar />}
        <Analytics />
      </body>
    </html>
  );
}
