# R74 · "Check the shuttering before the concrete": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (R61 engine): three.js slab shuttering on props, the camera dives under it and looks up; flat vs sagging form, a leaking gap, leaning vs straight prop, engineer sign-off before the bucket rises |
| On-screen hook | LOOK UP FIRST. |
| Duration | 24.63 s (voice 0.40 to 21.84 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R74_shuttering_michael.mp4` (4.6 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.29 | Before the slab pour, walk under it and look up. |
| L02 | 3.64 | 6.70 | The concrete will take the shape of whatever holds it. |
| L03 | 7.10 | 10.77 | Look for gaps in the sheets, where wet concrete could leak out. |
| L04 | 11.22 | 15.02 | Check the props stand straight, on firm ground, and don't wobble. |
| L05 | 15.32 | 19.84 | Ask your engineer to approve the shuttering before the first bucket goes up. |
| L06 | 20.34 | 21.84 | Save this for slab day. |

## 2. Caption

See `R74_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** shuttering checks. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r74-shuttering/lines.json r74-shuttering/audio_michael r74-shuttering/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 24.63 s (target 24.65: voice end 21.845 + 2.8) · 739 frames · 1080x1920 30 fps H.264 + AAC · -14.1 LUFS · true peak -1.8 dBTP
- Slam: on "look" (2.79 s), card cuts to LOOK UP FIRST.
- For the reviewer: the good prop is drawn on a timber sole plank, the bad prop on loose stacked bricks; the sagging form has its middle prop missing. The ground is hidden while looking up from below. "Shuttering check" list is a drawn illustration, not a real form.
- Not verified: word times are estimated by length; audio was measured, not listened to.
