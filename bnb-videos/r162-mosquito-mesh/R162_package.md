# R162 · "Mosquito mesh: decide it with the window": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Doors & Windows |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy drafting paper, white line drawings in section, plan and elevation, one orange idea per scene, captions locked to the voice |
| On-screen hook | ORDER THEM TOGETHER. |
| Duration | 23.23 s (voice 0.40 to 20.43 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R162_mosquito_mesh_michael.mp4` (10.9 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.41 | Windows ordered. What about the mosquito mesh? |
| L02 | 3.76 | 7.07 | Added later, it may not fit, or it may block the shutter. |
| L03 | 7.47 | 11.10 | So decide it with the window: sliding, hinged or fixed. |
| L04 | 11.55 | 13.62 | Check that you can take it off and wash it. |
| L05 | 13.92 | 17.87 | Ask your supplier to show you the window and the mesh working together. |
| L06 | 18.37 | 20.43 | Save this before you order windows. |

## 2. Caption

See `R162_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r162-mosquito-mesh/lines.json r162-mosquito-mesh/audio_michael r162-mosquito-mesh/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
