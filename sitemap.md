# Sitemap and Information Architecture
## Sameer Acharya — Personal Portfolio

**Primary model:** A focused portfolio home page with dynamic case-study routes.  
**Content source:** Sanity CMS.  
**Navigation style:** Mostly single-page section navigation, with dedicated case-study detail pages.

---

## 1. Sitemap

```text
/
├── #work
│   └── /work/[slug]                 Dynamic design case study
├── #process                          How I Work section
├── #capabilities                     What I Do section
├── #showcase                         Horizontal design showcase
├── #code                             Coding / build projects
├── #contact                          Contact section
├── /work/[slug]                      Direct URL to each published case study
├── /studio                            Optional Sanity Studio route, if embedded
├── /api/revalidate                   Protected content revalidation endpoint
├── /api/contact                      Optional contact form endpoint
├── /robots.txt
├── /sitemap.xml
└── Not Found                         404 page
```

The `#...` entries are sections on the home page, not separate pages. Do not create separate routes for these sections unless content volume later justifies it.

## 2. Primary navigation

Recommended desktop navigation:
- Work
- Process
- Capabilities
- Code
- Contact
- GitHub icon/text link

The name/wordmark links to `/`.

Recommended mobile navigation:
- Home/name
- Menu button
- Work
- Process
- Capabilities
- Code
- Contact
- GitHub

Keep the header concise. If the page design has limited width, GitHub may be a compact labeled external link, but it must remain discoverable and accessible.

## 3. Home page section order

1. **Header / Navigation**
2. **Hero**
   - Name and positioning statement
   - Primary CTA: View selected work
   - Secondary CTA: Contact or GitHub
3. **Selected Work**
   - Featured design projects
   - Each card links to `/work/[slug]` or an explicitly configured external destination
4. **How I Work**
   - Ordered process steps
5. **What I Do**
   - Capability groups
6. **Horizontal Design Showcase**
   - Selected screens and artifacts
   - Optional links to related case studies
7. **Code / Build Projects**
   - Coding projects
   - Repository and demo links
8. **Contact**
   - Email and social links; optional form
9. **Footer**
   - Copyright and secondary social links

The design can reorder sections if there is a clear content-led reason, but Selected Work and Contact should remain easy to discover.

## 4. Dynamic route structure

### `/work/[slug]`
One route template serves all published design case studies.

Expected page structure:
- Breadcrumb/back-to-work link
- Project title and summary
- Project metadata: role, type, year, collaborators where supplied
- Cover image
- Context/problem
- Constraints and goals
- Process and key decisions
- Solution / selected screens
- Outcomes and learnings
- External links, where configured
- Related projects
- Contact CTA

Only include sections that have content. Avoid empty headings or fake metrics.

### Optional future routes
Add these only when there is enough content to justify them:
- `/writing` and `/writing/[slug]` for articles
- `/projects` as a dedicated archive if the home page becomes too long
- `/code` as a separate archive if coding projects grow substantially
- `/resume` if a dedicated HTML résumé page is useful

These are not required for the MVP.

## 5. CMS navigation / content structure

Suggested Sanity Studio structure:

```text
Portfolio Studio
├── Site Settings (singleton)
├── Design Work
│   └── Projects
├── Coding Projects
├── Showcase Items
├── Capabilities
├── Process Steps
└── Social Links
```

Keep the Studio structure simple and editorial. Orderable content types should expose clear ordering controls and preview labels. Group content by the way the owner thinks about it, not by technical schema file names.

## 6. URL and slug rules

- Home page: `/`
- Case studies: `/work/{lowercase-kebab-case-slug}`
- Slugs must be unique.
- Avoid date-based slugs unless dates are essential to identity.
- Do not expose draft documents through public routes.
- If a slug changes after publication, consider a redirect from the old slug to the new slug.
- External project links should remain external and should be validated in Studio.
- GitHub repository links should point directly to the relevant repository where available.

## 7. SEO page map

| Route | Metadata source | Indexing |
|---|---|---|
| `/` | Site settings | Index |
| `/work/[slug]` | Project SEO fields with site defaults | Index if published |
| `/studio` | Studio configuration | Do not index |
| Preview URLs | Preview/session state | Do not index |
| `/api/*` | Not applicable | Do not index |
| `/robots.txt` | Generated rules | Public |
| `/sitemap.xml` | Published routes | Public |
| 404 | Static metadata | Typically not indexed |

## 8. Linking rules

- Header Work link scrolls to `#work`.
- Header Process link scrolls to `#process`.
- Header Capabilities link scrolls to `#capabilities`.
- Header Code link scrolls to `#code`.
- Header Contact link scrolls to `#contact`.
- Project cards link to the matching `/work/[slug]`.
- Showcase items link to a related case study only when configured.
- Coding project cards link to configured repository/demo URLs.
- GitHub profile link points to the profile URL in site settings.
- Footer links repeat only the most useful destinations.

## 9. Growth and migration principles

- Keep the home page focused; do not add routes merely because the CMS supports more document types.
- Use dynamic case-study routes from the beginning to avoid future URL migration.
- Keep design work and coding projects as distinct content types, even if both appear on the home page.
- Add an archive/filter route only when project volume makes it useful.
- Preserve stable slugs and redirects for published projects.
