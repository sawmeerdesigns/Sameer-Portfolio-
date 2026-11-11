// ponytail: site settings as constants; move to the Sanity `siteSettings` document when Sanity is set up.
export const EMAIL = 'sawmeeracharya@gmail.com';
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
