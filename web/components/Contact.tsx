import { cachedSanity } from '@/sanity/live';
import { SETTINGS_QUERY } from '@/sanity/queries';
import { ContactSection } from './ContactSection';

// Server wrapper: reads the email and LinkedIn link from Site settings.
export async function Contact({ label }: { label: string }) {
  const { data } = await cachedSanity({ query: SETTINGS_QUERY, perspective: 'published', stega: false });
  if (!data?.contactEmail) return null;
  const linkedinUrl = data.socialLinks?.find((s) => s.platform === 'LinkedIn')?.url;
  return <ContactSection label={label} email={data.contactEmail} linkedinUrl={linkedinUrl} />;
}
