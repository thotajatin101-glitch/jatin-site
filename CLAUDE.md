# JATIN — Personal Portfolio Site

## Who this is for

Jatin. Photographer, editor, director from India. Disciplines: video editing,
editorial shoots, visual/creative direction.

**This is HIS portfolio, not BTN's** (his note, 2026-11-02: "i dont want you
to use BTN for everything btn is a seperate brand that i work and my
portfolio"). BTN / Beyond the Noise Studio is a separate brand he works on.
It appears only as one piece of his work (the BTN folder in JATIN OS, the
side sticker, a studio link in CONTACT), never in the site's titles,
taglines, meta/OG text, bio or new copy unless he asks. The same goes for
anything spun off from the site's style (Resolve macros, DCTLs, render packs,
graphic posts): those are his personal brand **justjatin** and are named
JATIN, never BTN (his second note, same day). **Who he is, in his words** (the ABOUT plate, 2026-11-08: "this is the context of who iam and what the site is
about"): *photographer, editor, director from India, and I never stop experimenting* + his quote *I'd rather burn out
chasing what I love than fade away doing what I don't.* Every line of copy that describes him follows this — India,
not Hyderabad; no "visual & creative director", "editorial" or "live events". Primary tools: DaVinci Resolve + Fusion, where he
builds his own reusable macros.

He is a **director, not a developer**. Talk about this project in editing and
motion terms — cuts, frames, easing, hold, impact — not in framework terms.
He gives feedback the way an editor gives notes ("too slow", "hits too soft",
"it should hold longer"), and that is the right vocabulary to answer in.

**His stated preferences:** short, usable outputs. Direct and structured.
Opinionated creative input over neutral lists of options — pick a direction and
defend it rather than offering him five choices.

## Folder layout (his ask, 2026-11-10)

The folder is split in two (his words: "divided between website, Personal
brand and inside personal brand it will be videos and posts"):

- **`website/`**: the portfolio site: `site/` (deploy folder), `docs/`,
  `tests/`, `worker/`. **Every path in the rest of this file is relative to
  `website/`**: `site/index.html` means `website/site/index.html`,
  `docs/HANDOFF.md` means `website/docs/HANDOFF.md`, and `node docs/tools/…` /
  `node tests/…` run from inside `website/`. `docs/HANDOFF.md` stays the one
  hand-off log for both halves.
- **`personal-brand/`**: justjatin (never BTN): `posts/` and `videos/` (one
  `YYYY-MM-DD-name/` folder per finished piece; video masters are
  gitignored), and `kit/`: `brief/` (the design brief), `studio/` (the post/reel
  draft renderer, which borrows `website/tests/browsers`' Playwright and reads his
  photos from `website/site/work/`) and `concepts/` (asset-kit, content-look).
- At the top: `CLAUDE.md`, `README.md`, the font master
  `CyberwayRiders-lg97d.ttf` (shared by both), `.local/` (gitignored raw
  material), `.claude/`, `.github/` (Pages deploys `website/site`).

## justjatin posts and reels (lessons, 2026-11-11)

- **Video scripts and hooks: always use the `video-scripts` skill** (`.claude/skills/video-scripts/SKILL.md`, his ask
  2026-11-21: "i want it to be used every time i make scripts for my videos"). It holds the tone, the hook and script
  rules and the delivery format; update it when he corrects a script.

- **MAJOR CHANGE 2026-11-21: posts go WHITE and simple** (his words: "something that is simpler like my reference but
  also including our style with a white background too keep it more liking to audience"). Refs: `concepts/2026-11-21-white-look/img/ref11-1.jpg` (026
  MEMORIAS: white paper, one black line-engraved hero, a few loud colour tiles, pixel blocks, thin crosshairs, boxed
  labels) and `img/ref11-2.jpg` (Sr. Motion Designer: dot-grid white, pixel acid blob, huge black serif title, glossy 3D
  with pixel dissolve). Our pinch: palette as the colour doses, Bayer dither / pixel steps, the pixel chain and cursor,
  red/cyan split on the hero, mono labels in boxes. This replaces the dark world and the maximal background below; the
  topic-first and title-first rules stay.
- **Posts read in one path** (his note on white round 1: "understand viewers reading patterns and font selection/hierarchy
  for the readers to read to easily"): headline as one block top-left → hero → support line → JATIN mark; never split a
  sentence round the hero; three type levels max; headline in Sterion Italic (his pick, white round 3; `personal-brand/kit/fonts/`, CC BY-NC), Cyberway only
  for the mark; support copy ≥30px on the 1080 canvas; check at phone size.
- **(Before 2026-11-21) Posts are maximalist collage, built from the post's topic** (his note: round 8 was "sitting too much in the comfort
  zone … our post design has to be relavant to the context of what the post is about"). Keeping his style "doe'snt mean
  to use the same exact look and assets": palette, dither, pixel pieces, chain and fonts are ingredients, never one
  fixed layout. Reference: the Broken Frames poster (torn paper, halftone photos, spray, burst stickers).
- **Title only, on the mixed-media background** (his round 10 note: "there are alot of stickers here i just want the
  title but i love the mixed media background"). No photo of him, no burst stickers, chips, stars or icons. Maximal is
  the background, not the count of things on top; the background scraps carry the topic.
- **Reels edit (2026-11-29, identity reel):** monotone (paper / ink / grey) except real site elements (phone, chain,
  cursor, site screens), which stay in colour; every cuss gets a buzzing beep and a censor bar. Clean his voice LIGHT
  (his note: the heavy denoise was "muffled and not clear or crisp"). Engine: `personal-brand/kit/studio/video/reel-identity.js`
  via `VENGINE=… VASSETS=… VNOCARD=1 render-video.mjs`, sound in `sfx-identity.py`.
- **Reels: he does concept, I do the execution** and deliver rendered video (`personal-brand/kit/studio/render-reel.mjs`).
- Round log: the white look in `personal-brand/kit/concepts/2026-11-21-white-look/README.md`; the dark look (rounds 1–10) is archived in `personal-brand/kit/archive/2026-11-09-dark-look/` ; `personal-brand/kit/index.html` shows both looks, one drop-down each.
- **Videos: motion comes from physics, not keyframes** (site intro video, rounds 5–7, 2026-11-13; log
  `personal-brand/kit/concepts/2026-11-11-site-intro-video/README.md`). His words: objects pinned to the screen "look
  like a sticker png"; they must move like "an actual 3d object", with "natural movements how the black holes would
  effect" and "objects in a zero g space"; hand-set eases read as "not smooth". So: everything in world space at its own
  depth with the camera moving; a body turns about one axis at one rate and shows its sides and thickness; one clock
  for the whole world; speed from distance to the hole; shutter and focus blur. Check motion frame to frame before
  showing him, not on a few stills.
- **Motion is checked on a speed graph** (2026-11-13, from a friend's session he shared to learn from): `render-video.mjs probe` +
  `flow-audit.mjs` flag dead hangs, V-dips, jolts, pointed peaks, straight and constant-speed stretches per object. Rules in
  `personal-brand/kit/studio/video/MOTION.md`, eases (smootherstep, cubic-bezier, hand-off, swoop) in `motion-lib.js`.

## What this is

A single-page personal portfolio. It is not a scrolling website — it behaves
like a **game menu**. One landing screen, and sections open over it.

The concept is a deliberate merge of two references (see `docs/site/reference/`; raw recordings in `.local/reference/`, gitignored):

1. **His own JATIN intro logo animation** — supplies the entire visual language.
2. **A Persona-style game menu** — supplies the interaction and layout model.

## How we work (set up 2026-10-26)

**Start / finish every session**
- Read `docs/HANDOFF.md` before changing files. When done, add an entry at the
  top: date, did, in flight, next, watch out. Commit docs before the session
  ends.
- `docs/BUILD-ORDER.md` is the index of workstreams and which is active.
- Before any hand-over run `docs/WEB-BUGS.md`; check motion per
  `docs/VERIFY.md`. Releases follow `docs/RELEASE.md` — **deploy only when he
  says "deploy"**.

**Building**
- Plan for the long term — no stopgaps meant to be replaced later.
- Content: one source of truth. Here that means one content object inside
  `index.html`, not a separate typed file (no TS, no build — single-file rule
  below wins).
- Dependencies: the single-file, no-dependency rule (Technical state) wins over
  "install a package". Dev-only tools that never ship (e.g. Playwright for
  filming) are OK with his yes; pin exact versions and say why.
- Every screen keeps working direct links (`#about` etc.), a phone layout as
  considered as desktop, keyboard access and reduced motion.

**Shared repo hygiene**
- Never touch, revert or commit someone else's uncommitted files. Stage by
  name; never `git add -A`.
- Never bare `git stash` — WIP commit, or a uniquely tagged stash applied by SHA.

**Iterating on design or motion**
- Each piece gets `docs/concepts/YYYY-MM-DD-name/README.md`: every round, his
  notes in his words, what was built, stills, why ideas were dropped.
- Show stills of key moments before building anything big; look at every
  frame yourself first.
- When he corrects you, save the lesson (his words + why) to memory and to the
  relevant section here.

**Documenting the process** (his ask, 2026-10-26: snapshots + the story, so
he can make documentation for others when it's done)
- Any session that changes the look or motion: `node docs/tools/snap.mjs
  <label> --only <pieces>` and a new chapter in `docs/process/JOURNAL.md` —
  his notes in his words, what was built, what was cut and why.
- Snapshot anything he rejects **before** replacing it.
- Full set + `--film intro,transition,projects` at milestones only (~40MB).
  See `docs/process/README.md`.

## The aesthetic — non-negotiable

Everything comes from his logo animation. Do not soften or "clean up" this look.

- **Palette:** acid yellow `#e8ff00`, cyan `#00f0d8`, magenta `#c81ee0`,
  purple `#7a12b0`, green `#39e639`, pink `#ff2e88` on pure black. Loud,
  high-saturation, clashing on purpose. Yellow→green and cyan→dark gradients
  inside some shards (they're in the video). **Black shards are part of the
  look** — big black wedges between the color, straight from the video.
- **Shatter geometry:** shards radiating from screen center, thick black
  strokes, full bleed edge to edge. **No vignette — ever.** He removed it
  explicitly; the frame stays bright to the edges like the video.
- **Halftone is a fine screenprint screen, not a graphic grid.** Small INK
  dots sitting *on* the colour (`--dotgrid`, `--dot:5px`, rotated
  `--dot-angle:23deg`). Two rules he arrived at the hard way:
  1. **Ink dots, not holes punched in black.** A black-field-with-holes
     version was tried and rejected — punching holes makes the texture read
     as a layer on top of everything, and it shows up over the black shards
     where there should be nothing. Ink dots vanish into the blacks by
     themselves, which is what makes it feel like part of the print.
  2. **Small and angled.** 14px squared-up dots read as "some pattern" —
     his words. It should feel like something naturally in the image, never
     resolve into a visible grid.
  Applied as a CSS overlay on `#shardbg::after`, `#wedge::after` and
  `.section::after` — oversized and rotated, sitting above the colour but
  below all type. Per-shard SVG halftone patterns were removed; don't stack
  the two.
- **Center hold:** not a big dark tunnel — a soft black feathered blob that
  hugs the wordmark (`#hole`), exactly like the shadow behind JATIN in the
  video. The blob is the only darkness on screen.
- **Type: Cyberway Riders** — his own font file, supplied by him, used for the
  wordmark AND every heading (menu plates, section heads, wedge word, card
  titles, back button). It is **embedded as a base64 data URI** in the
  `@font-face` at the top of the stylesheet so the page stays one portable
  self-contained file. The source `CyberwayRiders-lg97d.ttf` sits in the
  project root — keep it, it's the master. Mono for body and micro-copy
  (IBM Plex Mono).
- **Tracking: `--track` (.14em) on ALL display type, `--wordsp` (.28em) on
  multi-word heads.** Cyberway Riders has long spurs/swashes; near zero
  tracking the glyphs fuse (he flagged PROJECTS reading as one blob). Tested
  side by side: .035 merges, .12 separates, .16 falls apart as a word. Never
  set display type tighter than the token — and the intro's canvas logo is
  tracked by hand in `makeLogo` (canvas ignores CSS letter-spacing).
- **Layout rule: anything placed under a heading hangs off the heading's real
  size.** Headings are capped by width AND height (`--headFs`:
  `clamp(3rem,min(9.5vw,15vh),7.2rem)`; collage uses its own); `.secBody`
  and the collage's tag/card stack (`--cgTop`) start at
  `--headTop + 1.95 × --headFs + gap`. Width-only sizing collided with vh-placed
  content on short, wide screens. The banner is height-capped too and sits
  14px higher, since its rotation drops the left end toward BACK. On the
  collage the heading sits above the portrait (z7). On phones the outline
  section number shrinks and rides above the heading's second line.
- **Layout audit before shipping any type/layout change:** check every screen
  (menu + 4 sections) at 1440×900, 1280×800, 1440×700 (short-wide — where
  the collisions show) and 375×812 for overflow (`scrollWidth >
  clientWidth`, including every `.mItem`), collisions between headings /
  cards / tags / BACK, and off-screen text. Bounding boxes overstate rotated
  elements (the banner's 1.6° adds ~29px), so confirm borderline hits by eye.
- **No grunge/distress.** He cut it. The texture comes from the glitch
  shadow, not from eroded glyphs. Don't reach for distressed faces.
- **Glitch shadow** replaces it: a static chromatic split (cyan left, pink
  right, hard black offset) in three sizes — `--glitch-sm/md/lg`. **Static, not
  animated** — idle motion is the "broken TV" he rejected. Rules learned:
  never put the split on mono micro-copy (`.pNum`, `.pSub`) or it doubles the
  letterforms; on a selected plate (ink on flooded accent) drop to a single
  light offset; at small sizes like card titles keep the split to ~1px.
  Headings are always tilted a few degrees, never level.
- **Texture:** light static film grain only. He cut the grain jump / idle
  glitch twitches ("looks like a problem with a TV"), then cut the
  **scanlines entirely** — 1px lines every 3px moiréd against the halftone
  dots and read as glitch/noise. No line overlay, no animated texture.
- **The world has depth (Oct 2026 — supersedes "one slow rotation").** He
  asked for "more depth, intentionality and personality", from Spider-Verse-
  style references. What makes those read as SPACE: one **vanishing point**
  that everything radiates from or recedes into; a glowing **perspective
  grid** floor + ceiling; **light streaks** with white-hot cores; **ink
  streaks** (dark tonal-halftone wedges cutting the bright field); a **bloom**
  at the point; partial shapes with **air** between them; layers moving at
  different depths. Built as:
  - `DepthFX` — one canvas (`#fxCv`, ~1ms/frame of lines) at z17: over the
    wedge, under the black panel, plates and type. Grid flows toward the
    viewer, streaks turn with the shard field (180s), sparkles sit fixed. **Nothing in the world follows the
    pointer** (his note, 2026-11-06: "the whole websites background is
    reacting to the curser i don't want that"): the old per-depth pointer
    parallax is gone, and the SKILLS card holds its pose too (only the art
    inside it reacts). On a selection:
    streak burst + the whole world eases to that item's accent (`--world`,
    a registered `@property` so the sky transitions too). It is re-parented
    INTO a section when one opens (between its bands and its dot screen /
    copy) and back to the body for the menu. `SECTION_WORLD` sets each
    section's vanishing point + tint (ABOUT's is the handycam's lens).
  - Shards are sparse now (`sparse:true`: narrower, starting further out) and
    the bitmap is centred on the vanishing point, so the slow turn pivots on
    the light source; they dissolve as they recede into it (radial
    destination-out in `BgRaster.split`). Gaps stay transparent so the sky
    (`#shardbg::before`, glow pooled at the point) reads through.
  - Motions are few and coherent — flow, turn, burst-on-input. No
    twinkle, no flicker, no vignette (the sky only brightens toward the
    point; edges are never darkened).
  - The intro speaks the same language (`pGrid`, `lightStreaks`,
    `inkStreaks`, `glow` in IntroFX): the grid shoots out of the vanishing
    point during the build, light streaks rip through the fan slam, and the
    hold stands on a glowing perspective floor that surges on every beat.
    Transitions fire speed streaks from centre on the slam.
  - An IntroFX frame that throws is skipped, never frozen on screen.
  - **The wedge is alive** (`livingWedge` in DepthFX): a gradient flows
    through the accent triangle on a 5-step ramp of the accent (deep purple
    shade → accent → near-white highlight), at ~0.62 alpha so the halftone
    reads through. Tuning history (his notes, in order): "not too harsh" →
    "too subtle, more motion and contrast, keep the smooth blend" → "bands too
    narrow, make them flowy and wider, add a small dither". So now:
    - **Wide, flowing bands** (~0.85 cycles across the screen) moving outward
      from the vanishing point (5.2s), **warped by a slow wave** so they curve
      and sway, with the band axis itself swaying ±0.12rad; a cross-drift
      (11s) and a wandering light pool (slow Lissajous).
    - **Ordered 4×4 Bayer dither** between the ramp steps, in 3px cells, so
      blends resolve in small deliberate pixel steps — print/screen texture,
      intentional, never a smear.
    - Computed per pixel on a low-res CPU buffer, then scaled up unsmoothed:
      ~2ms at 1440×900, recomputed at 30fps and re-blitted between. No GPU
      readback, no per-frame gradient objects, never animate the wedge's own
      SVG fill. Menu only; follows the accent on selection.
  - **Every solid shape carries the same dither** (`DitherFX`, his ask: "give
    it some personality"). Plates, section bands, cards, BACK, collage tabs,
    quote, role ribbon, name banner, wedge tag and description plate each get
    a `canvas.dith` inside them (host `isolation:isolate`, canvas `z-index:-1`)
    so the host's own clip-path/skew/rotation shape it and type stays on top.
    Same field as the wedge — wide flowing bands, 4×4 Bayer, 3px cells (5px
    on the huge section bands) — each shape on its own phase. Two strengths:
    - **Colour shapes:** full ramp around their own colour, deep → highlight.
    - **Black shapes:** subtle sheen tinted 20% toward the current accent, so
      white copy stays fully legible. Don't push this one harder.
    Base colour is read live from the computed background (`.mItem` reads
    `--acc` when `.sel` so the dither flips on the cut, not after the 0.13s
    steps transition). `paintWedge` rewrites `textContent`, which drops the
    canvas — `attach()` re-inserts it; keep that if you touch either. Ticked
    from `DepthFX.draw` at 30fps, sine via a lookup table, and the menu shapes
    are skipped while a section covers them: ~1.2ms menu, ~1.4ms a section.
    To add a shape, add its selector to `SEL`.
  - **No SVG `url()` filter on anything that animates or is large.** The menu
    background used to run `#chromaSplit` live on a 172%-of-screen rotating
    layer: ~15M pixels re-filtered every frame, forever, starving every other
    animation. Now `BgRaster` rasterises the shard SVG once (during the intro's
    black-slate frames), bakes the channel split into a bitmap, removes the
    live SVG, and only the bitmap rotates (compositor-only). The 5s glitch beat
    is a redraw of that bitmap with wider offsets, skipped while a transition
    is running. The bitmap is sized to the window diagonal; it re-rasters if
    the window grows past that.
  - Section bands and the wedge use a red/cyan `drop-shadow` pair instead of
    the SVG filter — identical at the edge of a flat colour shape, GPU-cheap.
    They animate in right at the transition swap, which is where the old
    filter stuttered.
  - The SVG filter defs are deleted. The true channel split now lives only in
    canvas code (`IntroFX.composite`, `BgRaster.split`).
  - Intro paces on **rAF** (vsync) with a `setTimeout` watchdog for hidden
    tabs; the old pure-setTimeout clock judders against the display.
  - **Intro ASCII runs on the GPU** (`asciiGL`: a tiny WebGL pass reads the
    downsampled scene as a texture and picks glyphs in the shader). The old
    `getImageData` path stalled 10–22ms per band (64ms on the first) waiting
    for the GPU to finish the frame. After a few reads Chrome also demoted
    the tiny canvas to the CPU, turning every downsample into a full-screen
    readback. **Never read pixels back in the intro.** The 2D path survives
    only as a no-WebGL fallback. Worst intro frame is now ~1.7ms of JS. The
    downsample canvas must still not be `willReadFrequently`.
  - **The frame governor `Q`** (2026-11-09, his friends' laptops dropped frames, worst on CONTACT). Raymarched
    models cost per pixel, so their render scale is multiplied by `Q.s`, which steps down when real frames run
    long and back up with headroom (floor .45; integrated GPUs start at .7; `body.fxLow` below .8 drops the CSS
    fringe). Any new full-screen GL canvas multiplies its R by `Q.s`. DitherFX paints in a per-frame budget,
    never every shape on one frame. Judge on a real laptop GPU if one is at hand; headless is SwiftShader.
  - **Slow-machine test** (2026-11-10, his ask: "run tests on very low processing power … lower the processing power
    after each test"): `node tests/perf.mjs` walks every screen on throttled rigs (`gpu` software GPU, `phone` 6×
    slower CPU, `cpu` 6× slower laptop) and prints fps / p95 / % stutter per phase; `LADDER=4,8,12,16` re-runs the
    walk at each slowdown and prints one table; `PROF=1` names the top functions per phase; `SITE_DIR=… TAG=before`
    measures another build. Results in `docs/process/perf/`. Run it after any motion or rendering change. Rules it
    taught:
    - Q never throws slow frames away (it used to drop anything over 120ms, so a 5fps machine never stepped down),
      and it does NOT lower resolution when the main thread is what's late (measured per frame); it climbs back after
      ~1s of headroom.
    - DitherFX: shapes over 12k cells repaint alternate rows per pass; a machine that can't keep the budget refreshes
      shapes less often (to ~12fps) instead of dropping frames.
    - Per-pixel loops work out everything that doesn't depend on the pixel once per frame (CutGlow: 256 distance
      levels) and skip cells that never draw.
    - Never read a box (`clientWidth`) inside a per-frame draw: cache it with a ResizeObserver (SKILLS card).
    - Never decode or sample a whole photo library up front: the eye loads 48 random thumbs, swatches on lock.
    - A 2D canvas uploaded into WebGL every few frames is `willReadFrequently` (CPU-backed), or the upload is a GPU
      readback.
    - **Gaming-laptop pass, 2026-12-16** (his note: his friend's ASUS + OLED ran it worse than his Mac; his rule: "dont
      compromise on the quality … make adaptive to the hardware and the internet connection"; write-up
      `docs/process/perf/2026-12-16-gaming-laptop.md`):
      - Chrome on Windows puts pages on the integrated GPU and ignores `powerPreference`; a 144–240Hz screen runs every
        rAF loop 2–4× as often. So **every heavy loop asks `Q.due(key,now)` before drawing**: one beat, at most 120fps,
        a whole number of refreshes apart; motion stays on real time (never a fixed step per frame). `node tests/hz.mjs`
        must show no heavy canvas far over ~120/s.
      - **Cadence before sharpness**: late frames drop the beat 120→60 first, `Q.s` only after; back up in reverse.
        "Late" is judged against the beat, never the screen's own interval.
      - Edits: `NN-lite.mp4` (720p, `videos.mjs --lite`) plays only on clear evidence of a slow line (data saver, 2G/3G,
        our own files under 6Mbps) or when the full one stalls (swap in place). Chrome's `downlink` alone never decides.
      - `?fps` shows the GPU actually used, screen Hz, beat, real fps, sharpness, connection and model build times.
    - **Lag pass, 2026-11-14** (his note: "the hosted website has alot off lag during transitions", worst on CONTACT):
      - Never change a full-screen GL canvas's size on a pulse. The phone's render scale followed each ring and buzz, so
        the canvas was re-allocated four times a ring (`size` was CONTACT's top cost). One size holds per stage.
      - The models are built BEFORE their page opens (`Warm`): shaders compile in the background while the menu idles
        (KHR_parallel_shader_compile), then one 1px draw. A new model adds a `warm(done)` and joins the queue in
        `cascadeMenu`.
      - No box read in a draw applies to every model (`cw()` / `chh()` in MonitorFX and PhoneFX, `bw`/`bh` in CamFX), and
        `upright()` is cached per resize.
      - Tried and dropped: `createImageBitmap` per photo for the eye's swatches (it blocked for longer than the read it
        replaced).
  - **The intro's opening draws every vsync** (the chained phase + the first
    7 frames after the snap, up to `SMOOTH`): smooth S-curves on a 24fps clock read as lag (his note). From
    the fan slam on, frames render only on a new 24fps frame, on 2s; that
    stepped look is deliberate and stays.
  - Transitions: one at a time (`TransFX.active()`), timers owned per run,
    canvas swallows input while up. A second transition used to get killed
    mid-retract by the first one's cleanup timer. The transition canvas is
    only reallocated when the window size changes.
  - Loading: Plex Mono is a non-blocking preload (a blocking third-party
    stylesheet held the page blank); the logo-font wait is capped at 250ms;
    the ABOUT portrait is stored grayscale+alpha (-21%, visually identical),
    `fetchpriority=low`, and sits on its own layer (`.cutWrap` will-change).
  - **The ABOUT sticker is baked** (`bakeCutout`): outline, red/cyan ghosts
    and drop shadow are drawn once into a canvas from the plain cutout, and
    the canvas replaces the `<img>`. As 11 stacked CSS drop-shadows it was
    rasterised at the moment ABOUT appeared — the transition's swap — and the
    transition froze for about a second (he reported this). Runs 560ms after
    `settle()`, with `openSection` forcing it as a backstop. The CSS filter on
    `#cutout` is only a fallback if the bake fails.
  - Return/Enter goes back from a section (with Esc and Backspace). It used
    to be ignored there, which looked like the page had frozen.
  - **History:** each open section is a history entry (`#about` etc.), so the
    browser Back/Forward buttons move between menu and section. UI back (BACK
    button, Esc, Return) goes through `goBack()`, which walks history so the
    two never disagree; `popstate` drives the screens. A reload on a hash
    starts clean on the intro.
  - **Timing runs on the frame clock** (`later(fn,ms)`: rAF poll + setTimeout
    fallback, first one wins) for the transition swap/cleanup and the menu
    cascade. Browsers ration setTimeout in background-treated tabs while rAF
    keeps running. A menu click during the cascade is queued (`pendingOpen`),
    not dropped.
  - **The Claude preview pane is not a valid playback surface.** It runs the
    page as a background tab and was measured at 1–2 fps at times, which looks
    exactly like stuck transitions. Judge motion in a real Chrome/Safari tab.
  - `?frame=N` scrub mode resumes on any click/key and strips itself from the
    URL — he once landed on a stale `?frame=16` via the Back button and was
    stuck on a frozen frame.
- **Older glitch:** clip-path slices and skew jumps live in the intro hit
  ONLY. The settled logo does a smooth 6s breathing glow (`logoBreathe`).

## The motion — this is the part that matters most

He is a motion person. Timing is the deliverable.

**The intro was rebuilt (Oct 2026) from his second reference set** — two
pop-art explosion title intros (an emblem burst and a "CRUMPLE" title card).
His brief: explosive composition, electric colour, pop-art comic textures
(halftone, print stripes, ASCII dithering), chromatic aberration, glitching,
background shapes expanding/shattering/morphing frame by frame, motion
aggressive and rhythmic. The earlier beat-for-beat recreation of his own logo
video is retired.

It is **one canvas** (`IntroFX`, `#introCv`), not DOM/SVG — per-frame shape
regeneration, real RGB channel splitting, slice glitches and ASCII dither
aren't practical any other way. Each frame: scene → RGB split (red and
green+blue channel buffers offset and added back) → horizontal glitch slices
→ ASCII bands.

**The cadence is the look:** a 24fps clock, and every shape re-rolls **on 2s**
(seeded RNG per 2-frame step, so a step holds identical across both frames).
That stepped timing is what reads as hand-drawn impact frames. Don't smooth it
into tweens.

| Frames (24fps) | Beat |
|---|---|
| 0–1 | Black slate |
| 2–27 | **Chained, in real 3D**: JATIN (an extruded slab) and the chains (flat pixel-piece plates) fly in out of depth, sway, and show parallax: each strap runs in front of the face on one side and behind the slab on the other. **Zero-g float to f22**: the chains hang slack in drifting S-curves (pinned at the word and at the frame corner) and the word turns lazily. **The yank, f22–23**: slack gone in a frame, then the thud, the word jolts square, RGB split spike, sparks where the anchors bite. **Strain f25.4–27**: squeeze, tremble, slices. Every vsync |
| 28 | **SNAP = the fan slam's crash frame.** White flash frame, shockwave, speed lines, impact bursts; every link flung in 3D (out of the centre, toward the lens, tumbling, with a dithered smear). **The name stays**: it takes the hit (punch scale, big split) while the slam crashes in around it. Camera jolt. Debris gone by ~.6s |
| 28–41 | **Fan slam** (no black gap, no build): the fills, yellow bolt wedge, cyan swoosh and speed streaks, with the name holding centre and re-rolling on 2s |
| 42–43 | Starburst whiteout (the name still drawn over it), then the field ignites |
| 44–65 | **Hold**: logo slammed centre (extrusion + 6 tinted ghosts) over a black crumpled star that re-shatters every step, on a green/magenta field. **Beat every 8 frames (180bpm)** at f48, f56, f64: scale punch + split spike + slices + an ASCII band |
| 66–71 | Crumple-out: logo squashes, star collapses, pixel-block datamosh |
| 72 | `END` → `toMenu()`; tail frames run under the transition, `IntroFX.stop()` removes the canvas behind its slam |

- **The opening is a set-up, not filler** (he rejected a version of random
  sparks on a HUD as "empty and random, no intention"). It is now the chained
  lock-up: the tension is the intention, and the snap is what unleashes the
  rest. The earlier neon-outline "build" that previewed the slam's geometry
  is GONE (his note, Oct 2026: after the break the name must not disappear,
  and it must continue straight into the chaos — the build left a black screen
  with lines). `CH`/`OFF` in `IntroFX`: the snap lands on the slam's original
  crash frame, so every beat keeps its original internal frame number, offset
  by `OFF`.
- **The chained opening is real 3D** (his notes, Oct 2026: "same chain break
  as the computer", then "it feels flat — make the chains and name 3D"). A
  small WebGL scene, no library: `init3` / `makeScene3` / `chain3D` /
  `debris3`, drawn into the scene canvas so the RGB split and slices still
  apply on top. Falls back to the flat 2D chain (`chainFrame`) without WebGL.
  - **World units are CSS px**, screen centre at the origin, +z toward the
    viewer, camera at `Fz = 1.45·H`. At z=0 one unit is one px, so the slab
    at rest lines up with the 2D logo the slam takes over with (face at z=0).
  - **JATIN is a slab**: 22 stacked silhouette layers for the thickness
    (alpha-tested, depth buffer sorts), dark purple → black ramp, three offset
    colour ghost planes behind, the white face on top with a dithered acid
    glint sweeping across. The face/side bitmaps come from `makeLogo`.
  - **The chains are two X straps round the word PLUS four anchors, one per
    corner, all bolted on and taut until the snap.** (He asked for the straps
    to stay: "i do like logo being chained up".) **The straps hug the slab and stay inside its silhouette** (tilt ±.2 rad,
    half-length .44·width: at ±.3 / .5 their turnaround lobes poked out past
    the J and N as horns — "why is there extra chain spiking up around the
    logo"). The anchors leave the word gently (slack ramps in over the first
    ~40% of the run) so there's no kink at the slab. The straps also sit
    just proud of the face and behind the back (`b = depth/2 + .32·pitch`); at
    `fs·.2` they bulged off the logo and he said they should be "closer to the
    logo model as it is stuck to the logo". Each anchor starts INSIDE the slab
    (at ±.3 of the word's width, ±.12·fs), so its first link is hidden in the
    letters, and runs on the straight line through the screen corner and out
    past it; all four mirror each other (the top-left once ended short of its
    corner). Link pitch is constant whatever the length and the chain always
    runs past its far end, so it never opens a gap at the word, even while the
    whole lock-up flies in from depth.
  - **CLICK ANY BUTTON** (his ask, Oct 2026: keep the float going until the
    user starts it, "click any button" blinking under the logo like a game).
    The live intro runs to the yank (f22) and WAITS there: the timeline clock
    stops, a separate float clock (`ffl`) keeps the chains and the word
    drifting. `#pressAny` (a DOM element under the word, in **VT323** — his
    reference was a crisp pixel face, "Click on" — with a hard ink drop, a
    SUBTLE hard-step blink — 1 ↔ .5 opacity every 1.5s, smallish type; at
    full on/off and bigger he asked for it smaller and subtler) appears once the word has landed (f8).
    Any pointer press or key (not bare modifiers / Tab) releases it: the
    timeline resumes AT the yank that instant, so the pull is the response to
    the press. Presses before the prompt shows are ignored. `?frame=N` is
    unaffected (scrub never waits past N≥22). Anything that scripts the live
    intro (snapshots, tests) has to press a key — `snap.mjs` does. There is
    no auto-timeout.
  - **Zero-g, then the yank** (his ask, Oct 2026: "the chains float like
    zero gravity, then suddenly and quickly tighten up, then the break"; the
    chained phase grew from 18 to 26 frames, `CH=28`, so the float can be
    read). Slack is a path, not a pose: each anchor is the taut line plus
    drifting S-curves (`G.slack`, `G.fr` in `links3`), zero at the word and
    at the frame corner, links walked along the curve at constant pitch. The
    slack drops `(1-yk)^1.5` over 1 frame at `Y0 = CH-6`; the word's float
    (yaw/pitch/roll/bob) is cut at the same moment, so the jolt is the beat.
    A softer, slower tighten loses it. His second note: the float was "too
    flowy" and should be SLOW — gentle curves (amplitude .06·length, waves at
    ~.8 rad/s), slow drift — so the contrast with the pull is the beat. **The
    pull has weight**: once fully taut the lock-up rings — a damped THUD
    (`th`, ~10Hz, gone in ~4 frames) on camera jolt, yaw, roll, scale pop and
    a push back in z, with an RGB spike on each swing — then the strain
    tremble builds to the snap.
  - **Link SHAPE is the 2D sprite first** (his order: shape, then texture).
    A flat plate, not a tube: the ring is the stadium 15×7 cells with a 9×3
    hole (`stad(.364,.318)` / `stad(.273,.136)`), the bar is the same plate
    seen edge-on (15×3), pitch 11 cells. Rings are turned to face the lens as
    squarely as the chain's direction allows (`links3`), bars are edge-on
    between them; a diagonal run otherwise shows every ring edge-on and the
    chain reads as rope. The red band on the left of each ring at the snap is
    the intro's own RGB split, not part of the link.
  - **Texture: Bayer dither, not halftone** (same colours). The face
    gradient steps across the link in ordered-Bayer cells; the 2D chains'
    fine ink dots are NOT used here. The chain layer renders into a
    small corner of the canvas, one texel per sprite cell, and is blown up
    unsmoothed (`blitChains`): the stepped pixel-piece silhouette. Faces are
    flat gradients across each link (rings acid→green, bars cyan→deep), a thick
    black ink rule, then the red/cyan fringe laid over it in 2D. No smooth lighting (an earlier toon + Bayer shaded
    version read as a different chain). The slab is drawn depth-only into the
    chain pass so chains pass behind it.
  - **Debris** uses the same meshes: each link keeps its place at the break
    pose and is flung out of the centre + toward the lens, tumbling about its
    own axis, under gravity, fading by dithered discard (not blending), with
    one trailing smear pass. Precomputed at the break pose, so every frame is a
    pure function of time and `?frame=N` scrubs it.
  - Straps wider or a third horizontal band bury the name — keep to the X of two.
- **`?frame=N`** freezes the intro on frame N — scrub it like a timeline.
  Use it to check any beat; the live intro is too fast to judge by eye.
- The clock is rAF with a `setTimeout` watchdog, and frames are derived from
  elapsed time: rAF stalls in a hidden/throttled tab and the menu would never
  arrive. A throttled tab drops frames but still lands on time.
- The wordmark is pre-rendered once in Cyberway Riders (main face + ghost
  tints) so frames only blit. `start()` waits up to 800ms for the font.
- Intro motion stays in the intro. **The menu does NOT re-roll** — he cut idle
  flicker twice. The menu field carries the references' *look* instead:
  stripe/hatch print fills on ~45% of colour shards (never the black wedges),
  wireframe scribbles and pixel stickers (`addFurniture`), all static and
  turning with the slow `bgSpin`.
- Strobing/whiteout content: `prefers-reduced-motion` skips the intro.

## Layout rules

- **The wordmark holds center through the whole intro** and slams there. It
  only relocates at the intro→menu handoff, and only *behind the transition slam*
  as an instant cut — never a visible tween, never drift. (This supersedes the
  older "never moves" rule: he asked for a dedicated menu screen, so the name
  docks to the top-left as a corner mark once the menu owns the screen. Do not
  animate that move; the transition must cover it.)
- **The menu is a Persona-5-Royal system menu** (his explicit ask, with his
  palette as the twist — accents instead of P5's red):
  - **Four plates in a diagonal staircase** (his sketch, Oct 2026): each
    plate bleeds off the left screen edge, each one down is `--step` shorter,
    and its right end is cut on a `--slant` matched to the step, so the cuts
    line up into ONE continuous diagonal down the stack. Solid near-black,
    white display type, small accent number. The step is capped by CONTACT —
    the longest label sits on the narrowest plate — so it's shallower than
    his sketch; steepen it only if the bottom word still fits
    (`scrollWidth - clientWidth` on each plate must stay 0). The old
    lightning-notched left edge is gone (it would be off-screen). **No sub-label inside the
    plate** — it was redundant with the wedge tag and its right-alignment was
    forcing the plates wide; removing it is what freed room for the heading.
  - **Selected plate floods with its accent color**, type flips to ink, and it
    scales up 1.09 from its LEFT edge (transform-origin left — it pushes out
    to the right, never pulls the off-screen edge into view) with a black
    drop. Hard `steps(1)` colour cuts, no fades.
  - **Chromatic aberration burst on every selection change** (`chromaBurst`):
    red/cyan channels rip ~13px apart and collapse back in 0.4s, on both the
    plate silhouette and the giant wedge word. It's a one-shot per change —
    `filter` must land on the resting drop-shadow so nothing lingers split.
    This is the *only* sanctioned glitch motion; it fires on input, never idle.
  - **The giant wedge is the signature.** A huge left-pointing triangle
    (`#wedgeTri`) in the selected item's accent + halftone fills the right of
    the screen, with that item's name slammed across it in enormous type
    (`#wedgeWord`), a sub-tag, and a one-line **description** per item
    (`data-desc` on each `.mItem`) — heading, tag and copy live together in
    `#wedgeText` so the block scales as one. It **re-slams on every selection
    change** (smear → overshoot → settle).
  - **The heading clears only the plates level with it** (a 25–67% height
    band) — with the staircase, the long top plate sits above the heading,
    so clearing the widest plate would waste the wedge. A selected plate's
    right edge is `left + 1.105 × width` (1.09 scale + 1.5% shift).
  - **The heading is measured and fitted, not guessed** (`fitWedge()`). It
    measures the word at a 100px reference and solves for the size that fills
    the gap between the selected plate and the screen edge, then does a
    corrective pass on the real painted box. Per-glyph divisors were tried and
    binned — they can't adapt to viewport or word length, and they left half
    the wedge empty on wide screens. He asked twice for this to fill the
    space; keep it measured.
  - **Never call `getBoundingClientRect()` inside `fitWedge()`.** `wordSlam`
    starts at `scaleX(1.7)`, so a rect read while any slam is in flight comes
    back ~70% too wide and collapses the heading to the floor size — rapid
    arrow-key navigation reproduced it every time. The fit uses `scrollWidth`
    and `offsetHeight` only (layout metrics, transform-independent) and
    predicts the painted width as `textWidth + WEDGE_SKEW × height`. Keep it
    that way. (This also applies to any debugging you do: finish the
    animations first or your measurements will lie.)
  - `scrollWidth` on a full-width block returns the **container** width, not
    the text — `#wedgeWord` needs `width:max-content` or the fit under-sizes.
  - **Paint the wedge before it is ever shown.** `paintWedge(item)` sets
    accent + heading + tag + copy + size with no slam, and `cascadeMenu()`
    runs it for item 0 up front. `select(0)` is ~670ms behind the reveal, so
    without this the wedge sits on the CSS accent fallback for most of a
    second — it showed as acid yellow before flipping to cyan, on both first
    load and back-from-section. The CSS fallbacks are also pointed at item
    0's cyan, not acid; if the first menu item ever changes, move them too.
  - **`#wedgeText` is hidden until `fitWedge()` has run** (`.fitted`), and
    the handoff sizes it on adding `body.menu`, behind the transition slam. Without both, the heading paints at the CSS fallback size and
    visibly pops a moment later — he reported exactly that. There's also a
    re-fit on `document.fonts.ready`, because measuring before Cyberway
    Riders lands uses fallback metrics.
  - Long labels come out smaller than short ones — that's filling the same
    box, and it's what P5R does too. `fitWedge()` no-ops below 760px; mobile
    keeps its own CSS sizing.
  - **The wedge narrows to a point at mid-height on its left edge**, so
    anything below centre needs to sit further right or it falls off the
    accent onto raw shards. That's why `#wedgeText` rides above centre
    (`--wtop:46%`).
  - **Tag and description are one block, offset right** — both at
    `margin-left:34%` so their left edges line up, sitting together under the
    right of the heading and filling the ground that was empty there. Keep
    them matched; he asked for the tag to move over to join the copy. They go
    flush-left again on mobile. `#wedgeText` uses `right:0` (not a fixed
    width) so those percentages resolve against the real available space.
  - P5 stars pop on each selection change; everything recolors to the accent.
- Per-item accent: ABOUT cyan, PROJECTS pink, SKILLS **chrome** (steel `#c3cadf`, his call 2026-11-07: the card's metal, so the card is the only colour on its page), CONTACT acid. A grey accent dithers through the card's mirror ramp (black → steel → white) on the wedge, the stripe and the plates, not the usual purple-shade ramp.
  Order is the section order, top to bottom. **EXPERIENCE was removed** (his
  call, Oct 2026) — menu item, section, accent and world entry all gone;
  numbering is 01–04.
- **Class handoff (`.in` → `.done`) is driven by a timer, not `animationend`.**
  The event doesn't fire reliably when the tab is throttled, and a stuck `.in`
  pins the selected plate's transform. Same rule as the old opacity bug:
  visibility lives on classes, never inline.
- **Flicker is found on film, not on stills** (2026-11-14, his note: SKILLS on his phone was "glitchy … the back ground",
  and "since u view the page through only stills u wont be able to notice"). `node tests/flicker/film.mjs <tag> [engine]
  [idle|bar|scroll] [section]` films a section on a phone frame by frame; `python3 tests/flicker/diff.py tests/flicker/out/<tag>`
  prints how much of the screen changed between frames and where. What it found: on an upright phone only a narrow strip
  of the SKILLS chrome band shows, so its black-to-white mirror ramp filled the strip with one tone at a time and the
  whole background pulsed dark, pale, dark. There the band stays steel (`CHROME_PH`) with tighter bands. A shape that
  shows only a sliver of a wide dither must not run a full black-to-white ramp.
- **Nothing writes a CSS variable every frame on a resting page** (2026-11-14, his screen recording of SKILLS: the steel
  band, BACK and the plates dropped out for single frames). The card's foil "breathed" (`--fx` on a slow sine), and each
  step re-drew both faces, the edges and the whole page behind them 13 times a second; a phone that can't keep up drops
  whole layers for a frame. The foil holds now. `node tests/flicker/raster.mjs <section>` counts re-draws per second on an
  idle page: it must print 0. Idle motion lives on canvases and transforms only.
- **The menu world is off while a section covers it** (`body.under`, 2026-11-14, his second SKILLS recording: "alot better
  but still requires some fixing"; the band's lower strip still blinked out about once a second). The menu's layers
  (shard bitmap, its double-size print screen, triangle, plates, corner mark) stayed alive under the opaque section; a
  phone short of picture memory drops pieces of the layers on show. `under` goes on at the swap and comes off BEFORE the
  transition back starts. `node tests/flicker/layers.mjs <section>` lists the layers a page holds: a new full-screen
  layer has to earn its place.
- **A phone held SIDEWAYS takes the desktop layout** (2026-11-14, found by the browser sweep: sideways, the phone layout
  buried the menu heading, the ABOUT camera and the SKILLS card). The phone layout is for an upright phone only: JS asks
  `upright()` (width ≤760 AND taller than wide), CSS uses `(max-width:760px) and (orientation:portrait)`. Never test
  `innerWidth<760` on its own again. One block at the end of the stylesheet, `(orientation:landscape) and
  (max-height:480px)`, lets the pieces with a minimum size go smaller: the corner mark drops its role line, headings
  shrink, the ABOUT plate's type shrinks, and on SKILLS the card stands BESIDE the heading with the words hanging off it
  and the hint bottom-left. Audit sideways at 667×375, 756×308, 756×352 and 838×390.
- **Phone layout rules** (2026-11-09 pass, checked at 390×652 = his visible iPhone area, 375×560 and 430×800):
  the menu heading block is fitted between the corner mark and the top plate (`fitWedgePhone`); the ABOUT lens sits
  clear of BACK with the whole camera on screen; the SKILLS card hangs off the heading. Audit phones at the
  VISIBLE height (browser bars included), not the device height.
- **BACK sits top-left on every page** (his ask, 2026-11-08), a compact tab at `--backTop` (2.4vh). Headings drop to
  `--headTop` = max(7vh, BACK + 52px) to clear it, and everything under a heading hangs off `--headTop` (`.secBody`,
  the SKILLS card, which also shrinks on short screens so its chrome horns clear the heading). Phones use a smaller
  BACK so it clears the ABOUT camera.
- Sections open **over** the landing, with a slammed-in wonky header and
  staggered cards.
- **Every section wears its menu item's colour and the menu's layout** (his
  ask: continuity and balance). `#sec-*` set `--acc` to the item's accent
  (ABOUT cyan, PROJECTS pink, SKILLS chrome, CONTACT acid), and everything
  "accent" inside reads `var(--acc)`: card titles, bullets, meta tags, chips,
  scrollbar, BACK, and the ABOUT poster details (title's small word, bubble
  highlight, name letters, banner glow, stars, the baked sticker rim). The
  old two clashing colour bands per section are gone: `.secWedge > .secBand`
  is the menu's triangle, the same geometry as `#wedge` (right-anchored 64vw,
  polygon 0,45 / 100,-22 / 100,162), the same accent and the same dither. It
  sits exactly where the menu's triangle was, so it carries straight through
  the transition. The wrapper carries the red/cyan edge, because a filter on
  the clipped element would be clipped away.
  - Accent text on the accent triangle vanishes. The title's small word drops
    the glitch split (cyan on a cyan fringe smeared), and the copy's
    highlight is an accent marker strip with ink text, not accent text.
  - PROJECTS / SKILLS / CONTACT also carry the menu chain (see Chains).
- **Every screen change is `TransFX`** (`doTransition(mid)`): the intro's
  opening in miniature, on a canvas (`#transCv`, z60). It replaced a sliding
  colour-band wipe ("just a slide"), then a shatter version he rejected in
  favour of **matching outlines, more impact, shorter**. It's symmetric —
  shapes leave the way they came:
  - **0–190ms trace**: neon outlines whip in along their own axis, staggered,
    on the intro's S-curve; the outgoing screen dims behind.
  - **190–214ms flash**: one white impact frame, black plate outlines.
  - **214–240ms slam**: fills land oversized (1.14) and snap to rest with a
    wide RGB split. Fully opaque; `mid` (the swap) fires at **240ms**.
  - **240–520ms retract**: fills drain off downstream (t², moving from frame
    one), reverse stagger; each outline holds a beat behind its fill, then
    un-draws from its tail.
  - Plates are 1.5× the screen diagonal, so the retract must travel ~.95 of
    their length to clear the frame — less, and they pop off instead.
  - Plates tile with 3px overlap (no seams). Draw rides rAF; `mid`/cleanup
    ride `setTimeout`. `TransFX.peek(ms)` freezes it for checking. Reduced
    motion skips it.
- **ABOUT is the handycam projector** (2026-11-08, his reference + drawing; concept
  `docs/concepts/2026-11-08-about-handycam/`). It replaces the "Have you seen this DIRECTOR?" poster (stills
  `2026-11-08-about-before-handycam`; that page is in `.local/snapshots/2026-11-08-phone-round26-index.html`). His
  words: a camera "makes a projection from it's lens", the stripes "angled like in the refrence with a similar 3d
  handycam"; his drawing put his photo in the beam (blue) and two chains across it (green). The composition IS the
  design:
  - **Everything hangs off one point, the lens** (`AboutFX.layout`, JS, not CSS). Desktop: the lens is at
    (.28W, .25H); the beam's top edge runs out to (W, .69H) and its bottom edge to (.49W, H). Phone: the lens is at
    (.4W, .165H), the top edge runs to (W, .36H) and the bottom edge to (0, .6H). The beam is the section's own
    triangle (`.secBand`, cyan, dithered), clipped between the edges, so the menu's colour carries.
  - **The old banners ARE the beam's edges**: pink along the top edge, purple along the bottom. Each is thin at the
    lens and widens outward (`band()`). They keep the ink drop, the paper rule, a notch two thirds out, the red/cyan
    edge and `DitherFX`. There is no text on them; his "no text on the banners" call stands.
  - **At the lens** (`.cgLight`, `.cgDeco`): a white light fan in Bayer steps inside the beam, a misregistered
    palette halftone burst, a magenta glitter flare and an acid bolt off the top band. All of it is drawn once per
    layout; nothing idles.
  - **The camera is `CamFX`**, raymarched like the phone (one shader, no library):
    - lavender pearl metal, with the site's ink dots printed on the model in object space;
    - the body flows into the lens barrel; ribbed focus ring, chrome trim, a body-coloured hood with a black rim,
      coated glass;
    - a closed flip-out screen carrying a raised pink enamel heart (the reference's heart);
    - viewfinder with eyecup, zoom rocker, a red REC lamp.
    **The camera can't be grabbed.** Round 11 added a drag; he had it removed in round 12 ("just remove the grabbing
    mechanic and go back to the previous state"). The lens is a fixed point.
    `place(lens,size,dir)` pins the hood's mouth on the lens point and AIMS it: the roll is solved so the lens axis
    runs down the beam's centre line on every layout (round 10, his note: the projection came out "at a weird angle"). Pose `REST` faces down-right into the beam with the
    near (heart) side showing. It holds still after landing; no cursor follow (world rule).
  - **Entrance (round 6, his drawing):**
    - **The camera ROLLS in on one smooth move** (round 7, his note: "rolling in smoothly like how other 3d models
      come in"). One ease-out cubic over 1s, like the computer and the phone. It starts small and far bottom-RIGHT,
      takes a full roll that settles, swings close past you head-on (the lens nearly filling the middle) and glides
      back to its spot along one curve. No stop, no jolt: round 6's rush → jolt → pull-back read as stop-start.
    - **The projector throws a BEAM OF LIGHT** (round 8, his note: the quick white ray "is just flicker").
      - At .96s the lens flares, and a white-hot shaft with a dithered glow reaches out over the fields
        (`AboutFX.fan`, Bayer steps, `.cgLight` at z4 while it plays).
      - It reaches the frame edge at 1.2s still moving, and spreads THAT frame (1.2–1.6s, ease-out) as its core
        cools into the projection's fan. The cyan beam, the stripes and the fields open with it (`apply(open)`).
      - No hold or ease-in between the beam and the spread (round 9, his note: "a small gap").
      - It ends exactly on the fan, so there's no cut.
      - The glow round it is a band of fixed width off the beam's edges (round 13). Sized off the beam's angle, it
        swept dither over the fields as the beam spread and read as flicker.
    - **Then:** he lands at 1.48s, the chain feeds in at 1.64s, and the words pop by about 1.95s.
    - Scrub with `CamFX.hold(ms)` + `AboutFX.hold(ms)`.
    - Fields and beam are cut at the frame in angle order, so no opening leaves a gap.
  - **Portrait:** his right arm leaves the photo at its right edge, so that edge sits on the frame's right edge
    (the photo hangs off it). Desktop `--ph:min(55vw,96vh)`, head ≈69vw, its top about 31vh, poking above the top
    band like his drawing. Phone: head ≈62vw, bottom −4vh. If you move or scale it, keep the cut off-screen. Accent
    rim baked by `bakeCutout` in `--acc`.
  - **The portrait's glow is a dither that flows outward** (`CutGlow`, his ask, Oct 27): unchanged, in `.glowWrap`
    at z6, just under the portrait.
  - **The fields lie still UNDER the beam** (round 14, his flicker clip): full frame, never re-cut. Only the beam
    re-cuts while it opens. Re-cutting a big masked, dithered layer every frame made the browser drop tiles of it,
    and the depth grid flashed through. The depth grid (`#fxCv`) sits over the light, cut once to the open beam
    (`--beam`), and comes on with `.lit`.
  - **Nothing outside the beam is empty** (round 2, his scribbles: "the whole part to be covered"). Two dithered
    fields: pink above the beam, purple on the camera side, split on a ray from the lens to the top-left. They're
    a shade DEEPER than the bands (`#b81d66` / `#560c80`), or the stripes vanish into them. z3, under the print screen.
    Where they meet they BLEND (round 3, his ask: "merged like a gradient smoothly"). Both take the whole
    outside-the-beam clip, and the pink one is faded by a linear mask across the split ray. No hard seam.
  - **Chains (his green lines):** each chain canvas carries its own path in `data-path` (fractions of the section,
    Catmull-Rom smoothed in `ChainFX.drawPaths`).
    - Chain A (z8) sweeps up across the bottom, in FRONT of him.
    - Rounds 3–4 cut every chain. **Round 5: ONE chain on his drawn path, in perspective like the menu's**
      (`ChainFX.about`, `RUN_D` / `RUN_P`). It starts small and far in the beam, goes behind his head (`.cgRunB`,
      z6), loops right over the pink band, then crosses in front of him (`.cgRunF`, z8) and runs huge off the
      bottom-left. It feeds in from the distance at .82s, then scrolls toward the viewer.
    - Same slam and scroll as before.
  - **Layers:** beam z1 < light z2 < print screen z3 < chain B z4 < bands z5 < flare and glow z6 < portrait z7 <
    chain A, bubble and sparkles z8 < tags and camera z9 < BACK z10.
  - **The description is a silver plate like the name** (round 15, his ask): paper dithered silver, ink rule, ink
    drop, ink type in real Plex Mono italic 700. The spike is ink outside, silver inside.
  - **Copy and layout:** the speech bubble sits IN the beam on desktop, between the purple band and him (round 17,
    his box: 20–55% across, 44–75% down, 34vw wide), its spike pointing at him. The cyan marker is a static, subtle CRT strip (round 18: pale cyan, faint scanlines, small glow)
    (scanlines, grille, glow, a fringe under 1px). JATIN big in the pink field top-right, above the beam (round 3, his box); DIRECT · SHOOT · CUT right of his head; BACK top-left like every page; The DepthFX vanishing point is the lens (`SECTION_WORLD`), so the streaks radiate out of the
    camera.
  - Small type uses a 1px glitch split; the 4px split doubled the letterforms.
  - Phones: the bubble ends at or under 49vw (border-box, 46vw from 3vw); his face starts ~53vw (his note: "my face being cover").
  - Phones: the bubble sits BEHIND him (z6 under the portrait's z7; his note, 2026-11-14: the box sat "above my picture … just layer it back"). His hair overlaps its right corner, so the copy keeps a wider right margin (1.5em) and no word hides behind him. Check 390×652, 375×560 and 430×800.
  - Audited at 1440×900, 1440×700, 1280×800 and 375×812.
- **Pixel-piece chains** (`ChainFX`, his ask from the same poster): chains
  built from the site's own pixel "puzzle pieces" (the stepped stickers on the
  background field) instead of real chain links. Each link is a stepped pixel
  ring/bar sprite: gradient face (acid→green rings, cyan→deep bars — the two
  gradients from his logo video), a tonal ink screen at the halftone angle,
  black ink rule, red/cyan split fringe. **The screen is printed INTO the face
  and tonal**: clipped to the link's own cells (never on the rule or the
  fringe), pitch .42 cell, dots swelling toward the shaded end and nearly gone
  in the highlight. His note: the old uniform 50% dots at .85 cell, laid over
  the fringe too, "look too much like an overlay rather than a texture, and
  a bit too big". Face-on rings alternate with edge-on bars,
  drawn in chain order so every bar crosses over one ring wall and under the
  next — a real interlock without masking. Sprites are built once per size.
  - **Menu: one endless chain on HIS drawn path** (`ChainFX.menu`, from his
    second red-line sketch, Oct 2026). Origin: tucked under the accent
    triangle, low on its LOWER-left edge. It comes out heading left, loops up
    behind the plates, over the top of the wedge, round the right side and
    down under the description box, crosses in front of its own start, and
    sweeps toward the viewer off the bottom-left. **It grows from small/far
    to huge/near the whole way.** That perspective is the point. Links scroll
    along it endlessly (~1.15 links/s, surging on a menu move); link spacing
    grows with link size so it stays locked.
    - History: a slow inward spiral that faded links in and out was rejected
      ("slowly come out transparency"). A flat ring round the wedge came
      next. Then a traced-point version of his first sketch, which he called
      **crooked**: wobbles and corners from tracing, and it started on the
      wrong (upper) edge.
    - **The curve is a Hermite spline through six key points with explicit
      tangents** (`MKEYS`, in his sketch's 1674×1952 pixels), so every joint
      is smooth. Don't go back to traced points.
    - **Nothing fades. It comes OUT OF THE LIGHT** (his note, 2026-11-09: it
      "looks like it coming out of nowhere"; the old start was clipped on the
      triangle's lower edge). The path now runs back from the old origin to
      the world's vanishing point (`menuVP()`, or `SECTION_WORLD` in a
      section), with the links shrinking to a tenth of a pixel inside the
      bloom. Under ~.8px a link is drawn as a sliver of its ring colour: the
      sprite there is all ink rule and read as a crack. The frame edge takes
      the end: the path runs one screen past it.
    - y scales with height. x hangs off the RIGHT edge and stretches by the
      geometric mean of the two ratios, so on 16:10 the loop stays round
      instead of flattening into an oval, and still reaches behind the plates.
    - Own canvas `#chainCv` at z19: above the black plate panel (z18, which
      would swallow the near end), below wedge copy (z20), plates (z22) and
      hint (z24). Drawn from the DepthFX loop, menu only.
    - Sprites are built at 8px cells and scaled down, so the near links stay
      crisp at ~3× size.
    - **It recolours with the selection, on the same hard cut as the
      triangle** (`ChainFX.accent`, called from `paintWedge`). Rings run
      highlight→accent and bars run accent→deep shade, the triangle's own
      ramp. The ink rule and red/cyan fringe keep it separate from the
      same-coloured wedge. Sprites are cached per palette.
    - **The chain follows into PROJECTS / SKILLS / CONTACT**: same path, same
      triangle, that section's accent. `#chainCv` is moved into the open
      section (`.inSection`, z4, right after `.secWedge`, so the heading,
      cards and BACK paint over it) and back to the body for the menu. ABOUT
      has its poster chains instead, drawn in its accent.
  - **ABOUT: whips in, then scrolls.** Two `.cgPath` canvases follow his drawn lines (see ABOUT). On entry
    (`ChainFX.slam`, 820ms in, as the light lands) they whip in along their own length in three hard steps on 2s
    (83ms), each with a wide RGB split collapsing to none. Then they keep scrolling, ~0.9 links/s. The offset wraps
    at two links, so ring/bar parity never flips. The loop stops when ABOUT closes; reduced motion draws them static.
- **PROJECTS has a 3D retro computer** (`MonitorFX`, `.pcCv`). He gave a
  rendered reference: a stylised vintage monitor with a soft rounded beige
  plastic shell and a deep bezel, resting on a flat desktop base station
  with two knobs. This is step 1. **Step 2 (next):** it zooms into the
  screen, which becomes a small custom OS with folders Flux Magazine 1, 2
  and 3, Outstation, and BTN.
  - **No library.** One WebGL fragment shader raymarches a signed-distance
    model; three.js would break the one-file, no-dependency rule. SDF rounded
    boxes ARE moulded plastic, and it gives real soft shadows + AO.
  - Model (object units, y up, +z to the viewer), after his first notes
    ("edges too rounded", "sides should align with the base", "knobs are
    pointy — the reference's are flat-topped cylinders, like buttons"):
    - shell = **two mouldings** (his side-profile reference): a front
      frame (z .08–.5, half .62×.52, r .06, flush with the base's sides) and
      a slightly narrower rear housing (half-width .59) whose **top slopes
      down toward the back**. It now reads as a computer, not a box.
    - **hooded bezel**: the front face leans back toward the bottom (about
      .07 over the height), so the top border overhangs the glass like a
      hood and the bottom border sits further in. Borders thin (≈.04 sides,
      ≈.05 top/bottom). The **glass sits forward** at z .37 (it used to sit
      deep at .33 behind a thick border). Glass half-size .575×.465; the
      screen maps 1.15 × .93 units.
      **The glass bulges out .08** (a domed tube; .045 read too flat to
      him), and the image's barrel bend (.14) matches it. Keep it
      moderate. He asked for "a little curved, not too heavy".
    - the panel seam is gone (the frame/housing step does that job); the
      bolts sit on the frame at z .27;
    - stickers moved onto the rear housing's flat side (FLUX above, BTN
      below, z −.45 … .05) so they never straddle the step;
    - recess: shallow (glass forward), r .045, crisp .012 lip; vent slots on the frame's left side;
    - glass: bulged, at the bottom of the recess;
    - base: **same .62 half-width as the monitor and flush with its back**,
      juts out only at the front, r .02, with grooved front panels and NO
      label (he cut "Beyond the Noise Studio");
    - knobs: two short flat-faced cylinders (r .052, softened rim), barely
      proud of the panel;
    - **base detail, from his "too plain" reference** (a beige PC front):
      a grid of vertical vent slots in two rows at the left of the front; a
      green power LED beside them (material 7, emissive); a recessed drive
      bay in the middle with two charcoal floppy-drive fronts (material 6),
      each with a disk slot and a beige eject; the knobs at right; and a row
      of vertical vent slots along both sides of the base. The old flat
      panel-divider grooves are gone; the top seam stays.
    - stickers on the outer left side only (`q.x<-.5`; without that check
      they printed onto the bezel's inner wall too): **FLUX in cyan** (high
      and back) and **BTN + pink star** (low and forward). He likes both;
      keep them.
    - **Decals: sample unconditionally, mask after.** Sampling the atlas only
      inside each sticker's rect made the UVs jump at the rect border. The
      mip selection blew up there and drew a faint dashed box around the
      stickers (he spotted it). Smooth UVs everywhere on the side, then
      multiply by the rect mask. The atlas also keeps a clear gutter
      (screen ends at y=736) so coarse mips can't bleed the screen's black
      into the sticker regions. Same rule for any future decal.
      That alone did NOT fix it on his machine. The real fix: **stickers
      have their own texture (`uStk`, linear, NO mipmaps)**, cut from the
      atlas's bottom quarter. No mip levels means nothing can smear the
      region edges. Keep decals off the mipmapped screen texture.
  - **Look: his cinematic lighting reference** (a close-up of a pale monitor
    under cool light), which supersedes the print-styled first pass:
    - beige `(.86,.78,.64)` albedo kept, so it stays beige, under a cool
      key from the upper left;
    - a blue-teal sky fill, so shadows go cool and deep, with a
      harder-than-wrap terminator for contrast;
    - a glossy spec plus a broad sheen, and a strong cool fresnel rim so
      every bevel catches a bright edge (that's the reference's signature);
    - the screen's glow spilling onto the bezel;
    - dull-metal side bolts;
    - an ACES-style filmic tone curve and a fine static grain.
    - The halftone dots and ink silhouette are REMOVED from the model. Its
      edge fringe is now a CSS red/cyan drop-shadow pair on `.pcCv`, the
      same treatment as the wedge.
    - Two bolts per side near the front (on the frame). The glass carries a
      faint pixel mesh (210×160) that shows in the dark, as in the
      reference.
    - Contact shadow on a transparent canvas, as before.
  - **CRT glass, balanced** (his ask: not too heavy, not too subtle). All
    static, no flicker:
    - barrel-bent image (.14, matched to the .08 glass bulge);
    - red/blue fringing that grows toward the edges;
    - a 4-tap phosphor bloom (.35);
    - soft scanlines (140 across, 30% depth);
    - a faint aperture-grille mask;
    - a corner vignette and a lifted, centre-weighted black (a lit tube is
      never pure black);
    - one soft diagonal glare;
    - fresnel and a key-light spec on top.
  - Screen and stickers come from ONE 2D-canvas atlas uploaded as a
    mipmapped texture: the screen is the top 3/4, FLUX bottom-left and BTN
    bottom-right.
    Redrawn on `document.fonts.ready`. The OS UI goes in here for step 2.
    Keep screen content inside the bezel's safe area (≈90px inset); the
    texture's edges sit under the lip.
  - Motion: on entry it rises out of the floor with ONE fast decelerating
    turn (950ms, ease-out quart), landing at the reference's three-quarter
    view onto its LEFT side (yaw +.5). After that it moves only with the
    pointer (parallax ±.5 yaw / ±.18 pitch, eased). It redraws only when
    something moved, and the loop stops itself when PROJECTS closes.
  - **Framing is in JS, not CSS**: `.pcCv` covers the whole section, and the
    shader takes `uCtr` (where the computer sits), `uS` (how big) and
    `uRo/uTa` (camera). `rest()` places it right of the heading: the box
    starts at `6vw + 5 × heading font-size`, the model fits the shorter side
    (`min(w×1.08, h×1.15)`), and on phones it takes the band below the
    heading. That's what lets the click dolly carry it to page centre.
- **PROJECTS step 2: screen intro → CLICK ME!! → dolly → JATIN OS.**
  - **Screen intro** (`drawScreen`), in **JATINSPACE's own UI language**
    (his ask: the screen should match the OS, and the first monochrome
    version was too slow). 30fps, about 0.7s, starting the moment the
    computer lands. Frame map:
    - 0 black;
    - 1–4 palette outlines (pink / acid / cyan / magenta) draw on;
    - 5–8 shards slam in with Bayer-dithered palette fills (canvas patterns
      from `ditherCanvas`) and a black star;
    - 9 white flash; 10 pink negative;
    - 11–17 the JATINSPACE wordmark slams (JATIN paper, SPACE pink, pink and
      cyan ghosts) with a punch and slice glitch at 15;
    - 18–20 crumple into palette pixel blocks;
    - 21+ the **idle screen = the OS chrome**: LAST UPDATED strip, the
      JATINSPACE header, the link row, the HOW TO USE bar, and a BIG,
      heavy pink old-web **CLICK ME!!** button (660×196 on the 1024 screen;
      now set in VT323 with a hand that loops a press; see the cursor notes) with a paper drop
      shadow, the pixel hand cursor, and "▸ enter JATINSPACE" with a
      blinking caret. The teaser folders under it were cut (his note).
    - **Loading**: the same chrome with a chunky pink dithered bar that
      fills step by step WITH the dolly.
    - Canvas text never triggers a webfont load, so `init` asks for VT323
      and Cyberway explicitly, then repaints.
    `MonitorFX.peek(n)` freezes frame n (21+ = the click screen).
  - **PERF rules (he reported the loading and animations as laggy).** The
    canvas covers the whole section, so:
    - rays that miss the computer's bounding box never march (most pixels
      are empty);
    - the floor contact shadow is only shadow-marched near the base (it
      used to run a 40-step march on every lower-half pixel);
    - loops: 90 main steps, 26 shadow, 4 AO taps;
    - the entrance spin and the dolly render at 55% resolution (`heavy`);
      the settled frame re-renders crisp;
    - the CSS edge fringe on `.pcCv` applies only `.still`, never while
      it's moving;
    - the OS animates **only transform and opacity**: no animated `filter`
      (it re-rasterised the folder every frame), and the power-on uses a
      flash layer instead of `filter:brightness` on the whole OS. The hero
      has `will-change` so browse and dive run on the compositor.
  - **It arrives CHAINED UP, then breaks out** (his ask). Three loops of
    our pixel-piece chain in PROJECTS' accent wrap the computer: a band round
    the body and two diagonals crossing in an X over the screen and under
    the base.
    - The loops are rounded superellipses defined in the MODEL's space
      (`LOOPS`), so they spin and rise with it.
    - Each link is projected with the shader's own camera (`project`); links
      nearer than the model's centre draw on a canvas in front of the 3D
      canvas, the rest on one behind (`.pcChain`), so it reads as wrapped,
      not pasted on.
    - On landing: a 70ms strain (the loops squeeze to 90% with a jitter),
      then SNAP. He asked for it "more aggressive, with motion and a flash":
      - a full-page white flash frame (~70ms) burning off;
      - a shockwave ring blasting out of the computer (white core,
        pink/cyan edges, ~280ms) and 28 speed lines tearing outward;
      - white impact bursts at the break points;
      - links flying at 1700–4100 px/s, spinning hard, growing as they rush
        the camera, with 3-ghost motion smears and a red/cyan split;
      - a 240ms shake on the computer and chain canvases with a 6% scale
        punch from the computer's own centre.
      All gone by ~600ms.
      The screen intro boots right after (t0 + 1.21s); clicks unlock at 1.1s.
    - Links are drawn with `ChainFX.drawLink` (sprites at 8px cells); the
      pitch is .13 model units.
    - `MonitorFX.hold(ms)` freezes the whole entrance ms after it starts
      (e.g. 600 = wrapped mid-spin, 1060 = the snap, 1300 = mid-explosion);
      `hold(null)` releases it.
    - Reduced motion skips the chains.
  - **Click = the computer.** The canvas takes clicks; the hit test redraws
    the current pose and reads the one pixel under the pointer (alpha > 200),
    so only the model is clickable (cursor turns to a pointer over it).
    Return also opens it on PROJECTS.
  - **Dolly** (620ms, in-out cubic): the camera eases in, yaw/pitch/lift go
    to zero (it squares up to you), and the framing centre moves to page
    centre.
  - **JATIN OS fills the glass, and the glass fills the page, with the
    bezel kept.** He wanted it immersive AND still to feel like a computer.
    `zoomPose` sizes the glass to about 96% of the page (contain, not
    cover), so the hood, the borders and the base stay in frame around it.
    The OS (`.pcOS`) is a real DOM layer placed exactly on the glass:
    `placeOS` projects the glass corners with the shader's camera maths,
    radius ≈ the glass corners. It powers on like a tube (a line opening
    into the picture plus a white flash layer). While it's up, BACK hides
    (`#sec-projects.osOpen`) and the header's **[X] EXIT** takes over. Type
    scales with the glass (2.4% of its height).
    - **Chrome he kept** from the old-web pass: pink LAST UPDATED strip +
      clock, black JATINSPACE header (DAILY CUT, colour squares, EXIT), grey
      link row (FLUX | BTN | OUTSTATION, current one inverted) with a
      breadcrumb path and a search box (typing jumps to the first match),
      and the grey [ HOW TO USE ] bar at the bottom (its text follows the
      view).
    - **The folder system is a filing drawer** (his screen recording, 2026-12-03: "all there at the start so
      everyone can see what the different segments of the work are … placed one by one"; concept
      `website/docs/concepts/2026-12-03-os-folder-row/`). It replaced the one hero folder + scattered background
      folders (stills in that concept's `before/`):
      - Every live folder is a full-width card (`.osCard` in `.osDrawer`), stacked one tab (`--L`) apart, tabs on
        three staggered slots (two on an upright phone) so every name reads. Each keeps the folder look: dithered
        back + tab, spine, a lined sheet and a bordered print behind, the front flap with the label sticker, its
        number huge in outline, and what's inside (`40 PHOTOS · 7 EDITS`, or COMING SOON).
      - **A folder has a real shape** (round 2, his note: "design and proportions are kind of flawed and weird"; it
        stretched to whatever the screen was, a letterbox slab on desktop and a poster on a tall window). The pulled
        front is `--A` wide to 1 tall (2.3 desktop, 1.2 upright phone, 2.7 sideways); the drawer's width is the room
        beside the arrows, or what the height allows, or 70em, and it's centred under BACK (container units on
        `.osStage`). Type in tabs and stickers scales with the drawer (`cqw`), so a long name like OUTSTATION fits.
        The folders stand in a drawer **lip** (`.osLip`, `--E` tall), so the bottom one ends in the cabinet, not in
        a cut. Papers are ruled horizontally: vertical rules read as a piano keyboard.
      - **FLUX is the front folder, 3D the back one** (his call, 2026-12-04): place in the stack `--j = n−1−j`, front-most
        by `z-index`; numbers, nav and Tab order still run FLUX → 3D.
      - Folders: FLUX, OUTSTATION, **3D** (ANIMATIONS, acid ramp, his ask 2026-12-03; one RENDERS tab, empty until
        he sends renders: add a set via `videos.mjs` and list it in the tab). BTN is still `off`.
      - The current folder is pulled open: the cards under it slide down. **One `--cur` on the drawer drives it**;
        each card is `translateY(j·L + clamp(0,j−cur,1)·(100% − L − E))`, .42s `cubic-bezier(.16,.84,.24,1)`: the
        reference's fast attack and long settle, no overshoot. Only transform moves. A closed folder's papers drop
        behind its front (clean colour strip); the pulled one's ride up.
      - **Nothing draws under the full-screen OS** (his note, 2026-12-04: "pretty laggy … scroll through or switching"):
        `#sec-projects.covered` takes the world under it off the compositor and DepthFX skips it (only the OS's own
        plates dither); it comes off BEFORE the shrink back to the glass. `node website/tests/browsers/osperf.mjs [w h]
        [label] [cpuSlowdown]` prints a browse's frame times and costs; run it after any OS change.
      - Wheel steps by distance (60px a folder, ≤1 per 170ms, momentum tail ignored); pointing pulls only on a pointer
        that moved onto a folder and rested 60ms (folders sliding under a still pointer used to chain-pull).
      - Browse: pointing at a folder (mouse) pulls it, plus ◀ ▶ at the sides, ← → ↑ ↓, wheel, swipe either way, Tab,
        the nav row, search. A finger taps to pull, taps again to open; keyboard focus pulls only on
        `:focus-visible`. Textures are painted at the card's real size (`paintTex`, ResizeObserver).
      - `node website/tests/browsers/osstage.mjs <out> [w h] [touch]` shoots it (scrubs the drawer's transitions).
      - Open (click, Return, or a nav link): the flap swings, the pages
        rise, then the camera **dives** into the folder (scale 2.6 + fade,
        240ms) and the contents arrive as a grid of tiles that pop in one by
        one.
        A folder opens straight onto its photos (no sub-folders, his call
        Oct 31). An empty tab shows a grey [ EMPTY ] box. Esc surfaces out.
      - **Every gradient is the site's 4×4 Bayer dither**, generated on a
        canvas once per colour and size (`dither()`, cached data URLs)
        instead of the reference's film grain. Folders ≈ 3px cells like the
        site.
      - Folder ramps: FLUX pale pink → pink → purple, OUTSTATION pale cyan →
        cyan → blue (swapped Oct 30), BTN (off) pale acid → acid → green.
    - Keys: on the stage ← / → (and ↑ / ↓) browse, Return opens, Esc exits the OS;
      inside a folder the arrows move between tiles and Esc goes back;
      typing in search never triggers OS keys (Esc blurs it).
  - **Fullscreen (Oct 30, his ask: "easier for people to view my work"):**
    the tube powers on on the glass, then grows off it to fill the page
    (`full()`, a FLIP: transform only). EXIT shrinks it back onto the glass
    before the power-off. This supersedes "glass ≈96% with the bezel kept"
    for the OS itself; the dolly is unchanged.
  - **His photos** (concept `docs/concepts/2026-10-30-os-gallery/`):
    - **Folders open straight onto the photos, with tabs** (his ask, Oct 31:
      "remove folders, show the photos directly … tabs on top, one PHOTOS and
      the other EDITS"). `tabs:[{name,sets:[…]}]` in `FOLDERS`; a tab runs its
      sets together as one grid (FLUX PHOTOS = flux-01 → 02 → 03, 40 photos),
      and the viewer pages across the whole run. EDITS is empty until he
      sends material: add its set(s) via `photos.mjs` and list them in the
      tab. The tab bar (`.osTabs`, beside BACK; right-aligned on phones)
      shows only when a folder has 2+ tabs; 1 / 2 switch on keyboards. The
      Magazine 01/02/03 covers are gone (stills `2026-10-30-os-covers-before-tabs`).
      BTN is switched off (`off:true` in `FOLDERS`, his call Oct 30) until he
      has material; the CRT intro's nav row lists FLUX | OUTSTATION | 3D.
      Colours swapped by his call: FLUX is the pink ramp, OUTSTATION the cyan
      (the monitor's FLUX side sticker stays cyan).
    - Files are `site/work/<set>/NN.jpg` (2000px), `NN-t.jpg` (640w thumb)
      and `NN-z.jpg` (3000px, fetched on first zoom).
    - All of it comes from `node docs/tools/photos.mjs "<his BEST folder>"`:
      sRGB conversion, no EXIF/GPS, lower-case names. It also rewrites the
      `PHOTOS` block in the page. Never hand-edit that block or drop files in
      by hand.
    - In the grid, landscapes span two columns. Rows are a fixed 2:3 of the
      column width (`grid-auto-rows` from container units, `--n` columns per
      container query) and tiles fill their cell absolutely. **Never size a
      tile with `height:100%` / `aspect-ratio` against a content-sized row:**
      Chrome forgives it, Safari collapses every tile to its 2px border
      (his friend saw "dots" on the live site, Oct 30). Check layout changes
      in Safari, not only in Chrome.
    - The viewer:
      - shows the thumb instantly, fades the full photo over it, and prefetches
        the neighbours;
      - zooms with wheel or pinch at the pointer, pans by drag, and flips
        fit ↔ 250% on a double-click or double-tap;
      - drops the tube's scanlines so the work shows clean. So do the covers
        and the photo grid (`.pcOS.inside`, his ask): no scanlines anywhere
        his photos are; only the folder stage keeps them.
    - Esc goes up one level at a time.
    - **His edits** (Oct 31): `node docs/tools/videos.mjs "<FLux best work>"`
      makes `site/work/<set>/NN.mp4` (H.264, ≤1920×1080, faststart, ≤95MB),
      `NN.jpg` poster and `NN-t.jpg` thumb, and rewrites the `VIDEOS` block
      (`[w,h,seconds,title]`; order + titles live in the tool's SETS). Each
      folder's EDITS tab lists its video set. Tiles are 16:9 posters built like
      the photo tiles (row sets the size, poster pinned to the edges — a sized
      box drew at ⅓ width in Safari). The viewer plays them with native
      controls, no zoom; closing drops the stream. Safari needs byte ranges:
      every local server is `tests/serve.mjs`.
    - **Hints follow the device** (his ask): `TOUCH` (hover:none + coarse
      pointer) switches HOW TO USE and the click screen to tap/swipe wording.
      BACK is labelled with where it goes (◀ FLUX); the desktop path is
      clickable crumbs; swipe down closes a photo.
    - **BACK** (`.osBack`, top-left of the stage — his marked spot) does the
      same as Esc, one level per press, and from the folder stage it leaves the
      computer. **There is no EXIT** (his call, Oct 31: "remove exit altogether
      and let back button exit the monitor screen, that's better and simple").
  - **Tests:** `tests/check.mjs` covers every photo file (case, EXIF, budgets,
    live copy current). `tests/load.mjs` runs real Chrome throttled to 4G and
    slow 4G over every grid and photo, plus zoom/drag, fullscreen and phone.
    `tests/browsers/run.mjs` (Playwright, dev-only) walks it on Chromium,
    WebKit and Firefox across 14 desktop/phone/tablet configs; run it before
    any deploy that touches layout. Focus tiles with `focusTile()`, never a
    bare `focus()`: that scrolls the section under the fullscreen OS.
- **CONTACT is a 3D flip phone** (`PhoneFX`, his ask 2026-11-07: "similar to what we did to 3d computer", from a silver clamshell + a chrome phone's backlit LCD; concept `docs/concepts/2026-11-07-contact-phone/`). Built like MonitorFX: one raymarching shader on `.phCv`, no library. Round 2 (his note: "poorly modeled … plain, no textures, bland and flat", with two Y2K deco-phone references): puffy pearl chrome, both faces of each half bowed out inside a rolled rim (flat chrome reads as one flat colour), a thin film through the palette, a studio built from the palette (pink panel, cyan rim, acid wedge) for the chrome to reflect, a pink chrome hinge, black keys in chrome frames, a faceted pink stone in a chrome nav ring, chrome star studs, crystal hearts, an iridescent star, rhinestones and jelly charms on both lid faces, a bead strap, and hard four-point glints. Round 3 (his notes: "bending outwards too much … the middle compartment is bulging out like a sore thumb … the keypad is darker with a proper compartment … screen a bit bigger … more of the website design theme"):
  - **Posture:** the reference's. Open just short of flat (the lid tips toward you, never leaning back past flat), lying on a diagonal with the top to the left. The faces barely bow.
  - **Hinge:** round 23, his drawing: the lid and body round off deeply into the joint (corner radius .17), and each knuckle is a leaf pod in the body colour (`rcone`), fat by the barrel and tapering out and down past the side. Egg pods in gunmetal read as black balls bolted on.
  - **Keypad:** a sunk black compartment. Keys nearly flush in wavy rows, chrome edges as the dividers, the nav and the pink stone inside it.
  - **Screen:** bigger.
  - **The site's theme on the phone:** pink chrome with the halftone ink dots in its shadows; a hard ink rule round the silhouette; both screens black with the site's dithered shatter, SAY HI / JATIN in Cyberway Riders with the glitch split, neon VT323.
  Round 4 (his notes: "too tilted to the left … take inspiration from our skill cards angle … revert the screen ui for now … beads to our chains concept … not pink, a yellow lime"):
  - **Pose:** round 5, from his sketch over the still: it faces right like the SKILLS card, leans a little to the left, and is tipped BACK so the lid recedes. Round 6 (his note: "the head of the phone is in front and the bottom in the back … a sitting angle"): **pitch −.38** (NEGATIVE pitch sends the top AWAY; rounds 5/5b had the sign backwards and tipped it toward him), roll .22, the lid's fold `TH` .12. It sits back like a phone propped on a desk. Round 7 (his note: "why is the gradient dither tone on the phone gone … bend the top part to the front a bit"): the lid folds forward (`TH` .3). **The halftone must always show on the body**: it runs across the whole tonal range, and the front fill stays low enough (.8) that the lime never goes white. This supersedes rounds 3 and 4.
  - **Colour:** lime chrome.
  - **Screens:** back to round 2's (acid Bayer LCD, pastel JATIN outer display) until he says otherwise.
  - **Strap:** round 8 (his note: "i dont want it looped just a chain hanging and make it have realistic movement … add a JATIN title tag to the end"): ONE short strand of the site's pixel-piece chain (ChainFX, the section's accent) off the left knuckle, a verlet rope in world space (fixed 120Hz substeps), dragged by the rise, whipped by the turn, kicked by the snap, swaying in a slow breeze after. A tall black JATIN hang-tag on the end (tall, because a wide plate hides behind the phone's receding left edge). No loops, no beads.
  - **Halftone is printed ON the model** (round 9, his note: "looks like an overlay … integrated into the model itself"): object-space triplanar dots (the lid's own frame on the lid), so they wrap the rims and ride with it; the ink is a dark shade of the surface colour. Never screen-space dots on a 3D model.
  - **LCD:** electric blue (OUTSTATION's ramp, deep blue → cyan) with pale type (round 9). **No dither on the LCD, its chrome frame, or the lid's whole inner panel** (rounds 10–12, his notes; "the panel around the lcd screen" means the entire tray, stones included): a smooth backlight, unprinted panel; the lid's rim, the body and the outer lid keep the dots. The panel's sunken walls (round 15: they drew a dotted outline) and the hinge's middle barrel (round 14) are unprinted too. That panel is **heavy gloss lacquer** (round 13, his ask): deep lime, hard white window strips sliding with the float, a bright lip at the rim.
  - **Keypad = his drawing** (round 11): the caps tile the whole well, split only by thin grooves on the wavy rows; a tall oval nav (chrome ring + pink stone) with four corner keys wrapping round it. No black gaps between keys.
  - **Chrome follows the contour** (round 22, his note: separate clips looked "stuck into the pins … needs to look more intention, wrapped around the edges"; history: round 18 bumper too thick/banded, rounds 19–21 clips): at each outer corner a chrome band rides the phone's own outline, wrapping the rim front and back, fattest at the corner and tapering to points along the edges, with hooked tribal flares peeling off it. Plain mirror chrome. Build any such shape as a true distance field (`ext`), never a faked height: that went black (round 20).
  - **Light:** round 8 (his note: "more contrast on the model"): a dark room with a hard key; the lit side reads bright, the far side drops into shade. Keep the halftone visible after any light change.
  - **Stickers are the site's marks** (round 24, his ask: "relatable to the website design"): the menu wedge, a pixel chain link, the acid sparkle, P5 stars, as raised enamel badges in flat palette colour lit in Bayer steps inside a black ink rule (`badge`, materials 20–24). No crystals or jelly charms from the Y2K references.
  - **The ink rule only works on true distance fields.** A part whose distance is a bare slab (`deco()` once returned
    `z-.04`) reads as an endless plane: rays grazing it get inked and black blobs smear across the screen. Bound
    every early-out (2026-11-09, his clip: "weird glitch around the phone").
  - **Lid top:** a round crystal in a chrome ring, with chrome star studs in the corners. **The contact text box is gone on every screen** (his call; kept for screen readers). Entrance (round 25, his ask, 2026-11-08), gated on two clicks like a game:
    1. **It rises shut and CHAINED** (a band and an X of the section's pixel chain, in the closed phone's space).
    2. **It RINGS:** smooth eased swing bursts (round 26: the jitter read "too shaky"), the outer display reads INCOMING CALL, and a comic **CLICK IT!** burst punches
       on each ring.
    3. **Click 1** (phone, pop-up or Return): **the lid flips open and that is the break** (round 27, his correction: "it breaks open from the flip phone opening"), with the computer's snap round it; the screen comes on.
    4. **Open, it BUZZES like a text:** two short pulses every 2s, the LCD reads 1 NEW MESSAGE, and **CLICK AGAIN!** points in from the right (over the keypad's edge on phones).
    5. **Click 2** brings it up close into the chat. After EXIT it rests open and floating.

    The pop-ups are **his RING! reference's shape** (round 27): a spiky crown tapering into long finger tails that point at the phone (`RINGP`, placed by its tip, kept on screen). CLICK IT! is in the reference's gold, purple dots and orange lettering; CLICK AGAIN! is the same shape mirrored in yellow, orange dots and black. Both are lettered in **Permanent Marker**. `hold(ms,c1,c2)` scrubs it.
    Reduced motion skips the chains and pop-ups and rests open. **It follows the cursor like the PROJECTS computer** (round 17, his ask, 2026-11-08: same ±.5 yaw / ±.18 pitch, eased; this reverses the earlier no-cursor rule for the phone). No glow round it.
  - **Step 2: the phone picks up** (his ask, 2026-11-08; concept `docs/concepts/2026-11-08-contact-chat/`).
    - **Open:** a click on the phone (a projected-hull hit test, no readback) or Return dollies it in square to the
      camera (620ms in-out cubic), and the cursor follow fades out.
    - **The screen IS the model's LCD** (round 26, his note: "i dont like it … the models LCD screen to be the screen itself"). The chat is painted into the LCD texture (`paintChat`), so the scanlines and glass apply. An invisible DOM twin (`.phChat`, `placeChat`), built from the same `layout()`, takes clicks, typing and screen readers. Never draw the chat as a visible overlay. It is in his old-messenger reference's language on the blue LCD.
    - **The questions (4 steps):** what's the idea? (edit my footage / shoot something / creative direction /
      something else) / tell me about it (REQUIRED) / what do i call you? plus your email? / send this? (a
      read-back). Then "sent" and status: away.
    - **Intent and a real email** (his note, 2026-11-09: "i Don't want people just contact me willy nilly … there
      should be an intention … it accepts whatever email"). No "just saying hi". The brief needs 5+ real words and
      isn't a greeting (`briefOk`). Reply is email only: syntax, typo map, throwaway list, and an MX record
      (`mxOk`, Cloudflare DoH). The Worker repeats every check and answers 422 `why:'email'|'line'`. Never loosen
      these to make sending easier.
    - **Every press answers** (`pressK`): the key lights and sinks on pointerdown; a pick holds lit 170ms.
    - **Readable:** body type 33px on the 384×490 LCD, nothing under 27px; on phones the LCD fills the width.
    - **Keys:** Esc steps back and exits from home; BACK hides while it's up.
    - **Delivery:** `MAIL` (`https://contact.thotahub.in/`) posts to `worker/contact-mail`, a cf Worker on that
      custom domain whose `send_email` binding is locked to thotajatin.work@gmail.com. If the post fails, the
      chat goes to its MAIL step: a prefilled mailto plus the address as a link. It never shows a fake failure.
      Redeploy with `cd worker/contact-mail && cf deploy`. The Worker answers BEFORE the email goes out
      (`ctx.waitUntil`): Email Service takes ~6s per send, and the visitor sat through it (his note, 2026-11-09).
    - **Phone perf (his note: "after the flip phone in contact it's kind of laggy"):** the zoomed chat phone is
      still, so it redraws only on an LCD change or a re-framing; moving, it caps at 60fps; ringing, buzzing or
      snapping it renders at .78 res. A full-screen raymarch every vsync was the cursor stutter.
    - **A phone GPU kills a long frame** (2026-11-23, a visitor's clip on Android: CONTACT went white, the LCD
      sat on its flash for seconds, the phone came back with its top cut off). Keep each GPU job short:
      - the LCD skips shadow and AO;
      - the dolly renders at .55;
      - a chat change redraws only the LCD (scissor + `preserveDrawingBuffer`, `lcdDirty`);
      - a full zoomed frame goes out in four flushed bands;
      - a lost context is restored, not left white.
      `node tests/flicker/phcost.mjs` prints the GPU ms per draw.
    - **Launch QA rules (2026-11-08):**
      - every chat action goes through ONE guard in `act()`: no screen skips on double-clicks or Enter mashes;
      - presses during the entrances are queued (`q1`/`q2`, the computer's `queue()`, OS `qEsc`), never dropped;
      - wording follows `isTouch()`: TAP on touch, CLICK otherwise.
    - **Email Routing goes on the `mail.thotahub.in` subdomain, never the apex** (the apex MX is his registrar
      forwarding).
- **SKILLS card face is all art** (his note, 2026-11-07: "completely cover the whole card with design itself"): no title or copy on the card. The banner is the heading; the description and tags hang FLUSH under it on `.skInfoB` (no gap, his note: "part of the title stripe itself"; it carries on the stripe's slant), a layer above the front chain that turns on the banner's pivot. On a phone it lies flat under the card with the name.
- **The SKILLS chrome case is built ahead** (his note, 2026-11-07: the case came in randomly after the card). `SkillFX.prep()` runs from `cascadeMenu()`, and the card's entrance waits for `cas.ready` (max 1.6s), so the card never shows without its case.
- **SKILLS deal = one flip** (his note, 2026-11-07: "simply flipping the card, which shows the back and goes to the next card"): a full turn on the card's flip spring, the face swapping while the back faces you. No spin-away / tumble-in.
- **SKILLS card copy is first person, in his voice** (his note, 2026-11-08: the taglines were "too cheesy"): plain, restless, no slogans. Keep any new card line the same.
- **SKILLS deck order** (his call, 2026-11-07): 01 VISUAL DIRECTION, 02 VIDEO EDITING, 03 PHOTOGRAPHY. The order is `CARDS`; the placeholder card in the HTML mirrors card 01.
- **SKILLS: every card has its own world** (his note, 2026-11-07). The space sky, the rainbow slab and the foil shapes belong to VIDEO EDITING only. PHOTOGRAPHY's camera film stands in the site's own world (`siteWorld` in CamFilm: palette shards, black strokes, ink dots, a glowing floor). **No black wedges in it** (his note: "black stripes … i dont want spaces like that"). **The camera looks at the cursor** (his ask, 2026-11-07): its lens turns toward the pointer on the card's tilt spring. This is card art reacting, which is allowed; the world still holds. VISUAL DIRECTION is `EyeFX`, from his fourth eye reference (round 47, it replaced the flight through layers): ONE eye, held still, and the motion is what it SEES. A pink duotone eye in the site's print language (Bayer steps, ink dots, red/cyan split, hard liner, no lashes); the reflection is a feed canvas flicking through HIS OWN photos (`PHOTOS`, round 48: browse → flicker → white hit → LOCKED with that photo's palette pulled as swatches → 2×2 moodboard), green HUD tags, a datamosh on the hits. `PHOTOS` sits at the top of the script so JATIN OS and the eye share it. The eye glances on its own, never with the cursor. **Depth comes from form, not a model** (round 49, his note: "same design and textures but … more immersive", no poorly modelled 3D): the ball is a sphere with a gaze-turned iris under fixed catchlights; the face is lit from a height field but still printed in the Bayer steps; a slow camera drift moves brow / lids / ball at different depths. The reflection stays faint over the iris and pupil so the pupil always reads. It sits centred in the art window (the top 64% of the card, wider than tall). A new card never borrows another card's world. No soft glow or gradient backlight behind the subject (he cut a purple one): black behind, hard-edged shards.
- **The cursor is the site's own** (`CursorFX`, his reference 2026-11-08: a pixel arrow / hand extruded into blocks;
  concept `docs/concepts/2026-11-08-cursor/`). An object with weight that never fidgets:
  - drawn at one texel per 2px cell, unsmoothed: black glossy face, curved shine, lavender rim; the side runs the
    page's accent (`CursorFX.accent`, called from `worldToMenu` / `worldToSection`) inside a black ink rule;
  - position instant, only the LEAN has weight (spring, slight overshoot); a flick throws the side out;
  - arrow → hand on anything with a `cursor:pointer`/zoom/grab rule or inline style (hard cut, punch, one glint);
    pixel I-beam on text fields;
  - click = key press (face sinks into its side, 90ms red/cyan split, pixels pop);
  - the loop stops when settled; no trail, no idle motion. Off without a fine hovering pointer; reduced motion
    drops lean and pops. `CursorFX.pose(shape,press,lx,ly)` freezes a pose.
- **CLICK ME!! on the PROJECTS screen is VT323** (his call: Cyberway's L+I read as "CUCK"), and the screen's hand
  loops a press (12fps, 1.67s: rest, glide in, the button sinks onto its drop with a click flash, drift back).
- Full keyboard nav, like a game: arrows to move, Enter to select, Esc to back.

## In-app browsers (2026-11-15)

His ask: "avoid people visiting my site within instagram browser and send them directly to chrome". A small script
right after `<body>` spots Instagram / Facebook / Threads / TikTok and, once per session, jumps: Android to Chrome
(an `intent://` with a fallback back to `?iab=1`), iPhone to Safari (`x-safari-https://`, which the apps allow only
sometimes). If the page is still showing after 900ms, `#iab` covers it: OPEN IN SAFARI / CHROME, the two taps, COPY
LINK, and "stay here anyway". Rules:
- Normal browsers never see any of it; test with an in-app user agent.
- A tap on the card must never start the intro (the card stops the press).
- "stay here anyway" reloads with `?iab=0` (no jump, no card), because a blocked jump can leave the page half-loaded.
- iPhone can't be forced into Safari; the card is the honest fallback, not a bug to chase.
- **In-app browsers get less picture memory than Chrome** (his note, 2026-11-15: the SKILLS dropouts were gone in
  Chrome "but in the instagram browser it's showing up"). `html.iab` turns the film grain off there. Count memory
  right: a DOM layer costs screen × DPR² (a phone at 3x: ~9MB per full-screen layer), a canvas only its own backing
  size, so hiding canvases saves little. The depth canvas is half of SKILLS' look; never hide it for memory.
- Every overlay is the size of the screen, never bigger: the grain sat at `inset:-100px` (from its cut jump) and was
  a layer 1.5× the screen.

## Apply mode + REVERT MAIN (2026-10-30)

For a Vogue application he asked for the intro to go **straight to PROJECTS**,
without deleting the menu site. `const APPLY` (just above `toMenu()`) routes the
handoff to `landOnProjects()` when true. **It has been `false` since the 2026-11-08
release** (his word: "turn off vogue application mode and replace that site with
our final finished site"): the live site is the full menu site.

**"REVERT MAIN"** — his words: "When i Say "REVERT MAIN" i want you to reset
the website to it's current stage so i can continue my work in the future".
Restore `site/` from `.local/revert-main/` or local tag
`revert-main-2026-10-30`. Diff first if `site/` changed after 10-30.

## Technical state

Single self-contained `site/index.html` (shipped with `site/jatin-cutout.png` — `site/` is the deploy folder, nothing else goes live). No build step, no dependencies, no
framework. Vanilla HTML/CSS/JS; shards are procedurally generated SVG
(regenerate randomly on every load); Cyberway Riders is embedded as base64,
IBM Plex Mono comes from Google Fonts. Just open it in a browser.

Keep it dependency-free unless he asks otherwise — he should be able to hand
this one file to any host and have it work. That's why the display font is
inlined rather than linked; if the font ever changes, re-embed it the same way
(`base64 -i file.ttf`) instead of adding an asset the HTML depends on.

### Known bug already fixed — don't reintroduce

Menu items were disappearing after animating in. Cause: an inline `opacity:0`
set before the entrance animation, which reasserted itself when the animation
completed. **Visibility must be driven entirely by animation classes**
(`.in` → `.done`), never by inline opacity that outlives the animation.

## Open work

- **Real logo.** The wordmark is currently a font approximation. When he exports
  his actual logo (SVG or transparent PNG), swap it in — that's the single
  biggest fidelity win available. See `docs/site/reference/06-logo-still.jpeg` for target.
- **Content.** ABOUT / SKILLS are drafted from real details. CONTACT is a
  placeholder marked `[Replace me]` — needs his real links, email, and
  handles. PROJECTS: FLUX 1/2/3 and OUTSTATION hold his photos (Oct 30); BTN
  still needs material.
- **Project media.** No thumbnails or video embeds yet. Projects section will
  need a treatment that survives this aesthetic (shard-framed thumbnails,
  hover-scrub previews).
- **Mobile.** Menu relayouts: wedge word up top, plates stacked along the
  bottom, backing panel dropped so the accent wedge stays bright. Verified at
  375×812 in a browser; still needs a real-device pass.
- **Strobe intensity.** The per-frame background reroll is faithful to the
  video but is real flashing imagery — if he ever wants a public-facing
  softer mode, gate it, don't remove it. `prefers-reduced-motion` already
  skips the intro and strobe entirely.
- **Sound.** Not implemented. A menu blip and an impact hit would suit the game
  framing — his call.
- **Deploy.** Not set up. Static single file, so any static host works.
