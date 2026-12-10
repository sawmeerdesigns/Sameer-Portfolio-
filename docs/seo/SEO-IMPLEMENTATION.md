# SEO implementation

_What changed in code on 2026-12-08 (branch `sameer`, merged to `dev`). Every file below is in `web/` unless noted._

| File | Change |
|---|---|
| `lib/site.ts` | `PERSON` constants (name, job title, employer, city, country), the single source for structured data and `llms.txt` |
| `lib/structured-data.ts` (new; was `lib/schema.ts`) | JSON-LD builders: `homeGraph` (Person, WebSite, ProfilePage) and `buildGraph` (SoftwareSourceCode or CreativeWork, BreadcrumbList, VideoObject) |
| `components/seo/JsonLd.tsx` (new) | Renders a JSON-LD script; escapes `<` so CMS text cannot close the tag |
| `app/page.tsx` | Renders the home graph from Site settings (description, profiles) and Homepage (services) |
| `app/builds/[slug]/page.tsx` | Renders the build graph; meta description = `seoDescription` or summary; Twitter title and description; `notFound()` in `generateMetadata` so crawlers get a real 404; the default "Why I built it" heading is only added when a story has no headings |
| `app/builds/[slug]/opengraph-image.tsx` (new) | 1200×630 share image per build (status · year, title), same layout as the homepage image; served at `/builds/<slug>/opengraph-image/og` |
| `lib/share-image.tsx` (was `lib/og.tsx`) | Fonts loaded in a `'use cache'` function so share images can be prerendered (the homepage image is now static too) |
| `next.config.ts` | 308 redirect from `sawmeeracharya.vercel.app` to `https://sameeracharya.com.np`, keeping path and query; other hosts untouched |
| `app/llms.txt/route.ts` (new) | `/llms.txt` from Sanity, refreshed hourly |
| `app/robots.ts` | Adds `Disallow: /api/`; still open to all crawlers |
| `app/sitemap.ts` | `lastmod` from Sanity `_updatedAt` |
| `app/layout.tsx`, `components/layout/Footer/Footer.tsx` | Copyright year rendered on the server (a daily-cached value); pages now revalidate daily instead of yearly as a result |
| `app/apple-icon.png`, `app/icon1.png`, `public/icon-192.png`, `public/icon-512.png` (new) | PNG icons rendered from `app/icon.svg` |
| `app/manifest.ts` (new) | `/manifest.webmanifest`, theme and background `#121110` |
| `sanity/queries.ts`, `sanity.types.ts` | New fields (`seoDescription`, `_updatedAt`, video `_createdAt`), `SITEMAP_QUERY`, `LLMS_QUERY`; types regenerated |
| `studio/schemaTypes/codingProject.ts` | Optional `seoDescription` (max 160) on Build |
| `tests/site.spec.ts` | Tests for JSON-LD, build share images, `llms.txt`, the host redirect, crawler 404, lastmod, manifest and icon |

## Content changes (Sanity drafts, not published)
| Document | Draft change |
|---|---|
| Homepage | Intro opens with the full name, role, city and employer |
| Sameer Design System | `seoDescription` (155 chars); story opens with "Sameer Design System is …" |
| Figma Contributions | `seoDescription` (147 chars); story opens with "Figma Contributions is …" |

Publish them in Studio (each document → Publish) after reviewing. The `seoDescription` field shows in the hosted Studio only after `npm run deploy` in `studio/` from `main`.

## To go live
1. Review on https://dev.sameeracharya.com.np.
2. `git checkout main && git merge dev && git push && cd web && vercel deploy --prod`.
3. `cd studio && SANITY_STUDIO_PREVIEW_URL=https://sameeracharya.com.np npm run deploy` (new field).
4. Publish the three drafts.
5. Run the checks in `SEARCH-MONITORING.md`.
