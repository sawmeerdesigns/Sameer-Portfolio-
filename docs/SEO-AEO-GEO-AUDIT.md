# SEO, AEO and GEO audit

_Re-audited 2026-12-08 against the live site (https://sameeracharya.com.np), the repository at d06a713 and Vercel. Baseline: the live-site audit of the same date._

## Verified state before this work (live, commit d06a713)

| Area | Finding | Matches the supplied audit? |
|---|---|---|
| Pages | `/`, `/builds/sameer-design-system`, `/builds/figma-contributions` return 200 and are prerendered (`x-vercel-cache: PRERENDER`) | Yes |
| Unknown build URL | `/builds/<unknown>` returns **200** with the not-found page and `noindex` (a soft 404). Other unknown paths (`/nope`) return 404 | **No, the audit said 404.** Corrected here |
| Canonicals | Home → apex; builds → self | Yes |
| HTTPS, www | `http://` and `www.` both 308 to `https://sameeracharya.com.np/` | Yes |
| vercel.app host | `https://sawmeeracharya.vercel.app` serves 200 with an apex canonical; no redirect. Vercel lists one custom domain (`sameeracharya.com.np`, Vercel DNS) | Yes |
| robots.txt | `User-Agent: * / Allow: /` + sitemap | Yes |
| Sitemap | 3 URLs, priority only, no `lastmod` | Yes |
| Titles and descriptions | Home 154-char description; builds use summaries of 178 and 193 chars | Yes (the audit said ~200 for Figma Contributions; it is 193) |
| Open Graph | Home has a 1200×630 image; build pages have **no** `og:image` | Yes |
| Structured data | None on any page | Yes |
| `llms.txt` | 404 | Yes |
| Footer year | Missing from server HTML (`© ` then the name); filled in by JavaScript | Yes |
| Icons | SVG favicon only; no apple-touch-icon, PNG or manifest | Yes |
| Images | Sanity CDN `<img>` at 1600px, alt text on all, lazy except the first preview | Yes |
| Headers | HSTS, CSP, nosniff, Referrer-Policy, Permissions-Policy | Yes |
| Analytics | No GA4 or other analytics script in the HTML | Not in the audit |
| Speed (lab, 390px, 4× CPU, 150 ms latency) | Home LCP 1.00 s, CLS 0 | Yes |

## Repository facts the changes rely on
- Next.js 16.4.6 with Cache Components: any uncached I/O in a prerendered route is a build error, so Sanity reads go through `'use cache'` functions.
- Metadata: `web/app/layout.tsx` (`generateMetadata`, title template `%s · Sameer Acharya`), `web/app/page.tsx` (canonical), `web/app/builds/[slug]/page.tsx` (`generateMetadata`).
- Sanity schemas in `studio/schemaTypes/`; the site description is `siteSettings.seoDescription`.
- `NEXT_PUBLIC_SITE_URL` is set in Vercel Production and Preview; URLs in metadata, the sitemap and JSON-LD come from it.

See `SEO-AEO-GEO-CHECKLIST.md` for what was done and `SEO-IMPLEMENTATION.md` for how.
