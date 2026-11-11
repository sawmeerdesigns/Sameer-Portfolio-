# Sameer Acharya portfolio, Phase 2

Next.js 16 (App Router, TypeScript) port of the static prototype in the folder above. Runs locally.

```sh
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # type-check, lint-free production build
```

## Where things live
- `app/page.tsx`: homepage sections
- `app/work/[slug]/page.tsx`: case study template, one static page per study
- `content/studies.tsx`: case study copy (dummy concept text for now)
- `components/`: header (menu, theme), contact, footer, icons, project mocks
- `lib/site.ts`: email, socials, resume path
- `app/globals.css`: the prototype stylesheet, unchanged apart from next/font variables

## Not done yet
- Sanity: content is local until a Sanity project exists; `content/studies.tsx` follows the `project` schema in technical.md.
- Real case study text and images.
