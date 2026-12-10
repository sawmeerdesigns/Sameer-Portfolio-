# sameer-portfolio: Goal, Structure, Rules and Restructure Plan

The repo has three apps: the website (`web/`), the content editor (`studio/`) and the design reference (`prototype/`). Root-level npm workspaces tie them together.

Save this as `docs/architecture/folder-structure.md`. When the restructure is done, copy **Part 3 (Rules)** and **Part 4 (Things to avoid)** into `AGENTS.md`.

---

# PART 1: The goal

### Why we're restructuring

1. **Everyday design changes are fast and isolated.** Changing one section means opening one folder, and nothing else can break.
2. **Design tokens have one source of truth.** Colour, type, spacing and radius live in `styles/tokens.css` and mirror the Figma variables, so no raw values are scattered through the CSS.
3. **Content stays editable without code.** Anything an editor would change lives in Sanity, including the résumé.
4. **The website and the Studio can't drift apart.** Generated types plus CI catch a renamed field before it reaches production.
5. **The repo is easy for a person or an AI agent to understand.** Each kind of file has exactly one home, and that home is written down.

### What must NOT change

This is a restructure, not a redesign. When it's done, a visitor, a search engine or an AI crawler must see **exactly the same site**:

- **Pixel-identical pages** at mobile, tablet and desktop widths
- **The same URLs,** with no new redirects needed
- **The same SEO output:** title, description, canonical, Open Graph tags and image, JSON-LD, sitemap, robots, `llms.txt`
- **The same behaviour:** contact form, draft mode / live preview, navigation, animations
- **The same content:** every Sanity document still shows, and nothing is lost in the schema renames
- **Performance and accessibility no worse than before:** Lighthouse scores equal or better

**Done means:** all 5 goals are met, the "must not change" list is proven by comparing against the baseline (Phase 0), the review agent's report has no unresolved FAIL, and the owner has approved a Vercel preview deploy.

---

# PART 2: Target folder structure

```
sameer-portfolio/
│
├── package.json                    # npm workspaces: ["web", "studio"]; root scripts
├── sanity-typegen.json             # TypeGen: studio schema + web queries → web/sanity/sanity.types.ts
├── AGENTS.md                       # Parts 3 + 4 of this file, plus a link here
├── README.md                       # What's where, how to run, how to deploy
├── .gitignore
│
├── .github/
│   └── workflows/
│       └── ci.yml                  # On every PR: typegen, lint, typecheck, build, Playwright
│
├── web/                            # The live site (Next.js) → sameeracharya.com.np
│   ├── app/                        # Routes only: fetch content, render components
│   │   ├── layout.tsx                Shell: Header, Footer, DraftBar, Analytics, SEO defaults, imports styles/
│   │   ├── page.tsx                  Homepage: fetches homePage, renders the visible sections in order
│   │   ├── builds/
│   │   │   └── [slug]/
│   │   │       ├── page.tsx
│   │   │       └── opengraph-image.tsx
│   │   ├── api/
│   │   │   ├── contact/route.ts
│   │   │   └── draft-mode/           enable / disable
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── manifest.ts
│   │   ├── llms.txt/route.ts
│   │   ├── opengraph-image.tsx
│   │   ├── icon.svg
│   │   ├── apple-icon.png
│   │   ├── error.tsx
│   │   ├── not-found.tsx
│   │   └── loading.tsx
│   │
│   ├── components/
│   │   ├── sections/               # One folder per homepage section: component + its own styles
│   │   │   ├── Hero/
│   │   │   │   ├── Hero.tsx
│   │   │   │   └── Hero.module.css
│   │   │   ├── Designs/              Design work (Sanity: design)
│   │   │   ├── Builds/               Coding projects (Sanity: build)
│   │   │   ├── About/
│   │   │   ├── Experience/
│   │   │   ├── Contact/              Section wrapper + ContactForm
│   │   │   └── index.ts              Maps a section key from Sanity → its component
│   │   ├── layout/                 # Site chrome: Header/, Footer/, DraftBar/
│   │   ├── ui/                     # Small pieces used by 2+ sections: Icon/, Button/, Tag/, SanityImage/
│   │   └── seo/
│   │       └── JsonLd.tsx
│   │
│   ├── styles/                     # Global CSS only. Component styles live next to their component
│   │   ├── tokens.css                Colour, type, spacing, radius, motion (mirrors Figma variables)
│   │   ├── base.css                  Reset, element defaults, typography
│   │   ├── layout.css                Container, grid, section spacing
│   │   └── globals.css               Imports the three files above. Nothing else
│   │
│   ├── lib/
│   │   ├── site.ts                   Site constants (name, URL, socials)
│   │   ├── structured-data.ts        schema.org builders (was schema.ts)
│   │   └── share-image.tsx           Shared OG image layout
│   │
│   ├── sanity/                     # The ONLY place the site talks to Sanity
│   │   ├── client.ts
│   │   ├── live.ts                   Draft mode / live preview
│   │   ├── image.ts                  Image URL builder
│   │   ├── queries/                  homePage.ts, builds.ts, designs.ts, siteSettings.ts
│   │   └── sanity.types.ts           Generated by `npm run typegen`. Never edit by hand
│   │
│   ├── public/                     # Small static files only: images/, fonts/
│   ├── tests/
│   │   ├── e2e/                      Playwright behaviour tests
│   │   └── visual/                   Screenshot tests (baseline from Phase 0)
│   ├── next.config.ts                Security headers, redirects
│   ├── playwright.config.ts
│   ├── tsconfig.json
│   └── package.json
│
├── studio/                         # Sanity Studio → sawmeeracharya.sanity.studio
│   ├── schemaTypes/
│   │   ├── documents/                homePage, siteSettings (incl. résumé), build, design
│   │   ├── objects/                  Shared field groups: seo, link, media, cta
│   │   └── index.ts
│   ├── structure.ts                  Studio sidebar layout
│   ├── presentation/
│   │   └── resolve.ts                Live preview: document → page URL
│   ├── migrations/                   Content migrations (e.g. 2026-12-rename-build-design)
│   ├── scripts/                      One-off scripts, named by date
│   ├── sanity.config.ts
│   ├── sanity.cli.ts
│   ├── README.md
│   └── package.json
│
├── prototype/                      # Original HTML/CSS design. Not deployed
│   ├── README.md                     What it is, how to open it, which version is current
│   ├── current/                      The visual truth: index.html, work.html, css/, js/, assets/
│   └── archive/                      prototype-v1/, prototype-v2/
│
└── docs/
    ├── architecture/                 folder-structure.md (this file), technical.md, restructure-log.md
    ├── product/                      prd.md, userflow.md, sitemap.md
    ├── design/                       design.md
    ├── seo/                          SEO / AEO / GEO reports, search-monitoring guide
    ├── quality/                      Checklists (launch, accessibility, performance)
    └── decisions/                    0001-…md, one file per decision
```

**Moved out of the repo:** videos go to Sanity file assets or Vercel Blob, and the résumé becomes a file field on `siteSettings`.

### Where everyday changes happen

| Change | Where |
|---|---|
| Text, projects, images, section order, show/hide, résumé | Sanity Studio (no code) |
| A section's layout or style | `web/components/sections/<Section>/` |
| Colours, type scale, spacing | `web/styles/tokens.css` (keep it in sync with Figma variables) |
| Header, footer | `web/components/layout/` |
| A new content field | `studio/schemaTypes/` → `web/sanity/queries/` → `npm run typegen` → component |
| SEO defaults, structured data | `web/app/layout.tsx`, `web/lib/structured-data.ts` |
| Security headers, redirects | `web/next.config.ts` |

### Root scripts

```json
{
  "workspaces": ["web", "studio"],
  "scripts": {
    "dev": "npm run dev --workspace web",
    "studio": "npm run dev --workspace studio",
    "typegen": "npm run schema:extract --workspace studio && sanity typegen generate",
    "lint": "npm run lint --workspaces",
    "typecheck": "npm run typegen && tsc --noEmit -p web",
    "build": "npm run build --workspace web",
    "test": "npm run test --workspace web",
    "test:visual": "npm run test:visual --workspace web"
  }
}
```

CI (`.github/workflows/ci.yml`) runs `typecheck`, `lint`, `build`, `test` and `test:visual` on every pull request. Vercel still deploys as before; CI only stops broken code from being merged.

---

# PART 3: Rules

### Structure

1. `app/` files only fetch content and render components. Section markup lives in `components/sections/`.
2. Each homepage section is one folder in `components/sections/`, holding its component and its `.module.css`.
3. `ui/` is only for pieces used by two or more sections. A piece used by one section lives in that section's folder.
4. A hook or helper lives next to the component that uses it, or in `lib/` once two or more files use it.
5. Planning, design, SEO and quality docs live in `docs/`. Only `README.md` and `AGENTS.md` sit in the root.

### Design and styling

6. `prototype/current/` is the visual truth. Match it, and never import from it or deploy it. `prototype/archive/` is history only.
7. Use tokens from `styles/tokens.css` for colour, type, spacing, radius and motion. No raw hex values or one-off pixel values in components.
8. Token names and values match the Figma variables. Change a token in Figma first, then in `tokens.css`.
9. `styles/` holds only tokens, base and layout. Everything else belongs to a component.

### Content and Sanity

10. Content lives in Sanity. Never hard-code text, project details, links or files that an editor should be able to change.
11. Only `web/sanity/` talks to Sanity. Components receive typed data as props.
12. `sanity.types.ts` is generated. Run `npm run typegen` after any schema or query change, and never edit it by hand.
13. Never rename or delete a Sanity schema type or field without a migration in `studio/migrations/` and a dataset export taken first.

### SEO and quality

14. Every new page gets: metadata, a canonical URL, an OG image, an entry in `sitemap.ts`, and a Playwright test that it loads.
15. Never change a public URL without a permanent redirect in `next.config.ts`.
16. Visual changes that are intended must update the screenshot baseline in the same pull request, with the reason stated in the PR description.
17. Every pull request passes CI: typegen, lint, typecheck, build, behaviour tests and visual tests.

---

# PART 4: Things to avoid

**Folders that duplicate existing ones**
- ✗ `features/`: on this site the sections *are* the features
- ✗ `components/shared/` alongside `ui/`: two homes for the same thing
- ✗ a hand-written `types/` folder: Sanity TypeGen generates the content types
- ✗ a top-level `hooks/`: hooks live next to the component that uses them
- ✗ route groups like `(site)` unless two groups genuinely need different layouts

**Styling**
- ✗ adding styles to `globals.css`
- ✗ raw hex, rgb or pixel values in component CSS when a token exists
- ✗ creating a token without the matching Figma variable
- ✗ copying CSS from `prototype/` into the site without converting it to tokens

**Content**
- ✗ hard-coding copy, links or project data in components
- ✗ editing `sanity.types.ts` by hand
- ✗ renaming a schema type or field in code alone (existing documents keep the old name, and the content disappears from the site)
- ✗ running a migration on the production dataset without an export first

**Repo hygiene**
- ✗ videos, large images or PDFs in `public/`
- ✗ planning docs or reports in the repo root
- ✗ a second copy of a document (e.g. `prd.md` in the root and in `docs/product/`); link to it instead
- ✗ committing `.env` files or Sanity tokens

**SEO**
- ✗ changing or removing a URL without a redirect
- ✗ a page without metadata, a canonical or an OG image
- ✗ removing JSON-LD, sitemap entries or `llms.txt` content during a refactor

**Process**
- ✗ "improving" code while moving it: a restructure commit only moves, renames and updates imports
- ✗ updating the screenshot baseline to make a failing visual test pass
- ✗ merging without a Vercel preview the owner has checked

---

# PART 5: Restructure plan (for the agent)

Work on a branch `restructure/folder-structure`. Keep `docs/architecture/restructure-log.md` up to date: baseline numbers, file map, decisions and follow-ups. Commit once per phase, and run every check after every phase.

### Phase 0: Baseline (change nothing)

- [ ] Record: lint, typecheck, `next build` result, and the Playwright test count.
- [ ] **Visual baseline:** add Playwright screenshot tests in `web/tests/visual/` for the homepage, every build page and the 404 page, at 375, 768 and 1440 px wide. Disable animations and wait for fonts and images. Commit the screenshots.
- [ ] **SEO baseline:** for every URL in the sitemap, plus `/robots.txt`, `/sitemap.xml`, `/llms.txt` and `/manifest.webmanifest`, record the status code, title, description, canonical, OG title/description/image URL and the JSON-LD. Save it as `docs/architecture/seo-baseline.json`.
- [ ] **Content baseline:** count the documents of each Sanity type, and take a dataset export (`sanity dataset export`). Store the file outside the repo.
- [ ] **Lighthouse:** run it on the homepage and one build page (mobile), and record the four scores.
- [ ] **File map:** list every file in `web/` and `studio/` with its new path. Mark unclear ones with `?`.
- [ ] Record Vercel's project settings: root directory, install command and build command.
- [ ] **STOP. Show the owner the log.**

### Phase 1: Repo setup (no site code)

- [ ] Add root `package.json` workspaces and the scripts. Check that the lockfile is in the right place.
- [ ] Add `.github/workflows/ci.yml`.
- [ ] Move the planning docs into `docs/product/`, `docs/design/` and `docs/architecture/`. Move the SEO reports into `docs/seo/` and the checklists into `docs/quality/`.
- [ ] Move the prototype into `prototype/current/` and the old versions into `prototype/archive/`. Add the READMEs.
- [ ] **STOP if the Vercel settings need to change** for workspaces (install command or root directory). The owner changes them.

### Phase 2: Styles

- [ ] Create `styles/tokens.css`. Replace a raw value with a variable **only where the values are exactly equal.** Never round a value to the nearest token. A value that matches no token stays raw and goes on the follow-up list.
- [ ] Split the rest of `globals.css` into `base.css` and `layout.css`. Section-specific rules stay in `globals.css` until Phase 3.
- [ ] Visual tests: **zero pixel difference.**

### Phase 3: Sections

- [ ] Split `page.tsx` into `components/sections/<Section>/`, one commit per section.
- [ ] Move each section's CSS rules from `globals.css` into its `.module.css` **without changing values.** Watch for selector specificity and order: CSS Modules can change which rule wins.
- [ ] Move the show/hide and ordering logic into `sections/index.ts`. `page.tsx` only fetches and maps.
- [ ] Visual tests: zero difference after every section.

### Phase 4: Components and lib

- [ ] Regroup into `layout/`, `ui/` and `seo/`. Rename `lib/schema.ts` → `lib/structured-data.ts`.
- [ ] Visual and SEO checks: no difference.

### Phase 5: Sanity types

- [ ] Split the queries into `sanity/queries/`. Wrap them with `defineQuery`, and add `sanity-typegen.json`.
- [ ] Generate `sanity.types.ts` and type the components' props with it. Any type error that reveals a real mismatch goes on the follow-up list. Don't change behaviour to fix it.

### Phase 6: Content changes (needs owner approval before starting)

- [ ] Confirm the Phase 0 dataset export exists.
- [ ] Write the migration for `codingProject` → `build` and `project` → `design`. Run it on a **copy** of the dataset first, and compare document counts.
- [ ] Update the schemas, queries, `structure.ts` and `presentation/resolve.ts`, then regenerate the types.
- [ ] Move the résumé to `siteSettings`, and the videos to Sanity or Blob. The URLs visitors use must keep working, so add redirects if a file URL changes.
- [ ] **STOP. The owner runs the migration on production** after checking the copy in the Studio.

### Phase 7: Finish

- [ ] Write `AGENTS.md` (Parts 3 and 4 plus a link to this file), `README.md` and `docs/decisions/0001-folder-structure.md`.
- [ ] Run everything again: lint, typecheck, build, behaviour tests, visual tests (zero difference), SEO baseline comparison (identical), Lighthouse (equal or better), Sanity counts (identical).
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

Check each goal and mark it PASS, FAIL or WARN:

G1 Same site: visual tests show zero difference at 375/768/1440 on every page.
   The SEO output for every URL matches seo-baseline.json exactly. Lighthouse is equal or better.
   The Sanity document counts per type match the baseline.
G2 Moves, not rewrites: in `git diff main...HEAD -M`, every modified file has only
   import, path or rename changes, except the CSS moved into modules (values identical) and the
   migration. Quote any logic or value change.
G3 Structure: matches Part 2. None of the folders in Part 4 exist.
G4 Rules: check each rule in Part 3 against the code. In particular:
   - no raw hex/px in component CSS where a token exists
   - no Sanity imports outside web/sanity/
   - no hard-coded copy that exists in Sanity
   - sanity.types.ts matches a fresh `npm run typegen`
   - every page has metadata, a canonical, an OG image and a sitemap entry
G5 Content safety: the migration was run on a copy first, counts match, and every
   build and design page still renders its content.
G6 Tooling: CI runs every check. The root scripts work. The Vercel build succeeds.
G7 Docs: no dead paths in README, AGENTS.md or docs/. AGENTS.md contains Parts 3 and 4.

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
