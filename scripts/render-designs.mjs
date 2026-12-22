import { designs, withStaticBuild } from './static-browser.mjs';
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const output = new URL('../public/designs-media/',import.meta.url);
await mkdir(output,{recursive:true});
await withStaticBuild(async(browser,base)=>{
  const page = await browser.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce'});
  page.setDefaultTimeout(5000);
  for(const {id} of designs){
    await page.goto(base+'/designs/'+id+'/');
    await page.locator('[data-demo="'+id+'"]').waitFor();
    await page.addStyleTag({content:'.studio-bar{display:none!important}'});
    await page.evaluate(()=>document.fonts.ready);
    const shot=await page.screenshot();
    await sharp(shot).resize(960).webp({quality:86}).toFile(fileURLToPath(new URL(id+'.webp',output)));
    console.log('Vorschau:',id);
  }
});
