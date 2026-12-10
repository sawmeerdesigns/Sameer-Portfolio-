# Search monitoring

Nothing here has been registered yet; every step needs the owner's accounts.

## Google Search Console
1. https://search.google.com/search-console → Add property → **Domain** → `sameeracharya.com.np`.
2. Copy the TXT value Google shows (`google-site-verification=…`).
3. Add it in Vercel (DNS is on Vercel): `vercel dns add sameeracharya.com.np @ TXT "google-site-verification=…"`, or Vercel dashboard → Domains → sameeracharya.com.np → DNS Records.
4. Back in Search Console → Verify (DNS can take minutes to an hour).
5. Sitemaps → submit `https://sameeracharya.com.np/sitemap.xml`.
6. URL Inspection → request indexing for `/`, `/builds/sameer-design-system`, `/builds/figma-contributions`.

Watch: Pages (indexed / not indexed and why), Performance (queries, impressions, clicks, CTR), Core Web Vitals (needs traffic), Enhancements (Breadcrumbs, Videos).

## Bing Webmaster Tools
1. https://www.bing.com/webmasters → **Import from Google Search Console** (fastest once Google is verified), or add the site and verify with a CNAME/TXT record in Vercel DNS.
2. Submit the sitemap. Bing also feeds Copilot and DuckDuckGo results.

## Google Analytics 4
Not installed (no analytics script on the site). Not added: it needs the owner's approval, a GA property, and a decision on cookie consent. If wanted, a privacy-lighter option is Vercel Web Analytics (no cookies), enabled in the Vercel dashboard plus one component. Useful events for a portfolio: résumé download, email copy, contact form sent, build card opened, live demo and repository clicks.

## Checks to run after each production deploy
| Check | How |
|---|---|
| Structured data valid | https://search.google.com/test/rich-results and https://validator.schema.org on the 3 URLs |
| Share images | LinkedIn Post Inspector; https://www.opengraph.xyz |
| Redirect | `curl -sI https://sawmeeracharya.vercel.app/builds/figma-contributions` → 308 to the apex |
| llms.txt | `curl https://sameeracharya.com.np/llms.txt` |
| Sitemap | `curl https://sameeracharya.com.np/sitemap.xml` has `<lastmod>` |
| AI answers | Ask ChatGPT, Perplexity, Gemini and Copilot "Who is Sameer Acharya, product designer?" monthly and note what they cite |

No ranking, indexing, citation or knowledge-panel outcome is guaranteed by any of this.
