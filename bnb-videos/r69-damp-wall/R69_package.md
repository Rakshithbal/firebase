# R69 · "Paint won't fix a damp wall": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (Skia, cinematic-film engine): cork-desk hook with a damp-patch photo being painted over, a BACK AGAIN photo slams on the word back, then a dark desk with a cut-through wall, a house section showing pipe, terrace and ground water, a fix-dry-paint sheet and a who-to-call notepad |
| On-screen hook | FIX THE WATER FIRST. |
| Duration | 24.26 s (voice 0.40 to 21.46 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R69_damp_wall_michael.mp4` (40.2 MB): -14.0 LUFS integrated, peak -2.0 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.75 | Painting over that damp patch? It usually comes back. |
| L02 | 4.09 | 7.78 | Paint covers the stain. It doesn't stop the water behind it. |
| L03 | 8.18 | 12.78 | Find where the water comes from first: a pipe, the terrace, or the ground. |
| L04 | 13.23 | 15.52 | Fix that, let the wall dry, then paint. |
| L05 | 15.82 | 19.24 | Ask your engineer to find the source before you call the painter. |
| L06 | 19.74 | 21.46 | Save this before you repaint. |

## 2. Caption

See `R69_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** common sources of damp | ☐ | |
| V2 | **[VERIFY]** "let the wall dry before painting". | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r69-damp-wall/lines.json r69-damp-wall/audio_michael r69-damp-wall/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 24.26 s (target: voice end 21.46 + 2.8 = 24.26; script guide ~25 s) · 727 frames (24.26 x 30 = 727.8) · 1080x1920, 30 fps, H.264 + AAC
- Loudness -14.05 LUFS · true peak -1.98 dBTP
- Notes: checked on stills and the contact sheet; I have not listened to the audio. The script's [VERIFY] items (common sources of damp; let the wall dry before painting) still need the engineer.
- The section drawings are simplified and marked not to scale. The L04 fix panel shows a pipe joint as the example source.
