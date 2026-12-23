# sameer-portfolio: Goal, Structure, Rules and Restructure Plan

The repo has three apps: the website (`web/`), the content editor (`studio/`) and the design reference (`prototype/`). Each app keeps its own package manager: **pnpm in `web/`, npm in `studio/`.** There is no root workspace.

This file is the committed source of the rules (Parts 3 and 4). The owner's local `AGENTS.md` is never committed; it links here. `web/AGENTS.md` (Next.js agent rules) stays as it is.

_Amended 2026-12-10 after Phase 0. The decisions are recorded in [restructure-log.md](restructure-log.md)._

**Sanity naming:** the schema type `codingProject` holds the **builds** and is not renamed (see D4 in the log). The `project` type (Case studies, never shown on the site) was removed on 2026-12-23 after a dataset export.

---

# PART 1: The goal

### Why we're restructuring

1. **Everyday design changes are fast and isolated.** Changing one section means opening one folder, and nothing else can break.
2. **Design tokens have one source of truth.** Colour, type, spacing, radius and motion live in `web/styles/tokens.css`. For now `tokens.css` *is* the source of truth; syncing it with Figma variables is a follow-up.
3. **Content stays editable without code.** Anything an editor would change lives in Sanity, including the résumé and the build videos (both already do).
4. **The website and the Studio can't drift apart.** Generated types (TypeGen) catch a renamed field at typecheck time, before it reaches production.
5. **The repo is easy for a person or an AI agent to understand.** Each kind of file has exactly one home, and that home is written down.

### What must NOT change

This is a restructure, not a redesign. When it's done, a visitor, a search engine or an AI crawler must see **exactly the same site**:

- **Pixel-identical pages** at mobile, tablet and desktop widths
- **The same URLs,** with no new redirects needed
- **The same SEO output:** title, description, canonical, Open Graph tags and image, JSON-LD, sitemap, robots, `llms.txt`
- **The same behaviour:** contact form, draft mode / live preview, navigation, animations
- **The same content:** every Sanity document still shows. No schema type or field is renamed.
- **The same CSS class names** (no CSS Modules yet; see Part 4)
- **Performance and accessibility no worse than before:** Lighthouse scores equal or better

**Done means:** all 5 goals are met, the "must not change" list is proven by comparing against the baseline (Phase 0), the review agent's report has no unresolved FAIL, and the owner has approved a Vercel preview deploy.

---

# PART 2: Target folder structure

```
sameer-portfolio/
│
├── README.md                       # What's where, how to run, how to deploy
├── .gitignore
│   (AGENTS.md, CLAUDE.md, memory/ exist locally only and are never committed)
│
├── web/                            # The live site (Next.js, pnpm) → sameeracharya.com.np
│   ├── app/                        # Routes only: fetch content, render components
│   │   ├── layout.tsx                Shell: Header, Footer, DraftBar, Analytics, SEO defaults, imports styles/globals.css
│   │   ├── page.tsx                  Homepage: fetches homePage + siteSettings, renders the visible sections in order
│   │   ├── builds/
│   │   │   └── [slug]/
│   │   │       ├── page.tsx
│   │   │       └── opengraph-image.tsx
│   │   ├── api/
│   │   │   ├── revalidate/route.ts  Sanity publish webhook
│   │   │   └── draft-mode/           enable / disable
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── manifest.ts
│   │   ├── llms.txt/route.ts
│   │   ├── opengraph-image.tsx
│   │   ├── icon.svg, icon1.png, apple-icon.png
│   │   ├── error.tsx, global-error.tsx
│   │   ├── not-found.tsx
│   │   └── loading.tsx
│   │
│   ├── components/
│   │   ├── sections/               # One folder per homepage section: component + its own plain CSS file
│   │   │   ├── Hero/
│   │   │   │   ├── Hero.tsx
│   │   │   │   ├── Hero.css          Registered in styles/globals.css. Same class names and values as before
│   │   │   │   └── CopyEmail.tsx/.css  The copy-email button (used only by the Hero)
│   │   │   ├── Process/              "How I work"
│   │   │   ├── Services/             "What I do"
│   │   │   ├── Builds/               Coding projects (Sanity: codingProject)
│   │   │   ├── Showcase/             Design tiles (Sanity: homePage.showcase; designs are type project)
│   │   │   ├── Contact/              "Let’s talk" band, copy email, social links (form removed 2026-12-23)
│   │   │   └── index.ts              Which sections show, in what order, and their 01/02… numbers
│   │   ├── layout/                 # Site chrome: Header/, Footer/, DraftBar/
│   │   ├── ui/                     # Small pieces used by 2+ places: Icon/
│   │   └── seo/
│   │       └── JsonLd.tsx
│   │
│   ├── styles/                     # Global CSS only. Component styles live next to their component
│   │   ├── tokens.css                Colour, type, spacing, radius, motion (source of truth for now)
│   │   ├── base.css                  Reset, element defaults, typography, shared primitives (.button, .text-link)
│   │   ├── layout.css                Container, section spacing, section heading
│   │   └── globals.css               @imports the three files above, then every co-located component CSS file in cascade order. Nothing else
│   │
│   ├── lib/
│   │   ├── site.ts                   Site constants (name, URL, socials)
│   │   ├── structured-data.ts        schema.org builders (was schema.ts)
│   │   └── share-image.tsx           Shared OG image layout (was og.tsx)
│   │
│   ├── assets/
│   │   └── fonts/                    Manrope TTFs read by the share-image code. Never in public/
│   │
│   ├── sanity/                     # The ONLY place the site talks to Sanity
│   │   ├── client.ts
│   │   ├── live.ts                   Draft mode / live preview
│   │   ├── image.ts                  Image URL builder
│   │   └── queries.ts                All GROQ queries (defineQuery)
│   ├── sanity.types.ts             # Generated by `cd studio && npm run typegen`. Never edit by hand
│   │
│   ├── public/                     # Small static files only (icons)
│   ├── tests/
│   │   ├── site.spec.ts              Playwright behaviour tests
│   │   └── visual/                   Screenshot tests (baseline from Phase 0, macOS)
│   ├── next.config.ts                Security headers, redirects
│   ├── playwright.config.ts
│   ├── pnpm-lock.yaml, pnpm-workspace.yaml   Unchanged (security overrides live here)
│   ├── AGENTS.md                     Next.js agent rules (unchanged)
│   ├── tsconfig.json
│   └── package.json
│
├── studio/                         # Sanity Studio (npm) → sawmeeracharya.sanity.studio. Unchanged
│   ├── schemaTypes/                  homePage, siteSettings (incl. résumé), codingProject (= builds),
│   │                                 project (= designs), objects/
│   ├── structure.ts                  Studio sidebar layout
│   ├── presentation/resolve.ts       Live preview: document → page URL
│   ├── scripts/                      One-off scripts
│   ├── sanity.config.ts
│   ├── sanity.cli.ts                 Includes the TypeGen config (writes web/sanity.types.ts)
│   ├── README.md
│   └── package.json, package-lock.json
│
├── prototype/                      # Original HTML/CSS design. Not deployed
│   ├── README.md                     What it is, how to open it, which version is current
│   ├── current/                      The visual truth: index.html, work.html, css/, js/, assets/
│   └── archive/                      prototype-v1/, prototype-v2/
│
└── docs/
    ├── architecture/                 folder-structure.md (this file), technical.md, restructure-log.md, seo-baseline.json
    ├── product/                      prd.md, userflow.md, sitemap.md
    ├── design/                       design.md
    ├── seo/                          SEO / AEO / GEO reports, checklists, search-monitoring guide
    ├── quality/                      Performance report (launch and accessibility checklists later)
    └── decisions/                    0001-…md, one file per decision
```

**Already in Sanity:** the résumé (`siteSettings.resume`) and the build videos (file assets on `codingProject`). Nothing large lives in `public/`.

### Where everyday changes happen

| Change | Where |
|---|---|
| Text, projects, images, show/hide, résumé | Sanity Studio (no code) |
| A section's layout or style | `web/components/sections/<Section>/` |
| Colours, type scale, spacing | `web/styles/tokens.css` |
| Header, footer | `web/components/layout/` |
| Build write-up page layout or style | `web/components/build/` |
| A new content field | `studio/schemaTypes/` → `web/sanity/queries.ts` → `cd studio && npm run typegen` → component |
| SEO defaults, structured data | `web/app/layout.tsx`, `web/lib/structured-data.ts` |
| Security headers, redirects | `web/next.config.ts` |

### Commands

| What | Command |
|---|---|
| Site dev server | `cd web && pnpm dev` |
| Studio dev server | `cd studio && npm run dev` |
| Regenerate types | `cd studio && npm run typegen` |
| Lint / typecheck | `cd web && pnpm lint` / `cd web && pnpm exec tsc --noEmit` |
| Build | `cd web && pnpm build` |
| Behaviour + visual tests | `cd web && pnpm test:e2e` (builds, then runs Playwright on port 3160) |
| Deploy | `cd web && vercel deploy` (preview) / `vercel deploy --prod` (owner approval) |

There is no CI workflow for now (no pull requests). Every check runs locally before merging.

---

# PART 3: Rules

### Structure

1. `app/` files only fetch content and render components. Section markup lives in `components/sections/`.
2. Each homepage section is one folder in `components/sections/`, holding its component and a plain `.css` file. The CSS file is registered in `styles/globals.css` (not imported by the component), so the site ships one stylesheet. Keep the existing class names.
3. `ui/` is only for pieces used by two or more places. A piece used by one section lives in that section's folder.
4. A hook or helper lives next to the component that uses it, or in `lib/` once two or more files use it.
5. Planning, design, SEO and quality docs live in `docs/`. Only `README.md` sits in the root (plus the owner's local, uncommitted files).

### Design and styling

6. `prototype/current/` is the visual truth. Match it, and never import from it or deploy it. `prototype/archive/` is history only.
7. Use tokens from `styles/tokens.css` for colour, type, spacing, radius and motion. No new raw hex values or one-off pixel values in components when a token exists.
8. `tokens.css` is the source of truth until it is synced with Figma variables (follow-up). Add a new token there first, then use it.
9. `styles/` holds only tokens, base and layout, plus `globals.css`, which only `@import`s them and then every co-located component CSS file in cascade order (layout components → sections → build page). Every other rule lives in a CSS file next to its component.

### Content and Sanity

10. Content lives in Sanity. Never hard-code text, project details, links or files that an editor should be able to change.
11. Only `web/sanity/` defines queries and talks to Sanity; routes in `app/` call it. Components receive typed data as props.
12. `sanity.types.ts` is generated. Run `cd studio && npm run typegen` after any schema or query change, and never edit it by hand.
13. Never rename or delete a Sanity schema type or field without a migration and a dataset export taken first. `codingProject` = builds keeps its name.

### SEO and quality

14. Every new page gets: metadata, a canonical URL, an OG image, an entry in `sitemap.ts`, and a Playwright test that it loads.
15. Never change a public URL without a permanent redirect in `next.config.ts`.
16. Visual changes that are intended must update the screenshot baseline in their own commit, with the reason in the commit message.
17. Before merging, run locally: lint, typecheck, build, behaviour tests and visual tests.

---

# PART 4: Things to avoid

**Folders that duplicate existing ones**
- ✗ `features/`: on this site the sections *are* the features
- ✗ `components/shared/` alongside `ui/`: two homes for the same thing
- ✗ a hand-written `types/` folder: Sanity TypeGen generates the content types
- ✗ a top-level `hooks/`: hooks live next to the component that uses them
- ✗ route groups like `(site)` unless two groups genuinely need different layouts
- ✗ a root `package.json` / workspace: each app keeps its own package manager and lockfile

**Styling**
- ✗ adding style rules to `globals.css` (it only holds `@import`s)
- ✗ importing a CSS file from a component: register it in `globals.css` so there is one stylesheet
- ✗ raw hex, rgb or pixel values in component CSS when a token exists
- ✗ CSS Modules, until the tests use role-based selectors (follow-up)
- ✗ renaming CSS classes during the restructure
- ✗ copying CSS from `prototype/` into the site without converting it to tokens

**Content**
- ✗ hard-coding copy, links or project data in components
- ✗ editing `sanity.types.ts` by hand
- ✗ renaming a schema type or field in code alone (existing documents keep the old name, and the content disappears from the site)
- ✗ running a migration on the production dataset without an export first

**Repo hygiene**
- ✗ videos, large images, PDFs or fonts in `public/`
- ✗ planning docs or reports in the repo root
- ✗ a second copy of a document (e.g. `prd.md` in the root and in `docs/product/`); link to it instead
- ✗ committing `.env` files, Sanity tokens, `AGENTS.md`, `CLAUDE.md` or `memory/`

**SEO**
- ✗ changing or removing a URL without a redirect
- ✗ a page without metadata, a canonical or an OG image
- ✗ removing JSON-LD, sitemap entries or `llms.txt` content during a refactor

**Process**
- ✗ "improving" code while moving it: a restructure commit only moves, renames and updates imports
- ✗ updating the screenshot baseline to make a failing visual test pass
- ✗ editing content in the Studio while the restructure is in progress (it changes the screenshots)
- ✗ merging without a Vercel preview the owner has checked

---

# PART 5: Restructure plan (for the agent)

Work on a branch `restructure/folder-structure`. Keep `docs/architecture/restructure-log.md` up to date: baseline numbers, file map, decisions and follow-ups. Commit once per phase (Phase 3: once per section), and run every check after every phase.

**Checks after every phase:** lint, typecheck, build, behaviour tests (31 passed / 3 skipped), visual tests (12, zero difference), the SEO comparison with `seo-baseline.json` (identical), and a computed-style comparison of every element (all widths, both themes, both motion settings, mobile scrolled and menu-open states).

### Phase 0: Baseline (change nothing) ✅ done 2026-12-10

- [x] Record: lint, typecheck, `next build` result, and the Playwright test count.
- [x] **Visual baseline:** screenshot tests in `web/tests/visual/` for the homepage, every build page and the 404 page, at 375, 768 and 1440 px wide.
- [x] **SEO baseline:** `docs/architecture/seo-baseline.json`.
- [x] **Content baseline:** document counts per type, and a dataset export stored outside the repo.
- [x] **Lighthouse:** homepage and one build page (mobile).
- [x] **File map**, with unclear files marked `?`.
- [x] Vercel project settings.
- [x] **STOP. Show the owner the log.**

### Phase 1: Docs and prototype (no site code)

- [ ] Move the planning docs into `docs/product/`, `docs/design/` and `docs/architecture/`. Move the SEO reports and checklists into `docs/seo/` and the performance report into `docs/quality/`.
- [ ] Move the prototype into `prototype/current/` and the old versions into `prototype/archive/`. Add the READMEs.
- [ ] Update every link to a moved file.
- [ ] No root `package.json`, no workspace, no CI, no Vercel change.

### Phase 2: Styles

- [ ] Move `app/globals.css` to `styles/globals.css`. Split out `styles/tokens.css` (the existing `:root` and light-theme variables), `base.css` and `layout.css`. Reuse the existing tokens; replace a raw value with a variable **only where the values are exactly equal in both themes.** Never round a value to the nearest token. A value that matches no token stays raw and goes on the follow-up list.
- [ ] Section-specific rules stay in `globals.css` until Phase 3.
- [ ] Visual tests: **zero pixel difference.** Computed styles: identical.

### Phase 3: Sections

- [ ] Split `page.tsx` into `components/sections/<Section>/` for Hero, Process, Services, Builds, Showcase and Contact, one commit per section.
- [ ] Move each section's CSS rules (including its rules inside `@media` blocks) from `globals.css` into its plain `.css` file **with the same class names and values.** Watch the import order: a rule that moves later in the cascade can start winning.
- [ ] Move the show/hide and numbering logic into `sections/index.ts`. `page.tsx` only fetches and maps.
- [ ] Visual tests: zero difference after every section. Computed styles: identical.

### Phase 4: Components, lib and fonts

- [ ] Regroup into `layout/`, `ui/` and `seo/`, each with its CSS. Rename `lib/schema.ts` → `lib/structured-data.ts` and `lib/og.tsx` → `lib/share-image.tsx`.
- [ ] Move `web/assets/Manrope-*.ttf` → `web/assets/fonts/`.
- [ ] In its own commit: `Contact` stops fetching from Sanity itself. The route fetches the data and passes it in as props.
- [ ] Visual, SEO and computed-style checks: no difference.

### Phase 5: Sanity queries (deferred)

Not scheduled. Queries stay in `web/sanity/queries.ts` (already `defineQuery`), and TypeGen keeps running from `studio/` and writing `web/sanity.types.ts`.

### Phase 6: Content changes (dropped)

Schema renames are skipped (D4). The résumé and videos are already in Sanity.

### Phase 7: Finish

- [ ] Write `README.md`, update `studio/README.md` (naming: `codingProject` = builds, `project` = designs) and add `docs/decisions/0001-folder-structure.md`.
- [ ] Run everything again: lint, typecheck, build, behaviour tests, visual tests (zero difference), SEO baseline comparison (identical), computed styles (identical), Lighthouse (equal or better), Sanity counts (identical).
- [ ] Launch the review agent (Part 6). Show the owner its report **unedited.**
- [ ] **STOP.** The owner checks the Vercel preview: contact form, draft mode from the Studio, the résumé download, and the OG image as shown by a sharing debugger.

### Stop and ask the owner when

- a baseline check already fails
- a file has no clear home
- any visual or SEO difference appears and the cause isn't obvious
- Vercel settings, DNS, environment variables or the production dataset are involved
- a step would need a design change, a content change or a deleted test

---

# PART 6: Review agent prompt

```
Launch a separate, read-only review agent. It must not trust restructure-log.md, and it
re-runs every check itself. Give it these instructions unchanged:

You are reviewing the restructure on branch restructure/folder-structure against
docs/architecture/folder-structure.md. Read it first. Do not change any file.
Prove every finding with the command you ran and its output.
Skipped by decision (do not check): CI, root workspaces, schema migrations.

Check each goal and mark it PASS, FAIL or WARN:

G1 Same site: visual tests show zero difference at 375/768/1440 on every page.
   The SEO output for every URL matches seo-baseline.json exactly. Lighthouse is equal or better.
   The Sanity document counts per type match the baseline.
G2 Moves, not rewrites: in `git diff 9da8115...HEAD -M`, every modified file has only
   import, path or rename changes, except CSS moved into co-located files (same class names,
   values identical) and the Contact data change. Quote any logic or value change.
G3 Structure: matches Part 2. None of the folders in Part 4 exist.
G4 Rules: check each rule in Part 3 against the code. In particular:
   - no raw hex/px in component CSS where a token with an equal value exists
   - no Sanity queries or Sanity client calls outside web/sanity/ and app/
   - no hard-coded copy that exists in Sanity
   - web/sanity.types.ts matches a fresh `cd studio && npm run typegen`
   - every page has metadata, a canonical, an OG image and a sitemap entry
G5 Tooling: lint, typecheck and build pass in web/; lockfiles and web/pnpm-workspace.yaml are
   unchanged; the Vercel build succeeds.
G6 Docs: no dead paths in README.md, studio/README.md or docs/.

Output: a verdict (READY / NOT READY), a table of goals, the blocking issues with evidence,
warnings, the follow-ups found, and anything you couldn't check (with the reason).
```

---

# PART 7: Prompt to start the restructure

Attach this file and paste:

```
I've attached folder-structure.md. It's the plan for restructuring this repo.

1. Save it as docs/architecture/folder-structure.md exactly as attached.
2. Read all of it. Part 1 is the goal: the site must look and behave exactly the same
   when you're done. Part 5 is the plan.
3. Create the branch restructure/folder-structure and commit the document.
4. Do Phase 0 only. Then STOP and reply with:
   - the baseline numbers, and anything already failing
   - files marked ?
   - the Vercel settings
   - anything in the plan that doesn't match this codebase
Don't move, rename or delete anything yet.
```

(Used on 2026-12-10. Phase 0 is done; the plan above is the amended version.)
