// Dev-only: renders the site intro video from the REAL site. Never ships.
// It serves website/site with small export hooks patched into the page (so the site's own 3D models, intro and chain
// can be drawn with our camera) plus intro-video.js, then walks window.VFRAME(t).
//   node personal-brand/kit/studio/video/render-video.mjs stills <outDir> 2.2 5.2 ...
//   node personal-brand/kit/studio/video/render-video.mjs video <out.mp4> [t0] [t1]
//   node personal-brand/kit/studio/video/render-video.mjs probe <out.json> [t0] [t1]   (then: node flow-audit.mjs out.json graph.svg; see MOTION.md)
// Other pieces: VENGINE=reel-identity.js (an engine file next to this one), VASSETS=<dir> (served at /__reel/),
// VNOCARD=1 (skip the SKILLS card photo pass). /__kit/ serves personal-brand/kit (fonts).
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
const HERE = import.meta.dirname, ROOT = path.resolve(HERE, '../../../..'), SITE = path.join(ROOT, 'website/site');
const require = createRequire(path.join(ROOT, 'website/tests/browsers/package.json'));
const { chromium } = require('playwright');

function patched() {
  let h = fs.readFileSync(path.join(SITE, 'index.html'), 'utf8');
  const ins = (start, code) => {
    const i = h.indexOf(start); if (i < 0) throw new Error('no ' + start);
    const m = /\n  return ?\{/.exec(h.slice(i)); if (!m) throw new Error('no return after ' + start);
    const j = i + m.index + 1; h = h.slice(0, j) + '  window.__V=window.__V||{};' + code + '\n' + h.slice(j);
  };
  // round 7: the models take a full rotation matrix (uM: view -> object), so the video can tumble them freely in 3D
  // with the light staying put. Each swap is the model's own yaw/pitch/roll lines, replaced inside its shader only.
  const rep = (start, from, to) => { const i = h.indexOf(start); if (i < 0) throw new Error('no ' + start); const j = h.indexOf(from, i); if (j < 0 || j - i > 200000) throw new Error('no "' + from.slice(0, 40) + '" in ' + start); h = h.slice(0, j) + to + h.slice(j + from.length); };
  const MON = 'const MonitorFX=(()=>{', CAM = 'const CamFX=(()=>{', PH = 'const PhoneFX=(()=>{';
  rep(MON, 'uniform float uYaw,uPitch,uLift,uDpr,uS;', 'uniform float uYaw,uPitch,uLift,uDpr,uS;uniform mat3 uM;');
  rep(MON, 'ro.yz=rot(-uPitch)*ro.yz;rd.yz=rot(-uPitch)*rd.yz;\n  ro.xz=rot(-uYaw)*ro.xz;rd.xz=rot(-uYaw)*rd.xz;', 'ro=uM*ro;rd=uM*rd;');
  rep(MON, 'L.yz=rot(-uPitch)*L.yz;L.xz=rot(-uYaw)*L.xz;', 'L=uM*L;');
  rep(MON, 'float tg=(-.68-ro.y)/rd.y;', 'float tg=-1.;');                      // no desk under it out here: the contact shadow goes
  rep(CAM, 'uniform float uS,uYaw,uRoll,uPitch,uDpr;', 'uniform float uS,uYaw,uRoll,uPitch,uDpr;uniform mat3 uM;');
  rep(CAM, 'vec3 toW(vec3 v){v.zx=r2(v.zx,uYaw);v.xy=r2(v.xy,uRoll);v.yz=r2(v.yz,uPitch);return v;}', 'vec3 toW(vec3 v){return v*uM;}');
  rep(CAM, 'vec3 toO(vec3 v){v.yz=r2(v.yz,-uPitch);v.xy=r2(v.xy,-uRoll);v.zx=r2(v.zx,-uYaw);return v;}', 'vec3 toO(vec3 v){return uM*v;}');
  rep(PH, 'uniform float uS,uYaw,uPitch,uRoll,uLift,uOpen,uDpr,uLit;', 'uniform float uS,uYaw,uPitch,uRoll,uLift,uOpen,uDpr,uLit;uniform mat3 uM;');
  rep(PH, 'vec3 toW(vec3 v){v.xy=r2(v.xy,uRoll);v.yz=r2(v.yz,uPitch);v.zx=r2(v.zx,uYaw);return v;}', 'vec3 toW(vec3 v){return v*uM;}');
  rep(PH, 'ro.zx=r2(ro.zx,-uYaw);rd.zx=r2(rd.zx,-uYaw);\n  ro.yz=r2(ro.yz,-uPitch);rd.yz=r2(rd.yz,-uPitch);\n  ro.xy=r2(ro.xy,-uRoll);rd.xy=r2(rd.xy,-uRoll);', 'ro=uM*ro;rd=uM*rd;');
  rep(PH, 'L.zx=r2(L.zx,-uYaw);L.yz=r2(L.yz,-uPitch);L.xy=r2(L.xy,-uRoll);', 'L=uM*L;');
  const uM = `gl.uniformMatrix3fv(gl.getUniformLocation(gl.getParameter(gl.CURRENT_PROGRAM),'uM'),false,q.M);`;
  ins(MON, `__V.mon={init,upload,screen(k,f,b){drawScreen(k,f,b);pushScreen();},draw(q){gl.useProgram(prog);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(U.uRes,cv.width,cv.height);gl.uniform1f(U.uLift,0);gl.uniform1f(U.uDpr,1);gl.uniform1i(U.uTex,0);gl.uniform1i(U.uStk,1);gl.uniform2f(U.uCtr,q.cx,q.cy);gl.uniform1f(U.uS,q.S);gl.uniform3f(U.uRo,0,0,4.3);gl.uniform3f(U.uTa,0,0,0);${uM}gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,stk);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.drawArrays(gl.TRIANGLES,0,3);}};`);
  ins(CAM, `__V.cam={init,draw(q){gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(U.uCtr,q.cx,q.cy);gl.uniform1f(U.uS,q.S);gl.uniform1f(U.uDpr,1);${uM}gl.drawArrays(gl.TRIANGLES,0,3);}};`);
  ins(PH, `__V.ph={init,draw(q){gl.viewport(0,0,cv.width,cv.height);gl.useProgram(prog);gl.uniform2f(U.uRes,cv.width,cv.height);gl.uniform2f(U.uCtr,q.cx,q.cy);gl.uniform1f(U.uS,q.S);gl.uniform1f(U.uLift,0);gl.uniform1f(U.uOpen,q.open);gl.uniform1f(U.uDpr,1);gl.uniform1f(U.uLit,1);gl.uniform3f(U.uAcc,...ACID);${uM}gl.uniform1i(U.uScr,0);gl.uniform1i(U.uKey,1);gl.uniform1i(U.uOut,2);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,outTex);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,keyTex);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,scr);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);}};`);
  ins('const IntroFX=(()=>{', `__V.intro={render,get cv(){return cv},set ffl(v){ffl=v}};`);
  return h + '\n<script src="/__video/motion-lib.js"></script>\n<script src="/__video/' + (process.env.VENGINE || 'intro-video.js') + '"></script>\n';
}
const CARD = fs.mkdtempSync(path.join(os.tmpdir(), 'jatin-card-')), FACE = [['front', 0], ['back', 180]];
const KIT = path.resolve(HERE, '../..'), ASSETS = process.env.VASSETS ? path.resolve(process.env.VASSETS) : null;
const TYPES = { '.ttf': 'font/ttf', '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.js': 'text/javascript', '.mp4': 'video/mp4' };
const srv = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  if (u === '/plain') { res.writeHead(200, { 'Content-Type': TYPES['.html'] }); return res.end(fs.readFileSync(path.join(SITE, 'index.html'))); }
  if (u.startsWith('/__card/')) { const f = path.join(CARD, u.slice(8)); if (!fs.existsSync(f)) return res.writeHead(404).end(); res.writeHead(200, { 'Content-Type': f.endsWith('.json') ? 'application/json' : 'image/png' }); return fs.createReadStream(f).pipe(res); }
  if (u === '/' || u === '/index.html') { res.writeHead(200, { 'Content-Type': TYPES['.html'] }); return res.end(patched()); }
  const f = u.startsWith('/__video/') ? path.join(HERE, u.slice(9)) : u.startsWith('/__kit/') ? path.join(KIT, u.slice(7)) : u.startsWith('/__reel/') && ASSETS ? path.join(ASSETS, u.slice(8)) : path.join(SITE, u);
  if (!(f.startsWith(SITE) || f.startsWith(HERE) || f.startsWith(KIT) || (ASSETS && f.startsWith(ASSETS))) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return res.writeHead(404).end();
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
}).listen(0, '127.0.0.1');
await new Promise(r => srv.on('listening', r));

const [mode, out, ...rest] = process.argv.slice(2);
const browser = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-webgpu'] });
// Pre-pass: the SKILLS card is a real CSS 3D object on the site, so it is photographed there, alone on transparency:
// its front and its back, flat to the lens. The video builds its own slab from the two faces (round 7).
if (!process.env.VNOCARD) { const cp = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await cp.goto(`http://127.0.0.1:${srv.address().port}/plain`); await cp.waitForTimeout(1500); await cp.keyboard.press('Space');
  await cp.waitForFunction(() => document.body.classList.contains('menu'), null, { timeout: 40000 }); await cp.waitForTimeout(2600);
  await cp.keyboard.press('ArrowDown'); await cp.waitForTimeout(250); await cp.keyboard.press('ArrowDown'); await cp.waitForTimeout(250); await cp.keyboard.press('Enter'); await cp.waitForTimeout(5000);
  const b = await cp.locator('.skSlot').boundingBox(), m = .5, clip = { x: Math.max(0, b.x - b.width * m), y: Math.max(0, b.y - b.height * .3), width: b.width * (1 + 2 * m), height: Math.min(900, b.height * 1.6) };
  clip.width = Math.min(clip.width, 1440 - clip.x); clip.height = Math.min(clip.height, 900 - clip.y);
  await cp.addStyleTag({ content: 'html,body{background:transparent!important}body *{visibility:hidden!important}.skSlot,.skSlot *{visibility:visible!important}.skDrop{display:none!important}#cuCv{display:none!important}' });
  const st = await cp.addStyleTag({ content: '/* pose */' });
  for (const [name, deg] of FACE) {
    await st.evaluate((el, p) => { el.textContent = `.skCard{transform:rotateY(${p}deg)!important;transition:none!important;animation:none!important}`; }, deg);
    await cp.waitForTimeout(260); await cp.screenshot({ path: path.join(CARD, name + '.png'), clip, omitBackground: true });
  }
  fs.writeFileSync(path.join(CARD, 'meta.json'), JSON.stringify({ cx: (b.x + b.width / 2 - clip.x) * 2, cy: (b.y + b.height / 2 - clip.y) * 2, cw: b.width * 2, ch: b.height * 2 })); await cp.close(); console.log('card faces in', CARD); }
const page = await browser.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 });
page.on('console', m => { if (m.type() === 'error' || m.text().startsWith('[V]')) console.log(m.text()); });
page.on('pageerror', e => console.log('pageerror', e.message));
await page.goto(`http://127.0.0.1:${srv.address().port}/?frame=0`);
await page.waitForFunction(() => window.VREADY || window.VERR, null, { timeout: 120000 });
const err = await page.evaluate(() => window.VERR); if (err) { console.log('ERR', err); await browser.close(); srv.close(); process.exit(1); }
const grab = async (t, file, q) => { const d = await page.evaluate(([t, q]) => window.VFRAME(t).toDataURL('image/jpeg', q), [t, q]); fs.writeFileSync(file, Buffer.from(d.split(',')[1], 'base64')); };
if (mode === 'probe') { const [t0, t1] = rest.map(Number); fs.writeFileSync(out, JSON.stringify(await page.evaluate(([a, b]) => window.VPROBE(isNaN(a) ? undefined : a, isNaN(b) ? undefined : b), [t0, t1]))); console.log('probe ->', out); }
else if (mode === 'eval') { console.log(JSON.stringify(await page.evaluate(rest[0]), null, 1)); }
else if (mode === 'paths') { console.log(JSON.stringify(await page.evaluate(() => window.VPATH()))); }
else if (mode === 'sheet') { const [t0, t1, n, cols] = rest.map(Number); const d = await page.evaluate(([t0, t1, n, cols]) => window.VSHEET(t0, t1, n, cols).toDataURL('image/jpeg', .88), [t0, t1, n, cols || 8]); fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); }
else if (mode === 'debug') { const d = await page.evaluate(() => window.VDEBUG().toDataURL('image/jpeg', .9)); fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); }
else if (mode === 'stills') {
  fs.mkdirSync(out, { recursive: true });
  if (process.env.VCOVER) await page.evaluate(() => { window.VCOVER = 1; });   // cover: the CLICK!! frame without its lettering
  for (const t of rest) { await grab(+t, path.join(out, `t${(+t).toFixed(2)}.jpg`), .92); console.log('still', t); }
} else {
  const info = await page.evaluate(() => ({ dur: window.VDUR, fps: window.VFPS })), t0 = +(rest[0] ?? 0), t1 = +(rest[1] ?? info.dur);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jatin-video-')); let n = 0;
  for (let f = Math.round(t0 * info.fps); f < Math.round(t1 * info.fps); f++) await grab(f / info.fps, path.join(dir, String(n++).padStart(5, '0') + '.jpg'), .94);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(info.fps), '-i', path.join(dir, '%05d.jpg'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'slow', '-movflags', '+faststart', out]);
  console.log(n, 'frames ->', out);
}
await browser.close(); srv.close();
