# R135 · "When can the supports come off?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, Plex Mono labels, code-drawn sections, plans and elevations, one orange idea per scene, one slam in the hook |
| On-screen hook | ASK. DON'T GUESS. |
| Duration | 26.70 s (voice 0.40 to 23.90 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R135_slab-supports_michael.mp4` (12.0 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.56 | The slab looks hard. Can the supports come off? Don't go by looks. |
| L02 | 4.91 | 8.62 | Concrete keeps gaining strength, even after it looks dry. |
| L03 | 9.02 | 13.34 | Beam sides and slab supports don't all come off at the same time. |
| L04 | 13.79 | 17.41 | The right time depends on the design, the mix and the weather. |
| L05 | 17.70 | 21.58 | Let your engineer say when, and in what order. Get it in writing. |
| L06 | 22.08 | 23.90 | Save this for after slab day. |

## 2. Caption

See `R135_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that removal time depends on design, mix and weather | ☐ | |
| V2 | **[VERIFY]** that different parts come off at different times. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r135-slab-supports/lines.json r135-slab-supports/audio_michael r135-slab-supports/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
