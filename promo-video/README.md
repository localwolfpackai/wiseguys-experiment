# Promo video kit

A 15-second vertical promo for the Wise Guys site, planned but not yet cut. The site's own intro is the count-in, the band kicks in on the dice, and the PAY OUT stamp lands in silence.

Last verified: 2026-11-30

## Status

Not made yet. Everything to make it is here: the beat sheet, a storyboard from real frames, a first music take, and the capture scripts. Next step is a screen recording on the phone (steps in `flow-15s.md`), then the cut.

## What is here

- `flow-15s.md` — the beat sheet: shots, timing at 120 BPM, music prompt, sound-effect prompts, and how to shoot it on an iPhone.
- `storyboard.png` — the storyboard, made from real frames of the live site.
- `music-swing-draft--2026-11-13.mp3` — first lounge-swing music take for the cut.
- `rig/index.html` — the capture rig page.
- `capture-scripts/` — Playwright scripts that grab the storyboard frames from the live site into `frames/` (`npm i playwright-core`, then `node capture-scripts/run-capture.js`).

`.vercelignore` keeps this folder off the live site.

Moved here 2026-11-30 from `~/Documents/Manus/wiseguys-video/`. The raw frames and contact sheets were left out: the capture scripts rebuild them from the live site.
