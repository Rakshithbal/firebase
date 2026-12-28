# R73 · "Ask for the concrete cube test": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (R57-R60 engine): navy grid, Fraunces headline, Plex Mono kicker, Inter captions, slab-pour section on props, steel cube moulds, a compression machine with a load gauge, labels and a report folder; sequential scene changes, one orange idea per scene, one slam |
| On-screen hook | WHERE ARE THE CUBES? |
| Duration | 25.63 s (voice 0.40 to 22.83 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R73_cube_test_michael.mp4` (11.8 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.23 | Slab poured today? Ask: where are the cubes? |
| L02 | 3.58 | 7.77 | Small cube samples can be cast from the same concrete during the pour. |
| L03 | 8.17 | 12.37 | Later, a lab crushes them to check if the concrete reached its strength. |
| L04 | 12.82 | 16.34 | Ask your engineer if cubes will be taken, and who tests them. |
| L05 | 16.64 | 20.82 | Label each set with the date and the part of the house. Keep the reports. |
| L06 | 21.32 | 22.83 | Save this for slab day. |

## 2. Caption

See `R73_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the cube test description | ☐ | |
| V2 | **[VERIFY]** lab testing practice. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r73-cube-test/lines.json r73-cube-test/audio_michael r73-cube-test/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 25.63 s (target voice end 22.83 + 2.8 = 25.63) · 768 frames in the MP4 (expected 768.9) · -13.9 LUFS (ebur128) · true peak -1.72 dBTP · 1080x1920, 30 fps, H.264 + AAC
- On-screen hook: WHERE ARE THE CUBES? Slam on "where" (1.92 s): the three missing cubes turn orange.
- For the reviewer: a set is drawn as three cubes; the voice gives no number. The gauge has no figures; the cube cracks as the load climbs to an unlabelled mark. The small lines "From this pour" and "Which lab will do it?" are on screen but not in the voice. The sample label uses "Roof slab" as its example.
- Not verified: the mix was measured, not listened to. Word times are estimated by length, not forced-aligned.
