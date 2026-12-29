# R139 · "Label every switch in the power box": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, Plex Mono labels, code-drawn sections, plans and elevations, one orange idea per scene, one slam in the hook |
| On-screen hook | LABEL EVERY SWITCH. |
| Duration | 27.67 s (voice 0.40 to 24.88 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R139_label-switches_michael.mp4` (11.6 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (electrician) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.57 | The power trips at night. Do you know which switch to look at? |
| L02 | 3.92 | 8.91 | Inside your distribution board, each small switch covers one part of the house. |
| L03 | 9.31 | 11.84 | Without labels, you're guessing in the dark. |
| L04 | 12.29 | 17.11 | Ask your electrician to label each one: kitchen, bedrooms, pump, A-C. |
| L05 | 17.41 | 22.74 | Test the labels together before handover. If one keeps tripping, call your electrician. |
| L06 | 23.24 | 24.88 | Save this for handover day. |

## 2. Caption

See `R139_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (electrician)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** how the board is divided | ☐ | |
| V2 | **[VERIFY]** the advice to call an electrician for repeated trips. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r139-label-switches/lines.json r139-label-switches/audio_michael r139-label-switches/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
