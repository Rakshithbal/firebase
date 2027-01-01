# R229 · "Are you paying for it twice?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (Skia cinematic-film engine): quote with a tile and a coating bucket, a bathroom cut open to show the waterproof layer, two quote lines pointing at one layer, by-room and by-work lists, one orange plate slam |
| On-screen hook | FIND THE REPEAT. |
| Duration | 26.87 s (voice 0.40 to 24.08 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R229_paying_twice_michael.mp4` (44.7 MB): -14.0 LUFS integrated, peak -0.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.89 | Same work, two lines, one quote. Are you paying twice? |
| L02 | 4.24 | 7.39 | Look at this. "Bathroom tiling, with waterproofing." |
| L03 | 7.79 | 12.76 | Then lower down, "Waterproofing, all bathrooms." It may be the same job. |
| L04 | 13.21 | 16.92 | It can be an honest mistake, so don't fight. Just ask. |
| L05 | 17.22 | 21.72 | Read the quote once by room, and once by type of work. Repeats show up. |
| L06 | 22.22 | 24.08 | Save this before you sign a quote. |

## 2. Caption

See `R229_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r229-paying-twice/lines.json r229-paying-twice/audio_michael r229-paying-twice/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
