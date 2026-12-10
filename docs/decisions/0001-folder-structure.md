# 0001: Folder structure

Date: 2026-12-10 · Status: accepted (owner) · Branch: `restructure/folder-structure`

## Context
Everyday design changes meant editing one 313-line `globals.css` and one 165-line `page.tsx`. Planning docs sat in the repo root, and the prototype's current and old versions were mixed together.

## Decision
Follow `docs/architecture/folder-structure.md`:
- one folder per homepage section, holding its component and a plain co-located CSS file;
- global CSS split into `tokens.css`, `base.css` and `layout.css`;
- components grouped into `layout/`, `ui/` and `seo/`;
- docs under `docs/`;
- the prototype split into `current/` and `archive/`.

Owner decisions after the Phase 0 baseline (details in `restructure-log.md`):
- No root workspace. pnpm in `web/`, npm in `studio/`; lockfiles and `web/pnpm-workspace.yaml` unchanged.
- Vercel keeps CLI deploys from `web/`; no settings change. No CI for now.
- Plain CSS files with the same class names. No CSS Modules until the tests use role-based selectors.
- Schema types are not renamed: `codingProject` = builds, `project` = designs. Renaming a Sanity type means recreating every document and rewriting references, for no visible gain.
- `tokens.css` is the source of truth until it is synced with Figma variables.
- The rules live in the committed plan; the owner's `AGENTS.md` stays local.

## Consequences
- The site is unchanged:
  - screenshots are pixel-identical at 375, 768 and 1440 px;
  - computed styles are identical in 56 states;
  - SEO output, route table and share images are identical.
- A section's look is changed in one folder.
- Global CSS is only tokens, base and layout.
- Follow-ups are listed in `restructure-log.md`.
