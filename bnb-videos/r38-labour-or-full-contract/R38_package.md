# R38 · "Ask BNB #4: Labour contract or full contract?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine, R14/R28/R35 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one rubber-stamp slam |
| On-screen hook | LABOUR ONLY, OR BOTH? |
| Duration | 33.02 s (voice 0.40 to 30.21 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R38_labour_or_full_contract_michael.mp4` (20.6 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.38 | A question we hear a lot: labour contract, or full contract? |
| L02 | 4.73 | 9.76 | In a labour contract, you buy the materials and the contractor provides the work. |
| L03 | 10.16 | 13.32 | In a full contract, the contractor supplies both. |
| L04 | 13.77 | 21.18 | A labour contract gives you more control, but more work. A full contract is simpler, but needs a very clear quote. |
| L05 | 21.48 | 26.64 | Whichever you choose, get the scope, materials and payment stages in writing. |
| L06 | 27.14 | 30.21 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R38_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r38-labour-or-full-contract/lines.json r38-labour-or-full-contract/audio_michael r38-labour-or-full-contract/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
