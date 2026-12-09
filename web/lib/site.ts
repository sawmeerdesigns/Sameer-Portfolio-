// Set NEXT_PUBLIC_SITE_URL to the real domain before deploying; share previews and the sitemap use it.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

// Everything else (email, socials, resume, availability) is edited in Sanity → Site settings.

// Identity facts for structured data and /llms.txt, as stated on the homepage. Keep in step with Sanity → Homepage.
export const PERSON = {
  name: 'Sameer Acharya',
  jobTitle: 'Product Designer',
  employer: 'Futrix',
  locality: 'Kathmandu',
  country: 'NP',
};

// Shared Open Graph fields: a page's own openGraph object replaces the layout's, so each repeats these.
export const OG_BASE = { siteName: PERSON.name, locale: 'en_US' } as const;
