# Sameer Portfolio

| Folder | What it is | Run |
|---|---|---|
| `web/` | Next.js site (reads content from Sanity) | `cd web && pnpm dev` → localhost:3000 |
| `studio/` | Sanity Studio, standalone (project `svgtaqnl`, dataset `production`) | `cd studio && npm run dev` → localhost:3333 |
| `prototype/` | Static HTML prototype (`current/` is the visual truth, `archive/` is history) | open `prototype/current/index.html` |

After changing a schema in `studio/schemaTypes` or a query in `web/sanity/queries.ts`, run `cd studio && npm run typegen`
(regenerates `web/sanity.types.ts`) and `npx sanity schemas deploy`.

## Planning documents

- `docs/product/prd.md` — product requirements and acceptance criteria
- `docs/architecture/technical.md` — proposed architecture and implementation guidance
- `docs/product/userflow.md` — visitor and content-editor flows
- `docs/product/sitemap.md` — information architecture and route structure
- `docs/design/design.md` — imported unchanged from the supplied attachment; treat it as the visual source of truth

The documents assume a minimal, dark-mode-focused personal portfolio with dynamic content managed in Sanity, distinct design and coding projects, a GitHub profile link, a horizontal design showcase, and clear contact paths.

See `docs/architecture/technical.md` for implementation assumptions and decisions that should be confirmed before development.
