import assert from 'node:assert/strict';
import path from 'node:path';
import { designs, withStaticBuild } from './static-browser.mjs';

await withStaticBuild(async (browser,base)=>{
  const failures=[];
  for(const width of [1440,820,390,320]){
    const page=await browser.newPage({viewport:{width,height:width<600?844:940},reducedMotion:'reduce'});
    page.setDefaultTimeout(5000);
    page.on('pageerror',error=>failures.push([page.url(),error.message]));
    page.on('response',res=>{if(res.status()>=400) failures.push([res.url(),res.status()]);});
    const checkWidth=async()=>{
      const issues=await page.evaluate(()=>[...document.querySelectorAll('body *')].filter(el=>{
        const {left,right,width}=el.getBoundingClientRect();
        return width && (left < -2 || right > innerWidth+2) && !el.closest('svg,.ribbon,.landscape,.hero .target,.mascot');
      }).map(el=>el.tagName+'.'+el.className));
      if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))failures.push([page.url(),width,'overflow',issues]);
    };
    await page.goto(base+'/designs/');
    await page.locator('[data-design-filters]').waitFor();
    assert.equal(await page.locator('[data-design-card]:visible').count(),11);
    await page.getByRole('button',{name:'Kreativ',exact:true}).click();
    assert.equal(await page.locator('[data-design-card]:visible').count(),designs.filter(d=>d.tags.includes('Kreativ')).length);
    await page.locator('[data-design-id=pigment]').click();
    await page.waitForURL(base+'/designs/pigment/');
    await page.locator('[data-back]').click();
    await page.locator('[data-design-filters]').waitFor();
    assert.match(page.url(),/stil=Kreativ#beispiel-pigment/);
    await page.goto(base+'/branchen/kaeltetechnik/');
    await page.locator('[data-design-id=luftlinie]').click();
    await page.waitForURL(base+'/designs/luftlinie/');
    await page.locator('.studio-bar [data-request]').click();
    await page.locator('textarea').waitFor();
    assert.match(await page.locator('textarea').inputValue(),/Klima- und Kältefachbetrieb.*Luftlinie/);
    assert.equal(await page.locator('#package-select').inputValue(),'');
    await checkWidth();
    for(const d of designs){
      await page.goto(base+'/designs/'+d.id+'/');
      await page.locator('h1').waitFor();
      await page.evaluate(async()=>{
        await document.fonts.ready;
        await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode()}));
      });
      await checkWidth();
      if(process.env.DESIGN_SHOTS && (width===390||width===1440)) {
        await page.screenshot({path:path.join(process.env.DESIGN_SHOTS,d.id+'-'+width+'.png'),fullPage:true});
      }
      if(width<=600)await page.locator('.toggle').click();
      await page.locator('nav a[href="#erlebnis"]').click();
      await page.waitForURL('**/#erlebnis');
      for(const option of await page.locator('[data-option]').all()){
        await option.click();
        assert.equal(await option.getAttribute('aria-pressed'),'true');
        await checkWidth();
      }
    }
    await page.close();
    console.log('Checked gallery, inquiry and '+designs.length+' pages at '+width+'px');
  }
  assert.deepEqual(failures,[]);
});
