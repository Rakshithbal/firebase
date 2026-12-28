# R111 · "Apply for the power connection early": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Paper Trail |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (r63-photo-pipes engine): pinned and taped sample papers on a cork board, one orange idea per scene, one slam in the hook |
| On-screen hook | START THE PAPERWORK EARLY. |
| Duration | 24.93 s (voice 0.40 to 22.14 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R111_power_connection_michael.mp4` (41.2 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (local electricity office) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.61 | Your house is almost ready. Is the power connection? |
| L02 | 3.96 | 7.31 | Connections can take time, and need several papers. |
| L03 | 7.71 | 12.16 | Ask your local electricity office what's needed, well before you move in. |
| L04 | 12.61 | 16.34 | Keep copies of your property papers and approved plan ready. |
| L05 | 16.64 | 19.55 | Your electrician can tell you which stage to apply at. |
| L06 | 20.05 | 22.14 | Save this before your house is ready. |

## 2. Caption

See `R111_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (local electricity office)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** documents and process; nothing about timelines is stated. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r111-power-connection/lines.json r111-power-connection/audio_michael r111-power-connection/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes
- For the electrician or local electricity office: the reel names no required documents beyond the script's "property papers and approved plan", and gives no timeline.
- The four build stages (foundation, walls, wiring, finished) all carry a "?", because the right stage to apply at is left to the electrician.
- The filling clock only illustrates "can take time"; it does not stand for a duration.
