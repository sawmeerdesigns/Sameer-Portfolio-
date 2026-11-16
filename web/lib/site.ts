// ponytail: site settings as constants; move to the Sanity `siteSettings` document when Sanity is set up.
// Set NEXT_PUBLIC_SITE_URL to the real domain before deploying; share previews and the sitemap use it.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
export const EMAIL ='sawmeeracharya@gmail.com';
export const GITHUB = 'https://github.com/sawmeerdesigns';
export const LINKEDIN = 'https://www.linkedin.com/in/sameer-acharya-905136217/';
export const RESUME = '/SameerAcharyaCV.pdf';

export const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/sawmeer_acharya/', icon: 'instagram' },
  { label: 'LinkedIn', href: LINKEDIN, icon: 'linkedin' },
  { label: 'GitHub', href: GITHUB, icon: 'github' },
  { label: 'Facebook', href: 'https://www.facebook.com/sameer.acharya.94174/', icon: 'facebook' },
  { label: 'Email', href: `mailto:${EMAIL}`, icon: 'mail' },
] as const;
