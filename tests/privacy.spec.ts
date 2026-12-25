import { expect, test } from '@playwright/test';
import designs from '../src/lib/designs.json' with { type: 'json' };

const paths = ['/', '/leistungen-und-preise/', '/branchen/', '/designs/', '/Automatisierung/', '/paket/basic/', '/impressum/', '/datenschutz/',
  ...designs.map(({ id }) => '/designs/' + id + '/')];

test('Die Datenschutzerklärung ist von jeder Seitenart direkt erreichbar', async ({ page }) => {
  for (const path of paths) {
    await page.goto(path);
    await expect(page.locator('footer a[href="/datenschutz/"]'), path).toBeVisible();
  }
  await page.goto('/');
  await page.locator('footer a[href="/datenschutz/"]').click();
  await expect(page).toHaveURL('/datenschutz/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/^Datenschutz\u00ad?erklärung$/);
  await expect(page.locator('main address').first()).toContainText('Nabil Tech Studio');
  await expect(page.locator('main a[href^="mailto:"]')).toBeVisible();
  await expect(page.locator('main a[href="/impressum/"]')).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Widerspruchsrecht' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('Das Anfrageformular verweist auf die Datenschutzerklärung', async ({ page }) => {
  for (const path of ['/', '/paket/basic/']) {
    await page.goto(path);
    await expect(page.locator('#inquiry-form a[href="/datenschutz/"]'), path).toBeVisible();
  }
});

// The statement promises no cookies and no third-party requests.
test('Die Website setzt keine Cookies und lädt nichts von fremden Servern', async ({ page, context, baseURL }) => {
  const foreign: string[] = [];
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.protocol.startsWith('http') && url.origin !== baseURL) foreign.push(request.url());
  });
  for (const path of paths) await page.goto(path, { waitUntil: 'load' });
  expect(foreign).toEqual([]);
  expect(await context.cookies()).toEqual([]);
});
