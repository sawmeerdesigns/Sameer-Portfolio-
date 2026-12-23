import { defineQuery } from 'next-sanity';

export const SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
  contactEmail,
  availability,
  contactLabel, contactHeading, contactHighlight, contactIntro,
  "resumeUrl": resume.asset->url,
  socialLinks[]{ _key, platform, url },
  seoDescription,
  _updatedAt
}`);

export const HOME_QUERY = defineQuery(`*[_id == "homePage"][0]{
  heroEyebrow, heroHeadline, heroHighlight, heroIntro,
  showProcess, showServices, showBuilds, showShowcase, showContact,
  processSteps[]{ _key, title, description },
  services[]{ _key, title, description },
  "builds": builds[@->hidden != true]->{ _id, title, "slug": slug.current, summary, status, year, language, stack, repositoryUrl, liveUrl },
  processLabel, processTitle, processNote, servicesLabel, servicesTitle, buildsLabel, buildsTitle, buildsNote,
  showcaseLabel, showcaseTitle, showcaseNote, showcaseCaption,
  showcase[]{ _key, asset, hotspot, crop, alt, caption },
  _updatedAt
}`);

export const BUILD_QUERY = defineQuery(`*[_type == "codingProject" && slug.current == $slug && hidden != true][0]{
  title, summary, seoDescription, status, year, language, stack, repositoryUrl, liveUrl, story,
  "video": demoVideo.asset->{ url, mimeType, _createdAt },
  "videoSeconds": demoVideoSeconds,
  screenshots[]{ _key, asset, hotspot, crop, alt, caption }
}`);

export const BUILD_SLUGS_QUERY = defineQuery(`*[_type == "codingProject" && defined(slug.current) && hidden != true]{ "slug": slug.current }`);

// Sitemap lastmod: real edit dates. The homepage shows its own fields, site settings and the build cards.
export const SITEMAP_QUERY = defineQuery(`{
  "home": *[_id in ["homePage", "siteSettings"] || _id in *[_id == "homePage"][0].builds[]._ref]._updatedAt,
  "builds": *[_type == "codingProject" && defined(slug.current) && hidden != true]{ "slug": slug.current, _updatedAt }
}`);

export const BUILD_META_QUERY = defineQuery(`*[_type == "codingProject" && slug.current == $slug && hidden != true][0]{ title, summary, seoDescription, status, year }`);

// For /llms.txt: who Sameer is and the builds, in the order the homepage shows them.
export const LLMS_QUERY = defineQuery(`{
  "settings": *[_id == "siteSettings"][0]{ seoDescription, contactEmail, socialLinks[]{ platform, url } },
  "home": *[_id == "homePage"][0]{ heroEyebrow, heroIntro, showServices, showBuilds, services[]{ title, description },
    "builds": builds[@->hidden != true]->{ title, "slug": slug.current, summary, status, year, repositoryUrl, liveUrl } }
}`);

// Which menu links to show: a hidden homepage section takes its link with it.
export const NAV_QUERY = defineQuery(`*[_id == "homePage"][0]{ showServices, showBuilds }`);
