import { expect, test } from '@playwright/test';

const EMAIL = 'sawmeeracharya@gmail.com';

// Case studies come from Sanity, so read them off the homepage instead of hard-coding them.
const homepageStudies = async (page: import('@playwright/test').Page) => {
  await page.goto('/');
  const cards = page.locator('#work .project');
  return Promise.all((await cards.all()).map(async (card) => ({
    href: (await card.locator('a').getAttribute('href'))!,
    title: (await card.locator('.project-name').textContent())!,
  })));
};

test('homepage cards open every case study, and each links to the next', async ({ page }) => {
  const studies = await homepageStudies(page);
  expect(studies.length).toBeGreaterThan(0);
  for (const [i, s] of studies.entries()) {
    await page.goto('/');
    await page.locator(`#work a[href="${s.href}"]`).click();
    await expect(page).toHaveURL(s.href);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(s.title);
    await expect(page).toHaveTitle(`${s.title} · Sameer Acharya`);
    await expect(page.locator('.cs-hero .section-label')).toHaveText(`Case study 0${i + 1} / 0${studies.length}`);
    if (studies.length > 1) {
      await expect(page.locator('.cs-next a')).toHaveAttribute('href', studies[(i + 1) % studies.length].href);
    }
    await expect(page.locator('#contact:visible')).toBeVisible();
  }
});

test('unknown case study shows the not-found page', async ({ page }) => {
  await page.goto('/work/does-not-exist');
  await expect(page.getByRole('heading', { name: 'This page doesn’t exist' })).toBeVisible();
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
  await expect(status).toHaveText('Please fill in your name, email and message.');
  await expect(form.getByLabel('Name')).toHaveAttribute('aria-invalid', 'true');
  await expect(form.getByLabel('Name')).toBeFocused();

  await form.getByLabel('Name').fill('Test');
  await expect(form.getByLabel('Name')).toHaveAttribute('aria-invalid', 'false');
  await form.getByLabel('Email').fill('not-an-email');
  await form.getByLabel('Message').fill('Hello');
  await form.getByRole('button', { name: 'Send message' }).click();
  await expect(status).toHaveText('Please enter a valid email address.');
});

test.describe('mobile menu', () => {
  test.beforeEach(({ isMobile }) => test.skip(!isMobile, 'the menu button only shows on small screens'));

  test('opens from the right, closes with Escape, close button and links', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Open menu' });
    const menu = page.locator('#site-menu');

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(menu.getByRole('link', { name: 'Works' })).toBeFocused();
    await expect(page.locator('html')).toHaveClass(/menu-open/);

    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();

    await toggle.click();
    await page.getByRole('button', { name: 'Close menu' }).click();
    await expect(menu).toBeHidden();

    await toggle.click();
    await menu.getByRole('link', { name: 'Builds' }).click();
    await expect(page).toHaveURL(/#builds$/);
    await expect(page.locator('html')).not.toHaveClass(/menu-open/);
  });
});

test('sitemap, robots and share images are served', async ({ page, request }) => {
  const studies = await homepageStudies(page);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const s of studies) expect(sitemap).toContain(s.href);
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap:');
  for (const path of ['/opengraph-image', `${studies[0].href}/opengraph-image`]) {
    const res = await request.get(path);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toBe('image/png');
  }
});
