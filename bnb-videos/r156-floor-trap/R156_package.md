# R156 · "New bathroom, bad smell? Look at the floor trap": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy drafting paper, white line drawings in section, plan and elevation, one orange idea per scene, captions locked to the voice |
| On-screen hook | CHECK THE TRAP. |
| Duration | 27.07 s (voice 0.40 to 24.28 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R156_floor_trap_michael.mp4` (12.0 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (plumber) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.61 | New bathroom, but it smells? Look at the floor trap. |
| L02 | 3.96 | 8.63 | It holds a little water inside. That water blocks the smell from the drain. |
| L03 | 9.03 | 11.90 | If the water dries up, the smell can come through. |
| L04 | 12.35 | 16.27 | In a bathroom you rarely use, pour some water down now and then. |
| L05 | 16.57 | 21.22 | Before tiling, ask your plumber which trap is going in, and how it's cleaned. |
| L06 | 21.72 | 24.28 | Save this before the bathroom tiles go in. |

## 2. Caption

See `R156_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (plumber)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** how a floor trap's water seal works. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r156-floor-trap/lines.json r156-floor-trap/audio_michael r156-floor-trap/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
