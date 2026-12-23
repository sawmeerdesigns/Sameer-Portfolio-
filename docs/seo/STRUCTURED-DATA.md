# Structured data

JSON-LD, one `@graph` per page, built in `web/lib/structured-data.ts`. Every value comes from Sanity or from `PERSON` in `web/lib/site.ts`, and matches visible page text.

## Entities and links
```
Person  (https://sameeracharya.com.np/#person)
  ▲ mainEntity, about             ▲ publisher          ▲ author, creator
ProfilePage (/#profilepage) ─isPartOf→ WebSite (/#website) ◀─isPartOf─ SoftwareSourceCode (/builds/<slug>#build)
                                                                         └─ video → VideoObject (/builds/<slug>#video)
```
No SoftwareApplication for the live demo (removed 2026-12-23): Google's Rich Results Test marks any SoftwareApplication invalid without `offers` and ratings, which free open-source builds don't have.
```
BreadcrumbList on each build: Home › Builds (/#builds) › <build>
```

## Fields and sources
| Entity | Field | Source |
|---|---|---|
| Person | name, jobTitle "Product Designer", worksFor Futrix, address Kathmandu, NP | `PERSON` (homepage eyebrow and intro) |
| Person | description | Site settings → SEO description |
| Person | knowsAbout | Homepage → services (6 titles) |
| Person | sameAs | Site settings → social links (GitHub, LinkedIn, Instagram, Facebook) |
| Person | image | **Not set**: no profile photo exists on the site |
| SoftwareSourceCode | name, description, url, dateCreated (year), codeRepository, programmingLanguage | Build document (`seoDescription` or summary) |
| SoftwareSourceCode | image | The build's share image + its screenshots |
| CreativeWork | used instead when a build has no repository | |
| VideoObject | contentUrl, encodingFormat, uploadDate | Sanity file asset (`url`, `mimeType`, `_createdAt`) |
| VideoObject | thumbnailUrl | The build's share image (no poster frame exists) |
| VideoObject | duration | **Omitted**: 54.7 s measured, but not stored in Sanity, so it could go stale |

## Validation done
- JSON parses on all three pages; one block per page (no duplicates); `@id` links resolve (Playwright test).
- Types and properties checked against schema.org definitions by hand.
- **Still to do after deploy:** Google Rich Results Test and validator.schema.org on the three live URLs (the dev URL is behind Vercel login, so the validators can't reach it).

## Notes
- Google shows no rich result for Person or SoftwareSourceCode; the value is entity understanding (Knowledge Graph, answer engines), not a visual snippet. BreadcrumbList and VideoObject can produce visible features.
- Futrix has no URL in the graph: none is on the site, and none was invented.
