# R177 · "Can the truck reach?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Honest Compare |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (R70/R71 engine): street plan, truck elevation over slab section, right-and-wrong pair, close-ups |
| On-screen hook | CAN THE TRUCK REACH? |
| Duration | 27.80 s (voice 0.40 to 25.01 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R177_readymix_sitemix_michael.mp4` (13.0 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.63 | Ready-mix, or mixed on site? Both can be good, if they're done right. |
| L02 | 4.98 | 9.02 | Ready-mix comes already measured, and a big slab can go faster. |
| L03 | 9.42 | 12.87 | But the truck has to reach you, and it can't wait around for long. |
| L04 | 13.31 | 18.29 | Site-mix suits small pours and narrow roads, but every batch must be measured. |
| L05 | 18.59 | 22.40 | Ask your engineer which suits your slab, your road and your team. |
| L06 | 22.90 | 25.01 | Save this before you plan slab day. |

## 2. Caption

See `R177_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the comparison | ☐ | |
| V2 | **[VERIFY]** that ready-mix has limited waiting time. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r177-readymix-sitemix/lines.json r177-readymix-sitemix/audio_michael r177-readymix-sitemix/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawings: street plan (hook), side elevation of the truck over a slab section, right-and-wrong front views, site-mix elevations with measuring boxes, slab, road and team close-ups.
- Both options are shown fairly, as in the script: each gets a tick in the hook. The clock has no figures; no waiting time is stated.
- The measuring boxes show the idea of a fixed level. The actual proportions are for the engineer to give, so no ratio is shown.
- Word timings are estimated from word length, not force-aligned.
