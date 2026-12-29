# R127 · "The pit is dug. Look before you pour": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: pit section, firm-level-clean strips, settling pair, pump-out section |
| On-screen hook | LOOK AT THE BOTTOM. |
| Duration | 24.77 s (voice 0.40 to 21.98 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R127_foundation_pit_michael.mp4` (11.8 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.42 | The foundation pit is dug. Don't pour just yet. |
| L02 | 3.77 | 6.98 | Look at the bottom. It should be firm, level and clean. |
| L03 | 7.38 | 11.62 | Loose soil or standing water under a footing can let it settle later. |
| L04 | 12.07 | 15.53 | Ask for the loose soil to be cleared, and the water pumped out. |
| L05 | 15.83 | 19.21 | Let your engineer see the pit before anything goes into it. |
| L06 | 19.71 | 21.98 | Save this before your foundation work. |

## 2. Caption

See `R127_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that loose soil or water under a footing can cause settlement | ☐ | |
| V2 | **[VERIFY]** the condition the pit should be in. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r127-foundation-pit/lines.json r127-foundation-pit/audio_michael r127-foundation-pit/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
