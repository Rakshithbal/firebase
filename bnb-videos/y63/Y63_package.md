# Y63 · Red brick, fly-ash brick or AAC block · package

Build: `kit3d/y63/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/walling63.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 286.38 s (4:46)**, end card from 283.58 s (4:43). Audio: `kit3d/y63/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y63/review/`.
Review needed: **engineer** (how each is made, weight and the structure, heat, laying / channels / fixings, plaster and cracks, delivery checks). Series: Honest Compare. Compares by **type** only; no brands, no logos, no ranking. Links to Y22 (brick calculator) once; does not repeat Y22 (counting) or Y48 (buying and storage).

## Title options
1. Red Brick, Fly-Ash Brick or AAC Block? An Honest Compare
2. Brick or AAC Block: Which Wall Should You Build? (No Brands)
3. Choosing Your Walls: Red Brick vs Fly-Ash vs AAC Explained

## Description
Walls take up a big share of the material on any house, and today you have a real choice: the familiar red brick, fly-ash brick, or the larger, lighter AAC block. We compare them honestly, by type: what each one is made of, weight and what it means for the structure, heat and comfort, how each wall is laid, cut and fixed, and how it lives with water, plaster and cracks. Plus what to check when the units arrive.

General information only, not engineering advice. The right wall type, plaster, mesh and fixings for your house are decided with your engineer, before the design is final.

Chapters:
0:00 Opening
0:23 What each one is
1:19 Weight and the structure
2:08 Heat and comfort
2:50 Laying, cutting and fixing
3:45 Water, plaster and cracks
4:29 Summary

#AACBlocks #HouseConstruction #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | What each one is | 0:23 |
| 2 | Weight and the structure | 1:19 |
| 3 | Heat and comfort | 2:08 |
| 4 | Laying, cutting and fixing | 2:50 |
| 5 | Water, plaster and cracks | 3:45 |
| 6 | Summary + end card | 4:29 (end card 4:43) |

## [VERIFY] list
1. [VERIFY: plain-language descriptions of how red clay bricks (clay, shaped, kiln-fired), fly-ash bricks (fly ash with lime / cement / sand / gypsum, pressed and cured, not fired; often more even shape and smoother face) and AAC blocks (aerated mix, autoclaved with steam under pressure) are made; AAC usually larger and very light for its size; quality varies by maker — engineer]
2. [VERIFY: AAC usually lighter than clay and fly-ash bricks for the same wall; framed houses (columns and beams carry the load, walls fill the gaps) vs older load-bearing houses; lighter walls can reduce load on beams and foundations; the structure is designed for the planned walls, so the wall type should be fixed in the design — engineer]
3. [VERIFY: AAC usually insulates better because of its air pockets (cooler in the day, afternoon-sun walls); thermal-mass behaviour of clay brick; fly-ash varies by product; roof, windows, shade and cross-ventilation often matter more — engineer]
4. [VERIFY: clay and fly-ash bricks usually laid in cement mortar, clay bricks often wetted first; AAC often laid with thin-joint adhesive, fewer joints; AAC laid with thick mortar as a common mistake — engineer]
5. [VERIFY: cutting and filling service channels (AAC cuts easily); heavy fixings (geysers, cabinets, TV) may need special anchors depending on the wall type — engineer]
6. [VERIFY: plaster and its preparation may differ by wall material; outside walls in rain — engineer]
7. [VERIFY: cracks at wall–column / beam joints and mesh strips across the joint under plaster — engineer]
8. [VERIFY: delivery checks for units (clean edges, even shapes, few broken pieces) — engineer]
No brand names or logos, prices, unit sizes, weights, densities, strengths, thermal values, joint or wall thicknesses, curing days or percentages appear anywhere. The scale dial has no numbers (needle only, "lighter / heavier"); size tags say only "smaller / larger"; the SAMPLE drawing shows a blank "WALL TYPE [ from your engineer ]" box; the plaster tag reads "[ plaster · as your engineer advises ]". Unit proportions in the 3D samples are exaggerated for readability (not to scale).

## Shorts (2 cut points, 9:16 reframe)
- **Y63-A "Brick or AAC? Pick it before the design"**: 1:19–2:08 trimmed to ≈ 40 s (S2_1 scale needle + S2_3 load arrows on the frame + S2_4 red swap arrow + S2_5 "tell your engineer before the design is final"); hook "Lighter walls change the design." over the AAC needle drop (1:23).
- **Y63-B "The AAC mistake masons make"**: 3:02–3:44 (S4_2–S4_5: thin adhesive + block settling teal, AAC wall with thick mortar flashing red, channels cut and filled, geyser + cabinet "anchor?") ≈ 35–40 s; hook "An AAC wall laid like a brick wall." over the red flash (3:13).

## Render (PC, RTX) — 4 chunks of 71.595 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y63/full.html --from 0 --to 71.595 --frames y63f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y63/full.html --from 71.595 --to 143.19 --frames y63f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y63/full.html --from 143.19 --to 214.785 --frames y63f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y63/full.html --from 214.785 --to 286.38 --frames y63f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y63/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y63_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
