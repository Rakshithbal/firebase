# Y54 · Home loan EMI calculator explained · package

Build: `kit3d/y54/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`. Add `?pal=warm` to the URL for the old warm look. It imports the Y24 kit `kit3d/kit/guidance24.js` read-only (plot, cream house, floating 3D cards) and adds the new 3D-first kit `kit3d/kit/emi54.js`: a 3D calculator slab with a blank EMI screen and three chunky dials (amount · rate · tenure, blank faces), a timeline rail of identical monthly EMI blocks split into an orange interest layer and a teal principal layer, an end-of-loan post, a balance column, a flying prepayment block, two rate gauges (needle, no scale; one with a padlock for "fixed for a period"), a total-interest stack of blank coin discs, a prepayment lever and a monthly budget tray (fixed expenses · school fees · running the house · EMI · emergency)). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 197.63 s (3:17)**, end card from 194.83 s (3:14). Audio: `kit3d/y54/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y54/review/`.
Review: none required; an optional bank / CA check of the wording. Education only, not financial advice.

## Title options
1. Home Loan EMI Calculator Explained (What Really Changes Your EMI)
2. How Your Home Loan EMI Is Worked Out: Rate, Tenure and Prepayment
3. EMI Explained Simply: Why Early EMIs Are Mostly Interest

## Description
Every home loan comes with one number you'll live with for years: the EMI. An EMI calculator shows it in seconds, but it helps to know what's happening inside. This video explains the EMI formula in plain words (amount, rate and tenure), why early EMIs are mostly interest, how floating and fixed rates affect it, the tenure trap, what prepayment does, and how to fit an EMI into your monthly budget.

Education only, not financial advice. No interest rates, loan amounts or sample EMIs are shown. Confirm the numbers, your loan terms and any charges with your bank or a CA. Building a house? Our construction loan video explains how stage payments work.

Chapters:
0:00 Opening
0:24 The formula
1:04 Rate
1:36 Tenure
2:04 Prepayment
2:33 Planning
3:01 Summary

More: buynbuild.blog/home-loan-guide/

#HomeLoan #EMI #EMICalculator #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | The formula | 0:24 |
| 2 | Rate | 1:04 |
| 3 | Tenure | 1:36 |
| 4 | Prepayment | 2:04 |
| 5 | Planning (links to Y70, construction loans) | 2:33 |
| 6 | Summary + end card | 3:01 (end card 3:14) |

## [VERIFY] list
1. That the EMI usually stays the same each month, is worked out on the reducing balance, and that early EMIs are mostly interest. **Bank / CA**.
2. Floating vs fixed-for-a-period rates; that when a floating rate changes the bank may change the EMI or keep it and change the tenure, and how borrowers are informed; which fees to include when comparing offers on the total repaid. **Bank / CA**.
3. That a longer tenure usually raises the total interest (and a shorter one lowers it); that banks usually consider the borrower's age at the end of the tenure. **Bank**.
4. That a prepayment goes to the principal and lowers future interest; that borrowers can usually choose a shorter tenure or a smaller EMI afterwards; that finishing sooner often saves more interest; when prepayment charges may apply (loan type, bank's terms). **Bank / CA**.
5. Budgeting guidance wording (income, fixed expenses, emergencies, school fees, running the house); that construction loans may be released in stages. **Bank / CA**.
On screen: no interest rates, loan amounts, EMIs, worked examples, percentages, tax benefits, bank names, logos or real maps. The calculator dials and the rate gauges have blank faces (no numbers, no scale); the EMI screen and the offer cards carry only blank ₹ lines; the repayment-schedule card shows bars only and says "SAMPLE · NO REAL FIGURES". Block heights, the orange/teal split along the rail, the coin-stack heights and the budget-tray lengths are illustrative only.

## Shorts (2 cut points, 9:16 reframe)
- **Y54-A "EMI in 30 seconds"**: 0:31–1:03 (the three dials amount · rate · tenure → EMI; each EMI = interest + principal; early EMIs mostly interest; same EMI, different mix) ≈ 32 s.
- **Y54-B "Tenure trap"**: 1:38–1:58 (longer tenure → smaller EMI but more total interest; shorter → less interest; check the total-interest line) + 2:09–2:13 (a prepayment goes to the principal) + 2:21.9–2:24.5 (finishing sooner often saves more interest) ≈ 27 s.

## Render (PC, RTX): 4 chunks of 49.41 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y54/full.html --from 0 --to 49.41 --frames y54f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y54/full.html --from 49.41 --to 98.82 --frames y54f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y54/full.html --from 98.82 --to 148.23 --frames y54f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y54/full.html --from 148.23 --to 197.63 --frames y54f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y54/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y54_full_v1.mp4`
