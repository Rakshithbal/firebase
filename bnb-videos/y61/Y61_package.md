# Y61 · Vitrified vs ceramic tiles — what you're paying for · package

Build: `kit3d/y61/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/tiles61.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 283.10 s (4:43)**, end card from 280.30 s (4:40). Audio: `kit3d/y61/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y61/review/`.
Review needed: **engineer / tile supplier** (what's inside each type, water, room-by-room use, slip, box checks). Series: Honest Compare. Compares by **type** only; no brands, no logos, no ranking.

## Title options
1. Vitrified vs Ceramic Tiles: What Are You Actually Paying For?
2. Ceramic or Vitrified? Pick Tiles Room by Room (No Brands)
3. Two Tiles, Two Prices: Vitrified vs Ceramic Explained

## Description
In the showroom, two tiles can look almost the same, but one is ceramic, the other vitrified, and the prices are different. So what exactly are you paying for? We cut both open to see what's inside, test how they handle water with a simple drop check, walk through the house room by room (living, bedroom, kitchen, bathroom, balcony, parking, walls), look at slip on wet floors and gloss vs matt finishes, and finish with what to check on the box and at the shop before you pay.

General information only, not engineering advice. Water absorption, slip resistance and the right tile for each room are stated by the maker and confirmed by your supplier and engineer.

Chapters:
0:00 Opening
0:22 What's inside a tile
1:11 Water and the drop test
2:02 Room by room
2:53 Slip and finish
3:41 What to check before you pay
4:25 Summary

#Tiles #HouseConstruction #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | What's inside a tile | 0:22 |
| 2 | Water and the drop test | 1:11 |
| 3 | Room by room | 2:02 |
| 4 | Slip and finish | 2:53 |
| 5 | What to check before you pay | 3:41 |
| 6 | Summary + end card | 4:25 (end card 4:40) |

## [VERIFY] list
1. [VERIFY: how ceramic and vitrified tiles are made (clay + minerals, pressed, fired; vitrified usually fired hotter, partly glass-like body); ceramic usually more porous with a glazed top; vitrified usually denser and harder — supplier / engineer]
2. [VERIFY: common vitrified types (printed / glazed top layer vs colour through the body) and how chips show on each — supplier]
3. [VERIFY: water absorption as the main practical difference; more porous tiles staining more easily and outdoor trouble over time; dense tiles usually suggested for wet and outdoor floors; makers usually state the water-absorption figure — supplier / engineer]
4. [VERIFY: the back-of-tile water-drop check as a rough indication only, not a lab test — supplier / engineer]
5. [VERIFY: tile types usually suggested for living areas / passages, bedrooms, kitchen floors, bathrooms and balconies (dense + grip surface), parking and outdoor paths (made for heavy use and outdoor weather); lighter wall tiles on bathroom / kitchen walls; never a wall tile on a floor — supplier / engineer]
6. [VERIFY: high-gloss tiles can become slippery when wet; matt / textured finishes usually give more grip (wet areas, steps, ramps, outdoors); slip resistance usually tested and shown on the box / catalogue; polished surfaces can scratch and dull, matt may need more effort to clean — supplier / engineer]
7. [VERIFY: what tile boxes usually show (floor / wall, shade, batch); same batch per room; the face-to-face flatness check; checking edges and corners; extra for cuts and breakage as the tiler suggests; hollow sound after fixing can mean a gap underneath — supplier / tiler / engineer]
No brand names or logos, prices or price ranges, water-absorption percentages, slip ratings or classes, thicknesses, sizes, grades or standard numbers appear anywhere. Price cards show "PRICE · ₹ [blank bar]"; carton panels say "FLOOR / WALL · SHADE · BATCH" with blank lines and "SLIP RESISTANCE · [ as stated by the maker ]" with blank lines. Tile thickness in the 3D samples is exaggerated for readability (not to scale).

## Shorts (2 cut points, 9:16 reframe)
- **Y61-A "Vitrified or ceramic? Walk room by room"**: 2:02–2:33 (S3_1–S3_5: "one tile for the whole house?" red → zones light up: living, bedroom, kitchen, bathroom + balcony) + 2:50–2:53 (wall tile on the floor cracks red → back on the wall teal) ≈ 35–40 s; hook "One tile for the whole house? That's the mistake." over the all-zones flash (2:03).
- **Y61-B "The water drop check at the tile shop"**: 1:36–2:01 (S2_4–S2_6: tiles flip, a drop on each back, timer ring, one soaks in, one sits, "rough check · not a lab test") ≈ 25–35 s; hook "Turn the tile over before you buy it." over the flip (1:37).

## Render (PC, RTX) — 4 chunks of 70.775 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y61/full.html --from 0 --to 70.775 --frames y61f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y61/full.html --from 70.775 --to 141.55 --frames y61f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y61/full.html --from 141.55 --to 212.325 --frames y61f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y61/full.html --from 212.325 --to 283.1 --frames y61f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y61/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y61_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
