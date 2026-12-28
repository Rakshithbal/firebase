# R79 · "Keep the sump away from the septic tank": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint: sump and septic tank cut open in section, site plans that move the tanks apart, a sample rules sheet and an engineer-marked site plan; sequential scene changes, one slam |
| On-screen hook | KEEP THEM APART. |
| Duration | 25.26 s (voice 0.40 to 22.45 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R79_sump_septic_michael.mp4` (11.2 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer, local authority) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.45 | Where is your water sump, and where is the septic tank? |
| L02 | 3.80 | 7.47 | Placed too close, there's a risk of waste reaching your water. |
| L03 | 7.87 | 12.24 | Plan them on opposite sides, as far apart as the plot allows. |
| L04 | 12.69 | 15.98 | Local rules may set a minimum gap, so check them. |
| L05 | 16.28 | 19.94 | Ask your engineer to mark both on the plan before any digging. |
| L06 | 20.44 | 22.45 | Save this before you plan your tanks. |

## 2. Caption

See `R79_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer, local authority)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** contamination risk | ☐ | |
| V2 | **[VERIFY]** minimum gap rules. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r79-sump-septic/lines.json r79-sump-septic/audio_michael r79-sump-septic/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 25.26 s (target 25.26: voice end 22.46 + 2.8) · 758 frames · 1080x1920, 30 fps, H.264 + AAC · -14.0 LUFS · true peak -1.8 dBTP
- Slam: the septic tank drops in beside the sump, SEPTIC TANK?, on the second "where" (word times are estimated).
- Notes: no distance is shown anywhere; the minimum gap carries a question mark. The septic tank drawing is simplified: two chambers, inlet and vent, with no outlet or soak pit, because the script does not mention one. The engineer may want to know that. The seepage path in L02 is illustrative, not to scale. Scene 3: rebuilt once to remove a brief double image of the moving tank.
- Checked: probe stills of every scene and the final contact sheet. Not verified: I did not listen to the audio (levels measured only).
