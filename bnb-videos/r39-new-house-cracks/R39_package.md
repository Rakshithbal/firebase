# R39 · "Ask BNB #5: Why are there cracks in my new house?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine, R14/R28/R35 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one rubber-stamp slam |
| On-screen hook | CRACKS ALREADY? |
| Duration | 31.76 s (voice 0.40 to 28.96 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R39_new_house_cracks_michael.mp4` (20.3 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.06 | A question we hear a lot: why are there cracks in my new house? |
| L02 | 4.41 | 8.63 | Thin hairline cracks in plaster are common as new walls dry. |
| L03 | 9.03 | 15.58 | But wide cracks, cracks that keep growing, or cracks in beams, columns or the slab need an engineer. |
| L04 | 16.03 | 20.82 | Mark both ends of a crack with a pencil and the date. If it grows, you'll know. |
| L05 | 21.12 | 25.38 | Take photos, and show your engineer before anything is painted over. |
| L06 | 25.88 | 28.96 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R39_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** which cracks are usually harmless and which need a check. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r39-new-house-cracks/lines.json r39-new-house-cracks/audio_michael r39-new-house-cracks/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
