// The identity reel ("the contact page on my website is a flip phone"), 1080x1920, 24fps. Dev-only, never ships.
// Injected into the real site by render-video.mjs (VENGINE=reel-identity.js VASSETS=<reel>/edit VNOCARD=1).
// His brief (2026-11-29): a motion-graphics edit, "monotone except when we use elements from the website like phone
// etc." So: paper / ink / greys everywhere, and the ONLY colour on screen is the site itself: the flip phone (its real
// shader), the pixel chain, the cursor, the build-log stills and the site's screens.
// Every shot cuts on his spoken word: times come from edit/timing.json (his cleaned voice, voice-v2).
// window.VFRAME(t) -> canvas for time t (seconds). Every frame is a pure function of t.
(async () => {
  try {
    let V = window.__V; const W = 1080, H = 1920, FPS = 24, M_ = window.MOTION;
    const PAPER = '#eeeeeb', INK = '#0c0c0c', GREY = '#8d8d89', LITE = '#d7d7d3', MID = '#b4b4b0';
    const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
    const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
    const sm = (a, b, v) => M_.smoother((v - a) / (b - a));
    const hash = (a, b = 0) => { let h = (a * 374761393 + b * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
    const wait = fn => new Promise(r => { const k = () => fn() ? r() : setTimeout(k, 40); k(); });
    const img = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
    await wait(() => (V = window.__V) && V.ph && typeof ChainFX !== 'undefined');
    document.getElementById('cuCv') && (document.getElementById('cuCv').style.display = 'none');

    // ---------------------------------------------------------------- fonts, words, pictures
    const ff = new FontFace('Sterion', 'url(/__kit/fonts/SterionItalic-R99PA.ttf)'); await ff.load(); document.fonts.add(ff);
    await new Promise(r => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600&family=VT323&display=swap'; l.onload = l.onerror = r; document.head.appendChild(l); });
    await Promise.all(['100px Sterion', '600 30px "IBM Plex Mono"', '40px VT323', '200px "Cyberway Riders"'].map(f => document.fonts.load(f).catch(() => 0)));
    const HEAD = s => `${s}px Sterion`, MONO = s => `600 ${s}px "IBM Plex Mono"`, PIX = s => `${s}px VT323`;
    const WORDS = (await (await fetch('/__reel/timing.json')).json()).map(w => ({ ...w, w: w.word.toLowerCase().replace(/^claude/, 'claude') }));
    const ROUNDS = await Promise.all(Array.from({ length: 27 }, (_, i) => img(`/__reel/assets/rounds/${String(i + 1).padStart(2, '0')}.jpg`)));
    const SITE = {}; for (const k of ['menu', 'about', 'projects', 'skills', 'contact']) SITE[k] = await img(`/__reel/assets/site/${k}.jpg`);

    // ---------------------------------------------------------------- the phone (the site's own shader, in colour)
    const T = 1400, PHS = .62, phT = mk(T, T); V.ph.init(phT); await new Promise(r => setTimeout(r, 400));
    const axA = ([x, y, z], t) => { const c = Math.cos(t), s = Math.sin(t), C = 1 - c; return [c + x * x * C, x * y * C - z * s, x * z * C + y * s, y * x * C + z * s, c + y * y * C, y * z * C - x * s, z * x * C - y * s, z * y * C + x * s, c + z * z * C]; };
    const mm = (a, b) => { const o = new Array(9); for (let i = 0; i < 3; i++)for (let j = 0; j < 3; j++)o[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]; return o; };
    const eul = (yaw, pitch, roll) => mm(axA([0, 0, 1], roll), mm(axA([1, 0, 0], pitch), axA([0, 1, 0], yaw)));
    // draw the phone centred at (x, y), `size` px across its tile, with a pose and how open the lid is
    function phone(c, x, y, size, yaw, pitch, roll, open) {
      V.ph.draw({ M: eul(yaw, pitch, roll), cx: T / 2, cy: T / 2, S: T * PHS, open });
      const z = size * 1.5; c.drawImage(phT, x - z / 2, y - z / 2, z, z);
    }

    // ---------------------------------------------------------------- the pixel chain (the site's own link)
    const PAL = ChainFX.palOf('#e8ff00');
    const link = (c, i, x, y, ang, cell) => ChainFX.drawLink(c, i & 1, x, y, ang, cell, PAL, 1);

    // ---------------------------------------------------------------- canvas + grain
    const cv = mk(W, H), c = cv.getContext('2d');
    const grain = mk(512, 512); { const g = grain.getContext('2d'), d = g.createImageData(512, 512); for (let i = 0; i < d.data.length; i += 4) { const v = hash(i, 9) * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }
    const grainPat = c.createPattern(grain, 'repeat');
    const bg = col => { c.fillStyle = col; c.fillRect(0, 0, W, H); };

    // words spoken in [a, b): flowed into a box, each one popping in on its own time (rise + fade, 0.11s)
    // beeped words are a censor bar the width of the word
    function lineType(t, a, b, { x = 84, y = 250, w = W - 168, size = 84, col = INK, lh = 1.08, hi = null, hiCol = INK } = {}) {
      const ws = WORDS.filter(q => q.t >= a - .001 && q.t < b); c.font = HEAD(size); c.textBaseline = 'alphabetic';
      let px = x, py = y; const sp = c.measureText(' ').width;
      for (const q of ws) {
        const txt = q.w, tw = q.beep ? c.measureText('a'.repeat(Math.max(3, txt.length))).width : c.measureText(txt).width;
        if (px + tw > x + w && px > x) { px = x; py += size * lh; }
        const k = sm(q.t - .02, q.t + .1, t);
        if (k > 0) {
          c.save(); c.globalAlpha = k; const dy = (1 - k) * size * .3;
          if (q.beep) { c.fillStyle = col; c.fillRect(px - 4, py - size * .78 + dy, tw + 8, size * .9); }
          else if (hi && hi.test(txt)) { c.fillStyle = hiCol; c.fillRect(px - 10, py - size * .82 + dy, tw + 20, size * 1.0); c.fillStyle = hiCol === INK ? PAPER : INK; c.fillText(txt, px, py + dy); }
          else { c.fillStyle = col; c.fillText(txt, px, py + dy); }
          c.restore();
        }
        px += tw + sp;
      }
      return py;
    }
    const label = (txt, x, y, { size = 30, col = INK, box = true, fill = null } = {}) => {
      c.font = MONO(size); const tw = c.measureText(txt).width, pad = size * .45;
      if (fill) { c.fillStyle = fill; c.fillRect(x, y - size - pad * .6, tw + pad * 2, size + pad * 1.6); }
      if (box) { c.strokeStyle = col; c.lineWidth = 3; c.strokeRect(x, y - size - pad * .6, tw + pad * 2, size + pad * 1.6); }
      c.fillStyle = col; c.fillText(txt, x + pad, y);
    };
    const rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
    const shake = (t, t0, amp, dur = .25) => { const u = (t - t0) / dur; if (u < 0 || u > 1) return [0, 0]; const e = (1 - u) ** 2 * amp; return [Math.sin(t * 97) * e, Math.cos(t * 71) * e]; };
    const pop = (t, t0, d = .14) => { const u = clamp((t - t0) / d); return u <= 0 ? 0 : 1 + .18 * Math.sin(u * Math.PI) * (1 - u) + 0 * u; };

    // a Win95-style window, monotone: grey body, ink title bar, white field
    function errWin(x, y, w, txt, k, title = 'ERROR') {
      if (k <= 0) return; const h = 150 + 40 * Math.ceil(txt.length / 22) - 40, s = .7 + .3 * M_.smoother(k);
      c.save(); c.translate(x + w / 2, y + h / 2); c.scale(s, s); c.translate(-w / 2, -h / 2); c.globalAlpha = clamp(k * 3);
      c.fillStyle = INK; c.fillRect(10, 10, w, h);
      c.fillStyle = '#c6c6c2'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(2, h - 2); c.lineTo(2, 2); c.lineTo(w - 2, 2); c.stroke();
      c.strokeStyle = '#555'; c.beginPath(); c.moveTo(w - 2, 2); c.lineTo(w - 2, h - 2); c.lineTo(2, h - 2); c.stroke();
      c.fillStyle = '#2a2a2a'; c.fillRect(6, 6, w - 12, 46); c.fillStyle = '#fff'; c.font = PIX(40); c.fillText(title, 18, 41);
      c.fillStyle = '#c6c6c2'; c.fillRect(w - 50, 12, 36, 34); c.fillStyle = INK; c.fillText('×', w - 42, 41);
      c.font = PIX(44); c.fillStyle = INK; const words = txt.split(' '); let line = '', ly = 104;
      for (const wd of words) { if (c.measureText(line + wd).width > w - 60) { c.fillText(line, 28, ly); line = ''; ly += 40; } line += wd + ' '; } c.fillText(line, 28, ly);
      c.restore();
    }
    // the site's cursor (its pixel hand), in colour: drawn flat from the site's own CursorFX pose
    const hand = (() => { CursorFX.pose('hand', 0, 0, 0); const s = document.getElementById('cuCv'); if (!s) return null; const f = mk(s.width, s.height); f.getContext('2d').drawImage(s, 0, 0); return f; })();
    const drawHand = (x, y, size, press = 0) => { if (!hand) return; const k = size / hand.height; c.save(); c.imageSmoothingEnabled = false; c.translate(x, y); c.scale(k * (1 - press * .08), k * (1 - press * .08)); c.drawImage(hand, -hand.width * .32, -hand.height * .08); c.restore(); };

    // a site screen as a phone-shaped card (colour), with an ink border
    function card(im, x, y, w, rot = 0, a = 1) {
      if (!im || a <= 0) return; const h = w * im.height / im.width; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot);
      c.fillStyle = INK; rr(-w / 2 + 12, -h / 2 + 14, w, h, 26); c.fill();
      c.save(); rr(-w / 2, -h / 2, w, h, 26); c.clip(); c.drawImage(im, -w / 2, -h / 2, w, h); c.restore();
      c.strokeStyle = INK; c.lineWidth = 6; rr(-w / 2, -h / 2, w, h, 26); c.stroke(); c.restore();
    }

    // grey line icons for "the stuff i consumed" (monotone on purpose: only the site is in colour)
    const ICONS = [
      (s) => { rr(-s, -s * .55, s * 2, s * 1.1, s * .5); c.stroke(); c.beginPath(); c.arc(s * .45, -s * .05, s * .14, 0, 7); c.arc(s * .7, s * .2, s * .14, 0, 7); c.fill(); c.fillRect(-s * .7, -s * .08, s * .5, s * .16); c.fillRect(-s * .53, -s * .25, s * .16, s * .5); },    // a pad
      (s) => { rr(-s, -s * .7, s * 2, s * 1.3, s * .12); c.stroke(); c.fillRect(-s * .5, s * .7, s, s * .12); },                                         // a screen
      (s) => { c.beginPath(); c.arc(0, 0, s, 0, 7); c.stroke(); c.beginPath(); c.arc(0, 0, s * .25, 0, 7); c.fill(); for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(Math.cos(i) * s * .62, Math.sin(i) * s * .62, s * .14, 0, 7); c.stroke(); } },   // a film reel
      (s) => { c.beginPath(); c.arc(0, 0, s, 0, 7); c.stroke(); c.beginPath(); c.arc(0, 0, s * .6, 0, 7); c.stroke(); c.beginPath(); c.arc(0, 0, s * .12, 0, 7); c.fill(); },   // a record
      (s) => { c.beginPath(); c.moveTo(0, -s * .8); c.lineTo(0, s * .8); c.stroke(); rr(-s, -s * .8, s * 2, s * 1.6, s * .08); c.stroke(); },          // a book
      (s) => { c.beginPath(); c.arc(0, s * .1, s * .8, Math.PI, 0); c.stroke(); rr(-s, 0, s * .4, s * .8, s * .1); c.fill(); rr(s * .6, 0, s * .4, s * .8, s * .1); c.fill(); },   // headphones
      (s) => { c.beginPath(); c.ellipse(0, -s * .1, s, s * .7, 0, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-s * .3, s * .5); c.lineTo(-s * .6, s); c.lineTo(s * .1, s * .58); c.stroke(); },   // a speech bubble
      (s) => { c.beginPath(); for (let i = 0; i < 10; i++) { const r = i & 1 ? s * .42 : s, a = -Math.PI / 2 + i * Math.PI / 5; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.stroke(); }   // a star
    ];

    // ---------------------------------------------------------------- the shots (start times = his words)
    const SH = await (await fetch('/__reel/shots.json')).json(), S = SH.shots, DUR = SH.dur;   // written by voice-cut.py
    const W_ = s => WORDS.find(q => q.w.replace(/[^a-z0-9']/g, '') === s && true);
    const wt = (s, after = 0) => { const q = WORDS.find(q => q.t >= after && q.w.replace(/[^a-z0-9']/g, '') === s); return q ? q.t : after; };
    const T27 = wt('27'), TROUNDS = wt('rounds'), TCODE = wt('code'), TDONE = wt('done', 8), TBUT = wt('but', 10), TPROB = wt('problem', 10), TANY = wt('anything', 12),
      TTEMP = wt('template', 18), TWHIP = wt('whipping', 19), TTHIS = wt('this', 23), TTHAT = wt('that', 23.9), TPER = wt('persona', 28), TCYB = wt('cyberpunk', 30), TNOTH = wt('nothing', 34),
      TPERS2 = wt('personal', wt('personal') + .05), TID = wt('identity', 37.6), TGO = wt('go', 40.5), TFK = WORDS.find(q => q.beep && q.t > 40)?.t ?? 42.15;
    const NOTES = ['poorly modeled', 'plain, no textures', "it's bland and flat", 'bulging out like a sore thumb', 'too tilted to the left', 'looks like an overlay', 'too shaky'];

    function frame(t) {
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.imageSmoothingEnabled = true; c.textAlign = 'left';
      const k = S.findLastIndex(s => t >= s), s0 = S[k], s1 = S[k + 1] ?? DUR, lt = t - s0;
      if (k === 0) {                                                     // S1: the hook, the phone rings
        bg(PAPER); lineType(t, s0, s1, { y: 300, size: 96 });
        const ring = Math.max(0, 1 - t / .9), rz = Math.sin(t * 2 * Math.PI * 4.5) * .07 * ring;
        const grow = M_.smoother(clamp((t - .1) / .9));
        phone(c, W / 2, 1180, lerp(720, 980, grow), -.55 + t * .22, -.18, .22 + rz, 0);
        if (ring > 0) { c.strokeStyle = INK; c.lineWidth = 5; for (let i = 0; i < 3; i++) { const r = 330 + i * 46 + (t * 300 % 46); c.globalAlpha = ring * (1 - i / 3); c.beginPath(); c.arc(W / 2, 1180, r, -2.5, -1.9); c.stroke(); c.beginPath(); c.arc(W / 2, 1180, r, -1.25, -.65); c.stroke(); } c.globalAlpha = 1; }
        label('CONTACT PAGE', 84, 1780, { size: 30 });
      } else if (k === 1) {                                              // S2: 27 rounds
        bg(PAPER); const n = Math.round(clamp((t - (s0 + .05)) / (TROUNDS + .25 - s0 - .05)) * 27);
        c.font = HEAD(330); c.fillStyle = INK; c.fillText(String(Math.max(1, n)).padStart(2, '0'), 70, 470);
        lineType(t, TROUNDS - .01, s1, { x: 600, y: 440, size: 96 });
        const cols = 5, r = 82, gx = (W - cols * 2 * r) / (cols + 1);
        for (let i = 0; i < 27; i++) {
          const cx = gx + r + (i % cols) * (2 * r + gx), cy = 700 + r + Math.floor(i / cols) * (2 * r + 30);
          c.save(); c.beginPath(); c.arc(cx, cy, r, 0, 7);
          if (i < n && ROUNDS[i]) { const p = clamp((t - (s0 + .05) - i * (TROUNDS + .25 - s0 - .05) / 27) / .08), s = .6 + .4 * M_.smoother(p); c.clip(); c.drawImage(ROUNDS[i], cx - r * s, cy - r * s, 2 * r * s, 2 * r * s); c.restore(); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke(); }
          else { c.strokeStyle = MID; c.lineWidth = 4; c.stroke(); c.restore(); }
        }
        label('ROUNDS', 84, 1840, { size: 30 });
      } else if (k === 2) {                                              // S3: not a single line of code
        bg(PAPER); lineType(t, s0, s1, { y: 300, size: 92 });
        const x = 120, y = 860, w = W - 240, h = 640;
        c.fillStyle = INK; c.fillRect(x + 16, y + 16, w, h); c.fillStyle = '#fff'; c.fillRect(x, y, w, h); c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(x, y, w, h);
        c.fillStyle = INK; c.fillRect(x, y, w, 64); c.fillStyle = '#fff'; c.font = MONO(28); c.fillText('contact.js', x + 24, y + 42); c.fillText('×', x + w - 46, y + 42);
        c.fillStyle = GREY; c.font = MONO(34); c.fillText('1', x + 30, y + 130);
        if (Math.floor(lt * 2.2) % 2 === 0) { c.fillStyle = INK; c.fillRect(x + 84, y + 98, 6, 42); }
        if (t >= TCODE) label('0 LINES WRITTEN', x, y + h + 120, { size: 32, fill: INK, col: PAPER, box: false });
      } else if (k === 3) {                                              // S4: claude wrote all of it
        bg(PAPER); lineType(t, s0, s1, { y: 300, size: 96 });
        const ask = 'make my contact page a flip phone', nC = Math.floor(clamp((t - (s0 + .1)) / .7) * ask.length);
        const x = 90, y = 640, w = W - 180;
        c.fillStyle = '#fff'; rr(x, y, w, 150, 36); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
        c.font = MONO(36); c.fillStyle = INK; c.fillText(ask.slice(0, nC), x + 40, y + 90); if (nC < ask.length || Math.floor(lt * 3) % 2) c.fillRect(x + 44 + c.measureText(ask.slice(0, nC)).width, y + 58, 4, 44);
        label('CLAUDE', x, y - 40, { size: 28 });
        const fl = clamp((t - (s0 + .9)) / .9);
        if (fl > 0) { c.save(); c.beginPath(); c.rect(x, y + 190, w, 1000); c.clip(); const off = (t - s0 - .9) * 1400;
          for (let i = 0; i < 60; i++) { const yy = y + 1200 - off * 1 + i * 34 * 1; if (yy < y + 190 || yy > y + 1190) continue; c.fillStyle = i % 5 === 0 ? INK : i % 3 ? GREY : MID; c.fillRect(x + (i % 4) * 40, yy, 160 + hash(i, 3) * (w - 320), 16); }
          c.restore(); }
      } else if (k === 4) {                                              // S5: the easy part's done, right?
        bg(PAPER); lineType(t, s0, s1, { y: 300, size: 96 });
        const p = M_.smoother(clamp((t - (s0 + .1)) / (TDONE - s0 - .1))), x = 120, y = 900, w = W - 240;
        c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(x, y, w, 80); c.fillStyle = INK; c.fillRect(x + 10, y + 10, (w - 20) * p, 60);
        c.font = MONO(40); c.fillText(Math.round(p * 100) + '%', x, y + 160);
        const d = pop(t, TDONE); if (d > 0) { c.save(); c.translate(W / 2, 1320); c.rotate(-.05); c.scale(d, d); c.font = HEAD(190); c.textAlign = 'center'; c.fillStyle = INK; c.fillText('done ✓', 0, 0); c.restore(); }
      } else if (k === 5) {                                              // S6: but that's actually the problem (black)
        bg(INK);
        c.globalAlpha = .18; for (let i = 0; i < 30; i++) { c.fillStyle = i % 3 ? GREY : '#fff'; c.fillRect(90 + (i % 4) * 40, 420 + i * 34, 160 + hash(i, 3) * 580, 16); } c.globalAlpha = 1;
        lineType(t, s0, TPROB, { y: 300, size: 84, col: PAPER });
        const d = pop(t, TPROB, .12); if (d > 0) { const [sx, sy] = shake(t, TPROB, 16); c.save(); c.translate(W / 2 + sx, 1150 + sy); c.scale(d, d); c.font = HEAD(150); c.textAlign = 'center'; c.fillStyle = PAPER; c.fillText('problem.', 0, 0); c.restore(); }
      } else if (k === 6) {                                              // S7: anything you ask for
        bg(PAPER); lineType(t, s0, s1, { y: 300, size: 96, hi: /^anything/ });
        const off = lt * 420;
        for (let i = 0; i < 9; i++) { const x = W + 60 + i * 330 - off - 600, y = 1180 + Math.sin(i * 1.7) * 40;
          if (x < -400 || x > W + 400) continue; c.save(); c.translate(x, y); c.rotate((hash(i, 4) - .5) * .18);
          c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; rr(-130, -170, 260, 340, 22); c.fill(); c.stroke();
          c.fillStyle = [LITE, MID, GREY][i % 3]; c.fillRect(-100, -140, 200, 120); c.fillStyle = MID; c.fillRect(-100, 0, 200, 18); c.fillRect(-100, 34, 140, 18); c.fillStyle = INK; rr(-100, 90, 110, 44, 22); c.fill(); c.restore(); }
      } else if (k === 7) {                                              // S8: a template (grey)
        bg('#dcdcd8'); lineType(t, s0, TTEMP - .06, { y: 300, size: 88 });
        const cols = 2, tw = 400, th = 300, gx = (W - cols * tw) / 3;
        for (let i = 0; i < 6; i++) { const p = M_.smoother(clamp((t - (s0 + .2 + i * .35)) / .25)); if (p <= 0) continue;
          const x = gx + (i % 2) * (tw + gx), y = 760 + Math.floor(i / 2) * (th + 36); c.save(); c.globalAlpha = p; c.translate(x + tw / 2, y + th / 2); c.scale(.85 + .15 * p, .85 + .15 * p); c.translate(-tw / 2, -th / 2);
          c.fillStyle = '#f4f4f2'; rr(0, 0, tw, th, 18); c.fill(); c.fillStyle = MID; c.fillRect(24, 22, tw - 48, 22); c.fillStyle = LITE; c.fillRect(24, 64, tw - 48, 110); c.fillStyle = MID; c.fillRect(24, 196, tw * .6, 14); c.fillRect(24, 222, tw * .45, 14); c.fillStyle = GREY; rr(24, 248, 120, 34, 17); c.fill(); c.restore(); }
        if (t >= TTEMP) { const d = pop(t, TTEMP, .12); c.save(); c.translate(W / 2, 1720); c.scale(d, d); c.textAlign = 'center'; c.font = HEAD(112); c.fillStyle = INK; c.fillText('a template.', 0, 0); c.restore(); }
      } else if (k === 8) {                                              // S9: every round, whipping claude, this and that (black)
        bg(INK); const [sx, sy] = shake(t, TWHIP, 22, .3); c.save(); c.translate(sx, sy);
        const closedA = t >= TTHIS ? 3 : 0, closedB = t >= TTHAT ? 4 : 0, idx = Math.min(26, Math.floor(clamp((t - s0) / (TTHAT + .3 - s0)) * 26));
        const R = ROUNDS[idx]; if (R) { c.save(); rr(140, 720, 800, 800, 30); c.clip(); c.drawImage(R, 140, 720, 800, 800); c.restore(); c.strokeStyle = PAPER; c.lineWidth = 6; rr(140, 720, 800, 800, 30); c.stroke(); }
        label(`ROUND ${String(idx + 1).padStart(2, '0')} / 27`, 140, 680, { size: 30, col: PAPER });
        NOTES.forEach((n, i) => { const t0 = s0 + .25 + i * .32, gone = (i < 3 && closedA) || (i >= 3 && closedB); if (gone) return;
          errWin(60 + (i % 3) * 160 + (i > 3 ? 50 : 0), 800 + i * 140, 560, n, clamp((t - t0) / .12)); });
        if (t >= TWHIP && t < TWHIP + .09) { c.fillStyle = PAPER; c.globalAlpha = .9; c.fillRect(-50, -50, W + 100, H + 100); c.globalAlpha = 1; }
        if (t >= TWHIP && t < TWHIP + .35) { const u = (t - TWHIP) / .35; c.strokeStyle = PAPER; c.lineWidth = 14 * (1 - u); c.beginPath(); c.moveTo(-80, 400 + u * 200); c.quadraticCurveTo(W / 2, 1100 - u * 300, W + 80, 1500); c.stroke(); }
        if (t >= TTHIS - .5) { const hx = lerp(W + 100, 520, M_.smoother(clamp((t - (TTHIS - .5)) / .45))) + (t > TTHIS ? (t - TTHIS) * 120 : 0), hy = lerp(1500, 900, M_.smoother(clamp((t - (TTHIS - .5)) / .45))) + (t > TTHIS ? (t - TTHIS) * 260 : 0);
          const pr = (Math.abs(t - TTHIS) < .08 || Math.abs(t - TTHAT) < .08) ? 1 : 0; drawHand(hx, hy, 150, pr); }
        c.restore();
        lineType(t, s0, TTHAT + .3, { y: 220, size: 66, col: PAPER });
      } else if (k === 9) {                                              // S10: my website was heavily inspired by (white)
        bg(PAPER); lineType(t, s0, s1, { y: 300, size: 92 });
        [['menu', -.08], ['projects', .02], ['skills', .1]].forEach(([n, rot], i) => { const p = M_.smoother(clamp((t - (s0 + .15 + i * .35)) / .5));
          card(SITE[n], 250 + i * 290, lerp(2500, 1260 + (i - 1) * 30, p), 420, rot * p, 1); });
        label('JATIN · THE SITE', 84, 1850, { size: 28 });
      } else if (k === 10) {                                             // S11: persona 5 royale and cyberpunk 2077 (black)
        bg(INK);
        const a = pop(t, TPER, .14), b = pop(t, TCYB, .14);
        if (a > 0) { c.save(); c.translate(70, 520); c.rotate(-.04); c.scale(a, a); c.font = HEAD(80); c.fillStyle = PAPER; c.fillText('persona 5', 0, 0); c.fillText('royale', 0, 88); c.restore();
          card(SITE.menu, 870, 620, 290, .08 * a, M_.smoother(clamp((t - TPER) / .2))); }
        if (b > 0) { c.save(); c.translate(70, 1320); c.rotate(-.04); c.scale(b, b); c.font = HEAD(80); c.fillStyle = PAPER; c.fillText('cyberpunk', 0, 0); c.fillText('2077', 0, 88); c.restore();
          card(SITE.about, 870, 1400, 290, -.07 * b, M_.smoother(clamp((t - TCYB) / .2))); }
      } else if (k === 11) {                                             // S12: the stuff i consumed (black)
        bg(INK); lineType(t, s0, s1, { y: 260, size: 80, col: PAPER });
        phone(c, W / 2, 1180, 760, -.5 + lt * .25, -.2, .2, 0);
        c.lineWidth = 7; c.strokeStyle = GREY; c.fillStyle = GREY;
        ICONS.forEach((fn, i) => { const a = i / ICONS.length * 6.283 + lt * .18, rad = 400 + hash(i, 2) * 60, fly = Math.max(0, t - TNOTH);
          const out = rad + fly * fly * 2600 + fly * 500; c.save(); c.translate(W / 2 + Math.cos(a) * out, 1180 + Math.sin(a) * out * 1.15); c.rotate(Math.sin(lt + i) * .2); fn(70); c.restore(); });
      } else if (k === 12) {                                             // S13: what's so personal about personal identity (white)
        bg(PAPER); const ws = WORDS.filter(q => q.t >= s0 && q.t < s1); let y = 560; c.font = HEAD(128);
        ws.forEach((q, i) => { const p = sm(q.t - .02, q.t + .1, t); if (p <= 0) return; const second = Math.abs(q.t - TPERS2) < .05;
          c.save(); c.globalAlpha = p; c.fillStyle = second ? GREY : INK; c.translate(84 + (second ? 40 : 0), y + (1 - p) * 40); c.fillText(q.w, 0, 0); c.restore(); y += 175; });
      } else if (k === 13) {                                             // S14: if you don't know who you are (white, a blank tag)
        bg(PAPER); lineType(t, s0, s1, { y: 300, size: 92 });
        const sw = Math.sin(lt * 4.2) * .35 * Math.exp(-lt * 1.1) + .04, ax = W / 2, ay = 430, len = 560;
        c.save(); c.translate(ax, ay); c.rotate(sw); for (let i = 0; i < 12; i++) link(c, i, 0, i * 44, Math.PI / 2, 4.2);
        c.translate(0, len); c.rotate(-sw * .4); c.fillStyle = INK; rr(-130, 0, 260, 360, 26); c.fill(); c.fillStyle = PAPER; c.beginPath(); c.arc(0, 40, 16, 0, 7); c.fill(); c.restore();
      } else {                                                           // S15: so go and find out who the f*** you are
        const flood = t >= TFK;
        if (!flood) {
          bg(PAPER); lineType(t, s0, s1, { y: 300, size: 96 });
          const op = M_.smoother(clamp((t - TGO) / .22)), [sx, sy] = shake(t, TGO, 18);
          phone(c, W / 2 + sx, 1220 + sy, 940, -.35 + lt * .2, -.2, .2, op);
          if (t < TGO) { c.save(); c.translate(W / 2, 1220); for (let i = -9; i <= 9; i++) { link(c, i, i * 40, i * 40 * .2, .2, 4.6); link(c, i + 1, i * 40 * .2, i * 40, Math.PI / 2 + .2, 4.6); } c.restore(); }
          else { const u = t - TGO; for (let i = 0; i < 26; i++) { const a = hash(i, 5) * 6.283, v = 900 + hash(i, 6) * 1600; link(c, i, W / 2 + Math.cos(a) * v * u, 1220 + Math.sin(a) * v * u + 900 * u * u, a + u * 9 * (hash(i, 7) - .5), 4.6 + u * 6); } }
          if (t >= TGO && t < TGO + .05) { c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); }
        } else {
          if (SITE.menu) { const s = 1 + .06 * (1 - M_.smoother(clamp((t - TFK) / .4))), ih = W * SITE.menu.height / SITE.menu.width; c.save(); c.translate(W / 2, H / 2); c.scale(s, s); const k2 = Math.max(W / SITE.menu.width, H / SITE.menu.height); c.drawImage(SITE.menu, -SITE.menu.width * k2 / 2, -SITE.menu.height * k2 / 2, SITE.menu.width * k2, SITE.menu.height * k2); c.restore(); }
          c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(0, 0, W, H);
          const d = pop(t, TFK + .12, .14); if (d > 0) { c.save(); c.translate(W / 2, 1000); c.rotate(-.06); c.scale(d, d); c.fillStyle = INK; rr(-300, -150, 600, 300, 30); c.fill(); c.strokeStyle = PAPER; c.lineWidth = 6; c.stroke(); c.font = '200px "Cyberway Riders"'; c.textAlign = 'center'; c.fillStyle = PAPER; c.fillText('JATIN', 0, 70); c.restore(); }
          lineType(t, s0, s1, { y: 300, size: 96, col: PAPER });
        }
      }
      // light static grain over everything (the site's own texture is static grain, never moving)
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = .045; c.globalCompositeOperation = 'overlay'; c.fillStyle = grainPat; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
      return cv;
    }
    window.VFRAME = frame; window.VDUR = DUR; window.VFPS = FPS;
    window.VSHEET = (t0, t1, n, cols = 8) => { const w = 270, h = 480, sh = mk(w * cols, h * Math.ceil(n / cols)), x = sh.getContext('2d'); x.font = '600 20px monospace';
      for (let i = 0; i < n; i++) { const t = n > 1 ? t0 + (t1 - t0) * i / (n - 1) : t0, px = (i % cols) * w, py = Math.floor(i / cols) * h; x.drawImage(frame(t), px, py, w, h); x.fillStyle = '#f00'; x.fillRect(px, py, 70, 24); x.fillStyle = '#fff'; x.fillText(t.toFixed(2), px + 4, py + 18); } return sh; };
    window.VREADY = true;
  } catch (e) { console.log('[V] ERR', e.stack); window.VERR = String(e.stack || e); }
})();
