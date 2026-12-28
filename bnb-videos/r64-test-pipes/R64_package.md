# R64 · "Test the pipes before you tile": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (R47/R48/R61 engine): paper, Inter + Plex Mono, three.js bathroom wall with an open pipe chase, a hand test pump with gauge and wall tiles going up, one orange idea per scene, one slam |
| On-screen hook | TEST, THEN TILE. |
| Duration | 24.63 s (voice 0.40 to 21.84 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R64_test_pipes_michael.mp4` (3.4 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (plumber or engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.43 | Tiling the bathroom this week? Test the pipes first. |
| L02 | 3.78 | 9.06 | Once tiles go on, a small leak inside the wall stays hidden, until it isn't. |
| L03 | 9.46 | 13.16 | Ask your plumber to pressure-test the lines while they're still open. |
| L04 | 13.61 | 16.61 | Watch the gauge, and check every joint for drips. |
| L05 | 16.91 | 19.36 | Only when it holds, let the tiling start. |
| L06 | 19.86 | 21.84 | Save this before the tiles arrive. |

## 2. Caption

See `R64_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (plumber or engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** pressure testing before tiling and how it's done. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r64-test-pipes/lines.json r64-test-pipes/audio_michael r64-test-pipes/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 24.63 s (target voice end 21.84 + 2.8 = 24.64) · 739 frames (expected 739) · -14.0 LUFS · peak -1.7 dBFS (ebur128) · 1080x1920, 30 fps, H.264 + AAC
- On-screen hook: TEST, THEN TILE. Slam on "Test" (2.18 s).
- For the reviewer: panel 2 shows a hand pump hosed to the lower outlet, the other outlet plugged and the riser valve shut. Panel 4 closes the chase with mortar before the tiles go up; the voice does not mention that step, or waterproofing. No pressure value or test duration is shown.
- Not verified: the mix was measured, not listened to. Word times are estimated by length, not forced-aligned.
