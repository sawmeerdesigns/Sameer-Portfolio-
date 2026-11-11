# User Flows
## Sameer Acharya — Personal Portfolio

**Purpose:** Define how visitors discover work and how the owner manages portfolio content.  
**Primary interface:** Responsive public website.  
**Content management:** Sanity Studio.

---

## 1. Visitor flow overview

```text
Entry (direct / search / shared link)
  |
  v
Home
  |
  +--> Hero --> Selected Work --> Case Study Detail --> Related Work / Contact
  |
  +--> Coding Projects --> GitHub Repository / Live Demo
  |
  +--> How I Work / What I Do
  |
  +--> Horizontal Showcase --> Related Project (when linked)
  |
  +--> Contact --> Email / Social Profile
```

A visitor must be able to reach the main work, code, and contact paths without needing to understand the entire page.

## 2. Flow A — First-time visitor evaluates fit

**Goal:** Understand Sameer's profile and decide whether to explore work or make contact.

1. Visitor lands on the home page.
2. Header and hero communicate name, role, and design-plus-code positioning.
3. Visitor chooses one of:
   - View selected work.
   - Explore coding projects / GitHub.
   - Contact Sameer.
4. If they choose selected work, they scan project cards.
5. They open a case study.
6. They review role, problem, approach, decisions, solution, and outcome/learning.
7. They follow a related project, return to the home page, or use contact CTA.

**Success condition:** Visitor can identify relevant work and a clear next action.

**Failure/recovery conditions:**
- If no project is featured, hide the empty grid or show a deliberate editorial empty state; do not show placeholder projects as real work.
- If a project link is missing, do not render a dead CTA.
- If a case study slug is invalid, show a proper 404 with a route back to selected work.

## 3. Flow B — Visitor validates code and implementation capability

**Goal:** Understand whether Sameer can work close to implementation and inspect code artifacts.

1. Visitor opens the Code / Build section from navigation or home page.
2. Visitor scans coding project cards.
3. Each card clarifies contribution type and status.
4. Visitor selects GitHub repository or live demo when available.
5. The external destination opens with an accessible, descriptive link.
6. Visitor returns to the portfolio through browser navigation or the provided back link.

**Success condition:** The visitor can inspect code/demo artifacts and understand Sameer's stated contribution without assuming every project is production-shipped.

**Rules:**
- Repository and demo links are optional.
- Do not label a project “shipped” unless the CMS content explicitly supports that claim.
- GitHub profile link should be available even when a project has no individual repository URL.

## 4. Flow C — Visitor explores the horizontal showcase

**Goal:** Scan visual design work quickly without losing access to normal navigation.

1. Visitor reaches the showcase section.
2. The strip moves gently if motion is enabled.
3. Visitor may pause/resume using the visible control.
4. Hovering or keyboard focus pauses automatic movement.
5. On touch devices, visitor swipes horizontally.
6. If an item is linked to a project, visitor activates the link to open the relevant case study.
7. With reduced motion enabled, the strip remains static and manually scrollable.

**Success condition:** Showcase is enjoyable but never blocks reading, navigation, or project access.

**Accessibility rules:**
- Provide a visible pause/resume control with an accessible name.
- Do not make animation the only way to reveal content.
- Duplicated loop items must not create duplicate screen-reader or keyboard stops.
- Respect operating-system reduced-motion preferences.

## 5. Flow D — Visitor contacts Sameer

### Preferred MVP flow: direct contact link
1. Visitor reaches the contact section or footer.
2. Visitor activates the email or social link.
3. The configured mail client or external profile opens.

### Optional form flow
1. Visitor enters name, email, and message.
2. Client-side validation provides immediate feedback.
3. Visitor submits the form.
4. Server validates the payload and applies spam controls.
5. On accepted submission, show a confirmation.
6. On failure, preserve entered content where possible and show a retry path.

**Success condition:** Visitor can make contact and receives honest feedback about whether a form submission was accepted.

**Error states:** Invalid email, missing required field, rate limited, provider unavailable, accepted submission.

## 6. Flow E — Mobile navigation

1. Visitor opens the site on a phone.
2. Header shows a compact menu control.
3. Visitor activates the menu.
4. Menu displays the available section links.
5. Visitor selects a link.
6. Menu closes and focus/scroll position behaves predictably.
7. Visitor can reopen the menu or continue scrolling.

**Requirements:**
- Menu button exposes expanded/collapsed state.
- Escape closes the menu where appropriate.
- Focus is not trapped unless the implementation uses a true modal pattern.
- Touch targets are large enough to use comfortably.
- Anchor targets account for any sticky header.

## 7. Flow F — Owner adds or edits a design case study

1. Owner signs in to Sanity Studio.
2. Owner opens Projects.
3. Owner creates a new project or edits an existing one.
4. Owner fills required metadata: title, slug, summary, project type, role, and cover image with alt text.
5. Owner adds the case study sections and links supported by available evidence.
6. Owner sets featured/order values if it should appear on the home page.
7. Owner previews the draft.
8. Owner checks copy, images, mobile layout, and outbound links.
9. Owner publishes.
10. Site revalidation makes the published project available.
11. Owner checks the live route.

**Success condition:** The project appears in the correct location and its detail page is accessible at a stable URL.

**Validation:** Required fields, unique slug, URL format, image alt text, and any schema-defined limits.

## 8. Flow G — Owner adds a coding project

1. Owner opens Coding Projects in Studio.
2. Owner creates a new item.
3. Owner enters title, summary, contribution type, status, and stack.
4. Owner adds repository URL and/or live demo URL when available.
5. Owner adds a cover image and alternative text if relevant.
6. Owner sets featured and ordering values.
7. Owner previews and publishes.
8. The home page updates to show the item.

**Success condition:** The item appears in the code section with accurate contribution and status labels.

## 9. Flow H — Owner updates showcase items

1. Owner opens Showcase Items in Studio.
2. Owner uploads or selects an image.
3. Owner writes meaningful alt text and optional caption.
4. Owner optionally links the item to a project.
5. Owner sets order and active status.
6. Owner previews the sequence and image crop.
7. Owner publishes.
8. Public showcase reflects the new order and content.

**Success condition:** Only active items are rendered, and the sequence follows the configured order.

## 10. Flow I — Draft preview

1. Owner edits a draft in Studio.
2. Owner activates preview.
3. The application validates the preview request and establishes a protected draft session.
4. Draft pages use draft-aware Sanity queries.
5. Owner reviews the page.
6. Owner returns to Studio to revise or publishes.
7. Owner exits preview; the session is cleared.

**Security conditions:**
- Invalid preview secrets are rejected.
- Draft content is never available to anonymous public queries.
- Preview URLs are not indexed.
- Preview credentials are server-side only.

## 11. State and feedback patterns

| Situation | Expected behavior |
|---|---|
| Content is loading | Use stable layout and a lightweight skeleton where appropriate |
| No featured design projects | Hide section or show a purposeful empty state |
| No coding projects | Hide the section or show an owner-approved message |
| Missing optional external URL | Omit that link |
| Unknown project slug | Show not-found page with a path back to work |
| CMS unavailable | Keep core page usable if cached data exists; otherwise show a clear fallback |
| Showcase reduced motion | Disable auto movement; allow manual scrolling |
| Contact accepted | Show success only after server/provider acceptance |
| Contact fails | Explain failure and offer retry or direct email |
| Preview session invalid | Show safe preview error and a route back to Studio |

## 12. Flow validation checklist

- [ ] Visitor can reach selected work from the hero.
- [ ] Visitor can open a case study and return to work.
- [ ] Visitor can find GitHub and coding projects.
- [ ] Missing links do not create dead controls.
- [ ] Showcase can pause and supports reduced motion.
- [ ] Contact works at desktop and mobile widths.
- [ ] Navigation is usable with keyboard only.
- [ ] Owner can publish a design project without code changes.
- [ ] Owner can publish a coding project without code changes.
- [ ] Draft preview is protected.
- [ ] Unpublished content remains private.
