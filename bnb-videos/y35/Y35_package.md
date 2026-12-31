# Y35 · Best waterproofing solutions 2026 · package

Build: `kit3d/y35/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/wptypes35.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 299.84 s (4:59)**, end card from 297.04 s (4:57). Audio: `kit3d/y35/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y35/review/`.
Review needed: **engineer** (types per area, application, testing). Series: Honest Compare. Compares by **type** only; no brands, no logos, no ranking.

## Title options
1. Best Waterproofing Solutions 2026: Which Type for Terrace, Bathroom and Foundation?
2. Waterproofing Types Compared (No Brands): Terrace vs Bathroom vs Foundation
3. The Best Waterproofing Isn't a Brand. It's the Right Type for Each Area

## Description
Search for the best waterproofing and you'll find lists of names. This video doesn't rank brands. The right waterproofing depends on where the water comes from: rain and sun on the terrace, daily water in the bathroom, or the ground around your foundation. We compare the main types area by area (liquid-applied membranes, sheet membranes, bitumen-based layers, cement-based coatings, traditional layered methods, heat-reflective top coats, crystalline coatings and integral compounds), then how they are applied and how each area is tested.

General information only, not engineering advice. The right type and system for your house, the number of coats, waiting times, protection layers and test methods are decisions for your engineer and the product maker's instructions.

Chapters:
0:00 Opening
0:25 Terrace
1:27 Bathroom
2:16 Foundation
3:12 Application
3:56 Testing
4:37 Summary

#Waterproofing #HouseConstruction #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Terrace | 0:25 |
| 2 | Bathroom | 1:27 |
| 3 | Foundation | 2:16 |
| 4 | Application | 3:12 |
| 5 | Testing | 3:56 |
| 6 | Summary + end card | 4:37 (end card 4:57) |

## [VERIFY] list
1. [VERIFY: terrace systems are often flexible because the slab moves with heat; plain descriptions of liquid-applied membranes, sheet membranes with sealed overlaps, bitumen-based layers and their need for protection from sun, cement-based coatings and their flexibility; brickbat coba as a traditional layered method; heat-reflective top coats keeping the room below cooler — engineer]
2. [VERIFY: flexible two-part cement-based coatings and liquid membranes as types used under bathroom tiles; tiles over a liquid membrane only where the maker allows; full-floor coverage, wall upturn and sealing at the floor trap and pipe openings; water-resistant / epoxy-type grout for wet areas — engineer]
3. [VERIFY: damp-proof course at plinth level and drainage as the first defence; bitumen-based coating or sheet membrane on the outside face of below-ground walls before backfilling; how crystalline coatings and integral compounds work and their limits (no replacement for good concrete, joints, drainage); a design for high water table plots — engineer]
4. [VERIFY: general application sequence (surface preparation as the maker says, corners and joints first, coats and gaps as the maker asks, protection with a screed or tiles); the three applicator questions; that the waterproofing mistakes video (Y33) is the link target — engineer / BNB team]
5. [VERIFY: test per area (terrace ponding test before protection/tiles; bathroom flood test before tiling with the drain blocked and the room below checked; below-ground inspection before backfill); how long to hold water (kept off screen); what a written warranty usually covers — engineer]
No brand names or logos, coverage rates, coat thicknesses, cure or waiting times, slope figures, test durations, warranty periods or prices appear anywhere. All product objects have blank labels; the ranked board has blank name bars; the warranty card says "WARRANTY · SAMPLE" with blank lines; the photo card says "date: __ / __". Cards carry "[no fixed numbers here: check the maker's sheet]" and "[how long to hold water: ask your engineer]".

## Shorts (2 cut points, 9:16 reframe)
- **Y35-A "Which waterproofing for which area"**: 4:37–4:57 (summary, zones glow + checklist) with the hook "Terrace, bathroom, foundation: three different jobs." over the opening L3 zone glows (0:10–0:17) ≈ 40 s; end on "ask your engineer to match the type" (1:23–1:26).
- **Y35-B "Waterproofing myth"**: 2:51–3:12 (integral compound into the mixer → "compound added = done?" red → "good concrete · proper joints · drainage" → "a design, not just a product") ≈ 35 s, hook "Added a compound to the concrete? You're not done." over S3_6.

## Render (PC, RTX) — 4 chunks of ~74.96 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y35/full.html --from 0 --to 74.96 --frames y35f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y35/full.html --from 74.96 --to 149.92 --frames y35f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y35/full.html --from 149.92 --to 224.88 --frames y35f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y35/full.html --from 224.88 --to 299.84 --frames y35f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y35/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y35_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
