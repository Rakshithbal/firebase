# Y57 · Property buying checklist for Hubballi-Dharwad · package

Build: `kit3d/y57/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new 3D-first kit `kit3d/kit/checklist57.js`: a sand plot with orange boundary pegs and rope in the centre, a front road strip with a street drain, a tall 3D checklist board ("My checklist · before any token") whose five rows — Documents · Site · Approvals · Loan · Red flags — tick teal one per chapter, with small 3D red pennants; floating SAMPLE document cards (sale deed, earlier deeds, EC, land record, property record + tax, conversion order, dated site photo, token, ID / income / statements, sale agreement with a loan clause, red-flag cards, a grey "broker says…" bubble), a teal DOCUMENTS folder and an orange LOAN PAPERS folder, an orange dotted site-check path with a walking marker, a puddle (red → teal), a neighbour's wall that edges over the line, a 3D tape measure along the boundary, an approved-layout board on an easel with a magnifier, a blank approvals stamp, a built house with a ghost plan outline and one extra room in red, a generic "BANK" counter (no logo, no people) and an advocate desk (no people)). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 187.19 s (3:07)**, end card from 184.39 s (3:04). Audio: `kit3d/y57/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y57/review/`.
Review: **advocate (legal)**; local authority for approvals; bank for loan readiness. General information, not legal advice.

## Title options
1. Property Buying Checklist for Hubballi-Dharwad: 5 Things to Tick Before the Token
2. Buying a Plot or House in Hubballi-Dharwad? Use This Simple 5-Part Checklist
3. Documents, Site, Approvals, Loan, Red Flags: A Calm Checklist Before You Pay

## Description
Planning to buy a plot or a house in Hubballi-Dharwad? A checklist keeps you calm when everyone around you is in a hurry. This video walks through a simple five-part checklist to tick before you pay anything: the documents to collect in one folder for your advocate, what to check when you walk the site (road, drainage, boundary), which approvals to ask for and confirm with the authority, why to check loan readiness with your bank early, and how any empty box on the list is a red flag.

General information only, not legal advice. No fees, timelines, section numbers, loan amounts, rates or real names are shown. Confirm everything with an advocate. For how common scams work, see our property scams video (Y55).

Chapters:
0:00 Opening
0:22 Documents
0:54 Site checks
1:24 Approvals
1:55 Loan readiness
2:28 Red flags
2:55 Summary

#PropertyChecklist #HubballiDharwad #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Documents | 0:22 |
| 2 | Site checks | 0:54 |
| 3 | Approvals | 1:24 |
| 4 | Loan readiness | 1:55 |
| 5 | Red flags | 2:28 |
| 6 | Summary + end card | 2:55 (end card 3:04) |

## [VERIFY] list
1. The usual document list for buying a plot or house in Karnataka and the correct name of each paper (sale deed in the seller's name, earlier deeds, encumbrance certificate "for a long enough period", land record from the revenue department, property record and tax receipts from the local body, conversion order if ever farmland); that the advocate checks them against the official records — **advocate**.
2. Site-check advice (visit in person, after rain); whether the access road is shown on the layout plan and the right of way; drainage; boundary pegs / walls matching the measurements in the papers; encroachment ("a neighbour's wall inside your line") and occupation wording; dated photos — **advocate / engineer**.
3. Which approvals to check (approved layout plan and the plot number on it, land use suiting residential, approved building plan vs what's built) and their correct names; asking the local authority or an architect whether a building plan can be approved on the plot; confirming with the authority, not a broker — **local authority / advocate**.
4. That banks usually run their own legal and technical checks; which documents banks usually ask for (ID proof, income proof, bank statements) and whether a bank lends on a given plot type / layout; a clause in the sale agreement for what happens if the loan isn't approved — **bank / advocate**.
5. Red-flag wording (papers that don't match, a survey number that changes between documents, a seller who won't show originals or won't wait for checks, a price far below others nearby) and the close "tick all five before the token, confirm everything with an advocate" — **advocate**.
6. Short B: calling the approved layout plan "the document most buyers skip" — **advocate / local authority**.
On screen: no fees, timelines, numbers, section numbers, loan amounts, rates, eligibility limits, statistics, real portal / office / layout / bank / person names, logos, faces or real maps; Hubballi-Dharwad is used as a place name only. All documents are blank and marked "SAMPLE · NOT A REAL DOCUMENT"; the site photo card shows only a "DATED" tag (no date); the bank is a generic "BANK" block and the advocate desk has no people. The "see Y55 · property scams" chip is a small on-screen link only.

## Shorts (2 cut points, 9:16 reframe)
- **Y57-A "Hubballi-Dharwad buying checklist"**: 0:00–0:22 (opening: plot and checklist board, the five rows appear — documents, site checks, approvals, loan readiness, red flags — "tick each part before you pay anything"; general information, not legal advice) ≈ 22 s; optionally end on the close 2:55–3:04 (five teal ticks) for ≈ 31 s.
- **Y57-B "The document most buyers skip"**: 1:24–1:37 (ask for the approved layout plan, find your plot number on it; land use suits residential) + 0:58–1:05 (is the road shown on the layout plan?) ≈ 20 s; end card line "your advocate and the local authority confirm" [VERIFY 6].

## Render (PC, RTX) — 4 chunks of ~46.8 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y57/full.html --from 0 --to 46.8 --frames y57f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y57/full.html --from 46.8 --to 93.6 --frames y57f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y57/full.html --from 93.6 --to 140.39 --frames y57f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y57/full.html --from 140.39 --to 187.19 --frames y57f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y57/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y57_full_v1.mp4`
