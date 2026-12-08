# GEO strategy

Generative engines build an answer about a person from every source they can tie to one entity. The goal is that every source says the same thing: **Sameer Acharya, product designer, Kathmandu, Nepal**, with links pointing to https://sameeracharya.com.np/.

## On the site (done in code)
- Person JSON-LD with `sameAs` to all four profiles; builds credit the same `@id`.
- `/llms.txt`: name, role, city, services, builds with links, profiles, public email. Generated from Sanity so it never says more than the pages. It is a convention some tools read; it does not guarantee inclusion anywhere.
- The title, meta description, share image, intro and JSON-LD all use the same name, role and city.

## Off the site (ready to paste; nothing has been published)
**GitHub profile README** (`sawmeerdesigns/sawmeerdesigns`):
> Product designer in Kathmandu, Nepal. UI/UX designer at Futrix. I design flows, interfaces and design systems, and prototype them in code. Portfolio: https://sameeracharya.com.np

**GitHub profile → Website field:** `https://sameeracharya.com.np`

**SameerDesignSystem repository → About:** website `https://sameeracharya.com.np/builds/sameer-design-system`; README line:
> Case study: https://sameeracharya.com.np/builds/sameer-design-system

**Figma-Contributions repository → About:** website `https://sameeracharya.com.np/builds/figma-contributions`; README line:
> Write-up: https://sameeracharya.com.np/builds/figma-contributions

**LinkedIn:** Contact info → Website → `https://sameeracharya.com.np` (type: Portfolio); headline including "Product Designer" and "Kathmandu".

**Instagram and Facebook bios:** add `https://sameeracharya.com.np`.

## AI crawlers
`robots.txt` allows every crawler. That covers two different things:
| Purpose | Bots | Current |
|---|---|---|
| Search and answers (cites the site) | Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, ChatGPT-User, Claude-SearchBot | Allowed |
| Model training | GPTBot, Google-Extended, ClaudeBot, CCBot, Applebot-Extended | Allowed |

Kept fully open because a portfolio benefits from being known. To opt out of training only, add a rule per training bot with `disallow: '/'` in `web/app/robots.ts`; search bots stay allowed.
