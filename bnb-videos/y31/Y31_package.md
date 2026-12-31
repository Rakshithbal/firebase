# Y31 · Vaastu for the kitchen · package

Build: `kit3d/y31/full.html` (BNB tile style, Y09–Y13/Y19 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/kitchen31.js`, compass rose imported read-only from `kit/vaastu.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 291.87 s (4:52)**, end card from 289.07 s (4:49). Audio: `kit3d/y31/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y31/review/` (15 stills + `y31_contact_sheet.jpg`).
Review needed: **Vaastu consultant (optional)** for every direction / placement statement; **architect / engineer** for plan changes, drains and ducts; **gas supplier** for the cylinder; **electrician** for sockets.
Tone: Vaastu shown as a tradition many families follow, always paired with the practical reason (light, air, safety, hygiene, plumbing). No promises of luck, health or wealth, no fear, no charts (the floor ring has no labels or element symbols and the lit segment is tagged "illustration only"), no deities, no people, no brands.

## Title options
1. Vaastu for the Kitchen: Placement, Stove, Sink, Light and Air
2. Kitchen Vaastu, Explained Calmly (and What to Do When Your Plan Doesn't Fit)
3. Where Should the Kitchen Go? Vaastu Tradition Meets Practical Planning

## Description
The kitchen is the room many families think about most when they talk about Vaastu: fire and water sit side by side, and once the platform, plumbing and gas line are fixed, it's one of the hardest rooms to change. In our Vaastu basics video the kitchen got one short chapter. Here we go deeper: why the kitchen matters in tradition, where it's usually placed, where the stove and sink go, how to bring in light and air, and what to do when your plan doesn't fit.

Vaastu is presented here as tradition, not as engineering or a promise of any result. Details differ between traditions and consultants: ask a Vaastu consultant about placements on your actual plan (every floor), let your architect and engineer check every change, ask your gas supplier where the cylinder should go, and your electrician about sockets. Already living in your house? Our remedies video covers simple changes that don't need any breaking.

Chapters:
0:00 Opening
0:28 Why it matters
1:10 Placement
1:59 Stove and sink
2:57 Light and air
3:41 Adjustments
4:35 Summary

#Vaastu #KitchenVaastu #HouseConstruction #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Why it matters | 0:28 |
| 2 | Placement | 1:10 |
| 3 | Stove and sink | 1:59 |
| 4 | Light and air | 2:57 |
| 5 | Adjustments (when the plan doesn't fit) | 3:41 |
| 6 | Summary + end card | 4:35 (end card 4:49) |

## [VERIFY] list
1. [VERIFY: how the tradition links directions with the elements and the kitchen with fire — Vaastu consultant] (on screen: an unlabelled floor ring, one segment lit towards the stove, tagged "illustration only")
2. [VERIFY: south-east as the most often preferred kitchen part, north-west as the alternative, north-east and "in view of the main door" as commonly avoided — Vaastu consultant] (on screen: back-left = south-east because the road side is north; the compass beside the tile shows it)
3. [VERIFY: not sharing a wall with a toilet, not right above/below a toilet or the pooja room — Vaastu consultant]
4. [VERIFY: stacking wet areas (kitchen over kitchen, toilet over toilet) keeps the pipes simple; a short screen wall to block the line from the main door — architect]
5. [VERIFY: cook facing east, stove along the east side, sink towards the north / north-east part, fire and water not side by side or straight across — Vaastu consultant]
6. [VERIFY: cylinder somewhere ventilated and easy to shut off, no wind or curtain at the flame — gas supplier / architect]
7. [VERIFY: morning light preference — Vaastu consultant; window beside/above the counter, exhaust or chimney duct straight outside (not into an inner shaft), a second opening for cross air — architect]
8. [VERIFY: a light above the platform; separate, suitable sockets for heavy appliances — electrician]
9. [VERIFY: adjustment options — moving the stove within the room, shifting the kitchen door, swapping kitchen and dining — Vaastu consultant; any plan change, drain routing and structure — architect / engineer]
10. [VERIFY: the remedies video exists and its title/link before publishing (end-screen / description link) — BNB team]
No sizes, distances, prices, percentages or direction charts appear anywhere.

## Shorts (2 cut points, 9:16 reframe)
- **Y31-A "Kitchen Vaastu in 40 seconds"**: 1:11–1:21 (south-east, north-west alternative) + 2:05–2:13 (cook faces east, stove on the east side) + 2:21–2:29 (stove and sink apart) + 3:07–3:22 (window + exhaust straight outside) + 4:35–4:43 (ask your consultant / architect) ≈ 49 s, trim to ≈ 40 s.
- **Y31-B "Kitchen Vaastu myth"**: 3:42–4:13 (no preferred corner is common; the platform, the kitchen door or a kitchen–dining swap can often be discussed with your consultant and architect) ≈ 31 s.

## Render (PC, RTX) — 4 chunks of ~73 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y31/full.html --from 0 --to 73 --frames y31f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y31/full.html --from 73 --to 146 --frames y31f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y31/full.html --from 146 --to 219 --frames y31f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y31/full.html --from 219 --to 291.87 --frames y31f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y31/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y31_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
