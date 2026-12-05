import { expect, test } from '@playwright/test';
import { destinations, packages } from '../src/data.js';

const menuPaths = ['/about', '/contact', '/faq', '/travel-safely', '/terms', '/privacy', '/cancellation-policy', '/disclaimer'];
const routes = [
  '/', '/packages', '/destinations', '/guide', ...menuPaths,
  ...packages.map(({ slug }) => `/packages/${slug}`),
  ...destinations.map(({ slug }) => `/destinations/${slug}`),
];

test.use({ reducedMotion: 'reduce' });

test('hamburger opens above page content and supports dismissal', async ({ page }) => {
  await page.goto('/');
  const button = page.getByRole('button', { name: 'Toggle menu' });
  const menu = page.getByRole('navigation', { name: 'More pages' });
  await expect(menu).toBeHidden();
  await button.click();
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await expect(menu.getByRole('link')).toHaveCount(menuPaths.length);
  await menu.getByRole('link', { name: 'About us' }).click({ trial: true });
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(button).toBeFocused();
  await button.click();
  await page.locator('.header-home').click();
  await expect(menu).toBeHidden();
  await button.click();
  await menu.getByRole('link', { name: 'About us' }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(menu).toBeHidden();
  await button.click();
  await menu.getByRole('link', { name: 'Travel safely' }).click();
  await expect(page).toHaveURL(/\/travel-safely$/);
});

test('Hindi header and submenu stay clickable at 320 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/guide');
  await page.locator('.header-locale').click();
  await page.locator('.header-language-panel button[lang=hi]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'hi');
  await page.locator('.header-menu-button').click();
  await page.locator('#secondary-menu a').first().click({ trial: true });
  const fits = await page.locator('.reference-header').evaluate(header =>
    [...header.querySelectorAll('.header-controls, .header-products, #secondary-menu')].every(element => {
      const { left, right } = element.getBoundingClientRect();
      return left >= 0 && right <= innerWidth;
    }));
  expect(fits).toBe(true);
});

for (const path of routes) {
  test(`direct load, heading, layout and assets: ${path}`, async ({ page, request }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
    expect(response?.ok()).toBeTruthy();
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator('main h1')).toBeVisible();
    if (path !== '/') {
      await expect(page.locator('main h1')).toHaveCSS('color', 'rgb(124, 40, 8)');
      await expect(page.locator('main')).toHaveCSS('background-color', 'rgb(253, 246, 236)');
    }
    await expect(page).toHaveTitle(/Kedarfly/);
    await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    const imageSources = await page.locator('main img[src^="/"]').evaluateAll(images => [...new Set(images.map(img => img.getAttribute('src')))]);
    for (const src of imageSources) {
      const asset = await request.head(src);
      expect(asset.ok(), src).toBeTruthy();
      expect(asset.headers()['content-type'], src).toMatch(/^image\//);
    }
    expect(errors).toEqual([]);
  });
}

test('primary navigation and catalogue detail links stay within the site', async ({ page }) => {
  await page.goto('/');
  const primary = page.getByRole('navigation', { name: 'Primary navigation' });
  await primary.getByRole('link', { name: 'Journeys' }).click();
  await expect(page.locator('.header-products .active')).toHaveText('Journeys');
  await page.locator('main a[href="/packages/complete-char-dham"]').first().click();
  await expect(page).toHaveURL(/\/packages\/complete-char-dham$/);
  await primary.getByRole('link', { name: 'Destinations' }).click();
  await expect(page.locator('.header-products .active')).toHaveText('Destinations');
  await page.locator('main a[href="/destinations/yamunotri"]').first().click();
  await expect(page).toHaveURL(/\/destinations\/yamunotri$/);
  await primary.getByRole('link', { name: 'Yatra guide' }).click();
  await expect(page).toHaveURL(/\/guide$/);
});

test('planner carries route choice and traveller details to the selected journey', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Do Dham', exact: true }).click();
  await page.locator('[name=origin]').fill('Rishikesh');
  await page.locator('[name=departure]').fill('2027-06-10');
  await page.locator('[name=travellers]').fill('4');
  await page.getByRole('button', { name: 'Explore trips' }).click();
  await expect(page).toHaveURL(/\/packages\/do-dham\?/);
  const params = new URL(page.url()).searchParams;
  expect(Object.fromEntries(params)).toEqual({ origin: 'Rishikesh', departure: '2027-06-10', travellers: '4' });
  await expect(page.locator('main')).toContainText('Rishikesh');
});

test('planner validates traveller count and custom mode opens the catalogue', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Custom', exact: true }).click();
  const travellers = page.locator('[name=travellers]');
  await travellers.fill('0');
  await page.getByRole('button', { name: 'Explore trips' }).click();
  await expect(travellers).toBeFocused();
  await travellers.fill('2');
  await page.getByRole('button', { name: 'Explore trips' }).click();
  await expect(page).toHaveURL(/\/packages\?/);
});
test('Hindi switches homepage copy, keeps planner values, and persists after reload', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.welcome-intro')).toHaveCount(0);
  await page.locator('[name=origin]').fill('Rishikesh');
  await page.locator('.header-locale').click();
  await page.locator('.header-language-panel button[lang=hi]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'hi');
  await expect(page.locator('.hero h1')).toContainText('चार धाम');
  await expect(page.locator('#itinerary-heading')).toContainText('मार्ग');
  await expect(page.locator('[name=origin]')).toHaveValue('Rishikesh');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'hi');
  await page.locator('.header-locale').click();
  await page.locator('.header-language-panel button[lang=en]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test.describe('motion enabled', () => {
  test.use({ reducedMotion: 'no-preference' });
  test('bell intro reveals the home page and can be skipped', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.welcome-bell-chain')).toBeVisible();
    await expect(page.locator('.welcome-mantras span')).toHaveCount(8);
    await expect(page.locator('.welcome-intro')).toHaveCount(0);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: 'Skip intro' }).click();
    await expect(page.locator('.welcome-intro')).toHaveCount(0);
  });

  test('text slider advances and pauses, and direct section links skip the intro', async ({ page }) => {
    await page.goto('/#shrines');
    await expect(page.locator('.welcome-intro')).toHaveCount(0);
    const names = page.locator('#route-names');
    await names.scrollIntoViewIfNeeded();
    await expect(page.locator('.hero-video')).toHaveJSProperty('paused', true);
    await expect.poll(() => names.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
    await page.getByRole('button', { name: 'Pause route slider' }).click();
    const pausedPosition = await names.evaluate(el => el.scrollLeft);
    await expect.poll(() => names.evaluate(el => new Promise(resolve => {
      setTimeout(() => resolve(el.scrollLeft), 180);
    }))).toBe(pausedPosition);
    await page.getByRole('button', { name: 'Play route slider' }).click();
    await expect.poll(() => names.evaluate(el => el.scrollLeft)).not.toBe(pausedPosition);
  });
});

test('route carousel scrolls and lower route links target photo cards', async ({ page }) => {
  await page.goto('/');
  const track = page.locator('#route-photos');
  await expect(track.locator('.route-slide')).toHaveCount(6);
  await page.getByRole('button', { name: 'Next route stop' }).click();
  await expect.poll(() => track.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  await page.locator('#route-names').getByRole('link', { name: 'Badrinath', exact: true }).click();
  await expect(page).toHaveURL(/#stop-badrinath$/);
});

test('FAQ entries expand and collapse', async ({ page }) => {
  await page.goto('/faq');
  const faq = page.locator('.faq-list details').first();
  await faq.locator('summary').click();
  await expect(faq.locator('p')).toBeVisible();
  await faq.locator('summary').click();
  await expect(faq.locator('p')).toBeHidden();
});

test('contact validates required fields and shows demo-only confirmation', async ({ page }) => {
  await page.goto('/contact');
  const form = page.locator('.contact-form');
  await form.locator('[type=submit]').click();
  await expect(form.locator('[name=name]')).toBeFocused();
  await form.locator('[name=name]').fill('Demo Traveller');
  await form.locator('[name=contact]').fill('traveller@example.com');
  await form.locator('[type=submit]').click();
  await expect(page.getByRole('status')).toBeVisible();
  await expect(form).toHaveCount(0);
  await page.getByRole('status').getByRole('button').click();
  await expect(form).toBeVisible();
});

test('unknown top-level URL redirects to the homepage', async ({ page }) => {
  await page.goto('/not-a-kedarfly-page');
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('.hero h1')).toBeVisible();
});

for (const [path, heading, back] of [
  ['/packages/missing-journey', 'Itinerary not found', '/packages'],
  ['/destinations/missing-shrine', 'Destination not found', '/destinations'],
]) {
  test(`invalid detail recovers: ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
    await page.locator(`main a[href="${back}"]`).first().click();
    expect(new URL(page.url()).pathname).toBe(back);
  });
}
