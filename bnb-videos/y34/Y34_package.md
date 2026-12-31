# Y34 · Cement calculator — how it works · package

Build: `kit3d/y34/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/cementcalc34.js`; template Y22). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 188.58 s (3:08)**, end card from 185.78 s (3:05). Audio: `kit3d/y34/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y34/review/`.
Review needed: none for numbers (none are stated). The BNB tool owner should confirm the method matches the calculator; a light engineer check of the wording is optional.

## Title options
1. Cement Calculator: How It Works (Plaster, Mortar and Concrete)
2. How Many Cement Bags Do You Need? The Calculator Method Explained
3. Cement Calculator Explained: Wet vs Dry Volume, Mix Ratio, Bags, Wastage

## Description
Cement goes into almost every part of your house: the plaster on the walls, the mortar between bricks, the concrete in the slab. Each job uses it differently, so each needs its own count. This video shows what a cement calculator does inside: the job and its size, turning wet volume into dry volume, taking cement's share from the mix ratio, converting to bags and rounding up, adding a sensible wastage margin, and using the result to check your quote line by line.

General information only. Every value is the one you enter or the one printed on the bag; ask your engineer for the mix ratio, what dry-volume factor your calculator assumes and what wastage margin makes sense, and confirm the final number with them. Try the BNB cement calculator: buynbuild.blog/cement-quantity-calculator

Chapters:
0:00 Opening
0:25 Wet vs dry volume
1:01 The mix ratio
1:32 Bags
1:55 Wastage
2:24 Checking your quote
2:48 Summary

#CementCalculator #HouseConstruction #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Wet vs dry volume | 0:25 |
| 2 | The mix ratio | 1:01 |
| 3 | Bags | 1:32 |
| 4 | Wastage | 1:55 |
| 5 | Checking your quote | 2:24 |
| 6 | Summary + end card | 2:48 (end card 3:05) |

## [VERIFY] list
1. [VERIFY: the method shown (job size → wet volume → dry volume via a factor → cement's share of the mix parts → bags, rounded up, + wastage) and the calculator board's input fields (job: plaster / mortar / concrete, size, mix ratio, bag weight, wastage) match the BNB cement calculator's actual logic and fields — BNB tool owner]
2. [VERIFY: dry volume is larger than wet volume because of air gaps between grains and settling when water goes in; the calculator applies a dry-volume factor ("ask your engineer what your calculator assumes") — engineer / BNB tool owner]
3. [VERIFY: mix ratios differ for plaster, mortar and concrete and are chosen by the engineer; a richer mix (fewer parts of sand) needs more cement — engineer]
4. [VERIFY: how the calculator converts cement to bags (bag weight printed on the bag + the space the cement takes up), rounds up, and which bag inputs it asks for — BNB tool owner]
5. [VERIFY: common causes of cement loss on site (torn bags, mix dropped, plaster falling, bags hardening on damp ground); storage advice (off the floor, covered, used oldest first) — engineer]
6. [VERIFY: asking for cement per job (plaster · masonry · concrete) and having the engineer check quantities against the drawing — engineer]
No dry-volume factor, mix ratios, plaster or joint thicknesses, bag weights, bags-per-area figures, wastage percentages, prices or worked examples appear anywhere. The parts row shows one cement cube and sand/stone cubes fading into ghosts (no readable ratio). Calculator fields read "you enter"; the result row shows "—" then "calculated" (no number). The bag label reads "CEMENT · WEIGHT: on the bag". The quote board is marked "SAMPLE QUOTE · FOR ILLUSTRATION" with blank quantities. No brands, logos or people.

## Shorts (2 cut points, 9:16 reframe)
- **Y34-A "Cement bags: 30-second estimate"**: 0:51–0:57 (wet volume → dry volume, the teal ghost) + 2:48–3:05 (the four-step method card + calculator board) ≈ 24 s; hook card "Plaster, mortar or concrete, the cement count works the same way."
- **Y34-B "Cement order mistake"**: 0:51–0:57 (forgetting the dry-volume step) + 1:27–1:31 ("enter the ratio from your engineer, not a guess") + 2:04–2:08 (bag hardening on damp ground, red) + 2:17–2:23 (pallet + cover, teal) ≈ 22–26 s; hook "You ordered for the wet volume. That's why you ran short."

## Render (PC, RTX) — 4 chunks of ~47.1 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y34/full.html --from 0 --to 47.145 --frames y34f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y34/full.html --from 47.145 --to 94.29 --frames y34f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y34/full.html --from 94.29 --to 141.435 --frames y34f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y34/full.html --from 141.435 --to 188.58 --frames y34f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y34/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y34_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
