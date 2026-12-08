import { defineQuery } from 'next-sanity';

export const SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
  contactEmail,
  availability,
  "resumeUrl": resume.asset->url,
  socialLinks[]{ _key, platform, url },
  seoDescription,
  _updatedAt
}`);

export const HOME_QUERY = defineQuery(`*[_id == "homePage"][0]{
  heroEyebrow, heroHeadline, heroHighlight, heroIntro,
  processSteps[]{ _key, title, description },
  services[]{ _key, title, description },
  "builds": builds[]->{ _id, title, "slug": slug.current, summary, status, year, language, stack, repositoryUrl, liveUrl },
  showcaseLabel, showcaseTitle, showcaseNote, showcaseCaption,
  showcase[]{ _key, asset, hotspot, crop, alt, caption },
  _updatedAt
}`);

export const BUILD_QUERY = defineQuery(`*[_type == "codingProject" && slug.current == $slug][0]{
  title, summary, seoDescription, status, year, language, stack, repositoryUrl, liveUrl, story,
  "video": demoVideo.asset->{ url, mimeType, _createdAt },
  screenshots[]{ _key, asset, hotspot, crop, alt, caption }
}`);

export const BUILD_SLUGS_QUERY = defineQuery(`*[_type == "codingProject" && defined(slug.current)]{ "slug": slug.current }`);

// Sitemap lastmod: real edit dates. The homepage shows its own fields, site settings and the build cards.
export const SITEMAP_QUERY = defineQuery(`{
  "home": *[_id in ["homePage", "siteSettings"] || _id in *[_id == "homePage"][0].builds[]._ref]._updatedAt,
  "builds": *[_type == "codingProject" && defined(slug.current)]{ "slug": slug.current, _updatedAt }
}`);

export const BUILD_META_QUERY = defineQuery(`*[_type == "codingProject" && slug.current == $slug][0]{ title, summary, seoDescription, status, year }`);

// For /llms.txt: who Sameer is and the builds, in the order the homepage shows them.
export const LLMS_QUERY = defineQuery(`{
  "settings": *[_id == "siteSettings"][0]{ seoDescription, contactEmail, socialLinks[]{ platform, url } },
  "home": *[_id == "homePage"][0]{ heroEyebrow, heroIntro, services[]{ title, description },
    "builds": builds[]->{ title, "slug": slug.current, summary, status, year, repositoryUrl, liveUrl } }
}`);
