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

**Waiting on his notes.**

## Ideas held back (his call)

- Prints sticking out of the open folder: the first few photo thumbs of that folder standing up between the papers
  and the front, so the drawer shows the work, not only the names. Costs ~5 thumbs per folder, loaded when pulled.
