# R209 · "Where will the gas cylinder stand?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene, one slam in the hook |
| On-screen hook | GIVE IT AIR. |
| Duration | 28.02 s (voice 0.40 to 25.22 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R209_gas_cylinder_michael.mp4` (12.6 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (gas agency) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.09 | Your kitchen plan shows the stove. Where's the gas cylinder? |
| L02 | 4.44 | 7.90 | It often gets pushed into a closed cupboard at the last minute. |
| L03 | 8.30 | 12.89 | If gas leaks, it's heavier than air. It settles low and can collect there. |
| L04 | 13.34 | 18.02 | So the place needs open air near the floor, away from flames and switches. |
| L05 | 18.32 | 22.61 | Ask your gas agency where it should stand, before the kitchen is built. |
| L06 | 23.11 | 25.22 | Save this before you plan your kitchen. |

## 2. Caption

See `R209_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (gas agency)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that cylinder gas (LPG) is heavier than air and settles low | ☐ | |
| V2 | **[VERIFY]** that the space needs air near the floor, away from flames and switches. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r209-gas-cylinder/lines.json r209-gas-cylinder/audio_michael r209-gas-cylinder/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Safety reel: no flames, no injury, no alarm signs. The leak is shown as quiet dots that sink and stay near the floor.
- Drawing types: kitchen elevation (hook), cupboard view, section through the cupboard, section with a low opening to outside air, sample kitchen plan.
- L04 shows the cylinder indoors beside a low opening to outside, away from the stove and switches, with no distances. Gas agency: please confirm this picture is acceptable (V2).
- L05 marks two possible spots with question marks only; neither is recommended.
