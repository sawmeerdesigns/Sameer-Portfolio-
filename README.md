# Sameer Portfolio

Live at https://sameeracharya.com.np. Content is edited in the Studio at https://sawmeeracharya.sanity.studio.

| Folder | What it is | Run |
|---|---|---|
| `web/` | Next.js site (pnpm). Reads content from Sanity | `cd web && pnpm dev` → localhost:3000 |
| `studio/` | Sanity Studio (npm), project `svgtaqnl`, dataset `production` | `cd studio && npm run dev` → localhost:3333 |
| `prototype/` | Static HTML prototype, not deployed. `current/` is the visual truth, `archive/` is history | open `prototype/current/index.html` |
| `docs/` | Architecture, product, design, SEO and quality docs | |

There is no root workspace: each app has its own package manager and lockfile.

**Structure and rules:** [`docs/architecture/folder-structure.md`](docs/architecture/folder-structure.md) says where every kind of file lives (Part 2) and the rules for changing them (Parts 3–4).

## Where everyday changes happen

| Change | Where |
|---|---|
| Text, projects, images, show/hide, résumé | Sanity Studio (no code) |
| A homepage section's layout or style | `web/components/sections/<Section>/` (Hero, Process, Services, Builds, Showcase, Contact) |
| Colours and other tokens | `web/styles/tokens.css` |
| Header, footer | `web/components/layout/` |
| A new content field | `studio/schemaTypes/` → `web/sanity/queries.ts` → `cd studio && npm run typegen` → component |
| SEO defaults, structured data | `web/app/layout.tsx`, `web/lib/structured-data.ts` |
| Security headers, redirects | `web/next.config.ts` |

**Sanity naming:** the schema type `codingProject` holds the **builds** (Studio: "Builds"), and `project` holds the **designs** (Studio: "Case studies"). They keep these names; see `docs/decisions/0001-folder-structure.md`.

After changing a schema or a query, run `cd studio && npm run typegen` (regenerates `web/sanity.types.ts`) and `npx sanity schemas deploy`.

## Checks and deploy

```sh
cd web
pnpm lint && pnpm exec tsc --noEmit && pnpm build
pnpm test:e2e      # builds, then Playwright on port 3100: behaviour tests and the visual baseline (macOS)
vercel deploy      # preview; production (`vercel deploy --prod`) only with the owner's approval
```

## Docs

- `docs/architecture/`: folder structure and rules, technical notes, restructure log, SEO baseline
- `docs/product/`: PRD, user flows, information architecture
- `docs/design/design.md`: the imported design system document
- `docs/seo/`: SEO, AEO and GEO audit, implementation, checklists and the search-monitoring guide
- `docs/quality/`: performance report
- `docs/decisions/`: one file per decision
