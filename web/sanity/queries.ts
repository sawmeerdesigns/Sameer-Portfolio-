import { defineQuery } from 'next-sanity';

export const SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
  contactEmail,
  availability,
  "resumeUrl": resume.asset->url,
  socialLinks[]{ _key, platform, url },
  seoDescription
}`);

const CARD = `_id, title, "slug": slug.current, disciplines, year, illustration, coverImage`;

export const HOME_QUERY = defineQuery(`*[_id == "homePage"][0]{
  heroEyebrow, heroHeadline, heroHighlight, heroIntro,
  "selectedWork": selectedWork[]->{ ${CARD} },
  processSteps[]{ _key, title, description },
  services[]{ _key, title, description },
  "builds": builds[]->{ _id, title, "slug": slug.current, summary, status, year, language, stack, roles, repositoryUrl, liveUrl },
  showcase[]{ _key, asset, hotspot, crop, alt, caption }
}`);

// Case study plus the homepage order, which sets its number and the "next" link.
export const CASE_STUDY_QUERY = defineQuery(`{
  "study": *[_type == "project" && slug.current == $slug][0]{
    title, "slug": slug.current, summary, year, role, projectType, platform, illustration, coverImage,
    context, goals, constraints,
    process[]{ _key, title, description },
    decisions[]{ _key, title, description },
    detailCaption,
    solution[]{ _key, title, description },
    measures, learnings, isConcept
  },
  "order": *[_id == "homePage"][0].selectedWork[]->{ title, "slug": slug.current }
}`);

export const CASE_STUDY_SLUGS_QUERY = defineQuery(`*[_type == "project" && defined(slug.current)]{ "slug": slug.current }`);

export const CASE_STUDY_META_QUERY = defineQuery(`*[_type == "project" && slug.current == $slug][0]{ title, summary }`);

export const BUILD_QUERY = defineQuery(`*[_type == "codingProject" && slug.current == $slug][0]{
  title, summary, status, year, language, stack, repositoryUrl, liveUrl, story,
  "video": demoVideo.asset->{ url, mimeType },
  screenshots[]{ _key, asset, hotspot, crop, alt, caption }
}`);

export const BUILD_SLUGS_QUERY = defineQuery(`*[_type == "codingProject" && defined(slug.current)]{ "slug": slug.current }`);

export const BUILD_META_QUERY = defineQuery(`*[_type == "codingProject" && slug.current == $slug][0]{ title, summary }`);
