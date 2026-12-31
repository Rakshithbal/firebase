# Y43 · Steel calculator — how it works · package

Build: `kit3d/y43/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/steelcalc43.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 181.16 s (3:01)**, end card from 178.36 s (2:58). Audio: `kit3d/y43/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y43/review/` (+ `y43_contact_sheet.jpg`).
Review needed: **BNB tool owner** (that the calculator uses diameter × diameter ÷ 162 with diameter, length and number as inputs, and how it shows the result); a light **engineer** check of the formula wording, the bar-schedule/cutting-length advice and the delivery check.

## Title options
1. Steel Calculator: How It Works (TMT Bar Weight Explained)
2. How to Calculate Steel Weight for Your House: The d²/162 Method
3. Steel Weight Calculator Explained: Inputs, Results, Delivery Check, Quotes

## Description
Your drawing shows steel as bars, but steel is usually bought and billed by weight. This video shows how a steel calculator connects the two: the short rule it uses (diameter × diameter ÷ 162 gives kg per metre), the three inputs for each bar type (diameter, length of one bar, number of bars — from your engineer's bar schedule, using the cutting length), how to read the total and the split by diameter, how to use the same number to check a delivery at the gate, and how to compare quotes that come in different units.

General information only. Every value is the one you enter from your drawing or bar schedule; confirm the final quantity with your engineer. Try the BNB steel weight calculator: buynbuild.blog/steel-weight-calculator

Chapters:
0:00 Opening
0:20 The formula
0:54 The inputs
1:20 Reading the result
1:47 Checking a delivery
2:12 Comparing quotes
2:36 Summary

#SteelCalculator #TMTBars #HouseConstruction #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | The formula | 0:20 |
| 2 | The inputs | 0:54 |
| 3 | Reading the result | 1:20 |
| 4 | Checking a delivery | 1:47 |
| 5 | Comparing quotes | 2:12 |
| 6 | Summary + end card | 2:36 (end card 2:58) |

## [VERIFY] list
1. [VERIFY: the BNB steel calculator uses diameter² ÷ 162 (diameter in mm) for kg per metre, with these inputs (diameter, length of one bar, number of bars) and this result layout (weight per diameter, total, kg or tonnes) — BNB tool owner]
2. [VERIFY: the plain explanation of the 162 (the area of the circle and how heavy steel is folded into one number) — engineer]
3. [VERIFY: steel is usually bought and billed by weight, and different suppliers quote by weight, by bar or by bundle — engineer / supplier]
4. [VERIFY: the inputs come from the bar bending schedule, and the cutting length includes laps (overlaps) and bends — engineer]
5. [VERIFY: the on-site sample-weighing method (measure a length, weigh on a proper scale, compare with the calculator) and that a small difference is allowed — no percentage on screen — engineer]
The only formula on screen is the word headline "diameter × diameter ÷ 162 = kg per metre" (and "d × d ÷ 162" in the summary). No worked example, no weight per metre for any bar size, no bar sizes, no allowed-variation percentages, no prices, no truck or bundle sizes appear anywhere: every weight tag, schedule row, quote line and calculator field is blank; quote cards say "SAMPLE · FOR ILLUSTRATION". Bars carry no markings; the truck has no logo and no driver.

## Shorts (2 cut points, 9:16 reframe)
- **Y43-A "TMT weight in 30 seconds"**: 0:23–0:35 (diameter × itself ÷ 162 = kg per metre, circle + square + 1 m segment) + 1:20–1:27 (× length × number of bars) + 2:52–2:58 ("check the final quantity with your engineer") ≈ 25–30 s; hook card "You can work out a steel bar's weight with one short rule."
- **Y43-B "Steel weight check at delivery"**: 1:49–2:11 (cut a sample, measure, weigh, compare with the calculator: close = fine in teal, big shortfall = thinner bars in red, check the diameter on the bill, then sign) ≈ 22–28 s; hook "Are your bars as thick as the bill says?"

## Render (PC, RTX) — 4 chunks of ~45.3 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y43/full.html --from 0 --to 45.29 --frames y43f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y43/full.html --from 45.29 --to 90.58 --frames y43f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y43/full.html --from 90.58 --to 135.87 --frames y43f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y43/full.html --from 135.87 --to 181.16 --frames y43f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y43/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y43_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
