import { test, expect } from '@playwright/test';
import { SMTPServer } from 'smtp-server';
import { packages } from '../src/lib/packages';

let smtp: SMTPServer;
let rejectMail = false;
let received = '';
test.beforeAll(async () => {
  smtp = new SMTPServer({
    disabledCommands: ['AUTH', 'STARTTLS'], authOptional: true, logger: false,
    onData(stream, _session, callback) {
      let mail = '';
      stream.on('data', chunk => { mail += chunk; });
      stream.on('error', callback);
      stream.on('end', () => {
        if (rejectMail) return callback(new Error('Temporarily rejected for this test'));
        received = mail;
        callback();
      });
    }
  });
  await new Promise<void>((resolve, reject) => {
    smtp.once('error', reject);
    smtp.listen(4547, '127.0.0.1', resolve);
  });
});
test.afterAll(async () => { await new Promise<void>(resolve => smtp.close(resolve)); });

test('Paketwahl, offene Anfrage und responsives Layout', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('.plan-card')).toHaveCount(3);
  await expect(page.locator('.plan-card.business')).toContainText('120 €');
  for (const p of packages) {
    await page.getByRole('link', {name:p.action, exact:true}).click();
    await expect(page.getByLabel('Paket', {exact:true})).toHaveValue(p.id);
  }
  await page.getByRole('link', {name:'Projekt anfragen'}).click();
  await expect(page.getByLabel('Paket', {exact:true})).toHaveValue('');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  expect(overflow).toBe(false);
});

test('Detailvergleich enthält alle Leistungen und führt zur Paketanfrage', async ({page}) => {
  await page.goto('/');
  await page.getByRole('link', {name:'Alle Leistungen im Detail vergleichen'}).click();
  await expect(page).toHaveURL(/\/leistungen-und-preise\/?$/);
  const table = page.getByRole('table');
  await expect(table.getByRole('rowgroup').nth(1).getByRole('row')).toHaveCount(11);
  await expect(table.getByRole('row', {name:/KI-Chatbot/})).toContainText('Optional');
  await table.getByRole('link', {name:'Beratung anfragen'}).click();
  await expect(page.getByLabel('Paket', {exact:true})).toHaveValue('enterprise');
});

test('Aufbau, sofort bedienbare Navigation und Wiederholung', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-intro','playing');
  await page.evaluate(() => window.dispatchEvent(new Event('resize')));
  await expect(page.locator('html')).toHaveAttribute('data-intro','playing');
  await page.locator('#pricing-link').click({force:true});
  await expect(page).toHaveURL(/#pakete$/);
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveAttribute('data-intro','playing');
  await expect(page.locator('.hero').evaluate(el => el.getAnimations({subtree:true}).length)).resolves.toBe(0);
  await page.getByRole('button', {name:'Aufbau abspielen'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-intro','playing');
  await expect(page.locator('html')).not.toHaveAttribute('data-intro','playing', {timeout:5000});
  await page.getByRole('button', {name:'Mobilvorschau'}).click();
  await expect(page.locator('.editor')).toHaveAttribute('data-view','mobile');
  await page.getByRole('button', {name:'Desktopvorschau'}).click();
  await expect(page.locator('.editor')).toHaveAttribute('data-view','desktop');
});

test('Name und vollständige Überschrift sind schon vor dem Animationsskript lesbar', async ({page}) => {
  await page.route('**/*StudioHero*.js', route => route.abort());
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('data-intro', 'armed');
  for (const selector of ['.masthead .brand-name', '#headline .headline-line']) {
    const visible = await page.locator(selector).evaluateAll(elements => elements.every(el => el.checkVisibility({checkOpacity:true})));
    expect(visible).toBe(true);
  }
  await expect(page.locator('#headline')).toHaveText('Webdesign für deinen Betrieb.');
});

test('Zufällige Einzelaufgaben mit drei bis sieben sichtbaren Cursorn', async ({page}) => {
  await page.goto('/');
  const openings = new Set<string>();
  for (const seed of [1931, 3967, 7877, 9719, 12413]) {
    const report = await page.evaluate(seed => {
      // Exercise a different, reproducible shuffle on every replay.
      const random = Math.random;
      Math.random = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
      };
      try { document.querySelector<HTMLButtonElement>('[data-replay]')!.click(); }
      finally { Math.random = random; }

      const animations = document.getAnimations();
      const openingEffects = ['.masthead .brand-name', '#headline'].map(selector =>
        document.querySelector(selector)!.getAnimations()[0].effect as KeyframeEffect);
      const cursors = [...document.querySelectorAll<HTMLElement>('.flying-cursor')];
      const jobs = cursors.map(cursor => {
        const [action] = cursor.getAnimations();
        const timing = action.effect!.getTiming();
        // Browsers may expose an integer millisecond as 2047.0000000000002.
        const start = Math.round(timing.delay ?? 0);
        return { cursor, start, end: start + Math.round(Number(timing.duration)) };
      });
      const boundaries = [...new Set(jobs.flatMap(job => [job.start, job.end]))].sort((a,b) => a-b);
      for (const animation of animations) animation.pause();
      const counts: number[] = [];
      let incorrectHandoff = false;
      let clippedTip = false;
      // Check the boundary itself and a frame on either side of every handoff.
      const end = boundaries[boundaries.length - 1];
      for (const t of boundaries.flatMap(ms => [ms - 1, ms, ms + 1]).filter(ms => ms >= 0 && ms < end)) {
        for (const animation of animations) animation.currentTime = t;
        let count = 0;
        for (const {cursor, start, end} of jobs) {
          const style = getComputedStyle(cursor);
          const visible = style.visibility === 'visible' && Number(style.opacity) > .3;
          if (visible !== (t >= start && t < end)) incorrectHandoff = true;
          if (!visible) continue;
          count++;
          const tip = cursor.querySelector('svg')!.getBoundingClientRect();
          if (tip.left + 4 < 0 || tip.left + 4 >= innerWidth || tip.top + 4 < 0 || tip.top + 4 >= innerHeight) clippedTip = true;
        }
        counts.push(count);
      }
      return {
        bothVisibleAtStart: openingEffects.every(effect => effect.getTiming().delay === 0 &&
          effect.getKeyframes().every(frame => Number(frame.opacity) === 1 && !frame.clipPath)),
        duration: end,
        shortestGesture: Math.min(...jobs.map(job => job.end - job.start)),
        min: Math.min(...counts), max: Math.max(...counts), incorrectHandoff, clippedTip,
        single: cursors.every(cursor => cursor.getAnimations().length <= 1),
        opening: jobs.filter(job => job.start === 0).map(job => job.cursor.textContent).sort().join('|')
      };
    }, seed);
    expect(report).toMatchObject({bothVisibleAtStart:true, single:true, incorrectHandoff:false, clippedTip:false});
    expect(report.min).toBeGreaterThanOrEqual(3);
    expect(report.max).toBeLessThanOrEqual(7);
    expect(report.duration).toBeLessThanOrEqual(2300);
    expect(report.shortestGesture).toBeGreaterThanOrEqual(1000);
    openings.add(report.opening);
  }
  expect(openings.size).toBeGreaterThan(1);
  await page.keyboard.press('Escape');
  await expect(page.locator('.flying-cursor')).toHaveCount(0);
  await expect(page.locator('.headline-line').first()).toHaveCSS('opacity','1');
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test('Reduzierte Bewegung und Tastaturbedienung', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await expect(page.getByRole('heading', {level:1})).toBeVisible();
  await expect(page.locator('html')).not.toHaveAttribute('data-intro','playing');
  await expect(page.getByRole('button', {name:'Aufbau abspielen'})).toHaveCount(0);
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(page.locator('#pricing-link')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#pakete$/);
});

test('SMTP-Fehler, erneuter Versand und tatsächlicher Nachrichteneingang', async ({page}) => {
  received = '';
  await page.goto('/paket/business/');
  await page.getByLabel('Dein Name').fill('Mara Beispiel');
  await page.getByLabel('E-Mail-Adresse').fill('mara@example.test');
  await page.getByLabel('Deine Projektidee').fill('Eine Website fuer meinen Betrieb.');
  const send = page.getByRole('button', {name:'Anfrage senden'});
  rejectMail = true;
  try {
    await send.click();
    await expect(page.getByRole('status')).toContainText('nicht versendet');
    await expect(page.getByLabel('Deine Projektidee')).toHaveValue('Eine Website fuer meinen Betrieb.');
    await expect(page.getByLabel('Paket', {exact:true})).toHaveValue('business');
  } finally { rejectMail = false; }
  await send.click();
  await expect(page.getByRole('status')).toContainText('angekommen');
  expect(received).toContain('mara@example.test');
  expect(received).toContain('Paket: Business');
  expect(received).toContain('Eine Website fuer meinen Betrieb.');
  await expect(page.getByLabel('Dein Name')).toHaveValue('');
});

test('Server prüft auch direkt gesendete Formulardaten', async ({request}) => {
  for (const changes of [{paket:'falsch'}, {email:'ungueltig'}, {name:''}, {idee:''}]) {
    const response = await request.post('/api/kontakt', {
      form: {name:'Mara',email:'mara@example.test',idee:'Website',paket:'basic',...changes},
      headers: {Accept:'application/json'}
    });
    expect(response.status()).toBe(400);
  }
  expect((await request.get('/api/kontakt')).status()).toBe(405);
});

test('Statisches HTML und Kontaktformular ohne JavaScript', async ({browser, baseURL}) => {
  const page = await browser.newPage({javaScriptEnabled:false,baseURL});
  try {
    await page.goto('/');
    await expect(page.getByRole('heading', {level:1})).toContainText('Webdesign');
    await page.getByRole('link', {name:'Beratung anfragen', exact:true}).click();
    await expect(page.getByLabel('Paket', {exact:true})).toHaveValue('enterprise');
    await page.getByLabel('Dein Name').fill('Mara');
    await page.getByLabel('E-Mail-Adresse').fill('mara@example.test');
    await page.getByLabel('Deine Projektidee').fill('Unsere erste Website.');
    await page.getByRole('button', {name:'Anfrage senden'}).click();
    await expect(page.getByRole('heading', {level:1})).toContainText('Dank');
  } finally { await page.close(); }
});

