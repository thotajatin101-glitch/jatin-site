# JATIN OS · the folder drawer (2026-12-03)

The folder stage inside JATIN OS (PROJECTS → the computer → JATIN OS).

## His note (2026-12-03, with a screen recording)

> "I want the folder system animation to be different now. Here is a screen recording that kind of encapsulates what I
> want. Instead of having each folder as a separate icon, I want them all to be there at the start so everyone can see
> what the different segments of the work are. In the reference video, you can see that the folders are all placed one
> by one, and that's how I want it. Instead of only being able to scroll by keeping your mouse on top to see the
> folder, I also want the ability to shift by having scrollable buttons on the left and right, like the ones we have
> already."

Recording: `~/Documents/Screen Recording 2026-12-03 at 1.49.37 PM.mov` (3.9s, 1052×760). Stills in `reference/`.

## The reference, read frame by frame

- **A filing drawer seen from the front.** About thirteen folders, each a full-width colour card, stacked one tab's
  height apart. Tabs sit on three staggered slots (left / middle / right), so every name reads at once and nothing
  hides. A closed folder is one strip: its tab, with the folder above's colour round it.
- **Pointing at a folder pulls it open.** The folders under it slide down together and its front shows (an index
  line, a note, a date). The folders above don't move. Pointing further down the stack walks it open folder by folder.
- **The move:** fast off the mark, long soft landing, no overshoot. Motion energy peaks in the first ~80ms; each
  move is settled in ~0.3–0.5s. No fade, no scale, nothing else animates: one vertical slide.

## Round 1 (built)

Today's single hero folder + the scattered background folders are gone. The stage is now the drawer:

- **Every live folder is in it from the start**, one card each (FLUX, OUTSTATION; BTN joins the moment `off:true`
  comes off). Each card keeps the folder look: dithered back panel with its tab, the spine, two ruled papers, the
  dithered front flap with the label sticker. The tab names the folder in Cyberway with its number; the front shows
  what's inside (`40 PHOTOS · 7 EDITS`) and `▸ CLICK TO OPEN` (`TAP` on touch).
- **The pull:** one `transform: translateY` per card off a single `--cur` on the drawer, `.42s
  cubic-bezier(.16,.84,.24,1)`: the reference's attack and settle. The papers of the folder being pulled ride up out
  of it; a closed folder's papers drop behind its front so its strip is clean colour, like the reference.
- **The last folder's front peeks** under its tab (`--E`), so the bottom of the drawer reads as a folder, not a cut.
- **Ways to browse:** point at a folder (mouse), the ◀ ▶ buttons at the sides (kept, a little smaller), ← → / ↑ ↓,
  the wheel, a swipe either way, Tab through the folders, the nav row and search. A finger taps a folder to pull it,
  taps again to open.
- **Open is unchanged:** flap swings, papers rise, the camera dives into the open folder, PHOTOS / EDITS and the
  viewer as before. BACK and Esc as before.
- **Edge:** the ink rule and red/cyan split along each folder's top are layers inside the card (a filter on a
  moving card would re-rasterise every frame).
- **Phones:** two tab slots instead of three (a long name like OUTSTATION needs half the width), the drawer drops
  below BACK.

Stills: `before/` (the old hero, the opening flap, the photos), `round1/`:
1. FLUX pulled out at rest. 2. OUTSTATION pulled out (pointed at). 3. The pull, 40ms a frame. 4. Phone: rest,
opening, inside, back out.

Tool: `node tests/browsers/osstage.mjs <outDir> [w h] [touch]` shoots the stage, a pointed pull, key browses and the
open, scrubbing the drawer's own transitions by time (live screenshots take ~2s under software GL).

## Round 2 (built)

His note on round 1 (two screenshots in `round1-his-notes/`: a wide desktop and a tall window):

> "you can see that design and proportions are kind of flawed and weird so u have to work on fixing that. and a 3rd
> folder for 3d animations."

What was wrong, read off his screenshots:
- **The folder had no shape of its own.** It stretched to fill the stage: a letterbox slab on a wide screen, a tall
  poster on a tall window. A folder is a folder whatever the screen.
- **The papers read as a piano keyboard** (vertical rules on a thin strip).
- **The front was a big empty field**: sticker top-left, a tag bottom-right, nothing between.
- **The drawer started under BACK** and the last folder ran off the bottom in a cut.
- On a narrower drawer, OUTSTATION spilled out of its tab and its sticker.

Built:
- **A fixed folder shape**: the pulled front is 2.3 wide to 1 tall on desktop (shallow and wide, like his
  reference's cards), 1.2 on an upright phone, 2.7 sideways. The drawer takes whichever is tighter, the width beside
  the arrows or what the height allows (capped at 70em), and sits centred below BACK.
- **The drawer lip**: a dark cabinet front with a paper label (`JATINSPACE · 03 FOLDERS`). The folders stand in it,
  so the last one ends in the drawer instead of being cut by the frame.
- **Papers**: a lined sheet (blue rules, pink margin) and a print in a white border behind it.
- **The front**: the folder's number huge and outlined, tilted, bleeding off the right, behind the sticker and the tags.
- **Type scales with the drawer**: tab names and stickers size off its width, so OUTSTATION always fits.
- **Slimmer tabs** (2.3em) so three folders don't eat the height.
- **3D · ANIMATIONS**: the third folder, acid → green (the palette's loudest colour, free while BTN is off). One
  RENDERS tab, empty for now: its front says COMING SOON and inside is the [ EMPTY ] box. The monitor's CRT nav row
  reads FLUX | OUTSTATION | 3D.
- Fixed in passing: an empty folder with one tab no longer tells you to "click PHOTOS".

Stills `round2/`: 1–3 desktop with FLUX / OUTSTATION / 3D pulled, 4 inside 3D, 5 the tall window from his note,
6 a short laptop, 7 phone, 8 phone sideways.

Open question for him: the 3D folder's name (3D · ANIMATIONS) and its tab name (RENDERS).

## Round 3 (built, 2026-12-04)

His note:

> "Ok first keep flux in the front and 3d in back and the it's pretty laggy especially when trying to scroll through or
> swithcing and stuff so fix"

- **Order:** FLUX is the folder at the front of the drawer (bottom of the stack, drawn over the rest, pulled at the
  start); OUTSTATION behind it; 3D at the back (top). Numbers, the nav row and Tab order still run FLUX 01 → 3D 03.
  Each card's place in the stack is `--j = n−1−j`, painted front-most by `z-index`.
- **Lag, measured** (`node tests/browsers/osperf.mjs [w h] [label] [cpuSlowdown]`, real GPU, 2× pixels): with the OS
  filling the page, the PROJECTS world under it kept drawing every frame (depth grid, streaks, the living wedge, the
  section's dithered shapes), unseen. Browse cost, before → after:
  - main thread in rAF: 107 → 31 ms per second (DepthFX's loop 92 → 12);
  - GPU: 71 → 17 ms per second.
  The fix: once the OS has grown to full screen, `#sec-projects.covered` hides everything under it (off the
  compositor), DepthFX skips the world and only ticks the OS's own dithered plates. `covered` comes off BEFORE the OS
  shrinks back onto the glass, so the exit has its world round it.
- **Scrolling:** the wheel used to lock for 420ms after its first tick, so a trackpad flick landed one or two late steps
  after you'd stopped. Now it steps by distance (60px = one folder, so a mouse notch is one), at most one step per
  170ms on a long scroll, and the momentum tail after a flick is ignored.
- **Pointing:** a folder used to be pulled the moment the pointer entered it, so as folders slid under a still pointer
  the next one got pulled and the drawer chased itself. Now it takes a pointer that MOVED onto a folder and rests 60ms.

Stills `round3/desk/` and `round3/phone/` (the osstage walk: rest, pointed pull, key browse frame strips, opening,
inside, surfaced, 3D pulled, inside 3D).

## Ideas held back (his call)

- Prints sticking out of the open folder: the first few photo thumbs of that folder standing up between the papers
  and the front, so the drawer shows the work, not only the names. Costs ~5 thumbs per folder, loaded when pulled.
