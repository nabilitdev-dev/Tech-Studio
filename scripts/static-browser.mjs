import { chromium } from '@playwright/test';
import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/client/',import.meta.url));
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.xml':'application/xml'};
export const designs = JSON.parse(await readFile(new URL('../src/lib/designs.json',import.meta.url),'utf8'));

// Serve exactly the static artifact mounted at the requested Pages subdirectory.
export async function withStaticBuild(run) {
  const base = (process.env.DESIGN_BASE || '').replace(/\/$/,'');
  const server = createServer(async (req,res)=>{
    try {
      const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
      if (!pathname.startsWith(base+'/')) throw Error('Wrong base');
      let file = path.resolve(root,'.'+pathname.slice(base.length));
      if(file !== path.resolve(root) && !file.startsWith(path.resolve(root)+path.sep)) throw Error('Invalid path');
      if((await stat(file)).isDirectory()) file=path.join(file,'index.html');
      res.setHeader('Content-Type',types[path.extname(file)]??'application/octet-stream');
      res.end(await readFile(file));
    } catch {res.writeHead(404);res.end('Not found');}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try {
    const executablePath=process.env.PLAYWRIGHT_EXECUTABLE_PATH;
    const channel=!executablePath && existsSync('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe') ? 'msedge' : undefined;
    browser=await chromium.launch({executablePath,channel});
    await run(browser, 'http://127.0.0.1:'+server.address().port+base);
  } finally {
    await browser?.close();
    await new Promise(resolve=>server.close(resolve));
  }
}
