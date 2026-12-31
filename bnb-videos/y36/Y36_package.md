# Y36 · DC conversion in Karnataka explained · package

Build: `kit3d/y36/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new 3D-first kit `kit3d/kit/conversion36.js`: the 30×40 plot starts as a green farm patch (furrows + crop tufts) that morphs into a sand residential plot with orange pegs, a string line and a house outline; a stone survey marker with a blank plate; a SAMPLE conversion-order board with a magnifier; a layout-plan board on an easel; a 3D chain of four links with plaques; SAMPLE document cards (land record, sale agreement, order, khata ghost, partial order / split plot, token payment) with teal dotted links and a padlock; a paper stack with a NEXT STEPS checklist; and next door, on the sunk neighbour tile, an unconverted patch cut into plots by pegs and a thin road, outlined red). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 191.84 s (3:12)**, end card from 189.04 s (3:09). Audio: `kit3d/y36/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y36/review/`.
Review: **advocate (legal)**; revenue department / local authority for process. General information, not legal advice.

## Title options
1. DC Conversion in Karnataka Explained (Check This Before You Buy a Plot)
2. Is Your Plot Converted? DC Conversion in Karnataka, Simply Explained
3. Buying a Plot on the Edge of Town? Understand DC Conversion First

## Description
Found a plot at a good price on the edge of town? Before you pay a token, ask one question: is this land converted? In Karnataka, land recorded as farmland usually has to be officially converted before homes can be built on it — people often call this DC conversion. This video explains what conversion is, why it matters for layout approval, building plans and loans, the four things to check on a conversion order, the common unconverted-plot trap, and your next steps.

General information only, not legal advice. No fees, timelines or rules are shown — they change. Confirm the details with an advocate or the revenue department.

Chapters:
0:00 Opening
0:28 What it is
1:03 Why it matters
1:28 What to check
2:02 The risks
2:37 Next steps
2:58 Summary

#DCConversion #Karnataka #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | What it is | 0:28 |
| 2 | Why it matters | 1:03 |
| 3 | What to check | 1:28 |
| 4 | The risks | 2:02 |
| 5 | Next steps | 2:37 |
| 6 | Summary + end card | 2:58 (end card 3:09) |

## [VERIFY] list
1. That agricultural land in Karnataka generally needs conversion to non-agricultural use before residential building; that "DC conversion" is the common name — **advocate**.
2. Who issues conversion orders today (Deputy Commissioner's office or otherwise), recent changes to the process, and what an order usually states (survey number, area converted, new use) — **advocate / revenue department**.
3. Effect of missing conversion on layout approval, building-plan approval, bank loans and the khata; that the khata is a separate local-body record — **advocate / local authority / bank**.
4. Papers to cross-check (conversion order, land record, sale agreement, approved layout plan) and their correct names; how an advocate verifies an order in the official records — **advocate**.
5. Risks of plots in unapproved layouts on unconverted land; partial conversion of a survey number; sub-divided plots whose new number is not on any order — **advocate**.
6. Next-steps checklist and close wording (incl. asking the local authority / architect about plan approval) — **advocate**.
On screen: no fees, timelines, section numbers, zone names, survey numbers, portal or office names (beyond "the revenue department / the Deputy Commissioner's office / the local authority"), logos or real maps. All documents are marked "SAMPLE · NOT A REAL DOCUMENT" with blank fields; the layout plan shows plot numbers 1–12 only as labels; the survey outline card says "no real map".

## Shorts (2 cut points, 9:16 reframe)
- **Y36-A "DC conversion in 40 seconds"**: 0:28–1:03 (recorded use, farmland → building land, the order and what it names) + 1:23–1:27 ("the land's permission to stop being a farm") ≈ 39 s.
- **Y36-B "Unconverted plot trap"**: 2:02–2:36 (farm cut into plots before conversion, the promises, partial / split orders, don't pay to hold) + 1:28–1:35 ("ask for the conversion order before you pay anything") ≈ 41 s.

## Render (PC, RTX) — 4 chunks of ~48 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y36/full.html --from 0 --to 47.96 --frames y36f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y36/full.html --from 47.96 --to 95.92 --frames y36f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y36/full.html --from 95.92 --to 143.88 --frames y36f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y36/full.html --from 143.88 --to 191.84 --frames y36f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y36/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y36_full_v1.mp4`
