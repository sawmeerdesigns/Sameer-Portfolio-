# Sameer Acharya portfolio, Phase 2

Next.js 16 (App Router, TypeScript) port of the static prototype (archived in `../prototype`). Runs locally.

```sh
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # production build
pnpm test:e2e     # build, then Playwright tests on desktop and mobile (tests/site.spec.ts)
```

## Where things live
- `app/page.tsx`: homepage sections
- `app/work/[slug]/page.tsx`: case study template, one static page per study
- `content/studies.tsx`: case study copy (dummy concept text for now)
- `components/`: header (menu, theme), contact, footer, icons, project mocks
- `lib/site.ts`: email, socials, resume path
- `app/globals.css`: the prototype stylesheet, unchanged apart from next/font variables

## Before deploying
- Set `NEXT_PUBLIC_SITE_URL` to the real domain. Canonical links, share images and the sitemap use it (defaults to localhost).

## Not done yet
- Sanity: content is local until a Sanity project exists; `content/studies.tsx` follows the `project` schema in technical.md.
- Real case study text and images.
