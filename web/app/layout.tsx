import type { Metadata, Viewport } from 'next';
import { Manrope, Roboto_Mono } from 'next/font/google';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { IconSprite } from '@/components/Icon';
import { SITE_URL } from '@/lib/site';
import './globals.css';

const sans = Manrope({ variable: '--font-sans', subsets: ['latin'] });
const mono = Roboto_Mono({ variable: '--font-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Sameer Acharya, product designer', template: '%s · Sameer Acharya' },
  description: 'Sameer Acharya, product designer in Kathmandu. Flows, interfaces and design systems for complex products, prototyped in code.',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'Sameer Acharya', locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#121110' };

// Apply the saved theme before first paint to avoid a flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <IconSprite />
        <Header />
        <main id="top">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
