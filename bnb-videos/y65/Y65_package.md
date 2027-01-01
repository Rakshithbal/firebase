# Y65 · Paint types explained — emulsion, distemper and exterior paint · package

Build: `kit3d/y65/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/paint65.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 263.24 s (4:23)**, end card from 260.44 s (4:20). Audio: `kit3d/y65/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y65/review/`.
Review needed: **painter / engineer** (layers under the paint, distemper, emulsion, exterior paint, damp). Series: Honest Compare. Compares by **type** only; no brands, no logos, no colour advice.

## Title options
1. Distemper vs Emulsion vs Exterior Paint: Where Each One Goes
2. Paint Types Explained (No Brands): What's Under the Paint Matters
3. Peeling in a Few Months? Paint Types and the Layers Under Them

## Description
Paint is the last thing you do, and the first thing everyone sees. But what's the difference between distemper, emulsion, primer, putty and exterior paint, and where does each one go? We pull a wall apart layer by layer (plaster, primer, putty, top coats), see why skipping a layer shows up months later, compare distemper and emulsion room by room with a simple wipe test, look at what outside walls need through sun and monsoon, and finish with the wall checks that decide whether any paint lasts: cracks, water-prone spots, timing and damp.

General information only, not painting or engineering advice. Layer order, washability, exterior and damp advice are confirmed by your painter and your engineer.

Chapters:
0:00 Opening
0:24 What's under the paint
1:16 Distemper
1:56 Emulsion
2:43 Exterior paint
3:30 Wall checks
4:03 Summary

#Paint #HouseConstruction #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | What's under the paint | 0:24 |
| 2 | Distemper | 1:16 |
| 3 | Emulsion | 1:56 |
| 4 | Exterior paint | 2:43 |
| 5 | Wall checks | 3:30 |
| 6 | Summary + end card | 4:03 (end card 4:20) |

## [VERIFY] list
1. [VERIFY: order and purpose of primer and putty; putty mainly for interior walls; exterior walls generally use different primers / coatings — painter]
2. [VERIFY: effects of skipping layers (patchy colour, peeling, rough wall in side light, showing months later) — painter]
3. [VERIFY: distemper as a lower-cost flat, chalky interior finish; poor washability (colour on a wet cloth); dulls / patchy over time; not for outside walls or damp rooms; may need repainting sooner — painter]
4. [VERIFY: emulsion as water-based with a tougher, more washable film; usually costs more than distemper; matt hides small flaws, sheen wipes easier but shows bumps — painter]
5. [VERIFY: interior paints made for damp rooms (bathrooms, kitchens) — painter]
6. [VERIFY: wipe test on a sample patch after full drying, damp cloth — painter]
7. [VERIFY: interior paint not made for outside; exterior paint made for rain and sun; algae / fungus resistance claims ("many are") — painter / engineer]
8. [VERIFY: filling cracks before painting; parapets, sunshades and window ledges as water-prone spots; painting a dry wall before the rains — painter / engineer]
9. [VERIFY: paint does not stop damp; common sources (leaking pipe, terrace, ledge, rising damp); fix and let dry before painting; ask how long new plaster should dry before the final coat, no times stated — engineer / painter]
No brand names or logos, prices or price ranges, coverage figures, a fixed number of coats, drying or curing times, or durability years appear anywhere. Tins show only the type word on a blank label; quote boards have blank lines; the calendar shows "DRY" and "RAINS" stretches with no month names; the new-plaster card says only "ask before the final coat". Layer thickness in the 3D wall section is exaggerated (not to scale).

## Shorts (2 cut points, 9:16 reframe)
- **Y65-A "Distemper, emulsion or exterior paint?"**: 1:49–1:55 (S2_5 "a choice for low-touch places") + 2:08–2:15 (S3_2 rooms that get touched) + 2:50–3:04 (S4_2 exterior paint vs interior paint outside, red vs teal) + 4:03–4:12 (S6_1 "pick the paint by the job") ≈ 36–40 s; hook "Three paint words. Here's where each one goes." over the three tins (0:07–0:13).
- **Y65-B "What's under the paint matters more"**: 0:24–0:50 (S1_1–S1_3: layers fan apart, plaster, primer, putty) + 1:01–1:15 (S1_6–S1_7: primer-less stack goes blotchy and peels, quote boards "compare the layers") ≈ 35–40 s; hook "Peeling in a few months? Look under the paint." over the peeling stack (1:06).

## Render (PC, RTX) — 4 chunks of 65.81 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y65/full.html --from 0 --to 65.81 --frames y65f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y65/full.html --from 65.81 --to 131.62 --frames y65f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y65/full.html --from 131.62 --to 197.43 --frames y65f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y65/full.html --from 197.43 --to 263.24 --frames y65f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y65/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y65_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
