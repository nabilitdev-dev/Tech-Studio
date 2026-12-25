import { readFileSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import { expect, test, type Page } from '@playwright/test';
import { packages } from '../src/lib/packages';

async function fillInquiry(page: Page) {
  await page.getByLabel('Dein Name').fill('Mara Beispiel');
  await page.getByLabel('E-Mail-Adresse').fill('mara@example.test');
  await page.getByLabel('Deine Projektidee').fill('Eine Website für „Müller & Söhne“.\nMit Terminen.');
}

test('kontakt.php kennt dieselben Pakete wie die Website', () => {
  const php = readFileSync('public/api/kontakt.php', 'utf8');
  const list = php.match(/const PACKAGES = \[(.*)\];/)![1];
  const known = [...list.matchAll(/'([^']*)' => '([^']*)'/g)].map(([, id, name]) => [id, name]);
  expect(known).toEqual([['', 'Noch offen'], ...packages.map(p => [p.id, p.name])]);
});

test('Das Formular behält Eingaben bei einem Fehler und leert sich nach dem Versand', async ({ page }) => {
  let ok = false;
  await page.route('**/api/kontakt.php', route => route.fulfill({
    status: ok ? 200 : 503, json: { ok, message: ok ? 'Anfrage ist angekommen.' : 'Anfrage nicht versendet.' }
  }));
  await page.goto('/paket/business/');
  await fillInquiry(page);
  const send = page.getByRole('button', { name: 'Anfrage senden' });
  await send.click();
  await expect(page.getByRole('status')).toContainText('nicht versendet');
  await expect(page.getByLabel('Dein Name')).toHaveValue('Mara Beispiel');
  await expect(page.getByLabel('Paket', { exact: true })).toHaveValue('business');
  ok = true;
  await send.click();
  await expect(page.getByRole('status')).toContainText('angekommen');
  await expect(page.getByLabel('Dein Name')).toHaveValue('');
});

test.describe('kontakt.php', () => {
  test.skip(({ viewport }) => !process.env.TEST_URL || viewport?.width !== 1440, 'Braucht TEST_URL mit PHP, einmal genügt');

  let resend: Server;
  let reject = false;
  let received: { authorization?: string; mail: Record<string, string> } | undefined;
  test.beforeAll(async () => {
    resend = createServer(async (request, response) => {
      let body = '';
      for await (const chunk of request) body += chunk;
      if (!reject) received = { authorization: request.headers.authorization, mail: JSON.parse(body) };
      response.writeHead(reject ? 500 : 200, { 'Content-Type': 'application/json' }).end('{"id":"test"}');
    });
    await new Promise<void>((resolve, fail) => {
      resend.once('error', fail);
      resend.listen(4547, '127.0.0.1', resolve);
    });
  });
  test.afterAll(async () => {
    resend.closeAllConnections();
    await new Promise(resolve => resend.close(resolve));
  });

  test('Resend-Fehler, erneuter Versand und übergebene Nachricht', async ({ page }) => {
    received = undefined;
    await page.goto('/paket/business/');
    await fillInquiry(page);
    const send = page.getByRole('button', { name: 'Anfrage senden' });
    reject = true;
    try {
      await send.click();
      await expect(page.getByRole('status')).toContainText('nicht versendet');
    } finally { reject = false; }
    await send.click();
    await expect(page.getByRole('status')).toContainText('angekommen');
    expect(received).toEqual({ authorization: 'Bearer test-key', mail: {
      from: 'studio@example.test', to: 'anfragen@example.test', reply_to: 'mara@example.test',
      subject: 'Projektanfrage · Business',
      text: 'Name: Mara Beispiel\nE-Mail: mara@example.test\nPaket: Business\n\nEine Website für „Müller & Söhne“.\nMit Terminen.'
    } });
  });

  test('Ungültige Daten werden abgewiesen, Grenzwerte angenommen', async ({ request }) => {
    const post = (changes: Record<string, string>) => request.post('/api/kontakt.php', {
      form: { name: 'Mara', email: 'mara@example.test', idee: 'Website', paket: 'basic', ...changes },
      headers: { Accept: 'application/json' }
    });
    received = undefined;
    for (const changes of [{ paket: 'falsch' }, { email: 'ungueltig' }, { email: 'a@example.test\r\nBcc: b@example.test' },
      { name: '' }, { name: 'Mara\nBcc: x' }, { name: 'ü'.repeat(101) }, { idee: ' ' }, { idee: 'ü'.repeat(5001) }] as Record<string, string>[]) {
      expect((await post(changes)).status(), JSON.stringify(changes).slice(0, 60)).toBe(400);
    }
    expect(received).toBeUndefined();
    expect((await post({ name: 'ü'.repeat(100), idee: 'ü'.repeat(5000), paket: '' })).status()).toBe(200);
    expect(received!.mail.subject).toBe('Projektanfrage · Noch offen');
    expect((await request.get('/api/kontakt.php')).status()).toBe(405);
  });

  test('Versand ohne JavaScript', async ({ browser, baseURL }) => {
    const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
    try {
      await page.goto('/paket/enterprise/');
      await fillInquiry(page);
      await page.getByRole('button', { name: 'Anfrage senden' }).click();
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Vielen Dank.');
      await page.getByRole('link', { name: 'Zur Startseite' }).click();
      await expect(page.getByRole('heading', { level: 1 })).toContainText('Webdesign');
    } finally { await page.close(); }
  });
});
