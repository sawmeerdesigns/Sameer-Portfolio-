# Portfolio prototype (Phase 1)

Not deployed. `current/` is the visual truth the site in `web/` must match; `archive/` holds earlier versions, kept for reference only.

Open `current/index.html` in a browser (or `cd current && python3 -m http.server 8000`).

- `current/index.html`: layout and copy from `sameer-portfolio-regenerated.html`.
- `current/css/styles.css`: the same styles, with all colours from `docs/design/design.md`. Page colours are CSS variables: dark on `:root`, light on `[data-theme="light"]`. The mock-ups inside project cards keep fixed colours because they are illustrations.
- `current/js/main.js`: footer year, theme toggle, contact form.
- `archive/prototype-v1/`: the earlier data-driven version, kept for reference.
- `archive/prototype-v2/`: the version before the unslop pass (Inter, uppercase labels, marquee), kept for reference.
- Type: Manrope + Roboto Mono (from `docs/design/design.md`), loaded from Google Fonts. Icons: inline lucide sprite at the top of `index.html`.
- Signature: gold redline marks inside each project mock, each measuring a real gap (`.rl-gap` with `--h`).

## Behaviour

- **Theme toggle** (header): dark by default. The choice is saved in `localStorage` and applied before the first paint, so the page doesn't flash.
- **Contact form**: checks that name, email and message are filled in (with a message in a live region and focus moved to the first problem field). It then opens the visitor's email app with the subject and body filled in, addressed to sawmeeracharya@gmail.com. There's no backend, so the page never claims the message was sent. In Phase 2 this becomes a server route with validation and spam protection.
- **Header ≤900px**: two rows, with name and toggle on top and a swipeable row of section links below.

## Links

- Email: sawmeeracharya@gmail.com
- GitHub: https://github.com/sawmeerdesigns
- LinkedIn: https://www.linkedin.com/in/sameer-acharya-905136217/

## Still placeholder

- Project cards open `work.html?p=<slug>`, one template for all four case studies. Content and the renderer are in `js/case-studies.js` (Phase 2: Sanity). An unknown slug shows a not-found state with a link back. Header, contact section and footer are copied from `index.html` (contact label drops the "06 /"); edit both files together until Phase 2 shares them as components.
- Case study copy is concept writing in Sameer's voice (context, process, decisions, learnings): review and edit. Outcomes list what to measure, not results.
- Project content is concept copy. Builds (section 04) are real: Figma Contributions and Clinica, from their GitHub READMEs. The heatmap is illustrative, not real activity.
- Showcase is a static, swipeable row of UI-detail tiles (no auto-scroll).

## Hero and footer

- Hero: the main buttons are **Copy email** (Clipboard API with a fallback; shows "Copied" with a check icon and announces it to screen readers) and **Resume** (`assets/SameerAcharyaCV.pdf`). 
- Footer bottom left: live Kathmandu time (`Asia/Kathmandu`), updated on each minute boundary.

