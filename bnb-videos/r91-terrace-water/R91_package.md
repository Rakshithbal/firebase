# R91 · "Where does the terrace water go?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (three.js + canvas): hook card with one slam, four-panel manual page with camera zooms, live 3D panels, save card, logo end card |
| On-screen hook | PLAN THE DOWNPIPES. |
| Duration | 26.96 s (voice 0.40 to 24.16 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R91_terrace_water_michael.mp4` (6.4 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.42 | When it rains hard, where does your terrace water go? |
| L02 | 3.77 | 8.28 | It needs enough outlets, pipes down the wall, and a place to go at the bottom. |
| L03 | 8.68 | 13.18 | Pipes that end on a wall or a neighbour's side cause stains and arguments. |
| L04 | 13.63 | 18.57 | Mark the outlets and the pipe routes on the plan, down to the drain or a rain pit. |
| L05 | 18.87 | 21.56 | Ask your engineer how many your terrace needs. |
| L06 | 22.06 | 24.16 | Save this before you plan your terrace. |

## 2. Caption

See `R91_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** outlet count depends on the terrace | ☐ | |
| V2 | **[VERIFY]** rain pit mention. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r91-terrace-water/lines.json r91-terrace-water/audio_michael r91-terrace-water/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Two outlets are drawn in the hook, panel 1 and the plan, and panel 4 shows several "?" spots. These are illustrations only; no count is stated on screen.
- The plan shows the drain along the road side. The script only says "the drain", so please confirm this suits local practice, along with the rain pit.
- The hook deliberately shows water standing on a terrace with no downpipes. The orange dashes mark what is missing.
- Checked from stills, the contact sheet and measured loudness (-13.9 LUFS, at the edge of the allowed range). Nobody has listened to or watched the full video yet; the rain sound under the voice deserves a listen.
