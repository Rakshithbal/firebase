# Y27 · How to generate real estate leads · package

Build: `kit3d/y27/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; Y13's agent kit `kit3d/kit/agent.js` (houses, desk, client ring, locality patch, read-only) + new 3D-first kit `kit3d/kit/leads27.js`: referral tubes, local-content board with four generic channel slabs, follow-up calendar with flipping date cubes, tracker board, pins, floating 3D cards). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 187.13 s (3:07)**, end card from 184.33 s (3:04). Audio: `kit3d/y27/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y27/review/`.
Review: none required (advocate only if the referral-fee or privacy lines change).

## Title options
1. How to Generate Real Estate Leads Every Week (A Simple System)
2. Real Estate Leads Without the Bursts: Referrals, Local Content, Follow-Up, Tracking
3. The Simple Lead System for Property Agents (Honest Methods)

## Description
Many agents get leads in bursts: a busy month, then a quiet one. The fix isn't working harder for a week, it's a simple system you run every week. This video covers asking for referrals the right way, sharing one useful local idea across the channels you already use, following up with a next step on a calendar, keeping one simple tracker, and the five mistakes that quietly leak leads.

General guidance only. Honest methods: no bought contact lists, no messaging people who never asked, and keep client details private.

Chapters:
0:00 Opening
0:20 Referrals
0:57 Local content
1:31 Follow-up
2:00 Tracking
2:30 Mistakes that leak leads
2:52 Summary

#RealEstateLeads #PropertyAgent #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Referrals | 0:20 |
| 2 | Local content | 0:57 |
| 3 | Follow-up | 1:31 |
| 4 | Tracking | 2:00 |
| 5 | Mistakes that leak leads | 2:30 |
| 6 | Summary + end card | 2:52 (end card 3:04) |

## [VERIFY] list
1. Referral fees or gifts to people who send clients: whether allowed and how to record them — **advocate** confirms. Not stated in the VO or on screen (the video only shows a "thank you").
2. Storing client data and consent for messaging — **advocate** confirms. VO and screen stay general ("keep client details private, store only what you need").
No lead, conversion, income or commission numbers, no posting-frequency rules, no platform names, logos or real app screens appear (channel slabs are plain drawn shapes: short video · business profile · community group · printed sheet).

## Shorts (2 cut points, 9:16 reframe)
- **Y27-A "Real estate leads: the simple system"**: 0:05–0:19 (the fix + the four parts) + 1:25–1:30 ("one idea, many places, every week") + 2:52–3:04 (summary checklist) ≈ 31 s; add 0:20–0:27 (referrals hook) to reach ≈ 40 s.
- **Y27-B "The lead follow-up mistake"**: 1:31–2:00 (not ready on day one, reply soon, agree a next step on a calendar, bring something new, stop if they say no). ≈ 29 s.

## Render (PC, RTX) — 4 chunks of ~47 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y27/full.html --from 0 --to 47 --frames y27f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y27/full.html --from 47 --to 94 --frames y27f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y27/full.html --from 94 --to 141 --frames y27f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y27/full.html --from 141 --to 187.13 --frames y27f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y27/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y27_full_v1.mp4`
