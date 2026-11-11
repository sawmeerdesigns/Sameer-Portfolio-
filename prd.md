# Product Requirements Document (PRD)
## Sameer Acharya — Personal Portfolio

**Document status:** Draft for implementation  
**Product:** Personal portfolio website  
**Primary audience:** Hiring managers, recruiters, founders, product teams, design leaders, engineering collaborators  
**Core message:** Sameer is a product/UI/UX designer who understands code and can collaborate across design and implementation to help ship thoughtful digital products.

---

## 1. Product overview

Create a minimal, dark-mode-focused personal portfolio that presents Sameer's design work, product thinking, working process, and coding projects in one coherent experience. The portfolio should communicate that design is not handed off into a black box: Sameer understands implementation constraints, can work with developers, and can build or prototype working experiences.

The site must be content-managed through Sanity so that projects, case studies, coding projects, showcase items, capabilities, process steps, social links, and contact details can be updated without editing application code. The visual system and layout remain code-controlled; Sanity manages content rather than allowing arbitrary page styling.

The site should feel quiet, confident, editorial, and highly legible. It should avoid excessive decoration, generic portfolio clichés, noisy gradients, and animation that competes with the work.

## 2. Goals

1. Make the designer's strongest work discoverable within the first screen and a short scroll.
2. Clearly communicate the combination of product design, UI/UX, systems thinking, and code literacy.
3. Present selected design projects and coding/build projects without confusing their different purposes.
4. Show process and decision-making, not just polished screens.
5. Use a continuously moving horizontal showcase as a visual proof-of-work strip, with accessible controls and reduced-motion support.
6. Provide clear contact and professional profile links, including GitHub.
7. Let the owner manage content through Sanity Studio without a deployment for ordinary content changes.
8. Deliver a responsive, accessible, performant website that can be deployed to a modern hosting platform.

## 3. Non-goals

- A full blog or publishing platform for the initial release.
- A public user account system.
- A custom CMS built from scratch.
- A code playground or in-browser IDE.
- Automatically claiming that a project shipped, achieved a metric, or was built by Sameer unless the content explicitly substantiates that claim.
- Letting CMS editors freely change layout CSS, typography, or token values.
- Reproducing another portfolio site's exact visual design.

## 4. Primary users and needs

### A. Hiring manager or recruiter
- Wants to understand role, strengths, and fit quickly.
- Needs clear project summaries, responsibilities, outcomes, and links.
- Wants a simple path to contact Sameer or view GitHub.

### B. Design lead or product leader
- Wants evidence of research, problem framing, trade-offs, interaction design, design systems, and collaboration.
- Needs case studies that explain why decisions were made, not only final UI.

### C. Engineer or technical collaborator
- Wants to know whether Sameer understands implementation realities.
- Needs links to code repositories, live demos, technologies, and the designer's specific contribution.

### D. Portfolio owner / CMS editor
- Needs to add, edit, reorder, publish, unpublish, and feature projects without editing code.
- Needs safe previews and validation for required fields and image assets.

## 5. Product principles

- **Work first:** Give the projects more attention than decorative personal branding.
- **Clarity over spectacle:** Use restrained motion, clear hierarchy, and concise copy.
- **Design plus implementation:** Make code literacy visible without overstating engineering ownership.
- **Content is structured:** Model repeatable content in Sanity rather than hard-coding it into page components.
- **Honest proof:** Every project statement, metric, role, and outcome must be supportable.
- **Accessible by default:** Keyboard access, semantic structure, focus visibility, reduced motion, and adequate contrast.
- **System consistency:** Import and follow `design.md` as the visual source of truth. Do not silently redefine its tokens.

## 6. Scope and requirements

### 6.1 Global navigation
- Show the portfolio wordmark/name and anchor navigation.
- Include links to Work, Process, Capabilities, Code/GitHub, and Contact as appropriate to the chosen information architecture.
- Provide a mobile navigation pattern that is keyboard accessible.
- Indicate the active/hover/focus state without relying on color alone.
- GitHub must be visible as a professional destination, not hidden only in the footer.
- Header should remain visually quiet and not consume excessive vertical space.

**Acceptance criteria**
- All navigation links resolve to a valid section or URL.
- Mobile menu can be opened, navigated, and closed with keyboard and touch.
- Focus is visible for every interactive element.
- External links have meaningful accessible names.

### 6.2 Hero
- Present Sameer's name, concise role statement, and the central positioning: product/UI/UX design with code awareness and shipped implementation.
- Include a primary CTA to selected work and a secondary CTA to contact or GitHub.
- Optionally show current availability only if the owner has explicitly enabled and maintained it in CMS.
- Avoid unsupported claims such as years of experience, conversion improvements, or shipped product counts unless provided.
- Hero content must be editable in Sanity.

**Acceptance criteria**
- Visitors can understand who Sameer is and what he does without scrolling.
- Primary CTA navigates to the work section.
- Hero copy has sensible line lengths and wraps well on small screens.

### 6.3 Selected design work
- Display a curated set of featured projects.
- Each card should include title, concise summary, project type, role, tags, cover image, and optional outcome.
- Featured order must be controlled in Sanity.
- A card may link to an internal case study, an external live product, or both where appropriate.
- Provide clear fallback states if an image or optional link is missing.
- Do not show empty metric labels or invented results.

**Acceptance criteria**
- Featured projects appear in the order set by the owner.
- Cards are responsive and keyboard navigable.
- A visitor can distinguish design case studies from coding projects.
- Unpublished projects do not appear on the public site.

### 6.4 Case study detail
- A case study should tell a structured story: overview, problem/context, role, collaborators, constraints, approach, key decisions, process, final solution, outcome/learning, and links.
- Sections are optional but must render gracefully when omitted.
- Support rich text, images, captions, image galleries, and optional embedded media using approved Sanity content blocks.
- Include previous/next or related projects where useful.
- Metadata should support page title, description, social preview image, and canonical URL.

**Acceptance criteria**
- A case study is available at a stable slug URL.
- Missing optional sections do not create broken gaps.
- Images have meaningful alt text or are marked decorative where appropriate.
- Only published content is public.

### 6.5 Coding projects
- Present projects that demonstrate code literacy, prototyping, or implementation.
- Each item can include name, description, role/contribution, status, stack, GitHub repository URL, live demo URL, cover image, and optional notes on design-to-code decisions.
- Distinguish “built,” “prototype,” “contributed,” and “explored” accurately.
- GitHub profile link must be available globally and in the code section.
- External repository/demo links should open safely and use descriptive labels.

**Acceptance criteria**
- A coding project can be created and published without changing code.
- Missing GitHub/demo links are omitted instead of rendered as dead buttons.
- Technology tags are drawn from CMS content and do not imply proficiency beyond what the owner writes.

### 6.6 “How I work” / process
- Explain a repeatable process using editable steps, for example: understand the problem, explore evidence, frame options, prototype, validate, hand off/build with engineering, and learn from outcomes.
- Avoid presenting the process as rigid or identical for every project.
- Each step supports title, short explanation, optional details, and order.

**Acceptance criteria**
- Steps can be reordered in Sanity.
- The section remains readable on desktop and mobile.
- The process copy communicates decisions and collaboration, not just tool usage.

### 6.7 “What I do” / capabilities
- Present capabilities as concise groups such as Product Strategy & Discovery, UX Research & Flows, Interface & Interaction Design, Design Systems, Prototyping, and Design-to-Code Collaboration.
- Labels and descriptions must be editable.
- Avoid long, generic keyword lists.

**Acceptance criteria**
- The owner can add, edit, remove, and reorder capabilities.
- Capability cards remain legible with variable text length.

### 6.8 Horizontal continuous design showcase
- Show a horizontally moving strip of selected screens, prototypes, diagrams, or visual artifacts.
- The default behavior may auto-scroll gently and continuously, but must stop or pause on hover/focus and provide an explicit pause/play control.
- Respect `prefers-reduced-motion`; for reduced motion, disable automatic movement and allow manual horizontal scrolling.
- On touch screens, use native horizontal scrolling/swiping.
- Use lazy-loaded images and suitable image sizes.
- Do not use the showcase as the only way to access project details.

**Acceptance criteria**
- Motion can be paused and resumed.
- The strip remains usable by keyboard and touch.
- Reduced-motion preference disables auto movement.
- Images do not cause significant layout shift.

### 6.9 Contact
- Present a clear invitation and at least one reliable contact method.
- Support email, GitHub, LinkedIn, and other social links when configured.
- A contact form is optional for the first release; if included, it must have server-side validation, spam protection, success/error states, and privacy-conscious handling.
- Email address and social URLs are editable in Sanity.

**Acceptance criteria**
- Contact links are valid and keyboard accessible.
- The contact section remains useful if one optional social URL is missing.
- A form never reports success unless the message was actually accepted by the delivery service.

### 6.10 Footer
- Show copyright, key social links, and a return-to-top link if desired.
- Avoid repeating every navigation item if the page is already short.
- Include a restrained build/technology note only if useful.

### 6.11 Content management
- Use Sanity Studio for structured content editing.
- Content types should cover site settings, projects/case studies, coding projects, showcase items, capabilities, process steps, and social links.
- Support draft editing and preview; published content is shown publicly.
- Use validation for required fields, URL formats, slug uniqueness, and image alt text where applicable.
- Keep credentials server-side; never expose write tokens to the browser.

**Acceptance criteria**
- Owner can update a project title, description, cover image, and featured status in Studio.
- Changes to published content appear on the site after the agreed revalidation strategy.
- Draft content is not visible to anonymous visitors.

## 7. Content model summary

Detailed schema design belongs in `technical.md`; the initial content types are:

- `siteSettings`: name, hero content, contact email, social links, SEO defaults, availability flag.
- `project`: title, slug, summary, category, featured, order, cover image, role, team, year, tags, rich-text sections, outcome, project links, SEO fields, publication status.
- `codingProject`: title, slug, summary, contribution type, stack, repository URL, demo URL, cover image, featured, order, status.
- `showcaseItem`: title, image, alt text, related project, order, active flag.
- `capability`: title, description, group, order, active flag.
- `processStep`: title, description, optional detail, order, active flag.
- `socialLink`: platform, label, URL, order, active flag.

## 8. Functional requirements

- FR-01: Render all public content from Sanity.
- FR-02: Render a stable home page and dynamic project detail routes.
- FR-03: Support featured-project ordering.
- FR-04: Support separate design and coding project classifications.
- FR-05: Link to GitHub profile and per-project repositories when configured.
- FR-06: Support a horizontally scrolling showcase with accessible pause/resume and reduced-motion behavior.
- FR-07: Support contact links and optional form submission.
- FR-08: Generate page metadata from CMS content.
- FR-09: Handle loading, missing, draft, and not-found states.
- FR-10: Provide a preview workflow for draft content.
- FR-11: Keep design tokens and layout implementation in code, based on `design.md`.
- FR-12: Prevent unpublished or draft-only content from leaking to the public site.
- FR-13: Validate external URLs and use safe link behavior.
- FR-14: Make primary content and actions accessible without pointer interaction.

## 9. Non-functional requirements

### Accessibility
- Target WCAG 2.2 AA.
- Semantic heading hierarchy, landmarks, form labels, descriptive link text, keyboard support, visible focus, and appropriate image alt text.
- Do not use color alone to communicate state.
- Honor reduced motion.
- Test contrast using the tokens and caveats in `design.md`.

### Performance
- Aim for strong Core Web Vitals on representative mobile devices.
- Optimize and size images; lazy-load below-the-fold media.
- Avoid shipping large animation libraries unless justified.
- Avoid layout shift from media, fonts, or the showcase.
- Use static rendering and caching where appropriate.

### SEO
- Unique title and description per page.
- Open Graph/Twitter metadata.
- Canonical URLs.
- Sitemap.xml and robots.txt.
- Structured data only where accurate and useful.
- Descriptive slugs and image alt text.

### Security and privacy
- Keep Sanity write tokens and email-provider secrets server-side.
- Validate form inputs on the server.
- Add spam protection and rate limiting if a form is implemented.
- Avoid collecting personal data not needed for contact.
- Set a content security policy and secure headers appropriate to the deployment.

### Maintainability
- TypeScript strict mode.
- Reusable page sections and content renderers.
- Centralized Sanity queries and schema definitions.
- No duplicated design-token values when a token exists in `design.md`.
- Document setup, environment variables, deployment, and content editing.

## 10. Analytics and success measures

Initial success should be evaluated qualitatively and with privacy-conscious analytics if enabled.

Suggested measures:
- Visitors reach selected work from the hero.
- Case study views and outbound repository/demo clicks.
- Contact CTA clicks.
- Contact submissions, if a form exists.
- Performance and accessibility test results.
- Time needed for the owner to publish a project without developer help.

Do not fabricate baseline or target numbers. Establish baselines after launch.

## 11. MVP release plan

### MVP
- Responsive home page with hero, selected work, capabilities, process, showcase, coding projects, contact, footer.
- Sanity Studio with content schemas and preview.
- Dynamic case study detail pages.
- GitHub profile and per-project repository links.
- Accessible motion controls and reduced-motion support.
- SEO metadata, sitemap, robots, 404, loading and empty states.
- Deployment and environment documentation.

### Post-MVP candidates
- Writing/blog section.
- Search or category filters for a large portfolio.
- GitHub API enrichment for repository metadata, only if needed.
- Contact form and analytics integrations.
- More advanced project comparisons or downloadable résumé.

## 12. Risks and mitigations

- **Sparse content:** Use a deliberate empty state or hide optional sections; do not fill with invented work.
- **Over-animated showcase:** Provide pause control and reduced-motion support; keep it secondary to project navigation.
- **CMS flexibility creates inconsistent layouts:** Keep schemas structured and components code-owned.
- **Broken external links:** Validate URL fields and periodically review them.
- **Claims lack evidence:** Make metrics/outcomes optional and require owner confirmation.
- **Dark-first UI harms readability:** Use tokens and contrast tests; provide a working light mode if the chosen product design includes both modes.
- **Preview leaks drafts:** Separate preview mode from public cached queries and protect preview access.

## 13. Definition of done

The first release is complete when:
- All specified sections render from Sanity-managed content.
- `design.md` is imported unchanged and treated as the visual source of truth.
- Design case studies and coding projects are distinct and navigable.
- GitHub profile and configured repository links work.
- Showcase can be paused and respects reduced motion.
- Responsive behavior works at phone, tablet, and desktop widths.
- Published and draft content are correctly separated.
- SEO metadata, sitemap, robots, not-found, and error states are implemented.
- Automated checks and a manual keyboard/accessibility pass are completed.
- Deployment and content-editor instructions are documented.
