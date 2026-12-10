import { expect, test, type Page } from '@playwright/test';

// Restructure baseline: these screenshots must not change unless a design change is intended.
// Pages come from Sanity, so a content edit also changes them: update the baseline in its own commit.
const PAGES = [
  { name: 'home', path: '/' },
  { name: 'build-sameer-design-system', path: '/builds/sameer-design-system' },
  { name: 'build-figma-contributions', path: '/builds/figma-contributions' },
  { name: '404', path: '/this-page-does-not-exist' },
];
const WIDTHS = [375, 768, 1440];

test.use({ colorScheme: 'dark', reducedMotion: 'reduce' });

async function settle(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  // Load lazy images by scrolling through the page, then come back to the top.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); }
    scrollTo(0, 0);
  });
  await page.waitForFunction(() => [...document.images].every((i) => i.complete));
  await page.waitForFunction(() => [...document.querySelectorAll('video')].every((v) => v.readyState >= 2));
  await page.waitForTimeout(300);
}

for (const p of PAGES) {
  for (const width of WIDTHS) {
    test(`${p.name} @ ${width}`, async ({ page }, info) => {
      test.skip(info.project.name !== 'desktop', 'Widths are set per test; run once.');
      await page.setViewportSize({ width, height: 900 });
      await page.clock.setFixedTime(new Date('2026-12-10T04:30:00Z')); // the footer shows a live Kathmandu clock
      await page.goto(p.path);
      await settle(page);
      await expect(page).toHaveScreenshot(`${p.name}-${width}.png`, {
        fullPage: true, animations: 'disabled', caret: 'hide',
        // Native video controls (buffer bar, time) render differently run to run.
        mask: [page.locator('video')],
      });
    });
  }
}
