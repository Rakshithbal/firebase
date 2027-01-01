# R189 · "Don't throw concrete from high up": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels; column form cut open, close-up at a ring, stones-and-gaps lens, pipe pour, outside elevation |
| On-screen hook | LOWER IT. DON'T DROP IT. |
| Duration | 26.23 s (voice 0.40 to 23.44 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R189_concrete-drop_michael.mp4` (12.4 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.57 | Concrete shouldn't fall a long way. It can separate. |
| L02 | 3.92 | 8.23 | On the way down, it can hit the steel, and the stones split from the paste. |
| L03 | 8.63 | 12.47 | The stones collect at the bottom, and gaps can form between them. |
| L04 | 12.92 | 16.65 | In a tall column, a pipe or chute can bring it down gently. |
| L05 | 16.95 | 21.14 | Before the pour, ask your engineer how the concrete will reach the bottom. |
| L06 | 21.64 | 23.44 | Save this before column day. |

## 2. Caption

See `R189_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that dropping concrete from high up can separate it | ☐ | |
| V2 | **[VERIFY]** that a pipe or chute is a fair way to lower it. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r189-concrete-drop/lines.json r189-concrete-drop/audio_michael r189-concrete-drop/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: column form cut open (hook), close-up where the fall meets the steel, bottom of the column with a lens, pour through a pipe, closed form from outside.
- Stones collect at the bottom of the column, with the gaps between them lit in orange (V1).
- L04: the pipe reaches down near the concrete and rises as the column fills. "Short drop" on screen gives no height (V2).
- L05 asks how the concrete will get down and does not choose a method.
- The slam lands on "can" (L01), so the tag stays on screen long enough to read.
