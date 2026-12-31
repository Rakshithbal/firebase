# Y14 · How to get real estate leads from Instagram · package

Build: `kit3d/y14/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look; new 3D-first kit `kit3d/kit/phone.js`: a big generic phone with a live screen and floating 3D cards). Draft voice: Kokoro `am_michael` (real audio).
**Total duration: 180.42 s (3:00)**, end card from 177.62 s (2:57). Audio: `kit3d/y14/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y14/review/`.
Review: none required (no figures, rules or legal claims).

## Title options
1. How to Get Real Estate Leads from Instagram (Honest Methods)
2. Instagram for Property Agents: Profile, Posts, Replies, Site Visits
3. Real Estate Leads on Instagram: What to Post and What to Avoid

## Description
Many buyers now discover homes and plots while scrolling on their phones. This video shows a simple, honest way for real estate agents to turn that into real enquiries: a clear profile, content that actually helps buyers, quick and careful replies, site visits that are easy to say yes to, and the mistakes that destroy trust.

General guidance only. Always get the owner's permission before filming a property, and never share a client's details without permission.

Chapters:
0:00 Opening
0:22 Profile setup
0:48 Content that works
1:26 Replies and follow-up
1:54 Site visits
2:20 What to avoid
2:47 Summary

#RealEstateLeads #PropertyAgent #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | Profile setup | 0:22 |
| 2 | Content that works | 0:48 |
| 3 | Replies and follow-up | 1:26 |
| 4 | Site visits | 1:54 |
| 5 | What to avoid | 2:20 |
| 6 | Summary + end card | 2:47 (end card 2:57) |

## [VERIFY] list
None required (no figures, platform rules or legal claims). If an example is later changed to include a platform rule, a number or a privacy-law point, mark it [VERIFY] (advocate for privacy law).
No follower, lead, reach or income numbers appear; the phone screens are generic (no real app look, logos or icons).

## Shorts (2 cut points, 9:16 reframe)
- **Y14-A "Instagram leads: what to post"**: 0:48–1:26 trimmed to ≈ 45 s (walkthroughs, explainers, area guides, with the owner's permission).
- **Y14-B "The reply mistake that kills leads"**: 1:26–1:54 (slow, careless replies; answer the real question, then follow up politely). ≈ 28 s.

## Render (PC, RTX) — 4 chunks of ~47 s, can run 4 at once
Serve `bnb-videos/` on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y14/full.html --from 0 --to 47 --frames y14f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y14/full.html --from 47 --to 94 --frames y14f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y14/full.html --from 94 --to 141 --frames y14f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y14/full.html --from 141 --to 180.42 --frames y14f_d
```
Merge the four folders and encode:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y14/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y14_full_v1.mp4`
