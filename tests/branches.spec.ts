import { expect, test } from '@playwright/test';

const branches = {
  elektriker: /elektr/i,
  shk: /SHK|heizung|sanitär/i,
  dachdecker: /dachdeck/i,
  maler: /maler|lackierer/i,
  fensterbau: /fenster|türenbau/i,
  galabau: /garten|landschaftsbau|galabau/i,
  kaeltetechnik: /klima|kälte/i
};
const branchPath = (slug: string) => '/branchen/' + slug + '/';
const inquiryPath = (slug: string) => '/?branche=' + slug + '#kontakt';

test.describe('Branchenseiten ohne JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('Alle sieben Gewerke sind direkt erreichbar und alle internen Links führen zum Ziel', async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto('/');
    await expect(page.locator('#branchen, [data-industry]')).toHaveCount(0);
    await page.locator('.nav-links a[href="/branchen/"]').click();
    await expect(page).toHaveURL('/branchen/');
    await expect(page.locator('#branchen .intro')).toContainText('Beispiele');
    await expect(page.getByRole('link',{ name: /Andere Branche/ })).toHaveAttribute('href', inquiryPath('andere'));
    const links = page.locator('#branchen a[data-industry]');
    await expect(links).toHaveCount(7);
    expect(await links.evaluateAll(nodes => nodes.map(a => a.getAttribute('href'))))
      .toEqual(expect.arrayContaining(Object.keys(branches).map(branchPath)));

    const targets = new Map<string, Set<string>>();
    for (const [slug, trade] of Object.entries(branches)) {
      const path = branchPath(slug);
      expect((await page.goto(path))?.status(), path).toBe(200);
      await expect(page.locator('.nav-links a', { hasText: /^Branchen$/ })).toHaveAttribute('href', '/branchen/');
      await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
      await expect(page).toHaveTitle(trade);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveText(trade);
      expect(await page.locator('main h2').count(), path).toBeGreaterThanOrEqual(2);
      expect(await page.locator('main h3').count(), path).toBeGreaterThanOrEqual(2);
      const questions = page.locator('.topic-faq details');
      expect(await questions.count(), path).toBeGreaterThanOrEqual(3);
      await questions.first().locator('summary').click();
      await expect(questions.first().locator('p').first()).toBeVisible();
      await expect(page.getByRole('link', { name: 'Projekt besprechen' }).first()).toHaveAttribute('href', inquiryPath(slug));

      const urls = await page.locator('a[href]').evaluateAll(nodes => nodes.map(a => new URL(a.getAttribute('href')!, location.href))
        .filter(url => url.origin === location.origin)
        .map(url => ({ route: url.pathname + url.search, hash: url.hash.slice(1) })));
      for (const { route, hash } of urls) {
        if (!targets.has(route)) targets.set(route, new Set());
        if (hash) targets.get(route)!.add(decodeURIComponent(hash));
      }
    }

    for (const [route, anchors] of targets) {
      expect((await page.goto(route))?.status(), route).toBe(200);
      for (const id of anchors) {
        expect(await page.evaluate(id => !!document.getElementById(id), id), route + '#' + id).toBe(true);
      }
    }
  });
});

test('Jede Branche übergibt die Website-Anfrage ohne Paketvorauswahl', async ({ page }) => {
  test.setTimeout(45_000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [slug, trade] of Object.entries(branches)) {
    await page.goto(branchPath(slug));
    await page.getByRole('link', { name: 'Projekt besprechen' }).first().click();
    await expect(page).toHaveURL(inquiryPath(slug));
    await expect(page.locator('#inquiry-form textarea')).toHaveValue(/Website/);
    await expect(page.locator('#inquiry-form textarea')).toHaveValue(trade);
    await expect(page.locator('#package-select')).toHaveValue('');
  }
});

test('Über die Navigation zur passenden Branche und zurück', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menü' });
  if (await menu.isVisible()) await menu.click();
  const link = page.locator('.nav-links a[href="/branchen/"]');
  await link.click();
  await expect(page).toHaveURL('/branchen/');
  await expect(link).toHaveAttribute('aria-current', 'location');
  const entry = page.locator('#branchen a[data-industry="maler"]');
  await entry.focus();
  await expect(page.locator('#branchen [data-plate="maler"]')).toHaveClass(/shown/);
  await entry.press('Enter');
  await expect(page).toHaveURL(/\/branchen\/maler\/$/);
  await page.getByRole('link',{ name: 'Branchenübersicht' }).click();
  await expect(page).toHaveURL('/branchen/');
  await expect(entry).toBeVisible();
});

test('Andere Branche führt zur freien Projektanfrage', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#branchen');
  await expect(page).toHaveURL('/branchen/');
  await page.getByRole('link', { name: /Andere Branche/ }).click();
  await expect(page).toHaveURL(inquiryPath('andere'));
  const message = page.getByLabel('Deine Branche und Projektidee');
  await expect(message).toHaveValue('');
  await expect(page.locator('#package-select')).toHaveValue('');
  await message.fill('Buchhandlung mit Veranstaltungskalender');
  await expect(message).toHaveValue('Buchhandlung mit Veranstaltungskalender');
});

test('Branchenseiten bleiben auch bei 320 Pixeln ohne horizontales Scrollen lesbar', async ({ page }) => {
  test.setTimeout(40_000);
  for (const width of [page.viewportSize()!.width, 320]) {
    await page.setViewportSize({ width, height: 740 });
    for (const path of ['/branchen/', ...Object.keys(branches).map(branchPath)]) {
      await page.goto(path);
      const overflow = await page.evaluate(async () => {
        await document.fonts.ready;
        return document.documentElement.scrollWidth - innerWidth;
      });
      expect(overflow, path + ' bei ' + width + ' px').toBeLessThanOrEqual(0);
    }
  }
});
