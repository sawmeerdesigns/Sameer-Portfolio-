# Technical Architecture and Implementation Notes
## Sameer Acharya — Portfolio

**Status:** Proposed implementation  
**Architecture:** Next.js App Router + TypeScript + Sanity CMS  
**Deployment assumption:** Vercel or equivalent Next.js hosting

---

## 1. Technical direction

Build the portfolio as a proper content-driven application rather than attaching a CMS to a single static HTML file.

### Recommended stack
- **Framework:** Next.js App Router
- **Language:** TypeScript with strict mode
- **CMS:** Sanity Studio and Content Lake
- **Sanity integration:** `next-sanity` and the Sanity client
- **Styling:** CSS Modules or a small, organized global CSS layer using CSS custom properties
- **Content rendering:** Sanity Portable Text renderer with explicit custom block renderers
- **Validation:** Sanity schema validation; Zod for server-side form/API input if used
- **Hosting:** Vercel or a compatible Next.js host
- **Testing:** Vitest or Jest for unit tests; Playwright for end-to-end tests; axe-based accessibility checks where practical
- **Package manager:** pnpm recommended

Do not add a database, authentication system, or GitHub API integration unless a concrete requirement needs it. Sanity is the content database for the portfolio.

## 2. System context

```text
Portfolio owner
    |
    v
Sanity Studio ----> Sanity Content Lake
                          |
                          | GROQ queries / published content
                          v
Visitor browser <---- Next.js application
                          |
                          +---- Static/ISR rendering and cache
                          |
                          +---- Optional server-side contact endpoint
                                      |
                                      v
                                Email provider
```

### Content flow
1. Owner edits structured documents in Sanity Studio.
2. Owner previews drafts using a protected preview route.
3. Owner publishes content.
4. Next.js queries published content and renders pages.
5. Revalidation strategy refreshes cached content after publish or on a configured interval.

The frontend should not expose a Sanity write token. Public read access may use a public dataset and published-only queries; preview requests use a server-side token and must be protected.

## 3. Repository structure

Suggested structure:

```text
sameer-portfolio/
├── app/
│   ├── (site)/
│   │   ├── page.tsx
│   │   ├── work/
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── not-found.tsx
│   │   ├── error.tsx
│   │   └── layout.tsx
│   ├── api/
│   │   ├── revalidate/
│   │   │   └── route.ts
│   │   └── contact/
│   │       └── route.ts          # only if a form is implemented
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── layout/
│   ├── sections/
│   ├── projects/
│   ├── showcase/
│   ├── content/
│   └── ui/
├── sanity/
│   ├── env.ts
│   ├── client.ts
│   ├── image.ts
│   ├── queries.ts
│   ├── schemaTypes/
│   └── structure.ts
├── studio/                       # optional embedded or separate Studio
├── styles/
│   ├── globals.css
│   └── tokens.css
├── public/
├── tests/
├── design.md                     # imported source-of-truth document
├── prd.md
├── technical.md
├── userflow.md
├── sitemap.md
├── .env.example
├── next.config.ts
├── package.json
└── README.md
```

This is a suggested layout, not a requirement to keep Studio in the same deployment. A separate Studio project can be used if it simplifies permissions and deployment.

## 4. Design-system integration

`design.md` is the source of truth for design tokens and UI conventions. Keep the provided file unchanged in the repository. Implement CSS custom properties or a generated token layer from its documented values; do not hand-edit the imported file to make implementation convenient.

### Implementation rules
- Prefer semantic mapped tokens for component styles rather than raw primitive values.
- Maintain separate light and dark theme values where defined.
- Dark mode should be the initial visual emphasis, but theme behavior must follow the final product design.
- Use Manrope for interface typography and Roboto Mono for code/technical values.
- Use the spacing and radius scales documented in the design system.
- Use the defined motion durations and easing. Respect `prefers-reduced-motion`.
- Gold is for actions, focus, and selection, not large decorative surfaces or body text.
- Status colors must be paired with a label or icon.
- The design system documents AI accents; do not add an AI-themed visual layer to the portfolio unless the actual interface needs it.
- Do not import the CRM's application-specific components as if they were portfolio requirements. Reuse the foundations and tokens, then create portfolio-specific components.
- Validate actual contrast for final text/surface combinations, especially any documented exceptions in `design.md`.

### CSS token strategy
Create a maintainable token file mapping the portfolio UI to semantic tokens. Keep the original `design.md` untouched. If token generation is automated later, make the generated output reproducible and do not edit it manually.

Example pattern:

```css
:root {
  /* Values must be mapped from design.md, not invented independently. */
  --color-bg: #faf9f7;
  --color-surface: #f5f3ef;
  --color-text: #1e1b19;
  --color-text-secondary: #514b44;
  --color-primary: #e4b64e;
}

[data-theme="dark"] {
  --color-bg: #121110;
  --color-surface: #1e1b19;
  --color-text: #faf9f7;
  --color-text-secondary: #ded9d0;
  --color-primary: #e4b64e;
}
```

The values above are illustrative mappings present in `design.md`; confirm the complete mapping before implementing all tokens.

## 5. Sanity schemas

Create schemas with validation and consistent naming. Prefer references for related projects and separate schemas for content types that need independent ordering or publication.

### 5.1 `siteSettings`
Singleton document containing:
- `title` / site name
- `ownerName`
- `heroEyebrow`
- `heroHeadline`
- `heroDescription`
- `heroPrimaryCtaLabel`
- `heroPrimaryCtaTarget`
- `heroSecondaryCtaLabel`
- `heroSecondaryCtaUrl`
- `contactEmail`
- `availabilityEnabled` and optional availability text
- `githubProfileUrl`
- `seoTitle`
- `seoDescription`
- `defaultSocialImage`
- `footerNote`

Validation:
- Required fields for hero title and description.
- URL validation for external links.
- Email validation for contact email.
- Do not show availability unless enabled.

### 5.2 `project`
Fields:
- `title` (required)
- `slug` (required, unique)
- `summary` (required)
- `projectType` (e.g. product design, UX research, design system, service design)
- `featured` (boolean)
- `order` (number)
- `coverImage` (image with alt text and optional hotspot)
- `role`
- `teamAndCollaborators`
- `year` or date range (optional)
- `tags` (array)
- `context`
- `problem`
- `constraints`
- `approach`
- `keyDecisions` (structured array)
- `processSections` (Portable Text or typed section blocks)
- `solution`
- `outcome`
- `learnings`
- `links` (live product, prototype, repository, related resource)
- `relatedProjects` (references)
- `seoTitle`
- `seoDescription`
- `socialImage`
- `publishedAt` (optional if publication date is needed)

Prefer typed content blocks when layout variety is known and controlled. Avoid a single unbounded field that forces editors to invent layouts.

### 5.3 `codingProject`
Fields:
- `title`, `slug`, `summary`
- `contributionType` (built, prototype, contributed, experiment)
- `status` (live, in progress, archived, experiment)
- `featured`, `order`
- `coverImage` and alt text
- `stack` (array of technology labels)
- `repositoryUrl`
- `liveDemoUrl`
- `designContribution`
- `implementationNotes`
- `relatedDesignProject` (optional reference)
- `seoTitle`, `seoDescription`

Do not infer repository metadata or project ownership from GitHub unless a future GitHub integration explicitly verifies it. The owner-authored content is the source for claims.

### 5.4 `showcaseItem`
Fields:
- `title`
- `image`
- `altText`
- `caption` (optional)
- `relatedProject` (optional reference)
- `order`
- `active`

### 5.5 `capability`
Fields:
- `title`
- `description`
- `group`
- `order`
- `active`

### 5.6 `processStep`
Fields:
- `title`
- `description`
- `detail` (optional)
- `order`
- `active`

### 5.7 `socialLink`
Fields:
- `platform`
- `label`
- `url`
- `order`
- `active`

### 5.8 Optional `contactMessage`
Only needed if contact submissions are stored in Sanity. This is not the default recommendation because storing personal messages creates privacy and retention obligations. A server-side email provider is generally preferable for a simple portfolio contact form.

## 6. Query and rendering strategy

- Centralize GROQ queries in `sanity/queries.ts`.
- Use typed query results where practical.
- Query only fields needed for each route.
- Home page query should fetch settings, featured design projects, featured coding projects, active showcase items, capabilities, process steps, and active social links.
- Detail page query should resolve a published project by slug and fetch its structured sections and related projects.
- Filter out inactive and unpublished content from public queries.
- Sort by explicit `order` and stable secondary fields.
- Use Sanity image URL helpers for responsive image sizes, quality, and crop handling.
- Add sensible fallback behavior for missing optional content.

Example query outline:

```groq
*[_type == "project" && defined(slug.current) && featured == true]
  | order(order asc, _updatedAt desc) {
    _id,
    title,
    "slug": slug.current,
    summary,
    projectType,
    role,
    tags,
    coverImage,
    outcome
  }
```

This is a query sketch; adapt to actual schema fields and published/draft filtering.

## 7. Rendering, caching, and preview

### Public pages
- Use Server Components by default.
- Prefer static rendering or ISR for public portfolio content.
- Use `revalidate` intervals or on-demand revalidation via a protected webhook.
- Use a stable fallback if Sanity is temporarily unavailable; avoid failing the whole home page due to one optional section.

### Draft preview
- Implement a protected draft mode route.
- Validate the preview secret and request origin.
- Use server-only draft credentials.
- Never expose draft mode or draft tokens in client-side JavaScript.
- Include a clear exit-preview route.
- Test that draft content is inaccessible without the preview session.

### Revalidation
- If using a Sanity webhook, verify its secret/signature before triggering revalidation.
- Revalidate only affected paths/tags where feasible.
- Prevent unauthenticated callers from forcing arbitrary revalidation.

## 8. Horizontal showcase implementation

- Use a dedicated client component only for motion and interaction.
- Prefer CSS transforms or native horizontal scrolling rather than a large animation library.
- If duplicating items to create a seamless loop, ensure duplicate visual items are hidden from assistive technology and do not create duplicate keyboard stops.
- Pause on hover and keyboard focus.
- Include a visible pause/play control.
- Stop automatic movement when `prefers-reduced-motion: reduce` is active.
- Make the strip manually scrollable on touch and keyboard.
- Provide a static/manual mode if JavaScript is unavailable.
- Avoid autoplaying video or sound.
- Avoid animation that causes layout shifts or makes content difficult to read.

## 9. GitHub integration

### MVP
Use CMS-managed GitHub profile and repository URLs. This is reliable, low complexity, and gives the owner control over project descriptions and context.

### Optional future integration
If repository information should be fetched automatically:
- Use the GitHub API server-side.
- Cache responses and handle rate limits.
- Do not require a GitHub token for public data unless rate limits justify it.
- Never make the site depend on GitHub availability to render core portfolio content.
- Treat API metadata as supplementary; the owner's project narrative remains authoritative.
- Do not expose private repository information.

## 10. Contact form (optional)

A mailto link is the simplest MVP. If a form is chosen:
- Submit to a server route.
- Validate and normalize fields server-side.
- Add rate limiting and a spam mitigation mechanism.
- Keep provider credentials in environment variables.
- Return explicit success or failure responses.
- Do not log message bodies unnecessarily.
- Provide a privacy notice and retention policy appropriate to actual behavior.

## 11. SEO and metadata

- Build metadata per route from Sanity fields with safe defaults.
- Add Open Graph images and descriptions.
- Generate `sitemap.xml` from published routes.
- Generate `robots.txt`.
- Use canonical URLs.
- Add structured data only for accurate entities and content.
- Return a proper 404 for unknown slugs.
- Avoid indexing preview URLs.

## 12. Environment variables

Document the required values in `.env.example`. Typical variables may include:

```text
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=
SANITY_API_READ_TOKEN=
SANITY_PREVIEW_SECRET=
SANITY_REVALIDATE_SECRET=
SITE_URL=
CONTACT_PROVIDER_API_KEY=   # only if a contact form uses a provider
CONTACT_TO_EMAIL=            # only if a contact form is enabled
```

Rules:
- `NEXT_PUBLIC_` values are public by definition; never put secrets there.
- Keep the read token server-only unless public unauthenticated reads are intentionally configured.
- Use a pinned API version.
- Validate environment variables at startup or during build.
- Keep real `.env` files out of version control.

## 13. Error and empty states

Implement:
- Not-found project page.
- Sanity content unavailable fallback.
- Empty selected-work section behavior.
- Missing cover image fallback.
- Contact submit error and success states if applicable.
- Showcase with no active items.
- Preview expired/invalid state.
- External-link fallback (omit missing links rather than render disabled-looking dead CTAs).

## 14. Security checklist

- [x] No write token shipped to the browser. Only a Viewer-role read token exists, server-side, and the browser gets it only in draft mode.
- [x] Preview route protected by secret and session. `defineEnableDraftMode` checks the Presentation tool's short-lived secret against Sanity.
- [x] Revalidation webhook authenticated. Not applicable: there is no webhook; `<SanityLive />` revalidates cache tags on publish.
- [x] Contact endpoint validated and rate-limited if implemented. Not applicable: the form validates in the browser and hands off to the visitor's mail app.
- [x] External URLs validated; safe target/rel behavior applied. Studio URL fields accept https only; every `target="_blank"` link has `rel="noopener"`.
- [x] Draft content excluded from public queries. Public pages, layout, sitemap and share images all fetch with `perspective: 'published'`.
- [x] Security headers reviewed for deployment. CSP, HSTS, nosniff, referrer and permissions policies are set in `web/next.config.ts`; set `NEXT_PUBLIC_SANITY_STUDIO_URL` on deploy so `frame-ancestors` allows the real Studio.
- [x] Dependency audit and update process documented. See "Before deploying" in `web/README.md`.

## 15. Testing plan

### Unit / component
- Query mapping and missing optional fields.
- Slug/metadata helpers.
- External-link rendering.
- Showcase pause/resume and reduced-motion behavior.
- Contact input validation if form exists.

### End-to-end
- Home page renders key sections.
- Project cards navigate to the correct slug.
- Unknown slug returns 404.
- GitHub profile and project repository links work.
- Mobile navigation works with keyboard and touch.
- Showcase pause control works and reduced motion is respected.
- Draft preview is inaccessible without valid credentials.
- Published content is visible and draft content is not.

### Accessibility
- Keyboard-only navigation.
- Visible focus.
- Heading and landmark structure.
- Accessible names for icon-only controls.
- Image alt text.
- Color contrast.
- Reduced motion.
- Automated axe scan plus manual checks.

### Performance
- Test representative mobile and desktop routes.
- Verify image dimensions and loading behavior.
- Avoid unnecessary client components.
- Check Core Web Vitals and bundle size after deployment.

## 16. Implementation sequence

1. Initialize Next.js + TypeScript repository.
2. Add `design.md` unchanged and implement mapped CSS tokens.
3. Create Sanity project and schemas.
4. Create Studio structure and seed only verified content.
5. Build global layout, navigation, and responsive primitives.
6. Build hero and home sections.
7. Build design project cards and dynamic case study routes.
8. Build coding project section and GitHub links.
9. Build showcase interactions and reduced-motion behavior.
10. Build contact/footer.
11. Add SEO, sitemap, robots, error states, preview, and revalidation.
12. Add tests and accessibility checks.
13. Deploy and verify production content flow.
14. Document CMS editing and publishing workflow.

## 17. Technical decisions to confirm

- Whether Studio is embedded in the Next.js repository or deployed separately.
- Whether the site has a real light-mode toggle or is dark-only. `design.md` defines dual-mode tokens, while the portfolio brief emphasizes dark mode.
- Whether contact is a mailto link or a server-backed form.
- Which projects and images are approved for publication.
- Whether any project requires password protection or cannot be publicly described.
- Whether GitHub metadata is manually curated or API-enriched.
