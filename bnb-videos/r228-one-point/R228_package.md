# R228 · "What counts as one electrical point?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (Skia cinematic-film engine): a room with a fan, lamp and switch, two electricians' counts of one plan, five parts of a point, a marked plan counted together, one orange plate slam |
| On-screen hook | WHAT'S ONE POINT? |
| Duration | 28.97 s (voice 0.40 to 26.18 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R228_one_point_michael.mp4` (48.4 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (electrician) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.99 | Your electrician charges by the point. But what's one point? |
| L02 | 4.34 | 8.45 | A fan is a point. A light is a point. What about the switch for it? |
| L03 | 8.85 | 13.84 | Each electrician may count it differently. So the same house gets different totals. |
| L04 | 14.29 | 19.41 | Ask for it in writing. What's in one point? Wire, pipe, box, switch, fixing? |
| L05 | 19.71 | 23.19 | Then mark every point on your plan, and count them together. |
| L06 | 23.69 | 26.18 | Save this before you compare electricians. |

## 2. Caption

See `R228_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (electrician)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that a "point" can be counted in different ways. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r228-one-point/lines.json r228-one-point/audio_michael r228-one-point/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
