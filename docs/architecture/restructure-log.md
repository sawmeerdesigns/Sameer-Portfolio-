# Restructure log

Plan: [folder-structure.md](folder-structure.md). Branch: `restructure/folder-structure`, cut from `sameer` @ 8c93db8 (= `main`, live on production).

## Phase 0: Baseline (2026-12-10)

Nothing was moved, renamed or deleted. Added: `web/tests/visual/` (spec + 12 screenshots), `docs/architecture/seo-baseline.json`, this log.

### Checks

| Check | Result |
|---|---|
| Lint (`pnpm lint` in web/) | Pass, 0 problems |
| Typecheck (`tsc --noEmit` in web/) | Pass, 0 errors |
| Production build (`pnpm build`) | Pass |
| Behaviour tests (`tests/site.spec.ts`) | 31 passed, 3 skipped (34 = 17 tests × desktop + mobile) |
| Visual tests (`tests/visual/pages.spec.ts`) | 12 screenshots; passed 3 runs in a row with zero difference |

Nothing already fails.

**How the tests were run.** Port 3100 (the one in `playwright.config.ts`) is taken on this machine by another app (known issue K-012), so the tests ran against `next start -p 3160` through a temporary config that was removed afterwards. To run them yourself, free port 3100 and run `pnpm test:e2e`.

### Visual baseline
- Pages: `/`, `/builds/sameer-design-system`, `/builds/figma-contributions` and a 404 (`/this-page-does-not-exist`), at 375, 768 and 1440 px wide, full page.
- Settings: dark colour scheme (the site default), reduced motion, animations disabled, fonts and every image loaded, and the clock frozen at 2026-12-10 10:15 Kathmandu time, because the footer shows a live clock.
- `<video>` elements are masked, because the native controls (buffer bar, time) differ from run to run.
- The tests run only in the `desktop` project and set each width themselves.
- **Limits:**
  - The screenshots come from live Sanity content, so any content edit changes them. Re-baseline in a separate commit.
  - The files are macOS renders (`*-darwin.png`). CI on Linux needs its own baseline (see the mismatches below).

### SEO baseline
`docs/architecture/seo-baseline.json`. It covers every sitemap URL (3) plus `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/manifest.webmanifest` and the 404 status. For each page it records the status, title, description, canonical, robots, Open Graph title, description, image, type and URL, the Twitter card and image, and the full JSON-LD. For each file it records the status, content type and body.
- Captured from the local production build, so absolute URLs use the local `NEXT_PUBLIC_SITE_URL` (`http://localhost:3000`). Later comparisons must use the same setup.
- 404 returns 404 locally. On Vercel the first request to a new unknown slug can return 200 with noindex (K-009); that is unrelated to the restructure.

### Content baseline (Sanity `production`)
| Type | Count |
|---|---|
| codingProject | 3 (Figma Contributions, Sameer Design System, Clinica; Clinica has no slug, so it has no write-up page) |
| project | 4 |
| homePage | 1 |
| siteSettings | 1 |
| sanity.imageAsset | 7 |
| sanity.fileAsset | 2 |
| Drafts | 0 |
| **Total** | **18** |

Export: `~/sanity-backups/production-2026-12-10-pre-restructure.tar.gz` (11.6 MB, documents and assets). It is outside the repo.

### Lighthouse (mobile, local production build)
| Page | Performance | Accessibility | Best Practices | SEO | FCP / LCP / TBT / CLS |
|---|---|---|---|---|---|
| `/` | 100 | 100 | 96 | 100 | 0.8 s / 0.8 s / 10 ms / 0 |
| `/builds/sameer-design-system` | 100 | 100 | 96 | 100 | 0.9 s / 0.9 s / 10 ms / 0 |

Best Practices is 96 only because of console errors that happen locally and not on the live site:
- Sanity rejects the live-updates connection from `localhost:3160` (CORS).
- `/_vercel/insights/script.js` exists only on Vercel.

Compare later runs against these numbers, using the same setup.

### Vercel project settings (`vercel project inspect`)
| Setting | Value |
|---|---|
| Root directory | `.` |
| Framework | Next.js |
| Build command | default (`next build`) |
| Install command | default (detects the lockfile, so pnpm) |
| Output | Next.js default |
| Node | 26.x |
| Git integration | **None.** Deploys are made with the CLI from `web/` (`vercel deploy --prod`), so only `web/` is uploaded. |

## File map (current → planned)

`?` = no clear home, or the plan doesn't fit; the owner decides.

### web/
| Current | Planned |
|---|---|
| app/* routes, icons, error/not-found/loading, manifest, robots, sitemap, llms.txt, opengraph-image | unchanged |
| app/global-error.tsx, app/icon1.png | unchanged (missing from the plan's tree, but Next.js needs them in `app/`) |
| app/globals.css | split into styles/tokens.css, base.css, layout.css, globals.css + section `.module.css` files |
| app/page.tsx | stays; markup moves to components/sections/* |
| components/Header.tsx, Footer.tsx, DraftBar.tsx | components/layout/Header/, Footer/, DraftBar/ |
| components/Icon.tsx | components/ui/Icon/ |
| components/CopyEmail.tsx | components/sections/Hero/ (used only by the Hero; corrected after review, it was first placed in `ui/` on the wrong assumption that Contact used it too) |
| components/ContactSection.tsx | components/sections/Contact/ (the form) |
| components/Contact.tsx | components/sections/Contact/ **?** It fetches from Sanity itself, which conflicts with rule 11 |
| components/JsonLd.tsx | components/seo/JsonLd.tsx |
| lib/site.ts | unchanged |
| lib/schema.ts | lib/structured-data.ts |
| lib/og.tsx | lib/share-image.tsx |
| assets/Manrope-400.ttf, Manrope-500.ttf | **?** Fonts read by server code for share images, not served. The plan has `public/fonts/`, which would make them public; `lib/fonts/` or keeping `assets/` fits better |
| sanity/client.ts, image.ts, live.ts | unchanged |
| sanity/queries.ts | sanity/queries/{homePage,builds,designs,siteSettings}.ts |
| sanity.types.ts | sanity/sanity.types.ts |
| tests/site.spec.ts | tests/e2e/site.spec.ts |
| tests/visual/* | unchanged |
| public/icon-192.png, icon-512.png | unchanged |
| next.config.ts, playwright.config.ts, tsconfig.json, eslint.config.mjs, package.json, .gitignore, .env.example | unchanged |
| pnpm-lock.yaml, pnpm-workspace.yaml | **?** Depends on the package-manager decision (see the mismatches below) |
| AGENTS.md, README.md | **?** Keep `web/AGENTS.md` (Next.js agent rules) or merge it into the root file |

### studio/
| Current | Planned |
|---|---|
| schemaTypes/homePage.ts, siteSettings.ts | schemaTypes/documents/ |
| schemaTypes/codingProject.ts, project.ts | schemaTypes/documents/ (renamed to build.ts and design.ts only if Phase 6 goes ahead) |
| schemaTypes/objects/titledItem.ts | unchanged |
| schemaTypes/index.ts, structure.ts, presentation/resolve.ts, sanity.config.ts, sanity.cli.ts, README.md, eslint.config.mjs, tsconfig.json, .gitignore, static/.gitkeep | unchanged |
| scripts/seed.ts | scripts/2026-11-16-seed.ts |
| package.json, package-lock.json | **?** Package-manager decision |

## Where the plan doesn't match this codebase

1. **Sections.** The plan lists Hero, Designs, Builds, About, Experience and Contact. The site actually has:
   - **Hero**
   - **Process** ("How I work")
   - **Services**
   - **Builds**
   - **Showcase** ("Designed by me": the design work from the `project` type, shown as a scrolling strip)
   - **Contact**

   There is no About or Experience section. The section folders should follow the site.
2. **Package managers.** `web/` uses pnpm 11, with `pnpm-lock.yaml`, `packageManager` and `pnpm-workspace.yaml`. `studio/` uses npm (`package-lock.json`). The plan's root npm workspaces would:
   - replace both lockfiles, which re-resolves every dependency;
   - drop the security `overrides` in `web/pnpm-workspace.yaml` (patched dompurify, js-yaml, smol-toml, ws, minimatch and tar). npm needs a different syntax for them.

   Alternatives: keep each app self-contained, or use a root **pnpm** workspace.
3. **Vercel deploys from `web/` with the CLI and has no Git integration.**
   - A root lockfile isn't uploaded when deploying from `web/`.
   - Workspaces would mean deploying from the root with Root Directory = `web` (a Vercel setting the owner changes).
   - CI would only gate merges if the GitHub repo is connected, or if pull requests are actually used. Today branches are merged locally.
4. **TypeGen already works.** It is configured in `studio/sanity.cli.ts` and writes `web/sanity.types.ts`. All 8 queries already use `defineQuery` (corrected from "9", which counted the import line). The studio script is `typegen`, not `schema:extract`. A root `sanity-typegen.json` would replace a setup that already works.
5. **Résumé and videos are already in Sanity.** The résumé is a file field on `siteSettings`, and the videos are file assets on `codingProject`. `public/` holds only 2 icons. That part of Phase 6 is already done.
6. **Tokens already exist** as CSS variables in `:root` of `globals.css` (`--bg`, `--surface`, `--text`, `--line`, `--ease`, …). Rules 7–8 need a Figma variables source. **Unknown:** whether a Figma file with matching variables exists. Without one, "mirror Figma" can't be checked.
7. **Root `AGENTS.md` is local-only.** Owner rule: it is never committed, and it's listed in `.git/info/exclude`. The plan wants a committed `AGENTS.md` that contains Parts 3 and 4. Options:
   - commit a new root `AGENTS.md` and move the private memory protocol into `CLAUDE.md` or `memory/`;
   - or put the rules in `docs/` and link to them.
8. **CSS Modules change class names.** `tests/site.spec.ts` selects by class: `.brand`, `.button-copy`, `.code-project`, `.contact-form`, `.menu-toggle`, `.site-header`, `.theme-toggle`. Moving those into modules breaks the tests unless they switch to roles or `data-` attributes, which means editing tests. Some rules also cross components:
   - `.nav-bottom .site-header` (a class on `<html>` styling the header)
   - `[data-theme=light]` overrides
   - the `prefers-reduced-motion` block

   These need `:global(...)` and careful ordering.
9. **Schema renames** (`codingProject` → `build`, `project` → `design`). Sanity can't change a document's `_type` in place: each document has to be recreated. `homePage` references those documents, so IDs must be kept or references rewritten in the same transaction. The rename has no visible effect for visitors, so I recommend skipping Phase 6 or deciding it separately.
10. **The visual baseline is macOS-only and depends on content.**
    - CI on Linux needs its own baseline, generated in the Playwright Docker image.
    - Any content edit in the Studio fails the visual tests until the baseline is updated.
11. **The plan's root `test` script** maps to `web`'s `test:e2e`, which builds first. There is no `test` or `test:visual` script yet.
12. **Port 3100 is busy** on this machine (K-012), so `pnpm test:e2e` reuses the wrong server. Before relying on the tests, either free the port or move the Playwright port.

## Decisions (owner, 2026-12-10)
- **D1 Package managers:** no root workspace. pnpm in `web/`, npm in `studio/`. Lockfiles and `web/pnpm-workspace.yaml` stay exactly as they are. TypeGen keeps running from `studio/`.
- **D2 Vercel:** keep CLI deploys from `web/`. No Vercel setting changes.
- **D3 Sections:** Hero, Process, Services, Builds, Showcase, Contact.
- **D4 Schema renames skipped.** `codingProject` = builds, `project` = designs. Documented in the plan, `README.md` and `studio/README.md`. Phase 6 dropped (résumé and videos are already in Sanity).
- **D5 AGENTS.md** stays uncommitted. The rules live in `folder-structure.md`; the owner's local `AGENTS.md` links to it. `web/AGENTS.md` unchanged.
- **D6 Figma:** the owner's reply left this choice unfilled. Went with **NO**: `tokens.css` is the source of truth for now; rules 7–8 reworded; "sync tokens with Figma" is a follow-up. Switch to YES if a Figma file is named.
- **D7 CSS:** no CSS Modules. Each section gets a plain co-located `.css` file with the same class names and values.
- **D8 Fonts:** `web/assets/Manrope-*.ttf` → `web/assets/fonts/`. Never in `public/`.
- **D9 Contact:** its Sanity fetch moves out of the component; the data comes in as props. Own commit.
- **D10 No CI** (no pull requests). Visual tests stay local on macOS.
- **D11 Content freeze:** no Studio edits until the restructure is finished.
- **Phases to run:** 1, 2, 3, 4, then 7. Phase 5 deferred, Phase 6 dropped.

**Extra check added (agent's call):** a computed-style comparison of every element and its `::before`/`::after`. It covers 3 widths (the 375 px one with touch), both themes, both motion settings, and the mobile scrolled and menu-open states: 56 states, run against `next start`. It verified identical on two runs of the baseline. Screenshots cover only dark mode with reduced motion; this covers the rest. Light mode and normal motion are where moving CSS is most likely to break something unseen.

## Follow-ups found in Phase 0
- `components/Contact.tsx` fetches from Sanity directly (rule 11). Done in Phase 4.
- Clinica has no slug, so it has no write-up page. That may be intentional.

## Phase 1: Docs and prototype (2026-12-10)
- `prd.md`, `userflow.md`, `sitemap.md` → `docs/product/`; `design.md` → `docs/design/`; `technical.md` → `docs/architecture/`.
- The 8 SEO / AEO / GEO docs → `docs/seo/`; `PERFORMANCE-REPORT.md` → `docs/quality/`.
- Prototype: `index.html`, `work.html`, `css/`, `js/`, `assets/` → `prototype/current/`; `prototype-v1/`, `prototype-v2/` → `prototype/archive/`; `PROTOTYPE.md` → `prototype/README.md`, with the paths updated and two lines on current/archive.
- Links updated: root `README.md`, the comment in `web/app/robots.ts`, `prototype/README.md`. Plain filename mentions inside the moved docs (e.g. "`design.md`") were left as they are. The archived prototypes and the historical tree in `technical.md` are left untouched.
- Checks: lint, typecheck and build pass; behaviour tests 31 passed / 3 skipped; visual 12/12 with zero difference; SEO identical; computed styles identical (56 states).

## Phase 2: Styles (2026-12-10)
- `web/app/globals.css` → `web/styles/globals.css`. The import paths in `app/layout.tsx` and `app/global-error.tsx` now use `@/styles/globals.css`.
- `styles/tokens.css`: the `:root` and `[data-theme="light"]` variables, unchanged.
- `styles/base.css`: reset, element defaults, `.mono`, skip link, `.visually-hidden`, focus ring, `.icon`, `.button*`, `.text-link`, and the reduced-motion rules for `html` and `*`.
- `styles/layout.css`: `.wrap`, `.section*`, the mobile `html`/`body` padding for the fixed bar, and the 700 px container/section rules.
- `globals.css` now `@import`s the three files, followed by the section and component rules (Phases 3–4).
- **Cascade check:** every rule that moved out of a late `@media` block was checked for an earlier rule with equal specificity on the same element and property. There were none. The computed-style diff confirms it.
- **Token reuse:** no replacements. Every colour in base and layout already uses a variable. The remaining raw values (px sizes, `calc(100% - 64px)`, the font stack) match no token. Follow-up: consider spacing and radius tokens (there are none today).
- `.nav-links a:hover, .text-link:hover, .footer a:hover` and the `pointer: coarse` block mix header, base and footer selectors. They stay in `globals.css` until Phase 4.
- Checks: lint, typecheck and build pass; 31 passed / 3 skipped; visual 12/12 with zero difference; SEO identical; computed styles identical (56 states).

## Phase 3: Sections (2026-12-10)
One commit per section, each passing every check: Hero (6f5d6eb), Process (70e4f8a), Services (b8cf45a), Builds (d44a175), Showcase (6823e4c), Contact (763b737), then `sections/index.ts`.
- Each section is now `components/sections/<Name>/<Name>.tsx` plus `<Name>.css`, which the component imports. Class names and values are unchanged. Each section's `@media` rules moved with it: the 700 px rules, Contact's 900 px rule, and Showcase's reduced-motion rules.
- **Shared classes went to `base.css`**, not to a section, because a section's CSS only loads on routes that render it:
  - `.hero-actions` is used by the Hero, Contact and the error pages;
  - `.code-links` is used by the build cards and the build page.

  Both had no earlier rule of equal specificity on the same elements.
- Contact: `components/Contact.tsx` and `ContactSection.tsx` → `components/sections/Contact/`. The build page also renders Contact, and its import was updated.
- `sections/index.ts` holds the list of numbered sections and `visibleSections(home)`: the same `!== false` show/hide test and 01, 02… numbering as before. Sections are imported in page order, so their CSS order matches the page. `page.tsx` now only fetches, builds the JSON-LD and maps the sections.
- Section props: `{ home, n }`, plus `settings` for Hero and Builds. Contact keeps its `label` prop until Phase 4.
- **Check tooling fix:** Chrome sometimes reports `auto` horizontal margins as 0 before layout settles (seen on `article.build-post`). The style dump now records each element's box (left, width, top, height) instead of `margin-left/right/inline-*`. The baseline was regenerated with the same script from a clean build of e64502b in a separate worktree, and verified identical on two runs.
- Checks after every step: lint, typecheck and build pass; 31 passed / 3 skipped; visual 12/12 with zero difference; SEO identical; computed styles identical (56 states).

## Phase 4: Components, lib, fonts and Contact (2026-12-10)
- **b768f20, regroup.**
  - `Header`, `Footer` and `DraftBar` → `components/layout/<Name>/`; `Icon` and `CopyEmail` → `components/ui/<Name>/`; `JsonLd` → `components/seo/`. Each component imports its own CSS.
  - Mixed selector lists were split by owner:
    - `.nav-links a:hover` → Header; `.text-link:hover` → base; `.footer a:hover` → Footer.
    - The `pointer: coarse` hit areas went to Header, Footer, base and the build page.
  - Build-page rules → `app/builds/[slug]/build.css`, imported by that route. The `.cs-missing` status-page rules (404, error, loading) → `layout.css`.
  - `styles/globals.css` now only imports `tokens.css`, `base.css` and `layout.css`. In `app/layout.tsx` it is imported first, so the global CSS comes before every component's CSS.
- **8b225b6, renames.**
  - `lib/schema.ts` → `lib/structured-data.ts`; `lib/og.tsx` → `lib/share-image.tsx`.
  - `assets/Manrope-*.ttf` → `assets/fonts/`, and the read path was updated.
  - Path mentions updated in `docs/seo/SEO-IMPLEMENTATION.md` and `STRUCTURED-DATA.md`.
  - **Accepted (owner):** the `og:image` / `twitter:image` URLs carry a cache-busting query that changed (home `?89174a2d7fa3fe8f` → `?b66b6d707893e92a`, build pages `?4adc7677c72565e1` → `?7c085d2636ee87b3`) because the image route files changed by an import line. The image bytes are identical; share caches may fetch them once more.
  - The 3 share images are byte-identical to the Phase 0 build (md5).
- **Contact data (own commit).**
  - `Contact` no longer fetches. It takes the Site settings as a prop, and both routes (homepage, build page) fetch them with `SETTINGS_QUERY` and `PUBLISHED`.
  - Behaviour is unchanged on purpose: Contact always used the *published* settings, even in draft preview, so the homepage passes `publishedSettings` separately from its perspective-following `settings`. When not previewing, both are the same cached read.
  - No component under `components/` calls Sanity now. `DraftBar` only renders the visual-editing bridge.
- The build route table (static/dynamic per route and its revalidate times) is identical to Phase 0.
- Checks after each commit: lint, typecheck and build pass; 31 passed / 3 skipped; visual 12/12 with zero difference; SEO identical; computed styles identical (56 states).
- **Not covered by automated checks:** hover colours (reasoned through specificity: every moved hover rule wins on specificity, not order) and draft-mode rendering (needs the Studio; part of the owner's preview check).

## Phase 7: Finish (2026-12-10)
- Root `README.md` rewritten: what's where, where everyday changes happen, Sanity naming, checks and deploy, docs index.
- `studio/README.md`: a "Naming" section (`codingProject` = builds, `project` = designs).
- `web/README.md`: "Where things live" updated to the new layout.
- `docs/decisions/0001-folder-structure.md` added.

### Final checks against the Phase 0 baseline
| Check | Phase 0 | Now |
|---|---|---|
| Lint / typecheck / build | pass | pass |
| Behaviour tests | 31 passed, 3 skipped | 31 passed, 3 skipped |
| Visual (12 screenshots) | baseline | zero difference |
| SEO (`seo-baseline.json`) | baseline | identical |
| Computed styles (56 states) | baseline | identical |
| Build route table | baseline | identical |
| Share images (3, md5) | baseline | identical |
| Lighthouse `/` (mobile) | 100 / 100 / 96 / 100 | 100 / 100 / 96 / 100 |
| Lighthouse build page (mobile) | 100 / 100 / 96 / 100 | 100 / 100 / 96 / 100 |
| Sanity documents | 18 (3 codingProject, 4 project, 1 homePage, 1 siteSettings, 7 images, 2 files) | 18, same per type |
| `web/sanity.types.ts` vs fresh `npm run typegen` | n/a | unchanged |

Lighthouse timings on the local server moved by 0.1–0.2 s (FCP/LCP 0.8→0.9 s and 0.9→1.1 s). I first called this run-to-run variation; **the review showed it was a steady +150 ms** (751 → 903 ms in 3 of 3 runs), caused by pages loading 4 CSS files instead of 1. Fixed in "Post-review" below.

## Follow-ups (all phases)
- Sync `tokens.css` with Figma variables (D6).
- Switch tests to role-based selectors, then consider CSS Modules (D7).
- Spacing and radius tokens: none exist yet, so px values stay raw.
- `app/builds/[slug]/page.tsx` still holds its own markup (`Shot`, `Story`, hero, article). Rule 1 would move it into a component; that wasn't in the scheduled phases.
- `project` documents ("Case studies", 4 in the dataset) are not rendered anywhere on the site, and `studio/README.md` still describes a `/work/<slug>` page that doesn't exist. Decide whether to keep, show or remove them.
- Clinica (a build) has no slug, so it has no write-up page.
- Port 3100 conflict on the owner's machine (K-012): `pnpm test:e2e` reuses whatever is on 3100.
- After merge (owner, post-review):
  - Move the build-page markup and `build.css` into `components/build/` (rules 1, 9).
  - Read the root OG image text from Sanity (`homePage` hero fields) instead of hard-coding it.
  - Decide whether the section headings should become Sanity fields.
  - Showcase swatch: `'#e4b64e'` → `var(--accent)` if it's meant to follow the theme.
  - Optional: try Next's inline-CSS option for an even faster first paint, measured against the new baseline.
- `studio/README.md` "Add a case study" still says an unlisted study "has a page but no card"; no case study page exists.
- Publishing in the Studio doesn't refresh the site unless a browser is open (K-011). Add a Sanity webhook → revalidate route.

## Content change during the restructure (2026-12-10 11:22)
The owner hid Clinica in the Studio ("Hide from site", published). Two consequences:
- **Live site:** the homepage kept showing Clinica (K-011: publishing only revalidates while a browser is connected). Purging the CDN and data cache was not enough. Invalidating the Sanity sync tags on Vercel (`vercel cache invalidate --tag s1:…,sanity:s1:…`) fixed it; Clinica is gone from the live homepage. No code was deployed.
- **Baselines:** the 3 homepage screenshots, `sitemap.xml` (lastmod) and `llms.txt` (Clinica line) changed. All were re-captured from a clean build of the Phase 0 code (e64502b, with `.next` removed because the build cache served stale content), and committed in 29fae4e. The branch matched them exactly before any further change. The computed-style baseline was re-captured the same way.

## Post-review (2026-12-10)
- **One stylesheet again.** Components no longer import CSS. `styles/globals.css` `@import`s tokens → base → layout → Header, Footer, DraftBar → Hero, CopyEmail, Process, Services, Builds, Showcase, Contact → build page. Rules 2 and 9 (and Part 4) were updated to match.
  | Check | Baseline (Phase 0 code) | Branch |
  |---|---|---|
  | (a) CSS files per page (`/`, build page, 404) | 1 (21,138 B per review) | 1, 21,775 B (+637 B; likely the `@media` wrappers now repeated per file) |
  | (b) 12 committed screenshots | baseline | zero difference |
  | (b) 24 extra screenshots (4 pages × 3 widths × dark/light, reduced motion), byte comparison vs the baseline server | baseline | 24/24 identical |
  | (c) Lighthouse `/`, ×3: FCP / LCP | 755, 754, 754 ms | 757, 755, 754 ms |
  | (c) Lighthouse `/builds/figma-contributions`, ×6: FCP / LCP | 753–756 ms | 753–756 ms |
  | (c) Scores | 100 / 100 / 96 / 100 | 100 / 100 / 96 / 100 (one run scored Performance 90 from a 12.1 s speed-index glitch with normal FCP; 3 re-runs scored 100 on both builds) |
  | (d) CSS declarations (selector groups split, `@media` context kept) | 734 | 734; none only in old, none only in new |
- `CopyEmail` moved from `components/ui/CopyEmail/` to `components/sections/Hero/` (rule 3). `ui/` now holds only `Icon`.
- Fixed: the stale comment in `styles/layout.css`, the "9 queries" note (8), and the `/work/<slug>` line in `studio/README.md`.
- `REFACTOR_PLAN.md`, `REFACTOR_REPORT.md` and `.refactor-baseline/` moved out of the repo to `~/sanity-backups/refactor-notes/`. They describe the earlier overnight refactor (f43e9ba), not this restructure. Not recorded anywhere in this log, and still open:
  - Add a rate limit on `/api/contact` (e.g. a Vercel firewall rule); today it has only a honeypot.
  - The CSP allows `'unsafe-inline'` for the theme script; a nonce or hash would be stricter.
  - (For reference: audits then found 0 vulnerabilities; the homepage loads ~480 KB of JS, almost all Next/React runtime.)
