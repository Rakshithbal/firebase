# Y19 · Vaastu for the main entrance / door · package

Build: `kit3d/y19/full.html` (BNB tile style, Y09–Y13 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/entrance19.js`, compass rose imported read-only from `kit/vaastu.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 227.68 s (3:48)**, end card from 224.88 s (3:45). Audio: `kit3d/y19/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y19/review/`.
Review needed: **Vaastu consultant (optional)** for every direction / placement statement; **architect / engineer** for the practical tips and any wall opening.
Tone: Vaastu shown as tradition many families follow — no promises of luck, health or wealth, no fear, no charts (side segments carry no labels/counts and are tagged "illustration only"), no deities or temples.

## Title options
1. Vaastu for the Main Entrance: Where Should Your Door Go?
2. Main Door Vaastu, Explained Calmly (and What to Do When Your Plot Doesn't Fit)
3. Main Entrance Vaastu: Side, Spot and the Door Itself

## Description
In our Vaastu basics video we saw that the road usually decides which side your main door can face. This video goes one step further: where on that side the door sits, what traditional guidance says about the door itself, what to do when your plot can't follow every preference, and a few practical things to tell your architect.

Vaastu is presented here as tradition, not as engineering or a promise of any result. Details differ between traditions and consultants: ask a Vaastu consultant to mark placements on your actual plot, let your architect check every change against the plan, and never cut a new wall opening without your engineer.

Chapters:
0:00 Opening
0:24 Why the entrance matters
0:54 Directions: parts of a side
1:29 The door itself
2:10 When the plot doesn't fit
2:52 Practical tips
3:33 Summary

#Vaastu #MainEntrance #HouseConstruction #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Why the entrance matters | 0:24 |
| 2 | Directions (parts of a side) | 0:54 |
| 3 | The door itself | 1:29 |
| 4 | When the plot doesn't fit | 2:10 |
| 5 | Practical tips | 2:52 |
| 6 | Summary + end card | 3:33 (end card 3:45) |

## [VERIFY] list
1. [VERIFY: how the tradition describes the role of the main entrance — Vaastu consultant]
2. [VERIFY: dividing each side into parts and which parts are preferred, per direction — Vaastu consultant] (on screen: unlabelled segments, "illustration only"; which ones glow is arbitrary)
3. [VERIFY: door ideas — largest door, opening inwards, things to avoid in front (door across, pole, big tree, building corner), clean well-lit threshold — Vaastu consultant]
4. [VERIFY: alternatives when the plot doesn't fit — sliding the door along the wall, gate offset from the door, porch/verandah entry — Vaastu consultant; any plan change — architect]
5. [VERIFY: entrance step/slope against rain, inside clearance for shoes and door swing, light + switch, lock, grille in the drawing — architect / engineer]
6. [VERIFY: simple non-structural suggestions for an existing house — Vaastu consultant; any new wall opening — engineer]
No sizes, setbacks, prices, percentages or direction charts appear anywhere.

## Shorts (2 cut points, 9:16 reframe)
- **Y19-A "Main door Vaastu in 40 seconds"**: 0:54–1:29 (side → parts → ask your consultant) + 3:33–3:44 (side / spot / details recap) ≈ 46 s, trim to ≈ 40 s.
- **Y19-B "Entrance Vaastu myth"**: 1:07–1:29 (a south- or west-facing plot is not a problem by itself; ask a consultant where on that side) ≈ 22 s.

## Render (PC, RTX) — 4 chunks of ~57 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y19/full.html --from 0 --to 57 --frames y19f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y19/full.html --from 57 --to 114 --frames y19f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y19/full.html --from 114 --to 171 --frames y19f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y19/full.html --from 171 --to 227.68 --frames y19f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y19/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y19_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
