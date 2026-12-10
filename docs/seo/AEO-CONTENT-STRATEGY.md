# AEO content strategy

Answer engines (Google AI Overviews, ChatGPT search, Perplexity, Copilot) quote short, self-contained sentences that state a fact and name the subject. The site's job is to have one such sentence for each question a recruiter or collaborator would ask.

## Questions and where the answer lives
| Question | Answer on the site | Status |
|---|---|---|
| Who is Sameer Acharya? | Homepage intro: "I’m Sameer Acharya, a product designer in Kathmandu and a UI/UX designer at Futrix." + meta description + Person JSON-LD | Draft in Sanity (intro); live in metadata |
| What does Sameer do? | "What I do" list (6 services) + `knowsAbout` | Live |
| What is Sameer Design System? | Story lead: "Sameer Design System is the design system I designed in Figma and built in code for Sameer CRM: …" + SEO description | Draft |
| What is Figma Contributions? | Story lead: "Figma Contributions is a local-first app I built that turns the version history of my Figma files into a GitHub-style contribution heatmap …" | Draft |
| What is Clinica? | Homepage card summary only | No page (see below) |
| How do I contact Sameer? | Contact form, email link, LinkedIn | Live |

## Writing rules for new content
- Open each page and story with "<Subject> is …" in one sentence under 30 words.
- Use the full name "Sameer Acharya" once per page in body text, not only "I".
- State numbers that are true and checkable (133 components; handoff time halved). No new claims without a source.
- Descriptive headings ("Tokens: Figma variables, carried into code"), not clever ones.
- Keep the first-person, plain voice the site already has.

## Not done, and what it needs from the owner
**About page.** It would only repeat the homepage today. Worth creating once these exist: years of experience; past roles and companies with dates; education or certifications; tools used day to day; a short philosophy paragraph in the owner's words; a profile photo (also used for Person `image`).

**Clinica page.** The repository README says what Clinica is (a clickable hospital-management prototype for City Hospital: patient, doctor, reception, HR and admin apps; React 19, Vite; Playwright flow checks) but not why it was built, what the owner's role was, or what came of it. Needed: the reason, the role, 2–4 screenshots with alt text, and whether a live demo can be linked. Then add a slug in Studio and the page, sitemap entry, share image and structured data appear automatically.
