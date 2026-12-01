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
    await Promise.all(['100px Sterion', '600 30px "IBM Plex Mono"', '500 30px "IBM Plex Mono"', '40px VT323', '200px "Cyberway Riders"'].map(f => document.fonts.load(f).catch(() => 0)));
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
    const rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
    const shake = (t, t0, amp, dur = .25) => { const u = (t - t0) / dur; if (u < 0 || u > 1) return [0, 0]; const e = (1 - u) ** 2 * amp; return [Math.sin(t * 97) * e, Math.cos(t * 71) * e]; };
    const pop = (t, t0, d = .14) => { const u = clamp((t - t0) / d); return u <= 0 ? 0 : 1 + .18 * Math.sin(u * Math.PI) * (1 - u); };
    const outC = u => 1 - (1 - clamp(u)) ** 3;

    // ---------------------------------------------------------------- the grid every shot sits on (round 2, his note:
    // "font pairing is a mess and also alignment is off"): one centre axis, three fixed zones, inside Instagram's safe area
    //   PUNCH  y ~420   one big word in Sterion Italic (the site's and the posts' headline face), tilted like the site's heads
    //   HERO   centre (540, 840): the one object of the shot
    //   WORDS  from y 1330: what he says, IBM Plex Mono (the site's body face), centred, appearing as he says it
    // Two faces only. Cyberway is the JATIN mark and nothing else; the Win95 windows talk in Plex Mono too.
    const CX = 540, HY = 840, PY = 420, WY = 1330, CAP = 50, CW = 900;
    const BG = '#0d0d0c', DIM = '#3b3b38', SOFT = '#bdbdb8';

    // ---------------------------------------------------------------- the stage: the site's own depth world, in grey
    // (his note: "nothing about the video feels immersive"). One space for the whole reel: a vanishing point with a
    // bloom, a perspective floor and ceiling, dust at depth, all on ONE clock. The camera never stops; on every cut it
    // surges forward, so a cut is a move through the space, not a new slide.
    const flowAt = t => { let d = t * .22; for (const s of S.slice(1)) d += .9 * M_.smoother(clamp((t - s + .06) / .5)); return d; };
    const vpAt = t => ({ x: CX + Math.sin(t * .11) * 34, y: 760 + Math.sin(t * .07 + 1) * 22 });
    const DUST = Array.from({ length: 90 }, (_, i) => [(hash(i, 1) - .5) * 12, (hash(i, 2) - .5) * 9, hash(i, 3) * 22]);
    function stage(t, { light = 1, speed = 1 } = {}) {   // pass a held t to freeze the world
      bg(BG); const vp = vpAt(t), f = flowAt(t) * 3.2 * speed;
      const bl = c.createRadialGradient(vp.x, vp.y, 0, vp.x, vp.y, 820);
      bl.addColorStop(0, `rgba(236,236,230,${.3 * light})`); bl.addColorStop(.18, `rgba(236,236,230,${.1 * light})`); bl.addColorStop(1, 'rgba(236,236,230,0)');
      c.fillStyle = bl; c.fillRect(0, 0, W, H);
      for (const [hc, al, dir] of [[560, .55, 1], [760, .26, -1]]) {               // floor, then a fainter ceiling
        const ey = dir > 0 ? H + 40 : -40, dy = Math.abs(ey - vp.y);
        for (let i = -14; i <= 14; i++) { const g = c.createLinearGradient(vp.x, vp.y, vp.x + i * .55 * dy, ey); g.addColorStop(0, 'rgba(200,200,194,0)'); g.addColorStop(1, `rgba(200,200,194,${al * light})`);
          c.strokeStyle = g; c.lineWidth = 2; c.beginPath(); c.moveTo(vp.x, vp.y); c.lineTo(vp.x + i * .55 * dy, ey); c.stroke(); }
        for (let k = 0; k < 40; k++) { const z = k + 1 - (f % 1); if (z < .3) continue; const y = vp.y + dir * hc / z; if (dir > 0 ? y > H + 4 : y < -4) continue;
          c.strokeStyle = `rgba(200,200,194,${al * light * clamp(1 - z / 16) * clamp(z / .8)})`; c.lineWidth = 2; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
      }
      for (const [x, y, z0] of DUST) { const z = ((z0 - f * 1.4) % 22 + 22) % 22 + .25, sx = vp.x + x * 520 / z, sy = vp.y + y * 520 / z; if (sx < -40 || sx > W + 40 || sy < -40 || sy > H + 40) continue;
        const r = clamp(5 / z, .8, 14), a = clamp(1 - z / 20) * clamp(z / 1.2) * .5 * light; c.fillStyle = `rgba(236,236,230,${a})`; c.beginPath(); c.arc(sx, sy, r, 0, 7); c.fill(); }
    }
    // the shot's hero comes OUT of the vanishing point and, as the shot ends, flies past the camera
    function depth(t, s0, s1, x, y, draw, { tin = .42, tout = .24 } = {}) {
      const vp = vpAt(t), i = outC((t - s0) / tin), o = clamp((t - (s1 - tout)) / tout) ** 2;
      const sc = lerp(.18, 1, i) * (1 + o * 1.8), a = clamp(i * 1.6) * (1 - o); if (a <= 0) return;
      const px = lerp(vp.x, x, i) + (x - vp.x) * o * 1.2, py = lerp(vp.y, y, i) + (y - vp.y) * o * 1.2;
      c.save(); c.globalAlpha = a; c.translate(px, py); c.scale(sc, sc); draw(); c.restore();
    }

    // ---------------------------------------------------------------- type
    const tidy = w => w.toLowerCase();
    // what he says, centred under the hero, each word appearing on his voice; laid out in full first so nothing shifts
    function caption(t, a, b, { skip = null, y = WY, col = PAPER } = {}) {
      const ws = WORDS.filter(q => q.t >= a - .001 && q.t < b && !(skip && skip.test(q.w))); if (!ws.length) return;
      c.font = MONO(CAP); c.textBaseline = 'alphabetic'; const sp = c.measureText(' ').width, lines = [[]]; let lw = 0;
      for (const q of ws) { const tw = c.measureText(tidy(q.w)).width; if (lw + tw > CW && lines.at(-1).length) { lines.push([]); lw = 0; } lines.at(-1).push([q, tw]); lw += tw + sp; }
      lines.forEach((ln, li) => { const tot = ln.reduce((s, [, tw]) => s + tw, 0) + sp * (ln.length - 1); let x = CX - tot / 2; const yy = y + li * CAP * 1.36;
        for (const [q, tw] of ln) { const k = sm(q.t - .03, q.t + .09, t);
          if (k > 0) { c.save(); c.globalAlpha = k; const dy = (1 - k) * 14;
            if (q.beep) { c.fillStyle = col; c.fillRect(x - 4, yy - CAP * .78 + dy, tw + 8, CAP * .95); } else { c.fillStyle = col; c.fillText(tidy(q.w), x, yy + dy); }
            c.restore(); }
          x += tw + sp; } });
    }
    // the one big word of a shot: Sterion Italic, tilted, slammed in, a stepped grey drop for depth
    function punch(t, t0, txt, { y = PY, size = 170, rot = -.05, col = PAPER, outline = false, d = .14 } = {}) {
      const k = pop(t, t0, d); if (k <= 0) return; c.save(); c.font = HEAD(size); c.textAlign = 'center';
      const fit = Math.min(1, 940 / c.measureText(txt).width); c.translate(CX, y); c.rotate(rot); c.scale(k * fit, k * fit);
      c.fillStyle = DIM; for (let i = 3; i >= 1; i--) c.fillText(txt, i * 4, i * 4);
      if (outline) { c.strokeStyle = col; c.lineWidth = 3; c.fillStyle = BG; c.fillText(txt, 0, 0); c.strokeText(txt, 0, 0); } else { c.fillStyle = col; c.fillText(txt, 0, 0); }
      c.restore();
    }
    const label = (txt, y, { x = CX, col = GREY, size = 24 } = {}) => {
      c.save(); c.font = `500 ${size}px "IBM Plex Mono"`; c.letterSpacing = '4px'; const tw = c.measureText(txt).width, pw = tw + 40, ph = size + 22;
      c.strokeStyle = col; c.lineWidth = 2; c.strokeRect(x - pw / 2, y - ph / 2, pw, ph); c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x + 2, y + 1); c.restore();
    };
    // a Win95-style window, monotone: grey body, ink title bar, white field
    function errWin(x, y, w, txt, k, title = 'ERROR') {
      if (k <= 0) return; const h = 112, s = .7 + .3 * M_.smoother(k);
      c.save(); c.translate(x + w / 2, y + h / 2); c.scale(s, s); c.translate(-w / 2, -h / 2); c.globalAlpha = clamp(k * 3);
      c.fillStyle = INK; c.fillRect(10, 10, w, h);
      c.fillStyle = '#c6c6c2'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(2, h - 2); c.lineTo(2, 2); c.lineTo(w - 2, 2); c.stroke();
      c.strokeStyle = '#555'; c.beginPath(); c.moveTo(w - 2, 2); c.lineTo(w - 2, h - 2); c.lineTo(2, h - 2); c.stroke();
      c.fillStyle = '#2a2a2a'; c.fillRect(6, 6, w - 12, 40); c.fillStyle = '#fff'; c.font = MONO(22); c.fillText(title, 18, 34);
      c.fillStyle = '#c6c6c2'; c.fillRect(w - 44, 11, 30, 30); c.fillStyle = INK; c.fillText('×', w - 37, 34);
      c.font = MONO(26); c.fillStyle = INK; const words = txt.split(' '); let line = '', ly = 86;
      for (const wd of words) { if (c.measureText(line + wd).width > w - 60) { c.fillText(line, 28, ly); line = ''; ly += 42; } line += wd + ' '; } c.fillText(line, 28, ly);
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
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.imageSmoothingEnabled = true; c.textAlign = 'left'; c.letterSpacing = '0px';
      const k = S.findLastIndex(s => t >= s), s0 = S[k], s1 = S[k + 1] ?? DUR, lt = t - s0;
      if (k === 0) {                                                     // S1: the hook. The phone rings in the dark
        stage(t);
        const ring = clamp(1 - (t - .2) / 1.4), rz = Math.sin(t * 2 * Math.PI * 4.5) * .06 * ring;
        for (let i = 0; i < 3; i++) { const u = ((t * .9 + i / 3) % 1), r = 160 + u * 420; c.strokeStyle = `rgba(236,236,230,${(1 - u) * .5 * ring})`; c.lineWidth = 3;
          c.beginPath(); c.ellipse(CX, HY + 330, r, r * .2, 0, 0, 7); c.stroke(); }
        depth(t, s0, s1, CX, HY, () => phone(c, 0, -110, 700, -.5 + t * .16, -.18, .22 + rz, 0), { tin: .34 });
        caption(t, s0, s1);
      } else if (k === 1) {                                              // S2: 27 rounds rush past, out of the light
        stage(t); const vp = vpAt(t), dt = (TROUNDS + .1 - s0) / 27; let n = 0;
        const cards = [];
        for (let i = 0; i < 27; i++) { const z = 1 + (i * dt - (t - s0)) * 2.4 + .25; if (z < 1) n = i + 1; if (z < .22 || z > 7) continue; cards.push([i, z]); }
        cards.sort((p, q) => q[1] - p[1]);
        for (const [i, z] of cards) { const a = i * 2.39996 + .6, x = vp.x + Math.cos(a) * 500 / z, y = vp.y + Math.sin(a) * 660 / z, w = 190 / z, im = ROUNDS[i]; if (!im) continue;
          c.save(); c.globalAlpha = clamp((7 - z) / 2) * clamp((z - .22) / .3) * clamp((Math.abs(y - WY) - w * .4) / 160 + .15); c.translate(x, y); c.rotate((hash(i, 8) - .5) * .3);
          c.fillStyle = PAPER; rr(-w / 2 - w * .03, -w / 2 - w * .03, w * 1.06, w * 1.06, w * .06); c.fill(); c.save(); rr(-w / 2, -w / 2, w, w, w * .04); c.clip(); c.drawImage(im, -w / 2, -w / 2, w, w); c.restore(); c.restore(); }
        punch(t, s0 + .02, String(Math.max(1, Math.min(27, n))), { y: HY + 60, size: 380, d: .001, rot: -.05 });
        label('ROUNDS', HY + 200);
        caption(t, s0, s1, { skip: /^27/ });
      } else if (k === 8) {                                              // S9: every round, whipping claude, this and that
        stage(t, { light: .8 }); const [sx, sy] = shake(t, TWHIP, 22, .3); c.save(); c.translate(sx, sy);
        const idx = Math.min(26, Math.floor(clamp((t - s0) / (TTHAT + .3 - s0)) * 26)), R = ROUNDS[idx];
        depth(t, s0, s1, CX, HY, () => { if (!R) return; const w = 700; c.fillStyle = PAPER; rr(-w / 2 - 10, -w / 2 - 10, w + 20, w + 20, 26); c.fill(); c.save(); rr(-w / 2, -w / 2, w, w, 18); c.clip(); c.drawImage(R, -w / 2, -w / 2, w, w); c.restore(); });
        c.save(); c.font = `500 24px "IBM Plex Mono"`; c.letterSpacing = '4px'; c.fillStyle = GREY; c.textAlign = 'center'; c.fillText(`ROUND ${String(idx + 1).padStart(2, '0')} / 27`, CX, HY - 395); c.restore();
        NOTES.forEach((nt, i) => { const t0 = s0 + .3 + i * .34, gone = i < 3 ? t >= TTHIS : t >= TTHAT; const g = gone ? clamp((t - (i < 3 ? TTHIS : TTHAT)) / .12) : 0; if (g >= 1) return;
          const kk = clamp((t - t0) / .14); if (kk <= 0) return; c.save(); const ox = 210 + i * 30, oy = HY - 340 + i * 96; c.translate(ox + 240, oy + 56); const z = (1.35 - .35 * outC(kk)) * (1 - g * .6); c.scale(z, z); c.globalAlpha = 1 - g; c.translate(-240, -56);
          errWin(0, 0, 480, nt, 1); c.restore(); });
        if (t >= TWHIP && t < TWHIP + .08) { c.fillStyle = PAPER; c.globalAlpha = .85; c.fillRect(-50, -50, W + 100, H + 100); c.globalAlpha = 1; }
        if (t >= TTHIS - .5) { const u = M_.smoother(clamp((t - (TTHIS - .5)) / .45)), hx = lerp(W + 120, 690, u) + (t > TTHIS ? M_.smoother(clamp((t - TTHIS) / .35)) * 30 : 0), hy = lerp(1500, HY - 200, u) + (t > TTHIS ? M_.smoother(clamp((t - TTHIS) / .35)) * 280 : 0);
          const pr = (Math.abs(t - TTHIS) < .08 || Math.abs(t - TTHAT) < .08) ? 1 : 0; drawHand(hx, hy, 130, pr); }
        c.restore();
        caption(t, s0, s1);
      } else if (k === 12) {                                             // S13: what's so personal about personal identity
        stage(t, { light: .9 });
        const ws = WORDS.filter(q => q.t >= s0 && q.t < s1 - .3), ys = [470, 600, 740, 880, 1020, 1210], sz = [118, 118, 150, 118, 150, 190];
        ws.slice(0, 6).forEach((q, i) => punch(t, q.t - .02, tidy(q.w).replace(/[?.,]/g, ''), { y: ys[i], size: sz[i], rot: -.05, outline: i === 4, d: .12 }));
        caption(t, s1 - .3, s1);
      } else if (k === 2) {                                              // S3: not a single line of code. An empty editor
        stage(t);
        depth(t, s0, s1, CX, HY, () => { const w = 760, h = 520, x = -w / 2, y = -h / 2;
          c.fillStyle = '#fff'; rr(x, y, w, h, 18); c.fill(); c.fillStyle = '#1d1d1b'; c.save(); rr(x, y, w, h, 18); c.clip(); c.fillRect(x, y, w, 58); c.restore();
          c.fillStyle = PAPER; c.font = MONO(26); c.fillText('contact.js', x + 26, y + 38); c.fillStyle = GREY; c.fillText('×', x + w - 46, y + 38);
          c.font = MONO(32); c.fillStyle = MID; c.fillText('1', x + 30, y + 120);
          if (Math.floor(lt * 2.2) % 2 === 0) { c.fillStyle = INK; c.fillRect(x + 76, y + 92, 5, 38); } });
        punch(t, TCODE, '0 lines', { y: PY - 20, size: 170 });
        caption(t, s0, s1);
      } else if (k === 3) {                                              // S4: claude wrote all of it. Code pours out of the light
        stage(t); const vp = vpAt(t), fl = clamp((t - (s0 + .75)) / .3);
        if (fl > 0) for (let i = 0; i < 70; i++) { const z = ((hash(i, 1) * 6 - (t - s0 - .75) * 5) % 6 + 6) % 6 + .3, bx = (hash(i, 2) - .5) * 900, by = (hash(i, 3) - .5) * 1300;
          const x = vp.x + bx / z, y = vp.y + by / z, bw = (120 + hash(i, 4) * 380) / z, bh = 16 / z; if (Math.abs(y - WY) < 120) continue;
          c.fillStyle = `rgba(${i % 5 ? '141,141,137' : '236,236,230'},${fl * clamp((6 - z) / 2) * clamp((z - .3) / .5) * .9})`; c.fillRect(x - bw / 2, y, bw, bh); }
        const ask = 'make my contact page a flip phone', nC = Math.floor(clamp((t - (s0 + .1)) / .6) * ask.length);
        depth(t, s0, s1, CX, HY, () => { const w = 880, h = 140, x = -w / 2, y = -h / 2;
          c.fillStyle = '#fff'; rr(x, y, w, h, 70); c.fill(); c.font = MONO(34); c.fillStyle = INK; c.fillText(ask.slice(0, nC), x + 50, y + 82);
          if (nC < ask.length || Math.floor(lt * 3) % 2) c.fillRect(x + 54 + c.measureText(ask.slice(0, nC)).width, y + 50, 4, 42);
          c.save(); c.font = '500 24px "IBM Plex Mono"'; c.letterSpacing = '4px'; c.fillStyle = GREY; c.textAlign = 'center'; c.fillText('CLAUDE', 0, y - 34); c.restore(); });
        punch(t, wt('obviously', s0), 'obviously', { y: PY - 20, size: 150, outline: true });
        caption(t, s0, s1, { skip: /^obviously/ });
      } else if (k === 4) {                                              // S5: the easy part, done
        stage(t); const p = M_.smoother(clamp((t - (s0 + .1)) / (TDONE - s0 - .1)));
        depth(t, s0, s1, CX, HY, () => { const w = 760, x = -w / 2;
          c.strokeStyle = PAPER; c.lineWidth = 5; rr(x, -40, w, 80, 40); c.stroke(); c.save(); rr(x + 10, -30, (w - 20) * p, 60, 30); c.fillStyle = PAPER; c.fill(); c.restore();
          c.font = MONO(36); c.fillStyle = GREY; c.textAlign = 'center'; c.fillText(Math.round(p * 100) + '%', 0, 110); });
        punch(t, TDONE, 'done.', { y: PY - 20, size: 200 });
        caption(t, s0, s1, { skip: /^done/ });
      } else if (k === 5) {                                              // S6: but that's the problem. The world stops, the light drains
        const kill = sm(TBUT, TPROB + .1, t); stage(s0 + Math.min(lt, .12), { light: 1 - .85 * kill });
        const [sx, sy] = shake(t, TPROB, 18); c.save(); c.translate(sx, sy); punch(t, TPROB, 'problem.', { y: HY + 40, size: 210, d: .12 }); c.restore();
        caption(t, s0, s1, { skip: /^problem/ });
      } else if (k === 6) {                                              // S7: anything. Every kind of site, out of the light
        stage(t); const vp = vpAt(t);
        for (let i = 26; i >= 0; i--) { const z = 6.5 - (t - s0) * 3.2 + i * .45 - 4.2; if (z < .28 || z > 7) continue; const a = i * 2.39996, x = vp.x + Math.cos(a) * 480 / z, y = vp.y + Math.sin(a) * 640 / z, sc = 1 / z;
          c.save(); c.globalAlpha = clamp((7 - z) / 2) * clamp((z - .28) / .3) * clamp((Math.abs(y - WY) - 160 * sc) / 160 + .15); c.translate(x, y); c.scale(sc, sc); c.rotate((hash(i, 4) - .5) * .25);
          c.fillStyle = '#f4f4f2'; rr(-120, -160, 240, 320, 18); c.fill(); c.fillStyle = [LITE, MID, GREY][i % 3]; c.fillRect(-96, -134, 192, 110); c.fillStyle = MID; c.fillRect(-96, 0, 192, 16); c.fillRect(-96, 30, 130, 16); c.fillStyle = INK; rr(-96, 86, 100, 40, 20); c.fill(); c.restore(); }
        punch(t, TANY, 'anything', { y: PY - 20, size: 170 });
        caption(t, s0, s1, { skip: /^anything/ });
      } else if (k === 7) {                                              // S8: what everyone gets. A wall of the same site
        stage(t, { light: .7 }); const same = sm(TTEMP - .15, TTEMP + .05, t);
        depth(t, s0, s1, CX, HY + 40, () => { const tw = 300, th = 210, gx = 40, gy = 30;
          for (let i = 0; i < 6; i++) { const p = outC((t - (s0 + .25 + i * .3)) / .3); if (p <= 0) continue; const x = (i % 2 ? gx / 2 : -tw - gx / 2), y = -th * 1.5 - gy + Math.floor(i / 2) * (th + gy);
            c.save(); c.globalAlpha = p; c.translate(x + tw / 2, y + th / 2); c.scale(.85 + .15 * p, .85 + .15 * p); c.translate(-tw / 2, -th / 2);
            c.fillStyle = '#f4f4f2'; rr(0, 0, tw, th, 16); c.fill(); const v = same ? 0 : i; c.fillStyle = MID; c.fillRect(20, 18, tw - 40 - (v % 3) * 30, 18); c.fillStyle = LITE; c.fillRect(20, 50, tw - 40, 80); c.fillStyle = MID; c.fillRect(20, 146, tw * (.6 - (v % 2) * .15), 12); c.fillStyle = GREY; rr(20, 170, 100, 26, 13); c.fill(); c.restore(); } });
        punch(t, TTEMP, 'a template.', { y: PY - 40, size: 150 });
        caption(t, s0, TTEMP - .2);
      } else if (k === 9) {                                              // S10: my website, three of its screens
        stage(t);
        [['menu', -.1, -1], ['projects', 0, 0], ['skills', .1, 1]].forEach(([n, rot, j], i) => {
          depth(t, s0 + .1 + i * .22, s1, CX + j * 290, HY + Math.abs(j) * 30, () => card(SITE[n], 0, 0, 320, rot, 1)); });
        label('JATIN · THE SITE', HY + 400);
        caption(t, s0, s1);
      } else if (k === 10) {                                             // S11: the two games, each beside the screen it fed
        stage(t);
        if (t >= TPER) depth(t, TPER, s1, CX - 200, HY + 20, () => card(SITE.menu, 0, 0, 330, -.07, 1), { tin: .3 });
        if (t >= TCYB) depth(t, TCYB, s1, CX + 200, HY + 50, () => card(SITE.about, 0, 0, 330, .07, 1), { tin: .3 });
        punch(t, TPER, 'persona 5 royale', { y: PY - 20, size: 120 });
        punch(t, TCYB, 'cyberpunk 2077', { y: WY + 10, size: 120 });
      } else if (k === 11) {                                             // S12: the stuff i consumed, orbiting the phone
        stage(t); const fly = Math.max(0, t - TNOTH), orb = ICONS.map((fn, i) => { const a = i / ICONS.length * 6.283 + lt * .5; return [fn, a, Math.sin(a)]; });
        const ring = (front) => { c.lineWidth = 6; c.strokeStyle = SOFT; c.fillStyle = SOFT;
          for (const [fn, a, d] of orb) { if ((d > 0) !== front) continue; const out = 1 + fly * fly * 6 + fly * 1.5, sc = (.8 + .35 * d) * (1 + fly * 2);
            c.save(); c.globalAlpha = (.55 + .45 * (d + 1) / 2) * clamp(1 - fly * 1.6); c.translate(CX + Math.cos(a) * 400 * out, HY + d * 120 * out + Math.cos(a) * 0); c.scale(sc, sc); fn(60); c.restore(); } };
        ring(false); depth(t, s0, s1, CX, HY, () => phone(c, 0, -110, 620, -.5 + lt * .25, -.2, .2, 0)); ring(true);
        caption(t, s0, s1);
      } else if (k === 13) {                                             // S14: who you are? A blank name tag on the chain
        stage(t, { light: .8 }); const sw = Math.sin(lt * 3.6) * .3 * Math.exp(-lt * .9) + .03;
        depth(t, s0, s1, CX, 300, () => { c.rotate(sw); for (let i = 0; i < 13; i++) link(c, i, 0, i * 42, Math.PI / 2, 4.2);
          c.translate(0, 560); c.rotate(-sw * .4); c.fillStyle = PAPER; rr(-150, 0, 300, 400, 28); c.fill(); c.fillStyle = BG; c.beginPath(); c.arc(0, 46, 18, 0, 7); c.fill();
          c.strokeStyle = MID; c.lineWidth = 3; c.setLineDash([14, 12]); c.beginPath(); c.moveTo(-100, 260); c.lineTo(100, 260); c.stroke(); c.setLineDash([]); }, { tin: .3 });
        caption(t, s0, s1);
      } else {                                                           // S15: go and find out. The phone snaps out of its chains
        const flood = t >= TFK;
        if (!flood) {
          stage(t, { speed: t >= TGO ? 2 : 1 }); const op = M_.smoother(clamp((t - TGO) / .22)), [sx, sy] = shake(t, TGO, 18);
          c.save(); c.translate(sx, sy); depth(t, s0, s1 + .3, CX, HY, () => { phone(c, 0, -110, 760, -.35 + lt * .2, -.2, .2, op);   // the chains ride with the phone
            if (t < TGO) { c.save(); c.translate(0, -40); for (let i = -7; i <= 7; i++) { link(c, i, i * 40, i * 40 * .2, .2, 4.6); link(c, i + 1, i * 40 * .2, i * 40, Math.PI / 2 + .2, 4.6); } c.restore(); } });
          if (t >= TGO) { const u = t - TGO; for (let i = 0; i < 26; i++) { const a = hash(i, 5) * 6.283, v = 900 + hash(i, 6) * 1600; link(c, i, CX + Math.cos(a) * v * u, HY - 40 + Math.sin(a) * v * u + 900 * u * u, a + u * 9 * (hash(i, 7) - .5), 4.6 + u * 9); } }
          c.restore();
          if (t >= TGO && t < TGO + .05) { c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); }
        } else {
          if (SITE.menu) { const s = 1 + .06 * (1 - M_.smoother(clamp((t - TFK) / .4))), k2 = Math.max(W / SITE.menu.width, H / SITE.menu.height); c.save(); c.translate(W / 2, H / 2); c.scale(s, s); c.drawImage(SITE.menu, -SITE.menu.width * k2 / 2, -SITE.menu.height * k2 / 2, SITE.menu.width * k2, SITE.menu.height * k2); c.restore(); }
          c.fillStyle = 'rgba(0,0,0,.72)'; c.fillRect(0, 0, W, H);
          const d = pop(t, TFK + .12, .14); if (d > 0) { c.save(); c.translate(CX, HY); c.rotate(-.06); c.scale(d, d); c.fillStyle = INK; rr(-310, -150, 620, 300, 30); c.fill(); c.strokeStyle = PAPER; c.lineWidth = 6; c.stroke(); c.font = '200px "Cyberway Riders"'; c.textAlign = 'center'; c.fillStyle = PAPER; c.fillText('JATIN', 0, 70); c.restore(); }
        }
        caption(t, s0, s1);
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
