# Performance report

_Lab measurements, 2026-12-08. Chromium via Playwright, 390×844 mobile viewport, 4× CPU slowdown, 150 ms added latency. Field data (real users) will come from Search Console's Core Web Vitals report after deploy._

| Page | Live, before (FCP / LCP / CLS / requests / transfer) | New build, local (FCP / LCP / CLS / requests / transfer) |
|---|---|---|
| `/` | 0.51 s / 0.51 s / 0 / 18 / 268 KB | 0.37 s / 0.37 s / 0 / 20 / 263 KB |
| `/builds/sameer-design-system` | 0.48 s / 0.48 s / 0 / 21 / 275 KB | 0.39 s / 0.39 s / 0 / 23 / 272 KB |
| `/builds/figma-contributions` | 0.47 s / 0.47 s / 0 / 21 / 272 KB | 0.37 s / 0.37 s / 0 / 23 / 267 KB |

How to read it:
- The new build ran on localhost, so it skips real network distance; its lower times are **not** a claimed improvement. What compares fairly is CLS (0 both), requests (+2: the PNG icon and apple-touch-icon links) and transfer (flat).
- Earlier the same day the live home page measured LCP 1.00 s; run-to-run variation on a throttled lab run is large.
- JSON-LD adds about 1.5 KB of HTML per page. No new client JavaScript was added.

Rendering:
- Every page is still prerendered (○ or ◐ in the build output). Pages now revalidate every day instead of every year, because the footer year is cached for a day.
- The homepage share image is now prerendered (it was rendered on every request), and build share images are prerendered per build.

Re-measure on the live site after deploy with PageSpeed Insights (mobile) for each of the three URLs.
