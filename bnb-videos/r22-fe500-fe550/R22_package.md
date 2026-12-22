# R22 · "Fe500 vs Fe550: the drawing decides, not the dealer": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Honest Compare |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (R02 engine): paper, Inter + Plex Mono, three.js TMT bar, one orange idea per scene, one slam |
| On-screen hook | THE DRAWING DECIDES. |
| Duration | 34.50 s (voice 0.40 to 31.36 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R22_fe500_fe550_michael.mp4` (4.8 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.92 | F-e five hundred or F-e five fifty? Don't let the shop decide. |
| L02 | 5.27 | 10.07 | The number is the steel's grade. It tells you the strength the bar is made for. |
| L03 | 10.47 | 14.09 | But a higher number isn't automatically better for your house. |
| L04 | 14.54 | 19.72 | Your structural engineer picks the grade during the design, and writes it on the drawing. |
| L05 | 20.02 | 24.64 | So buy what the drawing says, and check the grade marked on the bar itself. |
| L06 | 25.14 | 29.15 | If the dealer suggests a different grade, ask your engineer first. |
| L07 | 29.50 | 31.36 | Save this before you buy steel. |

## 2. Caption

See `R22_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the wording for what the grade number means | ☐ | |
| V2 | **[VERIFY]** that bars carry a grade marking | ☐ | |
| V3 | **[VERIFY]** "a higher grade isn't automatically better". | ☐ | |
| V4 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r22-fe500-fe550/lines.json r22-fe500-fe550/audio_michael r22-fe500-fe550/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
