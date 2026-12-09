import { cacheLife } from 'next/cache';
import { PERSON, SITE_URL } from '@/lib/site';
import { sanityFetch, PUBLISHED } from '@/sanity/live';
import { LLMS_QUERY } from '@/sanity/queries';

// /llms.txt: a plain Markdown summary for AI tools (llmstxt.org). Built from the same Sanity content as the site,
// so it never says more than the pages do. Refreshes hourly like the sitemap.
async function llms() {
  'use cache';
  cacheLife('hours');
  const { data } = await sanityFetch({ query: LLMS_QUERY, ...PUBLISHED });
  const { settings, home } = data;
  const lines = [
    `# ${PERSON.name}`,
    '',
    `> ${settings?.seoDescription ?? `${PERSON.name}, ${PERSON.jobTitle.toLowerCase()} in ${PERSON.locality}.`}`,
    '',
    ...(home?.heroIntro ? [home.heroIntro, ''] : []),
    `- Role: ${PERSON.jobTitle}; UI/UX designer at ${PERSON.employer}`,
    `- Location: ${PERSON.locality}, Nepal`,
    `- Website: ${SITE_URL}/`,
    '',
  ];
  if (home?.showServices !== false && home?.services?.length) {
    lines.push('## What I do', '', ...home.services.map((s) => `- ${s.title}${s.description ? `: ${s.description}` : ''}`), '');
  }
  if (home?.showBuilds !== false && home?.builds?.length) {
    lines.push('## Builds', '');
    for (const b of home.builds) {
      const page = b.slug ? `${SITE_URL}/builds/${b.slug}` : b.repositoryUrl;
      const links = [b.repositoryUrl && `[Repository](${b.repositoryUrl})`, b.liveUrl && `[Live demo](${b.liveUrl})`].filter(Boolean).join(' · ');
      lines.push(`- [${b.title}](${page}): ${b.summary} (${[b.status, b.year].filter(Boolean).join(', ')})${links ? ` ${links}` : ''}`);
    }
    lines.push('');
  }
  const profiles = settings?.socialLinks ?? [];
  if (profiles.length || settings?.contactEmail) {
    lines.push('## Profiles and contact', '', ...profiles.map((p) => `- ${p.platform}: ${p.url}`));
    if (settings?.contactEmail) lines.push(`- Email: ${settings.contactEmail}`);
    lines.push('');
  }
  return lines.join('\n');
}

export async function GET() {
  return new Response(await llms(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
