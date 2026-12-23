import { PERSON, SITE_URL } from './site';

// JSON-LD (schema.org) for the homepage and build pages. Entities link by @id, so the
// person, the site and each build form one graph. Only facts shown on the site go in.
const ids = {
  person: `${SITE_URL}/#person`,
  website: `${SITE_URL}/#website`,
  profile: `${SITE_URL}/#profilepage`,
};

type Social = { platform: string; url: string };

export function homeGraph({ description, socials, expertise }: { description?: string | null; socials: Social[]; expertise: string[] }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': ids.person,
        name: PERSON.name,
        url: `${SITE_URL}/`,
        jobTitle: PERSON.jobTitle,
        ...(description && { description }),
        worksFor: { '@type': 'Organization', name: PERSON.employer },
        address: { '@type': 'PostalAddress', addressLocality: PERSON.locality, addressCountry: PERSON.country },
        ...(expertise.length && { knowsAbout: expertise }),
        ...(socials.length && { sameAs: socials.map((s) => s.url) }),
      },
      {
        '@type': 'WebSite',
        '@id': ids.website,
        name: PERSON.name,
        url: `${SITE_URL}/`,
        inLanguage: 'en',
        publisher: { '@id': ids.person },
      },
      {
        '@type': 'ProfilePage',
        '@id': ids.profile,
        url: `${SITE_URL}/`,
        name: `${PERSON.name}, product designer`,
        ...(description && { description }),
        inLanguage: 'en',
        isPartOf: { '@id': ids.website },
        mainEntity: { '@id': ids.person },
        about: { '@id': ids.person },
      },
    ],
  };
}

type Build = {
  slug: string;
  title: string;
  description: string;
  year?: string | null;
  language?: string | null;
  repositoryUrl?: string | null;
  liveUrl?: string | null;
  images: string[];
  video?: { url: string; mimeType?: string | null; uploadDate?: string | null; seconds?: number | null } | null;
};

export function buildGraph(b: Build) {
  const url = `${SITE_URL}/builds/${b.slug}`;
  const image = `${url}/opengraph-image/og`; // the id set in app/builds/[slug]/opengraph-image.tsx
  // The Person node lives on the homepage; Google validates each page alone, so a bare @id reads as "Thing". Type and name it here.
  const person = { '@type': 'Person', '@id': ids.person, name: PERSON.name, url: `${SITE_URL}/` };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        // A source-code project when it has a public repository; otherwise a general creative work.
        '@type': b.repositoryUrl ? 'SoftwareSourceCode' : 'CreativeWork',
        '@id': `${url}#build`,
        name: b.title,
        description: b.description,
        url,
        author: person,
        creator: person,
        ...(b.year && { dateCreated: b.year }),
        ...(b.repositoryUrl && { codeRepository: b.repositoryUrl }),
        ...(b.language && b.repositoryUrl && { programmingLanguage: b.language }),
        // No targetProduct/SoftwareApplication for the live demo: Google treats any SoftwareApplication as an
        // app listing and flags it invalid without a price and ratings, which a free open-source build doesn't have.
        image: [image, ...b.images],
        isPartOf: { '@id': ids.website },
        ...(b.video && { video: { '@id': `${url}#video` } }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Builds', item: `${SITE_URL}/#builds` },
          { '@type': 'ListItem', position: 3, name: b.title, item: url },
        ],
      },
      ...(b.video
        ? [{
            '@type': 'VideoObject',
            '@id': `${url}#video`,
            name: `${b.title} demo`,
            description: `A demo of ${b.title}. ${b.description}`,
            contentUrl: b.video.url,
            ...(b.video.mimeType && { encodingFormat: b.video.mimeType }),
            thumbnailUrl: image,
            ...(b.video.uploadDate && { uploadDate: b.video.uploadDate }),
            ...(b.video.seconds && { duration: `PT${Math.round(b.video.seconds)}S` }), // ISO 8601, e.g. PT55S
            author: person,
          }]
        : []),
    ],
  };
}
