# R72 · "Earthing: the wire you'll never see": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (R61 engine): three.js room and ground block that goes see-through to show the green earth wire from the socket to the distribution board and down to the earth pit; faulty washing machine, earth tester, wiring plan |
| On-screen hook | ASK ABOUT EARTHING. |
| Duration | 25.70 s (voice 0.40 to 22.90 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R72_earthing_michael.mp4` (3.7 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (licensed electrician) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.01 | The most important wire in your house is one you'll never see. |
| L02 | 4.36 | 7.47 | Earthing gives stray current a safe path into the ground. |
| L03 | 7.87 | 11.71 | It protects people, and your appliances, if something goes wrong. |
| L04 | 12.16 | 16.75 | Ask your electrician how it's being done, and to test it before you move in. |
| L05 | 17.05 | 20.23 | Keep it in the wiring plan, not as an afterthought. |
| L06 | 20.73 | 22.90 | Save this before the wiring starts. |

## 2. Caption

See `R72_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (licensed electrician)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** what earthing does | ☐ | |
| V2 | **[VERIFY]** that it can be tested. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r72-earthing/lines.json r72-earthing/audio_michael r72-earthing/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 25.70 s (target 25.70: voice end 22.896 + 2.8) · 771 frames · 1080x1920 30 fps H.264 + AAC · -14.0 LUFS · true peak -1.8 dBTP
- Slam: on "house" (2.29 s), card cuts to ASK ABOUT EARTHING.
- For the reviewer: the earth wire is green (the usual earth colour), so green appears next to the orange accent. Panel 3 shows an earth tester with two test spikes and no reading.
- Imperfect: before the slam the soft floor shadow of the ground block runs off the right frame edge (the object itself is fully in frame).
- Not verified: word times are estimated by length; audio was measured, not listened to.
