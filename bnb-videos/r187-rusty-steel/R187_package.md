# R187 · "Brown steel: is rust a problem?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels; steel stack with lens, bar close-up with a cut section, flaking bar, brush test, kept-aside elevation |
| On-screen hook | IS IT FLAKING? |
| Duration | 26.13 s (voice 0.40 to 23.33 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R187_rusty-steel_michael.mp4` (11.9 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 2.96 | Your steel has turned brown. Should you worry? |
| L02 | 3.31 | 7.97 | A light brown film on new bars is common, and is often not a problem. |
| L03 | 8.37 | 12.41 | Flakes that fall off are different. The bar may be losing steel. |
| L04 | 12.86 | 16.66 | Rub the bar with a rough cloth or a wire brush, and look again. |
| L05 | 16.96 | 20.87 | If it flakes or looks thinner, keep it aside and show your engineer. |
| L06 | 21.37 | 23.33 | Save this for when your steel arrives. |

## 2. Caption

See `R187_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that a light rust film is often acceptable | ☐ | |
| V2 | **[VERIFY]** that flaking rust needs the engineer's check before use. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r187-rusty-steel/lines.json r187-rusty-steel/audio_michael r187-rusty-steel/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: stack with a lens (hook), bar close-up with its cut section, flaking bar with its cut section, rub test, bar kept aside on blocks.
- "Often fine" on screen matches the script's "often not a problem". It does not say the steel is approved (V1).
- The worn bar is drawn smaller inside a dashed original outline. The loss is exaggerated so it can be seen, with no percentage or limit.
- The slam lands on "should" (L01), so the lens stays on screen long enough to read.
