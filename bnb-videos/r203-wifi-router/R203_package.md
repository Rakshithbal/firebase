# R203 · "Where will the Wi-Fi router sit?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene, one slam in the hook |
| On-screen hook | PUT IT IN THE MIDDLE. |
| Duration | 25.53 s (voice 0.40 to 22.73 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R203_wifi_router_michael.mp4` (12.0 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (electrician) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.13 | Full signal in the hall, nothing in the bedroom. Sound familiar? |
| L02 | 4.49 | 8.41 | The router usually ends up wherever the cable enters the house. |
| L03 | 8.81 | 12.20 | Walls and floors weaken the signal on its way to you. |
| L04 | 12.65 | 16.24 | So plan a spot near the middle of the house, with a plug point. |
| L05 | 16.54 | 20.50 | Ask for an empty pipe in the wall, from the outside to that spot. |
| L06 | 21.00 | 22.73 | Save this before the plaster. |

## 2. Caption

See `R203_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (electrician)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that an empty pipe for the internet cable should go in before the plaster. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r203-wifi-router/lines.json r203-wifi-router/audio_michael r203-wifi-router/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: section through two rooms (hook), house plan, two-floor section, plan with the new spot, wall elevation with the pipe.
- L05: the empty pipe is drawn down the wall, under the floor finish and up to the router's spot, so no long sideways cut is shown in the wall. Electrician: please confirm this route suits the site (V1).
- The house plan is an invented sample with no sizes.
