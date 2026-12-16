# 2026-12-16 · Why a gaming laptop ran the site worse than a Mac

His note: his friend's ASUS gaming laptop with an OLED screen (a strong machine, good internet) ran the site worse than
his MacBook Pro M4. His ask: "run a deep dive research on this issue and start implementing the fixes … i dont want you
to compromise on the quality … make adaptive to the hardware and the internet connection."

## What the research found

1. **Chrome on Windows picks the weak GPU.** Hybrid laptops have an integrated GPU and the gaming one. Chrome on
   Windows puts web pages on the integrated one and ignores a page's `powerPreference:'high-performance'`
   ([Chrome WebGPU troubleshooting](https://developer.chrome.com/docs/web-platform/webgpu/troubleshooting-tips),
   [webgl-dev-list](https://groups.google.com/g/webgl-dev-list/c/ZDms8ZQGl3o), a three.js developer on the same ASUS ROG
   setup: [x.com/Mister_Prada](https://x.com/Mister_Prada/status/1890841610063065317)). Only the visitor can change it:
   Windows Settings → System → Display → Graphics → Chrome → High performance, or `chrome://flags/#force-high-performance-gpu`.
2. **Fast screens multiply the work.** `requestAnimationFrame` follows the screen: a 144–240Hz OLED calls every frame
   loop 2–4× as often as a 60Hz one ([MDN](https://developer.mozilla.org/docs/Web/API/Window/requestAnimationFrame),
   [three.js forum, 240Hz drops](https://discourse.threejs.org/t/severe-fps-drops-on-a-240hz-high-refresh-rate-display/93127)).
3. **Windows compiles shaders differently.** ANGLE turns WebGL into Direct3D and hands it to Microsoft's FXC, which
   unrolls fixed-count loops; long raymarch loops can freeze for seconds
   ([ANGLE group](https://groups.google.com/g/angleproject/c/Y_z0xUgAXTE),
   [gpuweb #4110](https://github.com/gpuweb/gpuweb/issues/4110)).

## What we measured (`node tests/hz.mjs`: frame limit off, 1.5× scaling)

Before, heavy canvases redrew on every screen refresh: the intro 433/s, the computer 302/s and its chains 438/s, the
camera 236/s, the SKILLS chain 693/s. A third: Q judged "late" against the screen's own interval (floored at 6.5ms), so a
240Hz screen that couldn't hold 240 lost model sharpness for nothing. And the computer's cursor follow eased a fixed step
per frame, so on 240Hz it chased 4× faster.

## What changed (nothing lowered on a machine that can carry it)

- **One beat for the heavy drawing** (`Q.due`): at most 120fps (his Mac's own rate), a whole number of refreshes apart.
  All heavy canvases measure ≤~140/s in the unlimited rig (real 240Hz → 120).
- **Cadence before sharpness**: frames running late drop the beat to 60 first; sharpness (`Q.s`) only after; climbing
  back, sharpness first. "Late" is judged against the beat, not the screen.
- **Screen rate snapped** to real refresh rates (rAF jitter read 134Hz on 120).
- The computer's cursor follow on real time.
- The models ask for the fast GPU (`GLA`): honoured by Safari/Firefox, ignored by Chrome on Windows (above).
- **Shaders**: not rewritten blind. `?fps` reports each model's build time on the visitor's GPU; if his friend's laptop
  shows seconds, the four model shaders move to WebGL2 with uniform loop counts.
- **Connection** (`Net`): our own files timed as they arrive (all bytes over the time anything was arriving).
  - Edits: a 720p `-lite.mp4` copy (86MB for all eight). It plays from the start only on clear evidence (data saver,
    2G/3G, or our reading under 6Mbps); Chrome's own estimate alone never downgrades (a fresh profile said 1.7Mbps on a
    fast line). If the full edit stalls, it swaps to the light one at the same moment. Tested: 2Mbps swaps at ~5s and
    plays through; a fast line stays on the full edit.
  - Photos: a fast line fetches two ahead each way and the 3000px close-up, so paging and zoom are instant.
- **`?fps`** panel: GPU actually used, screen Hz, beat, real fps, sharpness, connection, model build times.

## Ask his friend

Open the site with `?fps` on the laptop, plugged in, and photograph the panel on PROJECTS. The GPU line says which chip
Chrome took; "build" says whether the shader rewrite is needed.
