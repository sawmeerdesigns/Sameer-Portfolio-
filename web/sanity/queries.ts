import { defineQuery } from 'next-sanity';

export const SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
  contactEmail,
  availability,
  "resumeUrl": resume.asset->url,
  socialLinks[]{ _key, platform, url },
  seoDescription
}`);

export const HOME_QUERY = defineQuery(`*[_id == "homePage"][0]{
  heroEyebrow, heroHeadline, heroHighlight, heroIntro,
  processSteps[]{ _key, title, description },
  services[]{ _key, title, description },
  "builds": builds[]->{ _id, title, "slug": slug.current, summary, status, year, language, stack, repositoryUrl, liveUrl },
  showcaseLabel, showcaseTitle, showcaseNote, showcaseCaption,
  showcase[]{ _key, asset, hotspot, crop, alt, caption }
}`);

export const BUILD_QUERY = defineQuery(`*[_type == "codingProject" && slug.current == $slug][0]{
  title, summary, status, year, language, stack, repositoryUrl, liveUrl, story,
  "video": demoVideo.asset->{ url, mimeType },
  screenshots[]{ _key, asset, hotspot, crop, alt, caption }
}`);

export const BUILD_SLUGS_QUERY = defineQuery(`*[_type == "codingProject" && defined(slug.current)]{ "slug": slug.current }`);

export const BUILD_META_QUERY = defineQuery(`*[_type == "codingProject" && slug.current == $slug][0]{ title, summary }`);
