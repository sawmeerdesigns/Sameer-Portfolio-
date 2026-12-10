# Social metadata

| Page | og:image | Alt | Twitter |
|---|---|---|---|
| `/` | `/opengraph-image` (unchanged design; now prerendered) | Sameer Acharya, product designer in Kathmandu | summary_large_image |
| `/builds/sameer-design-system` | `/builds/sameer-design-system/opengraph-image/og` (new) | Sameer Design System, a build by Sameer Acharya | summary_large_image, same image |
| `/builds/figma-contributions` | `/builds/figma-contributions/opengraph-image/og` (new) | Figma Contributions, a build by Sameer Acharya | summary_large_image, same image |

- Size 1200×630 PNG, Manrope, the site's dark background, "Sameer Acharya" top left, status · year top right, build name large, and the gold 80px redline the homepage image uses.
- Built from Sanity at build time; a new build with a slug gets its own image automatically.
- `og:type` stays `article` on builds, `website` on home. Canonicals unchanged.
- Before this change the build pages served no `og:image` (verified in the live HTML): nothing in the build route or its metadata set one.

Check after deploy: paste each URL into the LinkedIn Post Inspector and https://www.opengraph.xyz.
