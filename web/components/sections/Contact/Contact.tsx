import type { SETTINGS_QUERY_RESULT } from '@/sanity.types';
import { ContactSection } from './ContactSection';

// Takes the email and LinkedIn link from the *published* Site settings (also in draft preview),
// which the route fetches with SETTINGS_QUERY and PUBLISHED.
// Heading text also comes from Site settings, so the homepage and the build pages match. `n` is the homepage section number.
export function Contact({ n, settings }: { n?: string; settings: SETTINGS_QUERY_RESULT }) {
  if (!settings?.contactEmail) return null;
  const linkedinUrl = settings.socialLinks?.find((s) => s.platform === 'LinkedIn')?.url;
  const label = settings.contactLabel ?? 'Contact';
  return (
    <ContactSection
      label={n ? `${n} / ${label}` : label}
      heading={settings.contactHeading ?? 'Have a good problem?'}
      highlight={settings.contactHighlight}
      intro={settings.contactIntro}
      email={settings.contactEmail}
      linkedinUrl={linkedinUrl}
    />
  );
}
