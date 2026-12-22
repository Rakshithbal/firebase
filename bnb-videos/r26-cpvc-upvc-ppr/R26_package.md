# R26 · "CPVC, uPVC or PPR pipes? Which pipe goes where": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Honest Compare |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (R02/R22 engine): paper, Inter + Plex Mono, three.js pipe runs, one orange idea per scene, one slam |
| On-screen hook | WHICH PIPE GOES WHERE? |
| Duration | 37.10 s (voice 0.40 to 33.96 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R26_cpvc_upvc_ppr_michael.mp4` (4.5 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (plumber or engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 8.08 | C-P-V-C, u-P-V-C, P-P-R. Three names, and the wrong pipe in the wrong place can mean leaks later. |
| L02 | 8.43 | 12.37 | The question isn't which pipe is best. It's which pipe goes where. |
| L03 | 12.77 | 16.43 | Hot water lines need a pipe that's meant for hot water. |
| L04 | 16.88 | 21.38 | Cold water, outside lines and drainage can each need a different type. |
| L05 | 21.68 | 28.03 | Ask your plumber to mark the pipe type for every line on the drawing, and check the markings on the pipes on site. |
| L06 | 28.53 | 31.75 | And test the lines before tiles or plaster cover them. |
| L07 | 32.10 | 33.96 | Save this before plumbing starts. |

## 2. Caption

See `R26_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (plumber or engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** which pipe types suit hot water, cold water, outdoor and drainage lines | ☐ | |
| V2 | **[VERIFY]** testing lines before covering them. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r26-cpvc-upvc-ppr/lines.json r26-cpvc-upvc-ppr/audio_michael r26-cpvc-upvc-ppr/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
