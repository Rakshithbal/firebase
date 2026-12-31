# Y11 · NRI buying property in India — rules · package

Build: `kit3d/y11/full.html` (BNB tile style, Y09/Y10 framework, **M01 Navy studio palette** via `kit3d/kit/navy.js` — add `?pal=warm` to the URL for the old warm look). Draft voice: Kokoro `am_michael` (made in the cloud session, real audio, not a placeholder).
**Total duration: 175.85 s (2:56)**, end card from 173.05 s. Audio: `kit3d/y11/audio_full.m4a` (−14 LUFS, TP −2). Review stills: `y11/review/`.
Review needed before publishing: **advocate (legal) + CA (tax and payments)**.

## Title options
1. NRI Buying Property in India: The Rules to Know (Simple Guide)
2. NRI Property in India — What You Can Buy, How to Pay, Which Taxes Apply
3. Buying a Home in India from Abroad? Know These Rules First

## Description
Living abroad and planning to buy a home back in India? This video is a simple overview of the main rules NRIs usually need to know: what type of property NRIs can generally buy, why payments should go through normal banking channels (and the payment mistakes to avoid), the taxes that may apply when you buy, rent out or sell, how a power of attorney can help you manage things from abroad, and the red flags that should make you pause.

This is general information, not legal or tax advice. Rules can change and depend on your own status. Confirm everything with an advocate and a CA before you buy.

Chapters:
0:00 Opening
0:22 What NRIs can buy
0:57 Payment channels
1:27 Tax and TDS
1:53 Managing from abroad
2:21 Red flags
2:45 Summary

#NRI #PropertyInIndia #BUYNBUILD

## Chapters (timestamps)
| # | Chapter | Starts |
|---|---|---|
| 0 | Opening | 0:00 |
| 1 | What NRIs can buy | 0:22 |
| 2 | Payment channels | 0:57 |
| 3 | Tax and TDS | 1:27 |
| 4 | Managing from abroad | 1:53 |
| 5 | Red flags | 2:21 |
| 6 | Summary + end card | 2:45 (end card 2:53) |

## [VERIFY] list (nothing below is shown as a number on screen)
1. [VERIFY: what NRIs can and cannot buy (residential, commercial; agricultural land, plantation land, farmhouses usually restricted), inheritance exceptions, and the different rules for foreign citizens of Indian origin — advocate]
2. [VERIFY: permitted payment routes (inward remittance, NRE / NRO accounts), that cash and a relative's account without paperwork are wrong routes, and the rules for sending sale money abroad — CA + advocate]
3. [VERIFY: the buyer's TDS duty and process on purchase, and how it differs for a resident vs an NRI seller — CA]
4. [VERIFY: tax on rental income in India for NRIs — CA]
5. [VERIFY: capital gains tax on sale by an NRI — CA]
6. [VERIFY: power of attorney scope, signing/attestation abroad and its use/registration in India — advocate]
7. [VERIFY: red-flag wording (cash part-payment, "papers after you pay", big advance before checks, wider POA powers) and "advocate checks title and approvals first" — advocate]
8. [VERIFY: the on-screen phrasing "generally / usually / may" on every card reads correctly to both reviewers — advocate + CA]

## Shorts (2 cut points, 9:16 reframe from the 16:9 render)
- **Y11-A "NRI property: 3 rules to know"**: 0:00–0:22 (hook: what you can buy · how you pay · which taxes) + 2:45–2:53 (summary line + "confirm with an advocate and a CA"). ≈ 30 s.
- **Y11-B "The NRI payment mistake to avoid"**: 0:57–1:27 (payment channels: bank routes, cash and relative's account in red, keep every bank record). ≈ 30 s.

## Render (PC, RTX) — 4 chunks of ~47 s, can run 4 at once
Serve `bnb-videos/` (or the copied `kit3d/`) on port 8790, then from `kit3d/`:
```
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y11/full.html --from 0 --to 47 --frames y11f_a
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y11/full.html --from 47 --to 94 --frames y11f_b
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y11/full.html --from 94 --to 141 --frames y11f_c
set JPG=1& set GPU=1& set HIGH_GPU=1& node render.mjs http://127.0.0.1:8790/kit3d/y11/full.html --from 141 --to 175.85 --frames y11f_d
```
Frames are numbered by absolute frame (f00000…f05275), so all four folders can be merged into one and encoded:
`ffmpeg -framerate 30 -i all/f%05d.jpg -i kit3d/y11/audio_full.m4a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy -shortest bnb/Y11_full_v1.mp4`

## Re-voicing later (ElevenLabs or Kokoro on the PC)
`pip install kokoro-onnx soundfile scipy`, put `kokoro-v1.0.onnx` + `voices-v1.0.bin` in a folder, then
`python y11/make_vo.py <kokoro folder>` → `python y11/make_audio.py` → copy `y11/timing.json` to `kit3d/y11/` and encode `y11/final_mix.wav` to `kit3d/y11/audio_full.m4a`. Every beat is keyed to word times, so the visuals follow a new voice automatically.
