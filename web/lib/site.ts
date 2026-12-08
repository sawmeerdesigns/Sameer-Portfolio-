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
