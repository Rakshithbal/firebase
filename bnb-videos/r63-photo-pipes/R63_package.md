# R63 · "Photograph the pipes before the plaster": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (cinematic-film Skia engine): cork desk hook, dark desk after, illustrated wall photos, phone, tape and folder drawn in code, typed-strip captions, one phone slam |
| On-screen hook | PHOTO BEFORE PLASTER. |
| Duration | 26.73 s (voice 0.40 to 23.95 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R63_photo_pipes_michael.mp4` (44.5 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.19 | Before the plaster goes on, take out your phone. |
| L02 | 3.54 | 7.73 | Photograph every wall with pipes and wire conduits running through it. |
| L03 | 8.13 | 12.36 | Stand back for the whole wall, then go close where pipes turn or join. |
| L04 | 12.81 | 16.30 | Keep a tape in the frame, so you can tell where things are later. |
| L05 | 16.60 | 21.21 | Save them in one folder, room by room. One day, a drill will thank you. |
| L06 | 21.71 | 23.95 | Save this before the plastering starts. |

## 2. Caption

See `R63_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r63-photo-pipes/lines.json r63-photo-pipes/audio_michael r63-photo-pipes/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
