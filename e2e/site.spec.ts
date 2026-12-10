import { expect, test } from '@playwright/test';

const PIXEL = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
  'base64',
);

async function sitemapPaths(request: import('@playwright/test').APIRequestContext): Promise<string[]> {
  const xml = await (await request.get('/sitemap.xml')).text();
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
}

test('every sitemap URL renders with one h1 and no console errors', async ({ page, request }) => {
  test.setTimeout(120_000);
  // Images and the map come from third parties (Unsplash, Google) whose availability is not
  // what this test checks; stub them so a blocked or slow host can't fail the build.
  await page.route(/google\.com\/maps/, (route) => route.fulfill({ status: 200, body: '' }));
  await page.route(/\/_next\/image\?|images\.unsplash\.com/, (route) =>
    route.fulfill({ status: 200, contentType: 'image/png', body: PIXEL }),
  );
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`${page.url()}: ${msg.text()}`);
  });
  page.on('pageerror', (err) => errors.push(`${page.url()}: ${err.message}`));

  const paths = await sitemapPaths(request);
  expect(paths.length).toBeGreaterThan(20);
  for (const path of paths) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await expect(page.locator('h1'), path).toHaveCount(1);
    await expect(page.getByText('[[TODO', { exact: false }), path).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});

test('unknown slugs return 404', async ({ page }) => {
  for (const path of ['/services/foo', '/countries/uganda', '/no-such-page']) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(404);
    await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
  }
});

test('legacy URLs redirect', async ({ page }) => {
  const cases: [string, string][] = [
    ['/evaluation', '/services/monitoring-evaluation'],
    ['/data-collection', '/services/data-collection'],
    ['/implementation', '/services/implementation'],
    ['/technical-assistance', '/services/technical-assistance'],
    ['/company', '/about'],
  ];
  for (const [from, to] of cases) {
    const res = await page.goto(from);
    expect(res?.status(), from).toBe(200);
    expect(new URL(page.url()).pathname, from).toBe(to);
    const first = res?.request().redirectedFrom();
    expect((await first?.response())?.status(), from).toBe(308);
  }
});

async function fillContactForm(page: import('@playwright/test').Page) {
  await page.getByLabel('Full Name').fill('Jane Banda');
  await page.getByLabel('Email Address').fill('jane@example.org');
  await page.getByLabel('Subject').fill('Baseline survey');
  await page.getByLabel('Message').fill('We need a baseline survey in Eastern Province.');
  await page.getByRole('button', { name: /send message/i }).click();
}

test('contact form success', async ({ page }) => {
  await page.route('**/api/contact', (route) => route.fulfill({ status: 200, json: { message: 'Message sent' } }));
  await page.goto('/contact');
  await fillContactForm(page);
  await expect(page.getByRole('status')).toContainText('Message sent successfully');
  await expect(page.getByLabel('Full Name')).toHaveValue('');
});

test('contact form server error', async ({ page }) => {
  await page.route('**/api/contact', (route) =>
    route.fulfill({ status: 503, json: { error: 'The contact form is not available right now.' } }),
  );
  await page.goto('/contact');
  await fillContactForm(page);
  await expect(page.getByRole('status').getByRole('link', { name: 'info@RECSr.com' })).toBeVisible();
  await expect(page.getByLabel('Full Name')).toHaveValue('Jane Banda');
});

test('contact API rejects invalid input without the browser form', async ({ request }) => {
  const res = await request.post('/api/contact', {
    data: { name: 'J', email: 'nope', subject: 'x', message: 'short' },
    headers: { 'x-forwarded-for': '203.0.113.7' },
  });
  expect(res.status()).toBe(400);
  expect(Object.keys((await res.json()).errors).sort()).toEqual(['email', 'message', 'name', 'subject']);
});

test.describe('mobile', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('mobile navigation reaches every link', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menu = page.locator('#mobile-menu');
    await menu.getByRole('button', { name: 'Sectors menu' }).click();
    await menu.getByRole('button', { name: 'Countries menu' }).click();
    for (const slug of ['health', 'education', 'agriculture', 'development']) {
      await expect(menu.locator(`a[href="/sectors/${slug}"]`)).toBeVisible();
    }
    for (const slug of ['zambia', 'kenya', 'rwanda', 'zimbabwe']) {
      await expect(menu.locator(`a[href="/countries/${slug}"]`)).toBeVisible();
    }
    await menu.locator('a[href="/countries/kenya"]').click();
    await expect(page).toHaveURL(/\/countries\/kenya$/);
    await expect(page.locator('#mobile-menu')).toHaveCount(0);
  });

  test('no horizontal scrolling on key pages', async ({ page }) => {
    for (const path of ['/', '/services', '/contact', '/about', '/services/data-collection']) {
      await page.goto(path);
      const width = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(width, path).toBeLessThanOrEqual(375);
    }
  });
});
