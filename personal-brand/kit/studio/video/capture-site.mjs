// Dev-only: photographs the live site's screens (menu + each section) at phone size, for reels. Never ships.
//   node personal-brand/kit/studio/video/capture-site.mjs <outDir>
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const ROOT = path.resolve(import.meta.dirname, '../../../..'), SITE = path.join(ROOT, 'website/site');
const { chromium } = createRequire(path.join(ROOT, 'website/tests/browsers/package.json'))('playwright');
const TYPES = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.js': 'text/javascript', '.mp4': 'video/mp4' };
const srv = http.createServer((req, res) => { const f = path.join(SITE, decodeURIComponent(req.url.split('?')[0]) === '/' ? 'index.html' : decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(SITE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return res.writeHead(404).end();
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res); }).listen(0, '127.0.0.1');
await new Promise(r => srv.on('listening', r));
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const open = async () => { const p = await b.newPage({ viewport: { width: 430, height: 932 }, deviceScaleFactor: 2 });
  await p.goto(`http://127.0.0.1:${srv.address().port}/`); await p.waitForTimeout(1500); await p.keyboard.press('Space');
  await p.waitForFunction(() => document.body.classList.contains('menu'), null, { timeout: 40000 }); await p.waitForTimeout(3200); return p; };
{ const p = await open(); await p.screenshot({ path: path.join(out, 'menu.jpg'), quality: 90 }); await p.close(); console.log('menu'); }
for (const [i, name, wait] of [[0, 'about', 4200], [1, 'projects', 4500], [2, 'skills', 5000], [3, 'contact', 6000]]) {
  const p = await open();   // a fresh load per section: the menu keeps its selection after a section closes
  for (let k = 0; k < i; k++) { await p.keyboard.press('ArrowDown'); await p.waitForTimeout(300); }
  await p.keyboard.press('Enter'); await p.waitForTimeout(wait);
  await p.screenshot({ path: path.join(out, name + '.jpg'), quality: 90 }); await p.close(); console.log(name);
}
await b.close(); srv.close();
