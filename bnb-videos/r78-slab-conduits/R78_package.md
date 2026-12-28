# R78 · "Wires in the slab: plan them before the pour": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (R61 engine): three.js room whose slab goes see-through to show the conduit to the ceiling fan; shuttering, steel, conduit and concrete layers; a surface wire where a point was missed; plan marks matched against the slab |
| On-screen hook | DECIDE BEFORE THE POUR. |
| Duration | 28.05 s (voice 0.40 to 25.25 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R78_slab_conduits_michael.mp4` (5.1 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (electrician) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 5.23 | Want a ceiling light or fan in the middle of a room? Decide before the slab. |
| L02 | 5.58 | 10.82 | Conduits for ceiling points are laid inside the slab, before the concrete goes in. |
| L03 | 11.22 | 14.79 | Miss one, and later it means a wire running on the surface. |
| L04 | 15.24 | 19.46 | Mark every fan, light and sensor point on the plan, room by room. |
| L05 | 19.76 | 23.02 | Then check the conduits against that plan before the pour. |
| L06 | 23.52 | 25.25 | Save this before slab day. |

## 2. Caption

See `R78_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (electrician)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** conduit laying in the slab. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r78-slab-conduits/lines.json r78-slab-conduits/audio_michael r78-slab-conduits/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 28.05 s (target 28.05: voice end 25.251 + 2.8) · 841 frames · 1080x1920 30 fps H.264 + AAC · -14.0 LUFS · true peak -1.8 dBTP
- Slam: on "decide" (3.77 s), card cuts to DECIDE BEFORE THE POUR.
- For the reviewer: the conduit is orange only as a highlight; it lies on the bottom steel (no top steel drawn). In panel 4 one point is missing around 21.7-22.1 s ("ONE IS MISSING"), then it is filled in; the contact sheet does not catch that moment.
- Not verified: word times are estimated by length; audio was measured, not listened to.
