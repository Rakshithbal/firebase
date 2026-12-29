# R161 · "New floor? Cover it before the painters come": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy drafting paper, white line drawings in section, plan and elevation, one orange idea per scene, captions locked to the voice |
| On-screen hook | COVER THE FLOOR. |
| Duration | 23.87 s (voice 0.40 to 21.05 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R161_cover_floor_michael.mp4` (10.5 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (contractor) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.56 | The new floor is done. But the painters haven't come yet. |
| L02 | 3.91 | 6.52 | Grit under a shoe or a ladder can scratch it. |
| L03 | 6.92 | 11.32 | Let the joints set first. Then cover the whole floor, not just the middle. |
| L04 | 11.77 | 14.93 | Pick a cover that won't leave colour or stains behind. |
| L05 | 15.23 | 18.46 | Agree with your contractor who covers it, and who checks it. |
| L06 | 18.96 | 21.05 | Save this before the painting starts. |

## 2. Caption

See `R161_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (contractor)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** letting the joints set before covering. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r161-cover-floor/lines.json r161-cover-floor/audio_michael r161-cover-floor/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
