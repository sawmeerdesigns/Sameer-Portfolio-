# Editing the portfolio

The Studio is where every word, link and image on the site is edited. Project `svgtaqnl`, dataset `production`.

```sh
npm install
npm run dev      # http://localhost:3333, sign in with your Sanity account
```

## Publishing

- Edits are saved as a draft while you type. Nothing is public until you press **Publish**.
- Once published, the site updates within a few seconds. There's no rebuild or deploy step.
- Drafts never appear on the site. There's no draft preview yet, so check the result after publishing. To roll back, open the document's history (the clock icon) and restore an earlier version.

## What's in the Studio

| Studio item | Where it shows on the site |
|---|---|
| **Homepage** | Hero text, the order of selected work and builds, "How I work" steps, "What I do" services |
| **Site settings** | Contact email (contact section, copy button, footer), header status, résumé PDF, footer social icons, default search description |
| **Case studies** | A card in selected work and a page at `/work/<slug>` |
| **Builds** | A card in the builds section |

Homepage and Site settings exist once each. Case studies and builds are lists.

## Add a case study

1. **Case studies → +**. Fill in the **Overview** tab: title, slug (press *Generate*), summary, disciplines, year.
2. Add a **cover image** with alternative text that describes what the image shows. Without a cover, pick a coded **illustration** instead.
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
