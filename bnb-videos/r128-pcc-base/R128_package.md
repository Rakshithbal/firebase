# R128 · "PCC: the concrete before the concrete": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: isometric layers, cut slabs, mud and clean-base pair, plan marking, pit section |
| On-screen hook | A CLEAN BASE FIRST. |
| Duration | 26.05 s (voice 0.40 to 23.25 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R128_pcc_base_michael.mp4` (11.9 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 2.85 | Why pour concrete before the main concrete? |
| L02 | 3.20 | 7.39 | That first plain layer is called P-C-C. It has no steel in it. |
| L03 | 7.79 | 11.77 | It gives a clean, level base, so the steel doesn't sit in the mud. |
| L04 | 12.22 | 16.07 | It also makes it easier to mark exactly where the footing goes. |
| L05 | 16.36 | 20.91 | Ask your engineer if it's level and ready, before the steel goes on top. |
| L06 | 21.41 | 23.25 | Save this before your footings start. |

## 2. Caption

See `R128_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** what PCC is and why it's used under footings. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r128-pcc-base/lines.json r128-pcc-base/audio_michael r128-pcc-base/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
