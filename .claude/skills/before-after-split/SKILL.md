---
name: before-after-split
description: Before and after split (editing move L1) for any subject - one picture divided by a sliding line with a small handle, "before" on one side and "after" on the other, same view and same moment, then the after fills the screen. Works from two photos, two videos or two renders, with sound that follows the line. Use when the user asks for L1, before/after, split screen comparison, comparison slider, raw vs edited, plan vs built, site to finished home.
---
# Before and after split

Read `references/style.md` first: how the line moves, what must match, labels, sound, and which subjects suit it.

## Ready pictures or clips
`python scripts/split_kit.py BEFORE AFTER --out name.mp4` (needs ffmpeg, numpy, scipy, Pillow, opencv). Look at `--stills 0,2,4` first, then make the film. Options are in `references/style.md`.

## Building it in 3D
`example-house/` is a working 11.5 s film: grey structure against finished home. Copy that folder, set `kit` (a folder holding `three/` and `node_modules/playwright-core`), `chrome` and `port` in `film.config.json`, and keep `python serve.py` running while rendering. `house.js` and `site.js` are the subject: replace them for a new one. `film.js` and `world.js` are the reusable engine (camera, light, blending, grade).
1. Put both states in one scene. `renderAt(t, sub, side)`: camera, lens, clouds and birds read only `t`; light, materials and visible parts read `side`.
2. Stills of both sides, joined, before any long render.
3. Render each side to its own folder (`bash run.sh --from 0 --to 345 --side 1 --out out/after`), then `python split.py` joins them. Re-time the line in `timing.json` without rendering again.
4. `python check_l1.py`: black, frozen, flicker, jumps, and the shift between the two sides (should be near 0 px).
5. Sound: `audio/make_audio.py` reads the same line. Aim at -14.5 LUFS, true peak under -2 dB.

## Rules
- Two words at most per label. No other words unless asked.
- In buildings: lintels over openings, beams, columns, slab thickness, and the finished house must match the structure.
- Never present a computer-made or staged "before" as a real project.
- At most two renders at once on a 4 GB card.
