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
  // Optimised images are not what this test checks; stub them so image processing can't fail it.
  await page.route(/\/_next\/image\?/, (route) => route.fulfill({ status: 200, contentType: 'image/png', body: PIXEL }));
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`${page.url()}: ${msg.text()}`);
  });
  page.on('pageerror', (err) => errors.push(`${page.url()}: ${err.message}`));

  const paths = await sitemapPaths(request);
  expect(paths.length).toBe(10);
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
    ['/evaluation', '/services'],
    ['/data-collection', '/services'],
    ['/implementation', '/services'],
    ['/technical-assistance', '/services'],
    ['/company', '/about'],
    ['/blog/old-article', '/'],
    ['/our-work', '/'],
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
  await expect(page.locator('main').getByRole('status')).toContainText('Message sent successfully');
  await expect(page.getByLabel('Full Name')).toHaveValue('');
});

test('contact form server error', async ({ page }) => {
  await page.route('**/api/contact', (route) =>
    route.fulfill({ status: 503, json: { error: 'The contact form is not available right now.' } }),
  );
  await page.goto('/contact');
  await fillContactForm(page);
  await expect(page.locator('main').getByRole('status').getByRole('link', { name: 'info@recs.network' })).toBeVisible();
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

test('footer enquiry box sends email and message', async ({ page }) => {
  let posted: unknown;
  await page.route('**/api/contact', async (route) => {
    posted = route.request().postDataJSON();
    await route.fulfill({ status: 200, json: { message: 'Message sent' } });
  });
  await page.goto('/about');
  const footer = page.locator('footer');
  await footer.getByLabel('Your email').fill('jane@example.org');
  await footer.getByLabel('How can we help?').fill('We need an endline evaluation in Sindh.');
  await footer.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(footer.getByRole('status')).toContainText('Thank you');
  expect(posted).toEqual({ email: 'jane@example.org', message: 'We need an endline evaluation in Sindh.', website: '' });
});

test('roster form uploads a CV', async ({ page }) => {
  let contentType = '';
  let body = '';
  await page.route('**/api/roster', async (route) => {
    contentType = route.request().headers()['content-type'] ?? '';
    body = route.request().postDataBuffer()?.toString('latin1') ?? '';
    await route.fulfill({ status: 200, json: { message: 'Registration received' } });
  });
  await page.goto('/careers');
  const form = page.locator('main form');
  await form.getByLabel('Full name').fill('Amina Khan');
  await form.getByLabel('Phone').fill('+92 300 1234567');
  await form.getByLabel('Email').fill('amina@example.org');
  await form.getByLabel('District and province or country').fill('Swat, Khyber Pakhtunkhwa');
  await form.getByLabel('Languages spoken').fill('Urdu, Pashto');
  await form.getByLabel('Role').selectOption('Enumerator');
  await form.getByLabel('Years of experience').fill('4');
  await form.getByLabel('Summary of your profile').fill('Enumerator with four years of household survey work in Swat.');
  await form.getByLabel('Upload your CV').setInputFiles({ name: 'cv.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4') });
  await form.getByRole('button', { name: 'Register' }).click();
  await expect(form.getByRole('status')).toContainText('Thank you for registering');
  expect(contentType).toContain('multipart/form-data');
  expect(body).toContain('filename="cv.pdf"');
  expect(body).toContain('Amina Khan');
  expect(body).toContain('household survey work in Swat');
});

test('roster API rejects a registration without a CV', async ({ request }) => {
  const res = await request.post('/api/roster', {
    multipart: { name: 'Amina Khan', email: 'nope' },
    headers: { 'x-real-ip': '203.0.113.8' },
  });
  expect(res.status()).toBe(400);
  const { errors } = await res.json();
  expect(errors.cv).toBeDefined();
  expect(errors.email).toBeDefined();
});

test.describe('mobile', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('mobile navigation reaches every link', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menu = page.locator('#mobile-menu');
    await menu.getByRole('button', { name: 'Sectors menu' }).click();
    await menu.getByRole('button', { name: 'Countries menu' }).click();
    for (const slug of ['health', 'education', 'wash', 'climate-disaster-resilience']) {
      await expect(menu.locator(`a[href="/sectors#${slug}"]`)).toBeVisible();
    }
    for (const slug of ['pakistan', 'kenya']) {
      await expect(menu.locator(`a[href="/countries/${slug}"]`)).toBeVisible();
    }
    await menu.locator('a[href="/countries/kenya"]').click();
    await expect(page).toHaveURL(/\/countries\/kenya$/);
    await expect(page.locator('#mobile-menu')).toHaveCount(0);
  });

  test('no horizontal scrolling on key pages', async ({ page }) => {
    for (const path of ['/', '/services', '/sectors', '/team', '/careers', '/contact', '/about']) {
      await page.goto(path);
      const width = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(width, path).toBeLessThanOrEqual(375);
    }
  });
});
