# Y32 · How to fix seepage and dampness on walls · package

Build: `kit3d/y32/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/damp32.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 187.6 s (3:08)**, end card from 184.8 s (3:05). Audio: `kit3d/y32/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y32/review/`.
Review needed: **engineer** (types of damp, signs, the two home checks, every fix type).

## Title options
1. Damp Walls? Find the Cause First (Rising Damp, Leak or Condensation)
2. How to Fix Seepage and Dampness on Walls: Match the Fix to the Cause
3. Why Repainting Won't Fix a Damp Wall, and What Will

## Description
A dark patch on the wall, paint bubbling, white powder near the floor. The usual reaction is to repaint, but damp comes from water, and water has a source. This video explains the three main types of damp in a home (rising damp, leaks and condensation), the signs that tell them apart, two simple home checks, and which kind of fix matches each one.

General information only, not engineering advice. The cause of the damp and the right repair for your house are for your engineer (and a plumber for pipe leaks) to confirm.

Chapters:
0:00 Opening
0:18 Three types of damp
0:45 Rising damp
1:13 Leaks
1:41 Condensation
2:13 Matching the fix
2:51 Summary

#DampWalls #Seepage #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Three types of damp | 0:18 |
| 2 | Rising damp | 0:45 |
| 3 | Leaks | 1:13 |
| 4 | Condensation | 1:41 |
| 5 | Matching the fix | 2:13 |
| 6 | Summary + end card | 2:51 (end card 3:05) |

## [VERIFY] list
1. [VERIFY: that most household damp falls into rising damp, leaks and condensation — engineer]
2. [VERIFY: signs of rising damp (low band, wavy tide mark, white salts, crumbling plaster); causes — damp-proof layer missing, damaged or bridged by soil, a garden bed or paving; water collecting at the plinth — engineer]
3. [VERIFY: signs that point to a leak (uneven patch near a bathroom, pipe line, window or terrace; grows after rain or use); the closed-taps tank / water-meter check — engineer / plumber]
4. [VERIFY: signs of condensation (beads, mould in corners, behind cupboards, bathroom ceiling); the plastic-sheet overnight test and how reliable it is — engineer]
5. [VERIFY: fix types per cause — clearing soil/paving from the plinth and draining rainwater away, injected damp-proof treatment by a specialist and when it suits, fixing the leak source, ventilation (exhaust fan, open windows, fewer wet clothes indoors); letting the wall dry before replastering/painting; whether salt-damaged plaster must be removed — engineer]
No brands, coverage rates, cure or drying days, slope figures, costs or statistics appear anywhere. The injected treatment card carries "[confirm with your engineer]"; the moisture map is illustrative (no readings or values).

## Shorts (2 cut points, 9:16 reframe)
- **Y32-A "Damp wall? Find the cause first"**: 0:18–0:44 + 0:47–0:58 trimmed to ≈ 40 s (hook "Ground, leak or air?" over S1_1; three arrows; tide mark + salt; "Cause first").
- **Y32-B "Painting over damp: why it fails"**: 0:05–0:11 (repaint → it comes back) + 2:43–2:51 (let the wall dry · paint over damp bubbles again) ≈ 35 s (hook "Paint covers the stain, not the water.").

## Render (PC, RTX) — 4 chunks of 46.9 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y32/full.html --from 0 --to 46.9 --frames y32f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y32/full.html --from 46.9 --to 93.8 --frames y32f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y32/full.html --from 93.8 --to 140.7 --frames y32f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y32/full.html --from 140.7 --to 187.6 --frames y32f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y32/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y32_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
