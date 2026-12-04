// JATIN OS folder drawer: what a browse costs. Dev-only (Playwright from this folder).
//
//   node tests/browsers/osperf.mjs [w h] [label] [cpuSlowdown]
//
// Real GPU (Metal), 2x pixels; cpuSlowdown (e.g. 4) throttles the main thread like a weaker laptop.
//
// Walks to the folder stage, then browses (keys, wheel, pointing) for a few
// seconds under a Chrome trace, and prints the frame times and where the main
// thread and the raster threads spent them. Run it before and after any change
// to the drawer.
import { serve as serveSite } from '../serve.mjs';
import { chromium } from 'playwright';

const [W = 1440, H = 900, label = '', slow = '1'] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const srv = await serveSite('127.0.0.1');
const url = `http://127.0.0.1:${srv.address().port}/`;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--use-angle=metal', '--enable-gpu'] });
const page = await b.newPage({ viewport: { width: +W, height: +H }, deviceScaleFactor: 2 });
page.on('pageerror', (e) => console.log('PAGE ERROR', e.message));
await page.goto(url);
for (let i = 0; i < 60; i++) {
  if (await page.evaluate(() => document.body.classList.contains('menu'))) break;
  await page.keyboard.press('x'); await sleep(400);
}
await page.evaluate(() => document.getElementById('m-projects').click());
await sleep(3000);
for (let i = 0; i < 6 && !(await page.evaluate(() => MonitorFX.isOpen())); i++) { await page.keyboard.press('Enter'); await sleep(700); }
await page.waitForSelector('.pcOS.full', { timeout: 15000 });
await sleep(2500);

// idle: frames per second with nothing happening (anything running under the OS shows here)
const idle = await page.evaluate(() => new Promise((r) => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else r(n / 2); }; requestAnimationFrame(f); }));

const cdp = await page.context().newCDPSession(page);
if (+slow > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: +slow });
const events = [];
cdp.on('Tracing.dataCollected', (d) => events.push(...d.value));
await cdp.send('Tracing.start', { categories: 'devtools.timeline,disabled-by-default-devtools.timeline,blink,cc,gpu,v8', transferMode: 'ReportEvents' });
await page.evaluate(() => { window.__ft = []; let l = performance.now(); const f = (t) => { window.__ft.push(t - l); l = t; if (window.__ft.length < 2000) requestAnimationFrame(f); }; requestAnimationFrame(f); });
const t0 = Date.now();
for (let k = 0; k < 4; k++) { await page.keyboard.press('ArrowRight'); await sleep(450); }
for (let k = 0; k < 4; k++) { await page.keyboard.press('ArrowLeft'); await sleep(200); }
for (let k = 0; k < 6; k++) { await page.mouse.wheel(0, 120); await sleep(480); }
const tabs = await page.$$('.osCard .fTab');
for (const t of tabs.concat(tabs)) { const bb = await t.boundingBox(); if (bb) await page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2, { steps: 8 }); await sleep(300); }
const secs = (Date.now() - t0) / 1000;
const ft = await page.evaluate(() => window.__ft.slice(1));
await new Promise((r) => { cdp.once('Tracing.tracingComplete', r); cdp.send('Tracing.end'); });

ft.sort((a, b) => a - b);
const q = (p) => ft[Math.min(ft.length - 1, Math.floor(ft.length * p))].toFixed(1);
console.log(`${label} ${W}×${H} cpu÷${slow} idle ${idle.toFixed(0)}fps · browse ${(ft.length / secs).toFixed(0)}fps · median ${q(.5)}ms p95 ${q(.95)}ms max ${q(.999)}ms · >33ms ${(100 * ft.filter((x) => x > 33).length / ft.length).toFixed(0)}%`);
const sum = {};
for (const e of events) if (e.ph === 'X' && e.dur) { const k = e.name; (sum[k] = sum[k] || { ms: 0, n: 0 }).ms += e.dur / 1000; sum[k].n++; }
const want = ['Paint', 'RasterTask', 'Layout', 'UpdateLayoutTree', 'PrePaint', 'Layerize', 'CompositeLayers', 'FunctionCall', 'TimerFire', 'FireAnimationFrame', 'ImageDecodeTask', 'Decode Image', 'GPUTask', 'ProxyMain::BeginMainFrame', 'LayerTreeHostImpl::PrepareToDraw', 'DisplayScheduler::DrawAndSwap'];
for (const k of want) if (sum[k]) console.log(`  ${k.padEnd(34)} ${(sum[k].ms / secs).toFixed(1).padStart(7)} ms/s  (${sum[k].n})`);
// the busiest JS functions on the main thread
const fns = {};
for (const e of events) if (e.ph === 'X' && e.dur && e.name === 'FunctionCall' && e.args && e.args.data) { const d = e.args.data; const k = (d.functionName || '?') + ':' + d.lineNumber; fns[k] = (fns[k] || 0) + e.dur / 1000; }
Object.entries(fns).sort((a, b) => b[1] - a[1]).slice(0, 8).forEach(([k, v]) => console.log(`    js ${k.padEnd(30)} ${(v / secs).toFixed(1)} ms/s`));
console.log('  layers in OS:', await page.evaluate(() => document.querySelectorAll('.pcOS *').length), 'elements');
await b.close(); srv.close();
