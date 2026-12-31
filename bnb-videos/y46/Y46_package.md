# Y46 · East facing house plan basics · package

Build: `kit3d/y46/full.html` (BNB tile style, Y39/Y19 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new 3D-first kit `kit3d/kit/eastplan46.js`, a self-contained adaptation of Y39's `northplan39.js` with the road on the EAST: sand plot + road + compass, sun arc (east/front → west/back), a 3D day dial (morning / afternoon), sun rays, room blocks, resizable windows, verandah, car, fins, creeper pergola, tree, clothesline, sit-out, courtyard roof and 3D boards). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 278.45 s (4:38)**, end card from 275.65 s (4:35). Audio: `kit3d/y46/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y46/review/` (15 stills + `y46_contact_sheet.jpg`).
Review: **engineer** (+ architect for orientation, heat and shading; Vaastu consultant optional for the one Vaastu line).

## Title options
1. East Facing House Plan Basics: Morning Light at the Front, Cool Bedrooms at the Back
2. East Facing House Plan: Entrance, Kitchen, Bedrooms and the Hot West Side
3. East Facing Plot? Plan the Back First (Simple House Planning Tips)

## Description
An east-facing plot gets bright mornings at the front, but the back of the house faces west, where the afternoon heat lands. This video explains why facing matters, how a verandah softens the morning glare at the entrance, which rooms enjoy the morning most, and how to keep west-side bedrooms comfortable: turn the windows, build a buffer of stairs, toilets and storage, and shade the west wall. Plus five quick tips and one common myth.

General guidance only, using a generic example layout. Sun and heat behaviour vary by site. Take these ideas to your architect and engineer, and confirm the final plan with your local authority.

Chapters:
0:00 Opening
0:23 Why facing matters
0:58 Entrance
1:48 Living areas
2:34 Bedrooms
3:27 Tips
4:13 Summary

#EastFacingHouse #HousePlan #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Why facing matters | 0:23 |
| 2 | Entrance | 0:58 |
| 3 | Living areas | 1:48 |
| 4 | Bedrooms | 2:34 |
| 5 | Tips | 3:27 |
| 6 | Summary + end card | 4:13 (end card 4:35) |

## [VERIFY] list
1. Afternoon west sun harsher than morning sun; walls storing heat and releasing it in the evening (ch1) — **architect / engineer**.
2. Vaastu view of an east-facing entrance and the preferred part of the east side (ch2, shown only as "many families also consider · Vaastu · ask a consultant") — **Vaastu consultant**.
3. Verandah, gate and parking in the front setback (ch2) — **local authority / engineer**.
4. Kitchen and daytime rooms towards the east as a common practical choice (ch3) — **architect**.
5. Vertical fins / screens versus flat sunshades for the low west sun (ch4) — **architect**.
6. West-side buffer rooms (stair, toilets, store) (ch4) — **architect**.
7. Window positions in walls facing a side boundary (ch4, north/south bedroom windows) — **local authority**.
8. Finishes and other ways to cut heat gain on west walls (ch5 tip five) — **engineer**.
No numbers anywhere on screen (no clock times, setbacks, room sizes, fin sizes, temperatures, angles or costs). The layout is a generic example; the sun arc and rays are schematic.

## Shorts (2 cut points, 9:16 reframe)
- **Y46-A "East-facing plan basics"** (≈ 40 s): hook from 0:08–0:15 ("Mornings will be bright… afternoon heat lands") → verandah for the glare 1:12–1:20 → kitchen/living at the front 1:55–2:05 → bedroom windows off the west + buffer 2:49–3:08.
- **Y46-B "East-facing myth"** (≈ 35 s): myth 4:01–4:12 ("East facing doesn't make a house cool…") → turn the windows, build a buffer, shade the wall 2:49–3:22 trimmed.

## Render (PC, RTX) — 4 chunks of ~69.6 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y46/full.html --from 0 --to 69.6 --frames y46f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y46/full.html --from 69.6 --to 139.2 --frames y46f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y46/full.html --from 139.2 --to 208.8 --frames y46f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y46/full.html --from 208.8 --to 278.45 --frames y46f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y46/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y46_full_v1.mp4`
