import type { SETTINGS_QUERY_RESULT } from '@/sanity.types';
import { ContactSection } from './ContactSection';

// Takes the email and LinkedIn link from the *published* Site settings (also in draft preview),
// which the route fetches with SETTINGS_QUERY and PUBLISHED.
export function Contact({ label, settings }: { label: string; settings: SETTINGS_QUERY_RESULT }) {
  if (!settings?.contactEmail) return null;
  const linkedinUrl = settings.socialLinks?.find((s) => s.platform === 'LinkedIn')?.url;
  return <ContactSection label={label} email={settings.contactEmail} linkedinUrl={linkedinUrl} />;
}
