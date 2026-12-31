# Y13 · How to become a real estate agent in India · package

Build: `kit3d/y13/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js`; new kit `kit3d/kit/agent.js`). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 188.75 s (3:09)**, end card from 185.95 s (3:05). Audio: `kit3d/y13/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y13/review/`.
Review needed: **advocate** (registration and written agreements).

## Title options
1. How to Become a Real Estate Agent in India (Step by Step)
2. Becoming a Property Agent in India: Role, Registration, Skills, Clients, Trust
3. Want to Be a Real Estate Agent? Start Here

## Description
Thinking of becoming a real estate agent in India? This video walks through the path step by step: what the role really involves, why you should check registration with your state's real estate regulatory authority, the skills that matter, how new agents usually find their first clients, and why trust is the whole business.

General information only, not legal advice. Rules differ by state and change over time: check your state authority's official website and confirm with an advocate.

Chapters:
0:00 Opening
0:22 The role
0:55 Registration
1:23 Skills
1:55 Finding clients
2:26 Trust
2:55 Summary

#RealEstateAgent #PropertyAgent #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | The role | 0:22 |
| 2 | Registration | 0:55 |
| 3 | Skills | 1:23 |
| 4 | Finding clients | 1:55 |
| 5 | Trust | 2:26 |
| 6 | Summary + end card | 2:55 (end card 3:05) |

## [VERIFY] list
1. [VERIFY: whether agents must register with the state real estate regulatory authority, for which work (e.g. registered projects), and the process — advocate / state authority]
2. [VERIFY: written agreement and fee/terms disclosure practice for agents — advocate]
No fees, commission rates, income or client numbers appear anywhere. The "rules differ by state" visual uses abstract tiles, not a real map.

## Shorts (2 cut points, 9:16 reframe)
- **Y13-A "Becoming a property agent: step 1"**: 0:22–1:23 trimmed to ≈ 45 s (the role, then check registration with your state authority; keep "confirm with an advocate").
- **Y13-B "The trust mistake new agents make"**: 2:26–2:55 (pushing for a quick deal; tell the truth instead). ≈ 29 s.

## Render (PC, RTX) — 4 chunks of ~47 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y13/full.html --from 0 --to 47 --frames y13f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y13/full.html --from 47 --to 94 --frames y13f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y13/full.html --from 94 --to 141 --frames y13f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y13/full.html --from 141 --to 188.75 --frames y13f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y13/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y13_full_v1.mp4`
(For the old warm look instead of navy: add `?pal=warm` to the URL.)
