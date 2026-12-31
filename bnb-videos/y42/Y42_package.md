# Y42 · Budget mistakes during construction · package

Build: `kit3d/y42/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new 3D-first kit `kit3d/kit/budget42.js`: a cream house rising stage by stage beside a stack of blank coin-discs and a glass gauge bar, a glass contingency jar with a blank tag, estimate board on an easel with blank line items, a TOTAL card that splits open, five dropped items, surprise cards, a stage strip with inspection lamps and payment tokens, a CHANGE NOTE card between two signature pads, a ledger with blank rows and planned-vs-spent bars, a checklist board). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 284.39 s (4:44)**, end card from 281.59 s (4:41). Audio: `kit3d/y42/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y42/review/`.
Review: **engineer** (estimate items, contingency, stages); **advocate** (agreement wording, held-back amount).

## Title options
1. 5 Budget Mistakes During House Construction (and the Habits That Prevent Them)
2. Why Families Run Out of Money Building a House: 5 Budget Mistakes
3. House Construction Budget: Estimate, Contingency, Stage Payments, Changes, Tracking

## Description
Most families don't run out of money because the house was too expensive. They run out because the money was planned badly. This video walks through five budget mistakes made during construction and the simple habits that prevent them: an itemised estimate instead of one per-square-foot figure, a contingency kept aside, payments linked to finished and checked stages, every change written down and signed, and one simple tracker compared every week.

General information only. No prices, rates or percentages are shown. Ask your engineer to check the estimate, suggest a contingency margin and check each stage before you pay; have an advocate read the agreement before you sign.

Chapters:
0:00 Opening
0:28 Estimating
1:18 Contingency
2:04 Payments
2:51 Changes
3:40 Tracking
4:24 Summary

#HouseConstruction #HomeBudget #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Estimating | 0:28 |
| 2 | Contingency | 1:18 |
| 3 | Payments | 2:04 |
| 4 | Changes | 2:51 |
| 5 | Tracking | 3:40 |
| 6 | Summary + end card | 4:24 (end card 4:41) |

## [VERIFY] list
1. Items commonly left out of a per-square-foot figure (compound wall, sump and overhead tank, water/power connections, approvals and fees, doors, windows, kitchen, wardrobes, fans and lights) and that the area the rate applies to should be stated — **engineer**.
2. Typical causes of cost surprises (deeper foundation, material prices, rain delays, moved pipes / bigger windows) and how a contingency margin is decided (shown only as "[margin: ask your engineer]") — **engineer**.
3. Linking each payment to a finished, checked stage (foundation · plinth · walls · slab · finishing on screen); holding back an amount for defects and how much (off screen: "[how much: ask your engineer / advocate]") — **engineer / advocate**; agreement wording — **advocate**.
4. Structural changes need the engineer's approval first and some may need a fresh approval from the local authority — **engineer / local authority**.
No amounts, currency figures, rates, percentages, payment-stage shares or statistics appear anywhere; coins, bills, tokens, the estimate, change note and ledger are blank.

## Shorts (2 cut points, 9:16 reframe)
- **Y42-A "Budget mistake #1"**: 0:31–0:53 (one per-square-foot figure → what it often leaves out) + 0:57–1:05 (ask for an itemised estimate, included / not included, in writing). ≈ 30 s; hook "That per-square-foot rate doesn't build the whole house."
- **Y42-B "The contingency you'll need"**: 1:21–1:40 (surprises → one surprise can stop the house) + 1:40–1:55 (a separate margin your engineer suggests, not touched for normal work), trimmed to ≈ 35 s; hook "One surprise can stop your house halfway."

## Render (PC, RTX) — 4 chunks of ~71 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y42/full.html --from 0 --to 71.1 --frames y42f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y42/full.html --from 71.1 --to 142.2 --frames y42f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y42/full.html --from 142.2 --to 213.29 --frames y42f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y42/full.html --from 213.29 --to 284.39 --frames y42f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y42/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y42_full_v1.mp4`
