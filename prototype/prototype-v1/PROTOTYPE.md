# Portfolio prototype (Phase 1)

Static HTML/CSS/JS prototype. No build step, no dependencies.

## Run

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000   # then visit http://localhost:8000
```

Fonts (Manrope, Roboto Mono) load from Google Fonts; offline, the system font is used.

## Files

| Path | Purpose |
|---|---|
| `index.html` | Home: hero, selected work, process, capabilities, showcase, code, contact |
| `work.html?slug=…` | Case study template (stands in for `/work/[slug]`); unknown slug shows a 404 state |
| `css/styles.css` | Tokens mapped from `design.md` (light on `:root`, dark on `[data-theme="dark"]`) and all styles |
| `js/content.js` | **All editable content.** Shaped like the Sanity types in `technical.md` |
| `js/main.js` | Rendering, mobile nav, active section, showcase motion |

## Interactions

- Sticky header with anchor nav; the section in view gets `aria-current` plus an underline.
- Mobile menu (≤900px): toggle button with `aria-expanded`, Escape closes and returns focus, links close it.
- Project cards link to their case study. Case studies render only the sections that have content.
- Showcase: moves on its own via `scrollLeft`, so swipe, trackpad and keyboard scrolling all work. It pauses on mouse hover, keyboard focus and touch, and has a Pause/Play button. With `prefers-reduced-motion` it doesn't move, the button is hidden and a scrollbar appears. Loop clones are `inert` and `aria-hidden`.
- Process steps that have extra detail use a native `<details>`.

## Replacing placeholder content

Everything is in `js/content.js`:

- `siteSettings.contactEmail`, `siteSettings.githubProfileUrl`, `socialLinks[].url`: empty for now, so they show as "link pending". Fill them in and the real links appear everywhere.
- `projects`: items with `placeholder: true` are template demos. Replace or delete them. Confirm the `role` on the design-system project.
- `codingProjects`: two placeholders. Add `repositoryUrl` / `liveDemoUrl` for links to appear.
- Artwork is built in CSS (`ART` in `main.js`). Real screenshots will replace `renderArt()` output with `<img>` tags in Phase 2.

## Known limitations

- Dark only. Light tokens are defined but there is no toggle (open question in `technical.md` §17).
- Case studies render client-side, so they need JavaScript; a `<noscript>` link is provided.
- No SEO extras (OG images, sitemap, robots) and no CMS, as Phase 1 is frontend only.
- `design.md` gives letter-spacing as "-0.02%"; implemented as `-0.02em` (assumed to mean 2%).
