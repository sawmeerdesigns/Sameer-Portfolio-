# Editing the portfolio

The Studio is where every word, link and image on the site is edited. Project `svgtaqnl`, dataset `production`.

```sh
npm install
npm run dev      # http://localhost:3333, sign in with your Sanity account
```

## Publishing

- Edits are saved as a draft while you type. Nothing is public until you press **Publish**.
- Once published, the site updates within a few seconds. There's no rebuild or deploy step.
- Drafts never appear on the public site, only in the Studio preview (below). To roll back, open the document's history (the clock icon) and restore an earlier version.

## Naming

The schema type `codingProject` holds the **builds** (listed as "Builds"), and the schema type `project` holds the **designs** (listed as "Case studies"). The type names stay as they are: renaming a type would mean recreating every document (see `../docs/decisions/0001-folder-structure.md`).

## What's in the Studio

| Studio item | Where it shows on the site |
|---|---|
| **Homepage** | Hero text, the order of selected work and builds, "How I work" steps, "What I do" services, "In the details" images |
| **Site settings** | Contact email (contact section, copy button, footer), header status, résumé PDF, footer social icons, default search description |
| **Case studies** | Not shown on the site at the moment: there is no case study page or card. The documents are kept |
| **Builds** | A card in the builds section |

Homepage and Site settings exist once each. Case studies and builds are lists.

## Preview drafts

Open **Presentation** in the Studio sidebar. It shows the site with your unpublished changes and updates as you type. The site has to be running (`cd web && pnpm dev`) and `web/.env.local` needs `SANITY_API_READ_TOKEN`, a token with the Viewer role from sanity.io/manage → API → Tokens. Outside the Studio, the "exit preview" button in the corner turns preview off.

## In the details

**Homepage → In the details** takes images for the sideways strip. Each needs alt text, and the caption is optional. While it's empty, the site shows the built-in coded tiles.

## Add a case study

1. **Case studies → +**. Fill in the **Overview** tab: title, slug (press *Generate*), summary, disciplines, year.
2. Add a **cover image**, or pick a coded **illustration** instead. One of the two is required. Covers are decorative (the card link already names the study), so they need no alt text.
3. Fill in the **Case study** tab. Context paragraphs are separated by a blank line. Leave **Concept project** on unless the work shipped with real results.
4. **Publish**, then open **Homepage → Selected work**, add the study, drag it into place and publish the Homepage too. A study that isn't listed there has a page but no card.

Builds work the same way. Add them to **Homepage → Builds** to show them. Repository and demo links must start with `https://`, and an empty link is hidden rather than shown as a dead button.

## Writing rules

These keep new content consistent with the design:

- Sentence case everywhere, including titles and buttons.
- No full stop at the end of short labels or one-line descriptions. Paragraphs keep them.
- No emoji, and no numbers or results you can't back up.
- The summary appears in search results and share previews, so keep it under 300 characters (160 for the SEO description).

## Changing the schema (developers)

Schemas live in `schemaTypes/`. After changing one, or a query in `../web/sanity/queries.ts`:

```sh
npm run typegen              # regenerates ../web/sanity.types.ts
npx sanity schemas deploy
```
