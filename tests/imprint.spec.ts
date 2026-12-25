import { expect, test } from '@playwright/test';
import designs from '../src/lib/designs.json' with { type: 'json' };

const paths = ['/', '/leistungen-und-preise/', '/branchen/', '/designs/', '/Automatisierung/', '/paket/basic/', '/impressum/',
  ...designs.map(({ id }) => '/designs/' + id + '/')];

test('Das Impressum ist von jeder Seitenart direkt erreichbar', async ({ page }) => {
  for (const path of paths) {
    await page.goto(path);
    await expect(page.locator('footer a[href="/impressum/"]'), path).toBeVisible();
  }
  await page.goto('/');
  await page.locator('footer a[href="/impressum/"]').click();
  await expect(page).toHaveURL('/impressum/');
  await expect(page.getByRole('heading', { level: 1, name: 'Impressum' })).toBeVisible();
  await expect(page.locator('main address').first()).toContainText('Nabil Tech Studio');
  await expect(page.locator('main a[href^="mailto:"]')).toBeVisible();
  await expect(page.locator('main a[href^="tel:"]')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
