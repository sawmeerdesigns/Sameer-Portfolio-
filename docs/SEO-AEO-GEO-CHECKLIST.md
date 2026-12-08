# SEO, AEO and GEO checklist

_Updated 2026-12-08. Statuses: [x] completed · [~] in progress · [ ] pending · [!] blocked · [-] not applicable._
_"Completed" means verified on a local production build (`pnpm build && pnpm start`) and in the Playwright suite (31 passed, 3 skipped by design). The code is on branches `sameer` and `dev`; it reaches the live site only when the owner merges to `main` and deploys._

## Priority 1
| Task | Status | Evidence |
|---|---|---|
| Re-audit | [x] | `SEO-AEO-GEO-AUDIT.md`; found and corrected one wrong audit finding (unknown builds were a soft 404) |
| Person, WebSite, ProfilePage JSON-LD | [x] | Home HTML has one `@graph` with all three, linked by `@id`; test "structured data: …" |
| Build JSON-LD (SoftwareSourceCode + BreadcrumbList) | [x] | Both build pages; author `@id` = the homepage Person (tested) |
| VideoObject (Sameer Design System) | [x] | contentUrl, encodingFormat, uploadDate (Sanity asset `_createdAt` 2026-12-08T14:47:22Z), thumbnail = build share image. Duration (54.7 s, measured with ffprobe) left out: not stored in Sanity |
| Build Open Graph images | [x] | `/builds/<slug>/opengraph-image/og` returns 200 image/png 1200×630 for both; `og:image` + `twitter:image` + alt on both pages (tested) |
| vercel.app → apex 308 | [x] code / [ ] live | Redirect in `web/next.config.ts`; tested with `Host: sawmeeracharya.vercel.app` → 308 to the same path and query. Live after the next production deploy |
| Search Console and Bing verification | [ ] | Needs the owner's accounts; steps in `SEARCH-MONITORING.md` |
| Unknown builds return 404 to crawlers | [x] | `notFound()` in `generateMetadata`; Googlebot UA gets 404 (tested). Browsers still get 200 + `noindex` because Next streams metadata to them |

## Priority 2
| Task | Status | Evidence |
|---|---|---|
| `/llms.txt` | [x] code | `web/app/llms.txt/route.ts`; 200 `text/plain`, built from Sanity (tested) |
| Homepage identity sentence | [~] | Sanity **draft** of Homepage: intro now opens "I’m Sameer Acharya, a product designer in Kathmandu and a UI/UX designer at Futrix." Owner publishes |
| Build page introductions | [~] | Sanity **drafts**: each story opens with "<Build> is …"; code no longer adds a duplicate "Why I built it" heading in front of a lead paragraph |
| About page | [!] | Not created: no verified background, experience or tools beyond the homepage. Content needed: `AEO-CONTENT-STRATEGY.md` |
| External profile links | [ ] | Ready-to-paste text in `GEO-STRATEGY.md`; nothing published |
| AI crawler policy | [x] | All crawlers allowed (search and training); `/api/` disallowed. Opt-out option documented |

## Priority 3
| Task | Status | Evidence |
|---|---|---|
| Build SEO descriptions | [x] code / [~] content | Optional `seoDescription` field on Build (max 160, falls back to summary). Drafts: 155 and 147 characters |
| Sitemap `lastmod` | [x] | Real Sanity `_updatedAt`; home uses the latest of Homepage, Site settings and the homepage's builds (tested) |
| Footer year in server HTML | [x] | `© 2026 Sameer Acharya` in prerendered HTML; client clock unchanged |
| Apple touch icon, PNG icon, manifest | [x] | `apple-icon.png` 180, `icon1.png` 32, `/icon-192.png`, `/icon-512.png`, `/manifest.webmanifest`, all rendered from `icon.svg` (tested) |
| Clinica page | [!] | Not created: no "why", no screenshots, no live demo. Needs owner content |
| Designs strip images | [ ] | Owner uploads images with alt text in Studio → Homepage → In the details; code already renders them |

## Priority 4
| Task | Status | Evidence |
|---|---|---|
| Production build | [x] | `pnpm build` succeeds; all pages ○/◐ prerendered |
| Typecheck, lint | [x] | `tsc --noEmit`, `eslint` clean |
| Tests | [x] | 31 passed, 3 skipped (device-specific) |
| Performance | [x] | `PERFORMANCE-REPORT.md`: CLS 0, transfer flat (263–272 KB vs 268–275 KB) |
| External structured data validators | [ ] | Run Google Rich Results Test on the live URLs after deploy (dev URL is login-protected) |
| Live verification | [ ] | After the owner's production deploy |

Completion: 15 of 26 items done and verified (58%). The other 11 are partly done or waiting on owner content, accounts or the production deploy; none is blocked by code.
