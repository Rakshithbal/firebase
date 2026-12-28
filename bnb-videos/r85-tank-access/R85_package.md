# R85 · "How will anyone reach the water tank?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (three.js + canvas): hook card with one slam, four-panel manual page with camera zooms, live 3D panels, save card, logo end card |
| On-screen hook | PLAN A SAFE WAY UP. |
| Duration | 26.70 s (voice 0.40 to 23.91 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R85_tank_access_michael.mp4` (4.3 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.42 | Your overhead tank will need cleaning. How will anyone get up there? |
| L02 | 4.77 | 8.51 | A tank with no safe way up often goes uncleaned for years. |
| L03 | 8.91 | 12.62 | Plan a fixed ladder or steps, with something to hold on to. |
| L04 | 13.07 | 17.48 | Leave space around the tank to stand, and to reach the lid and valves. |
| L05 | 17.78 | 21.31 | Show it on the plan, not as an afterthought on the terrace. |
| L06 | 21.81 | 23.91 | Save this before you plan your terrace. |

## 2. Caption

See `R85_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r85-tank-access/lines.json r85-tank-access/audio_michael r85-tank-access/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- The hook deliberately shows the wrong state: a tank platform with no ladder and no guard rail. The dashed blue outline marks what is missing.
- Ladder, guard rail and platform proportions are illustrative. No sizes are shown, and no engineer has checked them.
- The ladder opening in the guard rail has no gate or chain. Please confirm the reviewer is happy with that.
- "Or steps" appears as a label only; the drawing shows a ladder.
- Checked from stills, the contact sheet and measured loudness. Nobody has listened to or watched the full video yet.
