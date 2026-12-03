// JATIN OS folder stage: stills and a frame strip of the browse, for the
// concept log. Dev-only (Playwright from this folder).
//
//   node tests/browsers/osstage.mjs <outDir> [w h] [touch]
//
// Walks intro → PROJECTS → the computer → the OS, then shoots: the stage at
// rest, a hover / arrow browse filmed every 16ms, and the open dive.
import fs from 'node:fs';
import path from 'node:path';
import { serve as serveSite } from '../serve.mjs';
import { chromium } from 'playwright';

const [out = 'out', W = 1440, H = 900, touch] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const srv = await serveSite('127.0.0.1');
const url = `http://127.0.0.1:${srv.address().port}/`;
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await b.newPage({ viewport: { width: +W, height: +H }, deviceScaleFactor: 1, hasTouch: !!touch, isMobile: !!touch });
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
await sleep(900);
const shot = (n) => page.screenshot({ path: path.join(out, n + '.jpg'), quality: 82, timeout: 90000 });
await shot('1-stage');
// film a move: trigger it, freeze every running CSS animation / transition, then
// scrub them by time and take a frame per step (live screenshots take ~2s under software GL)
const film = async (name, act, ms = 600, step = 40) => {
  const d = path.join(out, name); fs.mkdirSync(d, { recursive: true });
  await act();
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => { window.__A = document.getAnimations().filter((a) => a.playState === 'running' && a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('.osStage')); window.__A.forEach((a) => { a.pause(); a.currentTime = 0; }); r(); })));
  let k = 0;
  for (let t = 0; t <= ms; t += step) {
    await page.evaluate((t) => window.__A.forEach((a) => { a.currentTime = t; }), t);
    await page.screenshot({ path: path.join(d, String(k++).padStart(3, '0') + '.jpg'), quality: 70, timeout: 90000 });
  }
  await page.evaluate(() => window.__A.forEach((a) => a.play()));
  await sleep(ms);
  console.log(name, k, 'frames');
};
const tab = await page.$('.osCard:nth-child(2) .fTab');
if (tab && !touch) {
  const bb = await tab.boundingBox();
  await film('2-hover', () => page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2));
  await shot('3-hovered');
  await page.mouse.move(5, 5);
}
await film('4-key-left', () => page.keyboard.press('ArrowLeft'));
await shot('5-after-left');
await film('6-key-right', () => page.keyboard.press('ArrowRight'));
await page.keyboard.press('Enter'); await sleep(250); await shot('7-opening'); await sleep(900);
await shot('8-inside');
await page.keyboard.press('Escape'); await sleep(600);
await shot('9-surfaced');
// the last folder: pulled, then opened (an empty one shows its [ EMPTY ] box)
await page.evaluate(() => { const n = document.querySelectorAll('.osCard').length; for (let i = 0; i < n; i++) if (document.querySelectorAll('.osCard')[n - 1].classList.contains('on')) break; else document.querySelector('.osStage>.osArrow.l').click(); });
await sleep(700); await shot('10-last-pulled');
await page.keyboard.press('Enter'); await sleep(1500); await shot('11-last-inside');
await b.close(); srv.close();
