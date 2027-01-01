# R238 · "Tiles or stone for your stairs?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Honest Compare |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas): one flight half tile and half stone, a step cut open with its edge finish, two bad edges up close, a one-piece stone tread, a wet shoe test and grooves near the edge |
| On-screen hook | WHICH ONE GRIPS? |
| Duration | 27.90 s (voice 0.40 to 25.10 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R238_stair_tiles_stone_michael.mp4` (12.6 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (contractor or engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.08 | Tiles or stone for the stairs? First ask, will it slip? |
| L02 | 4.43 | 8.67 | Tiles give you many designs, but each edge needs a proper finish. |
| L03 | 9.07 | 11.62 | A sharp or broken tile edge can hurt a foot. |
| L04 | 12.07 | 17.71 | Stone can come in one long piece with a rounded edge. But polished stone can be slippery. |
| L05 | 18.01 | 22.99 | Wet a sample of each, and rub your shoe on it. Then ask for grooves near the edge. |
| L06 | 23.49 | 25.10 | Save this before you choose. |

## 2. Caption

See `R238_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (contractor or engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the comparison | ☐ | |
| V2 | **[VERIFY]** that polished stone can be slippery | ☐ | |
| V3 | **[VERIFY]** that grooves near the edge add grip. | ☐ | |
| V4 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r238-stair-tiles-stone/lines.json r238-stair-tiles-stone/audio_michael r238-stair-tiles-stone/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
