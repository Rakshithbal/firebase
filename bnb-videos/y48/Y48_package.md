# Y48 · Material buying mistakes to avoid (Mistake of the Week) · package

Build: `kit3d/y48/full.html` (BNB tile style, Y23 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new 3D-first kit `kit3d/kit/materials48.js`: a site on the lifted tile with a steel bundle, plain cement bags, sand + aggregate heaps, a brick stack, tile boxes and a wall that stops short; blank grade tags, SAMPLE drawing / quote / order / delivery slip / bill, puddle, mud, pallet, blocks, tarps, clean base, lockable store, zone markings, truck, tally board, tape, phone card, cash bundle, folder). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 291.8 s (4:52)**, end card from 289.0 s (4:49). Audio: `kit3d/y48/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y48/review/`.
Review: **engineer** (grades, wastage, storage, delivery checks) and **CA** (bill / tax wording).

## Title options
1. 5 Material Buying Mistakes That Cost You Money (House Construction)
2. Buying Cement, Steel, Sand and Bricks? Avoid These 5 Mistakes
3. Material Buying Mistakes to Avoid: Grade, Wastage, Storage, Delivery, Bills

## Description
Materials are a big part of your building budget, and small buying mistakes add up quietly: a wrong type of steel, a truck short by a few bags, cement left in the rain. This video walks through five buyer-side mistakes — buying the wrong grade or type, ordering with no wastage margin, careless storage, signing for an unchecked delivery, and buying without a proper bill — and the simple habit that fixes each one.

General information only. No brands, prices, quantities or percentages are given or recommended. Confirm grades, wastage margins, storage and delivery checks with your engineer, and what a proper bill should show with your CA.

Chapters:
0:00 Opening
0:25 Wrong grade or type
1:14 No wastage margin
2:11 Careless storage
2:57 Unchecked delivery
3:44 No proper bill
4:30 Summary

#HouseConstruction #BuildingMaterials #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Wrong grade or type | 0:25 |
| 2 | No wastage margin | 1:14 |
| 3 | Careless storage | 2:11 |
| 4 | Unchecked delivery | 2:57 |
| 5 | No proper bill | 3:44 |
| 6 | Summary + end card | 4:30 (end card 4:49) |

## [VERIFY] list
1. Grades and types of steel, cement and concrete are chosen by the engineer and written on the drawing; a higher grade isn't automatically better and a lower one may not carry the design load; grade/type markings appear on bars and are printed on bags; ask the engineer what kind of sand, bricks and blocks the work needs — **engineer**.
2. Some wastage is normal (tile cuts and breakage, steel offcuts, spills); the margin per material is suggested by the engineer (no percentage shown or spoken); wastage should be counted once (inside the quote or on top); different batches of tiles and paint may not match; keep spares — **engineer**.
3. Storage advice: cement off the floor on a raised platform, away from walls, covered, older bags first; steel on blocks, covered; sand and aggregate on a hard clean base away from drains; bricks and tiles stacked level; secure storage; damp cement can form lumps and damaged material should be shown to the engineer — **engineer**.
4. Delivery checks: read the slip, count, check type and grade against the order, check condition (torn bags, lumps, rust, cracks, wet loads); how to check sand and aggregate quantity and quality; note shortages/damage on the slip before signing; photo of load + slip — **engineer**.
5. What a proper bill / tax invoice should show (item, type/grade, quantity, rate, total, tax where it applies); matching bill with the signed slip; that warranties or guarantees may depend on a bill — **CA / dealer**.
No brand names, logos, prices, grades, quantities, weights, sizes, percentages, storage durations or shelf lives appear anywhere on screen or in the VO. All documents are "SAMPLE" with blank values; the cash bundle carries no currency marks or figures.

## Shorts (2 cut points, 9:16 reframe)
- **Y48-A "Material mistake #1"**: 0:38–1:08 (by habit / what the shop has → myth → take the drawing to the shop, ask for exactly what's written → check the mark on the bar / print on the bag → call your engineer before switching). ≈ 30 s; open on the hook "The shop says it's just as good. Your drawing says otherwise."
- **Y48-B "Delivery check most skip"**: 3:01–3:16 (signed without looking → fewer bags, broken tiles, wrong steel) + 3:16–3:43 (someone you trust on site; read the slip, count, check type and grade, condition, write it on the slip, photo of load + slip), trimmed to ≈ 35–40 s; hook "Don't sign that slip yet."

## Render (PC, RTX) — 4 chunks of ~73 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y48/full.html --from 0 --to 72.95 --frames y48f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y48/full.html --from 72.95 --to 145.9 --frames y48f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y48/full.html --from 145.9 --to 218.85 --frames y48f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y48/full.html --from 218.85 --to 291.8 --frames y48f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y48/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y48_full_v1.mp4`
