# R125 · "Mesh the joint": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (R61/R64 engine): hook card over a cut-open 3D wall, four-panel manual page, live 3D panels |
| On-screen hook | MESH THE JOINT. |
| Duration | 26.73 s (voice 0.40 to 23.93 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R125_mesh_joint_michael.mp4` (4.6 MB): -13.9 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.05 | Plaster often cracks where brick meets concrete. |
| L02 | 3.40 | 6.96 | The two materials move a little differently with heat and moisture. |
| L03 | 7.37 | 11.74 | A strip of mesh across the joint, under the plaster, helps hold it together. |
| L04 | 12.20 | 17.00 | Before plastering starts, walk around and look at every column and beam edge. |
| L05 | 17.30 | 21.18 | Ask your engineer where mesh is needed, and how it should be fixed. |
| L06 | 21.68 | 23.93 | Save this before the plastering starts. |

## 2. Caption

See `R125_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** why cracks form at the brick-concrete joint | ☐ | |
| V2 | **[VERIFY]** that mesh under the plaster helps. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r125-mesh-joint/lines.json r125-mesh-joint/audio_michael r125-mesh-joint/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Panel 1 is a cut seen from above. The movement of brick and concrete is exaggerated so it can be seen.
- Mesh type, strip width and fixing are left to the engineer. The drawings give no sizes.
