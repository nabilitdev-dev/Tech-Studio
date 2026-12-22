import { test, expect } from '@playwright/test';
import designs from '../src/lib/designs.json' with { type: 'json' };

test.beforeEach(async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
});

test('Stilfilter, gleiche Registerkarte, Rückweg und Formular', async ({page,context}) => {
  await page.goto('/designs/');
  await expect(page.locator('[data-design-card]:visible')).toHaveCount(11);
  const filter = page.getByRole('button',{name:'Kreativ',exact:true});
  await filter.click();
  const total = designs.filter(d=>d.tags.includes('Kreativ')).length;
  await expect(page.locator('[data-design-card]:visible')).toHaveCount(total);
  const link=page.locator('[data-design-id=pigment]');
  await link.press('Enter');
  await expect(page).toHaveURL('/designs/pigment/');
  expect(context.pages()).toHaveLength(1);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.locator('[data-back]').click();
  await expect(filter).toHaveAttribute('aria-pressed','true');
  await expect(link).toBeFocused();
  await expect(link).toBeInViewport();
  await page.getByRole('button',{name:'Alle',exact:true}).click();
  await page.locator('[data-design-id=voltwerk]').click();
  await page.locator('.studio-bar [data-request]').click();
  await expect(page.locator('textarea')).toHaveValue(/Voltwerk/);
  await expect(page.locator('#package-select')).toHaveValue('');
});

test('Eigener Text bleibt beim Ausprobieren eines Designs erhalten', async({page})=>{
  await page.goto('/');
  await page.locator('#inquiry-form textarea').fill('Ich plane eine neue Werkstatt.');
  await page.locator('#beispiel-pigment').click();
  await page.locator('.studio-bar [data-request]').click();
  await expect(page.locator('#inquiry-form textarea')).toHaveValue('Ich plane eine neue Werkstatt.');
  await expect(page.locator('#package-select')).toHaveValue('');
});

test('Die drei Startseitenkarten und Nordgrat öffnen eigene Seiten', async({page})=>{
  await page.goto('/');
  expect(await page.locator('[data-design-card] a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('data-design-id'))))
    .toEqual(['voltwerk','pigment','firstwerk']);
  for (const id of ['voltwerk','pigment','firstwerk','nordgrat']) {
    await page.locator('#beispiel-'+id).click();
    await expect(page).toHaveURL('/designs/'+id+'/');
    await page.locator('[data-back]').click();
    await expect(page).toHaveURL('/#beispiel-'+id);
    await expect(page.locator('#beispiel-'+id)).toBeFocused();
  }
});

test('Alle sieben Branchen übergeben die richtige Branche und den passenden Entwurf', async({page})=>{
  test.setTimeout(60_000);
  const assignments = {elektriker:'voltwerk',shk:'formbad',dachdecker:'firstwerk',maler:'pigment',
    fensterbau:'klarbau',galabau:'gruenraum',kaeltetechnik:'luftlinie'};
  for (const [branch,id] of Object.entries(assignments)){
    await page.goto('/branchen/'+branch+'/');
    const card = page.locator('[data-design-open]');
    await expect(card).toHaveAttribute('data-design-id',id);
    await card.click();
    await expect(page).toHaveURL('/designs/'+id+'/');
    await expect(page.locator('[data-back]')).toHaveAttribute('href',/branchen\/.*\/#beispiel-/);
    await page.locator('footer [data-request]').click();
    await expect(page).toHaveURL('/?design='+id+'&branche='+branch+'#kontakt');
    await expect(page.locator('textarea')).toHaveValue(new RegExp('Website für .*'+designs.find(d=>d.id===id)!.name));
    await expect(page.locator('#package-select')).toHaveValue('');
  }
});

test('Elf Onepager haben eine eigene Adresse, Navigation und bedienbare Beispiele',async({page})=>{
  test.setTimeout(60_000);
  const errors:string[]=[];
  page.on('pageerror',error=>errors.push(error.message));
  for (const design of designs) {
    await page.goto('/designs/'+design.id+'/');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('[data-demo]')).toHaveAttribute('data-demo',design.id);
    await expect(page.locator('[data-back]')).toContainText('Alle Designs');
    const menu=page.getByRole('button',{name:'Menü'});
    if(await menu.isVisible()){
      await menu.click();
      await page.keyboard.press('Escape');
      await expect(menu).toHaveAttribute('aria-expanded','false');
      await menu.click();
    }
    await page.locator('nav a[href="#erlebnis"]').click();
    await expect(page.locator('#erlebnis')).toBeInViewport();
    await expect(page.locator('#profil')).toHaveCount(1);
    if(design.id==='formbad'){
      const slider=page.getByRole('slider');
      await slider.press('End');
      await expect(slider).toHaveValue('100');
      await expect(slider).toHaveAttribute('aria-valuetext','100 Prozent vorher');
      await slider.press('Home');
      await expect(slider).toHaveValue('0');
    }else if(design.id==='kontur'){
      await page.locator('[data-dir="-1"]').click();
      await expect(page.locator('figure:visible')).toContainText('03 / 03');
      await page.locator('[data-dir="1"]').click();
      await expect(page.locator('figure:visible')).toContainText('01 / 03');
    }else if(design.id==='aurea'){
      await page.locator('#reason').selectOption({label:'Erstgespräch'});
      await page.locator('[data-slot]').last().click();
      await expect(page.locator('#selection')).toContainText('Erstgespräch · Donnerstag · 16.30 Uhr');
      await expect(page.locator('form')).toHaveCount(0);
    }else{
      const buttons = await page.locator('[data-option]').all();
      expect(buttons.length).toBeGreaterThan(1);
      for(const button of buttons){
        await button.press('Enter');
        const value=(await button.getAttribute('data-option'))!;
        await expect(button).toHaveAttribute('aria-pressed','true');
        await expect(page.locator('[data-scene]')).toHaveAttribute('data-scene',value);
        const shown=page.locator('[data-panel]:visible');
        await expect(shown).toHaveCount(value==='alle'?3:1);
        if(value!=='alle') await expect(shown).toHaveAttribute('data-panel',value);
        if(design.id==='pigment')await expect(page.locator('.room')).toHaveCSS('background-color',({
          flieder:'rgb(185, 162, 234)',aprikose:'rgb(255, 173, 128)',minze:'rgb(152, 212, 174)',sonne:'rgb(255, 216, 66)'
        } as Record<string,string>)[value]);
      }
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),design.id).toBeLessThanOrEqual(1);
  }
  expect(errors).toEqual([]);
});
