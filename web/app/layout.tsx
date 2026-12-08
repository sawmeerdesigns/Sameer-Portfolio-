import type { Metadata, Viewport } from 'next';
import { Manrope, Roboto_Mono } from 'next/font/google';
import { draftMode } from 'next/headers';
import { DraftBar } from '@/components/DraftBar';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { IconSprite } from '@/components/Icon';
import { SITE_URL } from '@/lib/site';
import { cachedSanity, SanityLive } from '@/sanity/live';
import { SETTINGS_QUERY } from '@/sanity/queries';
import './globals.css';

const sans = Manrope({ variable: '--font-sans', subsets: ['latin'] });
const mono = Roboto_Mono({ variable: '--font-mono', subsets: ['latin'] });

// A Sanity outage must not take down every page: header and footer fall back to their empty states.
const getSettings = async () => {
  try {
    return (await cachedSanity({ query: SETTINGS_QUERY, perspective: 'published', stega: false })).data;
  } catch {
    return null;
  }
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: 'Sameer Acharya, product designer', template: '%s · Sameer Acharya' },
    description: settings?.seoDescription ?? undefined,
    openGraph: { type: 'website', siteName: 'Sameer Acharya', locale: 'en_US' },
    twitter: { card: 'summary_large_image' },
  };
}

// viewportFit cover exposes the iPhone home-indicator inset, which the bottom bar pads for.
export const viewport: Viewport = { themeColor: '#121110', viewportFit: 'cover' };

// Apply the saved theme before first paint to avoid a flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;if(t==="light")document.querySelector('meta[name="theme-color"]')?.setAttribute("content","#faf9f7")}}catch(e){}`;

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const settings = await getSettings();
  const socials = settings?.socialLinks ?? [];
  const { isEnabled: isDraft } = await draftMode();
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#top">Skip to content</a>
        <IconSprite />
        <Header availability={settings?.availability} githubUrl={socials.find((s) => s.platform === 'GitHub')?.url} />
        <main id="top">{children}</main>
        <Footer socials={socials} email={settings?.contactEmail ?? undefined} />
        <SanityLive includeDrafts={isDraft} />
        {isDraft && <DraftBar />}
      </body>
    </html>
  );
}
