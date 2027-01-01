# Y70 · Construction loans — how stage payments work · package

Build: `kit3d/y70/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`. Add `?pal=warm` to the URL for the old warm look. It imports the Y24 kit `kit3d/kit/guidance24.js` read-only (plot outline, floating 3D cards) and adds the new 3D-first kit `kit3d/kit/stageloan70.js`: a cream house that rises stage by stage (footings → plinth → columns → slab → brick walls → finish), a plain steel bank vault (no logo) whose round door opens to release one stack of blank coin discs per stage along a stage rail of four example tiles (foundation · slab · walls · finishing) with lamps, an orange own-contribution stack on its pad, an inspection clipboard that ticks tiles teal, a sanction-letter board with an orange SANCTION stamp (blank amount line), a small ready-home block, a document tray (letter · plan · estimate · bills, "SAMPLE · NOT A REAL DOCUMENT"), a glass interest meter that fills one notch per release, pre-EMI vs full-EMI payment lanes, a monthly bar (rent + interest, overflows red), contractor payment pins and a gap bar filled by a teal buffer block). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 180.41 s (3:00)**, end card from 177.61 s (2:57). Audio: `kit3d/y70/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y70/review/`.
Review: none required; an optional bank / CA check of the wording. Education only, not financial advice.

## Title options
1. Construction Loans Explained: How Stage Payments Really Work
2. Your Loan Is Sanctioned. So Why Isn't the Money There? (Construction Loans)
3. Building a House on a Loan? Sanction, Stages and the Cash Gap

## Description
Your construction loan is sanctioned, so the money's ready, right? Not quite. For building a house, the bank usually releases the money in parts, as the house goes up. This video explains sanction versus disbursement, your own share (the margin or own contribution), stages and inspections, interest during the build (pre-EMI or full EMI), and the cash gaps between stages, plus how to plan for them.

Education only, not financial advice. No interest rates, amounts, percentages, release timelines or bank names are shown, and the stages are examples only. Confirm the details of your loan with your bank or a CA. How EMIs themselves work: see our home loan EMI video.

Chapters:
0:00 Opening
0:27 Sanction vs disbursement
0:56 Your own share
1:20 Stages and inspections
1:47 Interest during the build
2:19 Cash gaps
2:44 Summary

More: buynbuild.blog/home-loan-guide/

#ConstructionLoan #HomeLoan #BuildingAHouse #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Sanction vs disbursement | 0:27 |
| 2 | Your own share | 0:56 |
| 3 | Stages and inspections | 1:20 |
| 4 | Interest during the build (links to Y54, EMI) | 1:47 |
| 5 | Cash gaps | 2:19 |
| 6 | Summary + end card | 2:44 (end card 2:57) |

## [VERIFY] list
1. That construction loans are usually released in parts as work progresses; sanction vs disbursement; that a ready home may be paid in one go; what a sanction letter usually contains (amount, conditions, how release works). **Bank**.
2. Own contribution / margin requirement and when it must be spent (first, or alongside the early stages) — no percentage stated. **Bank**.
3. Typical stages (examples only: foundation, slab, walls, finishing); inspection, photos, bills or an engineer's certificate before a release; who the money is paid to (borrower or builder). **Bank**.
4. That interest is charged on the amount disbursed, not the full sanction; pre-EMI (interest only) vs full EMI during construction and when full EMIs start. **Bank / CA**.
5. Release timelines (not stated anywhere); costs a construction loan may not cover; matching the contractor's payment schedule to the bank's stages in the written agreement. **Bank** (agreement wording: an advocate, optional).
On screen: no interest rates, loan amounts, margin or contribution percentages, number of stages as fact, release timelines, tax benefits, bank names, logos or real maps. The sanction letter, tray documents and budget card carry only blank lines and a blank ₹ line, marked "SAMPLE". Stage tiles say "EXAMPLE". Stack sizes, the meter notches and block heights are illustrative only.

## Shorts (2 cut points, 9:16 reframe)
- **Y70-A "Sanction is not money in hand"**: 0:00–0:11.2 (sanctioned, so the money's ready? Not quite; released in parts as the house goes up) + 0:29.1–0:45.7 (sanction = approval, the most it will lend; disbursement = money paid out; ready home vs instalments tied to progress) ≈ 28 s.
- **Y70-B "The cash gap between stages"**: 2:19.7–2:43.1 (contractor wants paying when the slab is cast, bank releases after inspection = a cash gap; match the schedules in the written agreement; keep a buffer; ask how long a release takes) ≈ 23 s.

## Render (PC, RTX): 4 chunks of 45.10 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y70/full.html --from 0 --to 45.10 --frames y70f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y70/full.html --from 45.10 --to 90.21 --frames y70f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y70/full.html --from 90.21 --to 135.31 --frames y70f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y70/full.html --from 135.31 --to 180.41 --frames y70f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y70/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y70_full_v1.mp4`
