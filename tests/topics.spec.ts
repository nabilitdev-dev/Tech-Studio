import { expect, test } from '@playwright/test';
import { servicePages, processPages, topics, planFor } from '../src/lib/topics';
import { workflows } from '../src/lib/workflows';
import designs from '../src/lib/designs.json' with { type: 'json' };

const details = [
  ...servicePages.map(id => '/leistungen/' + id + '/'),
  ...processPages.map(id => '/Automatisierung/' + id + '/')
];

test('Alle Themen sind ohne JavaScript erreichbar und haben eigene Inhalte', async ({ browser, baseURL }, testInfo) => {
  test.setTimeout(60_000);
  const page = await browser.newPage({ javaScriptEnabled:false, baseURL, viewport:testInfo.project.use.viewport });
  try {
    await page.goto('/branchen/');
    const branches = await page.locator('#branchen a[data-industry]').evaluateAll(nodes => nodes.map(a => new URL(a.getAttribute('href')!, location.href).pathname));
    expect(branches).toHaveLength(7);
    await page.goto('/');
    const services = await page.locator('#leistungen a').evaluateAll(links => links.map(a => a.getAttribute('href')));
    expect(services).toHaveLength(7);
    expect(services).toContain('/Automatisierung/');
    await page.goto('/Automatisierung/');
    const processes = await page.locator('.process-index a, .automation-cards a').evaluateAll(links => links.map(a => a.getAttribute('href')));
    expect(processes).toHaveLength(14);
    expect(new Set([...services, ...processes])).toEqual(new Set(['/Automatisierung/', ...details]));

    const titles = new Set<string>();
    const descriptions = new Set<string | null>();
    const headings = new Set<string>();
    const links = new Set<string>();
    const sitemap = await (await page.request.get('/sitemap.xml')).text();
    const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), m => m[1]);
    expect(urls).toHaveLength(31 + 1 + designs.length);
    expect(new Set(urls).size).toBe(31 + 1 + designs.length);
    expect(urls.every(url => url.startsWith('https://') && !url.includes('localhost'))).toBeTruthy();
    for (const path of ['/', '/branchen/', '/Automatisierung/', ...details, ...branches]) {
      const response = await page.goto(path);
      expect(response?.status(), path).toBe(200);
      const canonical = await page.locator('link[rel=canonical]').getAttribute('href');
      expect(urls).toContain(canonical);
      expect(canonical).toMatch(new RegExp(path + '$'));
      if (path === '/branchen/') {
        const directory = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? 'null');
        expect(directory).toMatchObject({ '@type':'CollectionPage', url:canonical });
        expect(directory.mainEntity.itemListElement.map((item:{url:string}) => item.url)).toEqual(branches.map(path => canonical + path.slice('/branchen/'.length)));
      } else if (path !== '/') {
        const service = JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent() ?? 'null');
        const areaServed = branches.includes(path) ? 'Deutschland' : 'München und Umgebung';
        expect(service).toMatchObject({ '@type':'Service', areaServed, url:canonical });
      }
      titles.add(await page.title());
      descriptions.add(await page.locator('meta[name="description"]').getAttribute('content'));
      headings.add(await page.locator('h1').innerText());
      for (const link of await page.locator('main a').evaluateAll(nodes => nodes.map(n => new URL(n.getAttribute('href')!, location.href).pathname))) links.add(link);
      if (details.includes(path)) {
        await expect(page.locator('.topic-faq details')).toHaveCount(2);
        await expect(page.locator('.topic-case')).toContainText('Beispielszenario');
      }
    }
    expect([titles.size, descriptions.size, headings.size]).toEqual([30,30,30]);
    for (const link of links) expect(['/', '/branchen/', '/leistungen-und-preise/', '/Automatisierung', '/Automatisierung/', ...details, ...branches,
      '/paket/basic/', '/paket/business/', '/paket/enterprise/', '/datenschutz/', '/designs/', ...designs.map(d => '/designs/' + d.id + '/')]).toContain(link);
  } finally { await page.close(); }
});

test('Detailseiten, Simulationen und themenbezogene Projektanfragen', async ({ page }) => {
  test.setTimeout(65_000);
  const errors: string[] = [];
  page.on('pageerror', err => errors.push(err.message));
  await page.emulateMedia({ reducedMotion:'reduce' });
  for (const path of details) {
    const id = path.split('/').at(-2)!;
    await page.goto(path);
    await expect(page.getByRole('heading', { level:1 })).toHaveCount(1);
    const flow = workflows.find(w => w.id === id);
    if (flow) {
      await page.getByText('Simulation ansehen').click();
      await expect(page.locator('[data-workflow-panel]')).toHaveCount(1);
      await page.locator('[data-flow-simulate]').click();
      await expect(page.locator('[data-flow-status]')).toContainText('Schritt 1');
      await page.locator('[data-flow-node]').last().click();
      await expect(page.locator('[data-flow-detail]:visible h4')).toHaveText(flow.steps.at(-1)!.label);
    }
    const question = page.locator('.topic-faq details').first();
    await question.locator('summary').click();
    await expect(question.locator('p')).toBeVisible();
    await page.getByRole('link',{name:'Projekt besprechen'}).click();
    await expect(page.locator('#package-select')).toHaveValue(planFor(id).id);
    await expect(page.locator('textarea')).toHaveValue('Ich möchte das Thema „' + topics[id].label + '“ besprechen. ');
  }
  expect(errors).toEqual([]);
});

test('Keine Überbreite bei 320 Pixeln', async ({ page }) => {
  test.setTimeout(40_000);
  await page.setViewportSize({width:320,height:740});
  for (const path of ['/', '/branchen/', '/Automatisierung/', ...details]) {
    await page.goto(path);
    const overflow = await page.evaluate(async () => {
      await document.fonts.ready;
      return document.documentElement.scrollWidth - innerWidth;
    });
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});
