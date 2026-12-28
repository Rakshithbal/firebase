# R101 · "Bathroom fittings: check before they're fixed": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (cinematic-film Skia engine): cork desk hook, dark desk after, a drawn fittings box that bursts open, chrome tap and shower, magnifier, parts tray, bills file and a working basin, typed-strip captions, one box slam |
| On-screen hook | OPEN THE BOX FIRST. |
| Duration | 26.83 s (voice 0.40 to 24.03 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R101_open_the_box_michael.mp4` (44.7 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.90 | Before the taps and showers are fixed, open the boxes. |
| L02 | 4.25 | 9.02 | Check each piece matches what you chose, with no scratches or missing parts. |
| L03 | 9.42 | 12.84 | Keep the bills and warranty cards together in one file. |
| L04 | 13.29 | 18.95 | After fixing, run every tap. No drips, no wobble, hot and cold on the right side. |
| L05 | 19.25 | 21.54 | Ask where spare parts can be found later. |
| L06 | 22.04 | 24.03 | Save this before the fittings go in. |

## 2. Caption

See `R101_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r101-open-the-box/lines.json r101-open-the-box/audio_michael r101-open-the-box/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 26.83 s (target voice end 24.03 + 2.8 = 26.83) · 804 frames (26.83 x 30 = 804.9) · -14.0 LUFS · peak -1.8 dBFS (ebur128 on the MP4) · 1080x1920, 30 fps, H.264 + AAC
- On-screen hook: OPEN THE BOX FIRST. Slam on "open" (2.91 s): the box flaps burst open.
- For the reviewer: "hot and cold on the right side" is drawn as hot on the left and cold on the right, the usual convention; the script does not say which side. Small parts named on screen but not in the script: flange, washers, screws, aerator, hose, cartridge. Bill and warranty card are marked SAMPLE with blank lines, no prices or periods.
- Not verified: the mix was measured, not listened to. Word times are estimated by length, not forced-aligned.
