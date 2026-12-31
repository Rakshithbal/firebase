# Y44 · Encumbrance certificate online in Karnataka · package

Build: `kit3d/y44/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new 3D-first kit `kit3d/kit/ec44.js`: the 30×40 plot with a cream house, a floating timeline rail with 3D transaction blocks (key = sale, padlock = mortgage, open padlock = release, ribbon = gift), an orange period sleeve, a red "not shown" gap with translucent ghost blocks, an owner token, a SAMPLE EC board with blank rows, a generic "official state portal" board, a sub-registrar counter block, a magnifier, a splitting survey marker, a padlock, a payment card and an "advocate check" stamp). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 177.05 s (2:57)**, end card from 174.25 s (2:54). Audio: `kit3d/y44/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y44/review/`.
Review: **advocate (legal)**; sub-registrar office for the application process. General information, not legal advice.

## Title options
1. Encumbrance Certificate (EC) Online in Karnataka: What It Shows and How to Read It
2. How to Read an Encumbrance Certificate Before You Buy Property in Karnataka
3. EC Explained: Apply Online, Read It Row by Row, Know What It Misses (Karnataka)

## Description
Before you buy a plot or a house, ask: does anyone else have a claim on it? An encumbrance certificate (EC) is one of the first places to look. This video explains what an EC shows, how you can usually apply for one online in Karnataka, how to read it row by row (property description, period, the chain of owners, mortgages with no release), and what an EC can miss — so a clean EC is a good sign, not a guarantee.

General information only, not legal advice. No fees, processing times or record years are shown — they vary and change. Confirm the process and your property's history with an advocate or the sub-registrar office.

Chapters:
0:00 Opening
0:28 What an EC shows
0:57 Applying online
1:29 Reading it
1:59 What it misses
2:24 Next steps
2:44 Summary

#EncumbranceCertificate #Karnataka #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | What an EC shows | 0:28 |
| 2 | Applying online | 0:57 |
| 3 | Reading it | 1:29 |
| 4 | What it misses | 1:59 |
| 5 | Next steps | 2:24 |
| 6 | Summary + end card | 2:44 (end card 2:54) |

## [VERIFY] list
1. That an EC can generally be applied for online in Karnataka (opening) — **advocate / sub-registrar office**.
2. Definition of an EC (summary of registered transactions for a chosen period, from the sub-registrar's records); which transactions it can list (sales, gifts, mortgages, loan releases, some leases); the usual entry fields (date, document type, parties, document number); what a "nil EC" is and its correct name — **advocate / sub-registrar office**.
3. That EC applications are offered on the official portal of the Department of Stamps and Registration; the property details needed (district, sub-registrar office, survey / property no., village / ward); choosing the period, paying the fee online, download or collection; that older records may not all be online and may need an office application — **advocate / sub-registrar office**.
4. How to read an EC (property description vs plot, period, names ending with the seller, chain of owners); how many years to search (left to the advocate on screen); that a mortgage with no matching release may indicate an outstanding loan — **advocate**.
5. What an EC generally does not show (unregistered agreements, mortgages by deposit of title deeds, court cases, unpaid taxes); the risk from split or changed survey numbers — **advocate**.
6. Next-step and close wording; closing any loan before payment; advocate title verification — **advocate**.
On screen: no fees, processing times, years of digitised records, form or section numbers, real portal or app names, logos, real maps or survey numbers. All documents are marked "SAMPLE · NOT A REAL DOCUMENT" (the EC board also "FORMAT IS ILLUSTRATIVE"); the portal board says "official state portal · generic" and "SAMPLE SCREEN · NOT A REAL SITE"; the department name is spoken (script) and shown once in a note card with "[confirm the official source]".

## Shorts (2 cut points, 9:16 reframe)
- **Y44-A "EC in 40 seconds"**: 0:28–0:57 (what an EC lists, entry fields, nil EC) + 1:04–1:15 (property details you need to apply online) ≈ 40 s.
- **Y44-B "What an EC won't show you"**: 1:59–2:24 (unregistered agreements, some bank loans, court cases, tax dues, old survey numbers; a clean EC is a good sign, not a guarantee) ≈ 25 s.

## Render (PC, RTX) — 4 chunks of ~44 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y44/full.html --from 0 --to 44.26 --frames y44f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y44/full.html --from 44.26 --to 88.53 --frames y44f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y44/full.html --from 88.53 --to 132.79 --frames y44f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y44/full.html --from 132.79 --to 177.05 --frames y44f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y44/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y44_full_v1.mp4`
