# Y49 · Concrete calculator — how it works · package

Build: `kit3d/y49/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/concretecalc49.js`; template Y34/Y22). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 176.87 s (2:57)**, end card from 174.07 s (2:54). Audio: `kit3d/y49/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y49/review/`.
Review needed: none for numbers (none are stated). The BNB tool owner should confirm the method and the grade list match the calculator; a light engineer check of the wording is optional.

## Title options
1. Concrete Calculator: How It Works (Grades, Dry Volume, Cement, Sand and Stone)
2. How Much Cement, Sand and Stone for Your Slab? The Concrete Calculator Explained
3. M20 or M25? How a Concrete Calculator Turns a Grade into a Shopping List

## Description
Concrete looks like one material, but it's cement, sand and stone, held together with water. This video shows what a concrete calculator does inside: the grade from your drawing sets the recipe, the size of the pour gives the wet volume, a factor turns it into a larger dry volume, and the grade's parts split that volume into cement, sand and stone. Then cement becomes a bag count, sand and stone are shown in the units your supplier uses, and three site checks keep the concrete strong: measuring boxes, water kept to the mix, and comparing what you bought with what the calculator said.

General information only. The grade comes from your structural drawing; every other value is the calculator's setting or the one you enter. Confirm the grade, the water and the quantities with your engineer, and check units with your supplier. Try the BNB concrete calculator: buynbuild.blog/concrete-calculator

Chapters:
0:00 Opening
0:21 Grades
0:49 Dry volume
1:14 The split
1:39 Bags
2:03 Checks on site
2:33 Summary

#ConcreteCalculator #HouseConstruction #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Grades | 0:21 |
| 2 | Dry volume | 0:49 |
| 3 | The split | 1:14 |
| 4 | Bags | 1:39 |
| 5 | Checks on site | 2:03 |
| 6 | Summary + end card | 2:33 (end card 2:54) |

## [VERIFY] list
1. [VERIFY: the method shown (grade → recipe, size → wet volume → dry volume via a factor → split by the grade's parts → cement in bags, sand and stone in their units) and the calculator board's fields (GRADE "from your drawing", SIZE "you enter"; results CEMENT bags / SAND / STONE "calculated") match the BNB concrete calculator's actual logic, input fields and grade list (incl. M20 and M25) — BNB tool owner]
2. [VERIFY: plain-language meaning: "M" stands for mix and the number is linked to how strong the concrete should become (no figures); a higher grade usually needs a richer recipe with more cement; the structural engineer chooses the grade per element and it's written on the drawing — engineer]
3. [VERIFY: the BNB calculator applies a dry-volume factor (air gaps, packing down with water) — BNB tool owner]
4. [VERIFY: stone aggregate usually makes up the largest share of the split — engineer]
5. [VERIFY: how sand and aggregate are usually sold locally (by volume / by the load); how the BNB calculator shows each material; ready-mix is ordered by volume and grade — supplier / BNB tool owner]
6. [VERIFY: measuring sand and stone by boxes; extra water can make concrete weaker once it sets and the water follows the engineer's mix; vibration, testing and curing agreed with the engineer — engineer]
No strengths, mix ratios, dry-volume factor, bag counts, water amounts, curing days, prices or worked examples appear anywhere. The grade stands show "M20" / "M25" with blank recipe rows ("—"); only the cement band is drawn thicker on M25 (no ratio). The drawing board is marked "STRUCTURAL DRAWING · SAMPLE" with "GRADE · PER DRAWING" callouts. Calculator fields read "from your drawing" / "you enter"; results show "—" then "calculated". The bag label reads "CEMENT · WEIGHT: on the bag". The mixer is generic. No brands, logos or people.

## Shorts (2 cut points, 9:16 reframe)
- **Y49-A "Concrete materials in 30 seconds"**: 0:00–0:07 (slab → cement, sand, stone + water) + 0:43–0:48 (pick the grade from the drawing, it sets the recipe) + 1:21–1:31 (dry volume shared into three piles, stone the biggest) + 1:39–1:45 (cement → bags, rounded up) ≈ 28 s; hook card "Your slab is three materials, not one."
- **Y49-B "Extra water: the strength killer"**: 1:34–1:38 ("water isn't on the list, but it matters most") + 2:10–2:22 (red bucket of extra water, faint crack; bucket lifts away teal: "your engineer's mix") + 2:40–2:47 ("keep the water to the mix") ≈ 23 s; hook "That extra bucket of water makes the job easier, and the concrete weaker."

## Render (PC, RTX) — 4 chunks of ~44.2 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y49/full.html --from 0 --to 44.2175 --frames y49f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y49/full.html --from 44.2175 --to 88.435 --frames y49f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y49/full.html --from 88.435 --to 132.6525 --frames y49f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y49/full.html --from 132.6525 --to 176.87 --frames y49f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y49/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y49_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
