import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const EMAIL = 'sawmeeracharya@gmail.com';

// Builds come from Sanity, so read the ones with a write-up off the homepage instead of hard-coding them.
const homepageBuilds = async (page: import('@playwright/test').Page) => {
  await page.goto('/');
  const links = page.locator('#builds .card-link');
  return Promise.all((await links.all()).map(async (a) => ({
    href: (await a.getAttribute('href'))!,
    title: (await a.textContent())!,
  })));
};

test('clicking anywhere on a build card opens its write-up; its own links stay separate', async ({ page }) => {
  const builds = await homepageBuilds(page);
  expect(builds.length).toBeGreaterThan(0);
  for (const b of builds) {
    await page.goto('/');
    const card = page.locator('.code-project', { has: page.locator(`a[href="${b.href}"]`) });
    const repo = card.getByRole('link', { name: /Repository/ });
    await card.scrollIntoViewIfNeeded();
    if (await repo.count()) {
      const box = (await repo.boundingBox())!;
      expect(await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest('a')?.textContent, [box.x + 4, box.y + box.height / 2])).toContain('Repository');
    }
    const box = (await card.boundingBox())!;
    await page.mouse.click(box.x + box.width - 16, box.y + box.height / 2);
    await expect(page).toHaveURL(b.href);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(b.title);
  }
});

test('unknown build shows the not-found page', async ({ page }) => {
  // Cache Components streams the shell first, so the status stays 200; Next adds noindex instead.
  await page.goto('/builds/does-not-exist');
  await expect(page.getByRole('heading', { name: 'This page doesn’t exist' })).toBeVisible();
  await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
});

test('theme toggle switches to light and survives a reload', async ({ page }) => {
  await page.goto('/');
  const toggle = page.locator('.theme-toggle');
  await expect(toggle).toHaveText('Light mode');
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(toggle).toHaveText('Dark mode');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(toggle).toHaveText('Dark mode');
});

test('resume links to the PDF in Sanity', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: /Resume/ })).toHaveAttribute('href', /^https:\/\/cdn\.sanity\.io\/files\/.+\.pdf$/);
});

test('copy email puts the address on the clipboard', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'clipboard permissions are Chromium-only');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await page.getByRole('button', { name: /Copy email/ }).click();
  await expect(page.locator('.button-copy')).toHaveText(/Copied/);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(EMAIL);
  await expect(page.locator('.button-copy')).toHaveText(/Copy email/, { timeout: 4000 });
});

test('contact form flags empty and invalid fields', async ({ page }) => {
  await page.goto('/');
  const form = page.locator('.contact-form');
  const status = form.getByRole('status');
  await form.getByRole('button', { name: 'Send message' }).click();
  await expect(status).toHaveText('Please fill in your name, email and message');
  await expect(form.getByLabel('Name')).toHaveAttribute('aria-invalid', 'true');
  await expect(form.getByLabel('Name')).toBeFocused();

  await form.getByLabel('Name').fill('Test');
  await expect(form.getByLabel('Name')).toHaveAttribute('aria-invalid', 'false');
  await form.getByLabel('Email').fill('not-an-email');
  await form.getByLabel('Message').fill('Hello');
  await form.getByRole('button', { name: 'Send message' }).click();
  await expect(status).toHaveText('Please enter a valid email address');
});

test.describe('mobile menu', () => {
  test.beforeEach(({ isMobile }) => test.skip(!isMobile, 'the menu button only shows on small screens'));

  test('opens with the bar still showing; closes with Escape, the same button and links', async ({ page }) => {
    await page.goto('/');
    const toggle = page.locator('.menu-toggle');
    const menu = page.locator('#site-menu');

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(menu.getByRole('link', { name: 'What I do' })).toBeFocused();
    await expect(page.locator('html')).toHaveClass(/menu-open/);

    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();

    await toggle.click();
    await expect(page.locator('.brand')).toBeVisible();
    await expect(toggle).toHaveAccessibleName('Close menu');
    await toggle.click();
    await expect(menu).toBeHidden();
    await expect(toggle).toHaveAccessibleName('Open menu');

    await toggle.click();
    await menu.getByRole('link', { name: 'Builds' }).click();
    await expect(page).toHaveURL(/#builds$/);
    await expect(page.locator('html')).not.toHaveClass(/menu-open/);
  });

  test('the bar moves to the bottom after scrolling', async ({ page }) => {
    await page.goto('/');
    const bar = page.locator('.site-header');
    expect((await bar.boundingBox())!.y).toBe(0);
    await page.mouse.wheel(0, 800);
    await expect(page.locator('html')).toHaveClass(/nav-bottom/);
    await expect.poll(async () => { const b = (await bar.boundingBox())!; return Math.round(b.y + b.height); }).toBe(page.viewportSize()!.height);
  });
});

test('sitemap, robots and share images are served', async ({ page, request }) => {
  const builds = await homepageBuilds(page);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const b of builds) expect(sitemap).toContain(b.href);
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap:');
  for (const path of ['/opengraph-image']) {
    const res = await request.get(path);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toBe('image/png');
  }
});

test('no axe violations on home, a build write-up and the 404, in both themes', async ({ page }) => {
  const [build] = await homepageBuilds(page);
  for (const theme of ['dark', 'light']) {
    // Set the saved theme before load, as a returning visitor would, so no colour transition is mid-way.
    await page.evaluate((t) => localStorage.setItem('theme', t), theme);
    for (const path of ['/', build.href, '/builds/does-not-exist']) {
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(violations.map((v) => `${theme} ${path}: ${v.id} (${v.nodes.length})`)).toEqual([]);
    }
  }
});

test('keyboard reaches every link and button on the homepage, with a visible focus ring', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Tab order is checked on desktop; the mobile menu has its own test');
  await page.goto('/');
  const targets = await page.locator('a:visible, button:visible').count();
  const seen = new Set<string>();
  for (let i = 0; i < targets + 5; i++) {
    await page.keyboard.press('Tab');
    const focus = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return null;
      // A link that covers its card draws the ring on its ::after overlay.
      const ring = [getComputedStyle(el).outlineStyle, getComputedStyle(el, '::after').outlineStyle].find((o) => o !== 'none') ?? 'none';
      return { key: el.outerHTML.slice(0, 120), outline: ring };
    });
    if (!focus) continue;
    expect(focus.outline, focus.key).not.toBe('none');
    seen.add(focus.key);
  }
  expect(seen.size).toBeGreaterThanOrEqual(targets);
});

test('security headers are sent, and the CSP blocks nothing the site uses', async ({ page, request }) => {
  const blocked: string[] = [];
  page.on('console', (m) => { if (/Content Security Policy/i.test(m.text())) blocked.push(m.text()); });
  const [build] = await homepageBuilds(page);
  await page.goto(build.href);
  await page.waitForTimeout(1500); // give <SanityLive /> time to connect
  expect(blocked).toEqual([]);
  const headers = (await request.get('/')).headers();
  expect(headers['content-security-policy']).toMatch(/frame-ancestors 'self' https?:\/\/\S+/);
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
  expect(headers['x-powered-by']).toBeUndefined();
});

test('draft preview cannot be switched on without a valid secret', async ({ request }) => {
  const res = await request.get('/api/draft-mode/enable?sanity-preview-secret=guess', { maxRedirects: 0 });
  expect(res.status()).toBeGreaterThanOrEqual(400);
  expect(res.headers()['set-cookie'] ?? '').not.toContain('__prerender_bypass');
});
