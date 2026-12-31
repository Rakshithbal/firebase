# Y29 · House plan with a rental portion · package

Build: `kit3d/y29/full.html` (BNB tile style, Y09–Y16 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/rentalportion29.js`, ideas borrowed read-only from `rental16.js` / `plan15.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 293.55 s (4:54)**, end card from 290.75 s (4:51). Audio: `kit3d/y29/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y29/review/`.
Review needed: **engineer** (layout option, structure, services). Approvals: **local authority**. Rental agreement: **advocate**. Layouts are generic examples; no setbacks, unit sizes, rents, costs, coverage or rules are shown.

## Title options
1. House Plan with a Rental Portion (Plan It on Day One)
2. Family Home + Rental Unit on One Plot: Entry, Services, Structure, Approvals
3. Want Rent from Your Own Plot? Side, Rear or Ground-Floor Rental Unit Explained

## Description
Want a home for your family and a small home beside it to rent out, on the same plot? This video shows how to plan a rental portion from day one: the three common ways to fit one in (a side unit, a rear unit, or a ground-floor unit with your family above), a separate entry so the tenant never crosses your verandah or parking, privacy between the two homes and a lockable connecting door, separate meters, water lines and drains, what the structure needs for each option, and why the plan should be approved as two homes.

General information only, using generic example layouts. Confirm every structural decision with a qualified engineer, check approvals and connections with your local authority and your local electricity and water offices, and get the rental agreement checked by an advocate. Rules differ between towns and change over time.

Chapters:
0:00 Opening
0:23 Why plan one
1:17 The entry
2:09 Services
2:57 Structure
3:47 Approvals
4:34 Summary

For stacked rental floors, see our 30x40 G+2 rental floors video.

#RentalHouse #HousePlan #RentalIncome #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Why plan one | 0:23 |
| 2 | The entry | 1:17 |
| 3 | Services | 2:09 |
| 4 | Structure | 2:57 |
| 5 | Approvals | 3:47 |
| 6 | Summary + end card | 4:34 (end card 4:51) |

## [VERIFY] list
1. Which layout option (side / rear / ground-floor unit) suits a plot after setbacks — **engineer**.
2. Path and stair widths and safety requirements — **engineer / local building rules**.
3. Whether a connecting door affects how the units are approved — **local authority**.
4. Separate electricity meter for a second unit on one plot — **local electricity supply company**.
5. Separate water connection — **local body**.
6. Drain, sump and septic / sewer sizing for two homes — **engineer**.
7. Attached vs separate unit and how the joint between them is built — **engineer**.
8. Foundation and column design for two floors / a possible future floor — **engineer**.
9. How a second unit, second kitchen or rear building is treated in plan approval; completion / occupancy certificate before connections — **local authority**.
10. Rental agreement requirements — **advocate**.
No numbers appear on screen; the approvals, certificate and agreement boards are marked SAMPLE with blank fields.

## Shorts (2 cut points, 9:16 reframe)
- **Y29-A "Plan the rental portion on day one"**: hook "Want rent from your own plot? Decide before the foundation." → 0:31–0:53 (side, rear or ground-floor unit; what each needs) + 3:53–4:12 (approved as two homes) trimmed to ≈ 40 s.
- **Y29-B "Rental portion mistake"**: hook "Your tenant shouldn't walk past your bedroom." → 0:10–0:17 (the red arrow) + 1:21–1:57 (boundary path, own gate, privacy screen) trimmed to ≈ 35 s.

## Render (PC, RTX) — 4 chunks of ~73.4 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y29/full.html --from 0 --to 73.4 --frames y29f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y29/full.html --from 73.4 --to 146.8 --frames y29f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y29/full.html --from 146.8 --to 220.2 --frames y29f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y29/full.html --from 220.2 --to 293.55 --frames y29f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y29/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y29_full_v1.mp4`
