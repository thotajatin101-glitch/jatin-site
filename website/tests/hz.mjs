// High-refresh test (2026-12-16, his friend's ASUS gaming laptop with a fast OLED ran the site worse than a Mac).
// A 144–240Hz screen calls every frame loop 2–4× as often as a 60Hz one; any canvas that redraws on every
// call does 2–4× the work, on Windows usually on the integrated GPU (Chrome there ignores powerPreference).
//
//   node tests/hz.mjs [label]
//
// Runs Chrome with the frame-rate limit off (vsync off: frames come as fast as the machine can make them,
// which is what a very fast screen asks for), at 1440×900 with 1.5× scaling (a Windows laptop at 150%),
// walks menu → each section, and prints per screen: how many frames the page got, and how many times per
// second each canvas actually redrew (WebGL draws and 2D clears). Heavy canvases must stay at or under
// their cap however fast the screen is.
import { serve } from './serve.mjs';
import { chromium } from './browsers/node_modules/playwright/index.mjs';

const label = process.argv[2] || '';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const srv = await serve('127.0.0.1');
const url = `http://127.0.0.1:${srv.address().port}/`;
const b = await chromium.launch({ headless: false, args: ['--use-angle=metal', '--ignore-gpu-blocklist', '--disable-frame-rate-limit', '--disable-gpu-vsync'] });
const page = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 });
page.on('pageerror', (e) => console.log('PAGE ERROR', e.message));
await page.addInitScript(() => {
  const C = (window.__cv = {});
  const key = (c) => { if (!c) return 'off'; if (!c.__k) c.__k = (c.id || String(c.className).split(' ')[0] || c.tagName) + '#' + (window.__n = (window.__n || 0) + 1); return c.__k; };
  const bump = (c) => { const k = key(c); C[k] = (C[k] || 0) + 1; };
  for (const P of [window.WebGLRenderingContext && WebGLRenderingContext.prototype, window.WebGL2RenderingContext && WebGL2RenderingContext.prototype].filter(Boolean)) {
    const o = P.drawArrays; P.drawArrays = function (...a) { if (!this.__f) { this.__f = 1; queueMicrotask(() => { this.__f = 0; }); bump(this.canvas); } return o.apply(this, a); };
  }
  const P2 = CanvasRenderingContext2D.prototype, oc = P2.clearRect;
  P2.clearRect = function (x, y, w, h) { const m = this.getTransform(); if (this.canvas && w * m.a >= this.canvas.width * .9 && h * m.d >= this.canvas.height * .9 && this.canvas.width * this.canvas.height > 200000) { if (!this.__f) { this.__f = 1; queueMicrotask(() => { this.__f = 0; }); bump(this.canvas); } } return oc.call(this, x, y, w, h); };
  window.__raf = 0; const L = () => { window.__raf++; requestAnimationFrame(L); }; requestAnimationFrame(L);
});
const window_ = async (name, ms) => {
  await page.evaluate(() => { for (const k in window.__cv) window.__cv[k] = 0; window.__raf = 0; });
  await sleep(ms);
  const r = await page.evaluate(() => ({ cv: window.__cv, raf: window.__raf }));
  const s = ms / 1000, busy = Object.entries(r.cv).map(([k, v]) => [k, v / s]).filter(([, v]) => v >= 1).sort((a, b) => b[1] - a[1]);
  console.log(`${name.padEnd(16)} page ${Math.round(r.raf / s)} fps · ` + busy.map(([k, v]) => `${k.replace(/#\d+$/, '')} ${Math.round(v)}/s`).join(' · '));
};
await page.goto(url);
await sleep(1200);
await window_('intro float', 1500);
for (let i = 0; i < 60; i++) { if (await page.evaluate(() => document.body.classList.contains('menu'))) break; await page.keyboard.press('x'); await sleep(300); }
await sleep(2500);
await window_('menu idle', 2000);
for (const id of ['about', 'projects', 'skills', 'contact']) {
  await page.evaluate((id) => document.getElementById('m-' + id).click(), id);
  await sleep(500); await window_(id + ' entrance', 1500);
  await sleep(2500); await window_(id + ' idle', 2000);
  if (id === 'projects') { await page.mouse.move(900, 450, { steps: 20 }); await window_('projects pointer', 1000); }
  await page.keyboard.press('Escape'); await sleep(1500);
}
console.log(label, 'gpu:', await page.evaluate(() => { const c = document.createElement('canvas').getContext('webgl'), e = c && c.getExtension('WEBGL_debug_renderer_info'); return e ? c.getParameter(e.UNMASKED_RENDERER_WEBGL) : '?'; }));
await b.close(); srv.close();
