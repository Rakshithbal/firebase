# R01 · Mistake of the Week · "Don't pay yet: check the stage that just finished": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · The Honest Builder's Guide · Hubballi-Dharwad |
| Title | Don't pay yet: check the stage that just finished |
| Format | Instagram reel, vertical 9:16, 1080×1920, 30 fps |
| Series | MISTAKE OF THE WEEK |
| Style | Engineer's notebook (same engine as R08/R13): felt-marker drawing on a squared pad, one page per line, pages flip up out of frame |
| Duration | **20.96 s** (VO 0.40 to 18.16 s; logo end card 18.40 to 20.96 s), source: `timing.json` |
| Voice | AI voice, Kokoro `am_michael` (offline), speed 1.0, `audio_michael/narration.wav`; word timings estimated by character length |
| Master file | `out/R01_payment_check_michael.mp4` (H.264 yuv420p CRF 17 + AAC 192k 48 kHz) |
| Loudness | **-14.0 LUFS integrated, true peak -1.7 dBTP** (measured on the MP4 with ffmpeg `ebur128=peak=true`) |
| Contact sheet | `out/R01_contact.png` (14 frames) |
| Reveal level | Guide only. Nothing about what BNB sells. |
| Status | **Blocked until a site engineer ticks Section 7.** |

---

## 1. Hook (approved, verbatim)

"Don't pay your contractor today. Not until you've done this." (L01, 0.40 to 3.87 s)

Frame 0 already shows the whole hook with the sound off: **DON'T PAY.** in big marker, an orange **NOT YET.** rubber stamp, a ₹ note (no amount printed) held back by a raised palm, plus the series header and BNB mark. **The film's single slam:** the NOT YET stamp lifts and presses down again on "Not" (2.28 s): page shake, desk thump, music drop-out then a hit on the downbeat.

## 2. Script and beat table

| Line | Start | End | Voiceover | Page / drawing | Orange idea |
|---|---|---|---|---|---|
| L01 | 0.40 | 3.87 | Don't pay your contractor today. Not until you've done this. | p1 0.00 to 3.98: DON'T PAY. + NOT YET. stamp, ₹ note held back by a palm (pre-inked, visible from frame 0); push lines on "pay", arrow back on "contractor", "…until you've done this." written on "until" | **SLAM**: NOT YET stamp re-presses on "Not" |
| L02 | 4.22 | 8.67 | Check the stage that just finished. Once the next one starts, it's covered. | p2 3.98 to 8.72: "Check the stage / that just finished."; a brick wall builds on "stage", "Wall ✓" on "finished"; "next stage →", a plaster panel slides in from the right on "next" and covers the wall | "covered." written in orange on "covered" |
| L03 | 9.07 | 13.04 | Walk it with your engineer. Match it to the drawing. Note what's pending. | p3 8.72 to 13.20: "Before you pay:" checklist sheet; ticks on "Walk" and "drawing"; doodles: walk-around arrow + house, floor plan = bricks, a pending list of squiggle lines (no digits) | Orange tick on "pending" |
| L04 | 13.49 | 16.33 | Pay for work that's done and checked, not promised. | p4 13.20 to 16.42: "Pay for…", DONE ✓ + CHECKED ✓ → boxed PAY, "promised" written on "not" | "promised" struck through in orange |
| L05 | 16.63 | 18.16 | Save this for payment day. | p5 16.42 to 18.40: "Save this", bookmark with three mini ticks, "for payment day" | Orange bookmark |
| end | | | | 18.40 to 20.96: BNB logo, THE HONEST BUILDER'S GUIDE · HUBBALLI-DHARWAD, "General guidance. Confirm with your engineer before you pay." | Logo |

Throughout: header MISTAKE OF THE WEEK / BUYNBUILD · ENGINEER'S NOTEBOOK top-left; orange BNB mark top-right (x 900–992, y 160–202, visible from frame 0, hidden on the end card); pad binding at top; scene content in y 230–1340; word-synced burned-in captions on a paper slip at y 1376–1566. **Turn Instagram auto-captions off.**

## 3. On-screen text (complete)

DON'T PAY. · NOT YET. (stamp) · ₹ (symbol only) · …until you've done this. · Check the stage · that just finished. · Wall · next stage → · Plaster · covered. · Before you pay: · Walk it with your engineer · Match it to the drawing · Note what's pending · = · Pay for… · DONE · + · CHECKED · PAY · promised · Save this · for payment day · end card text. **No digits anywhere.**

## 4. Cover frame

**Pick: frame 0 (0.00 s)**. It is the full hook: DON'T PAY. / NOT YET. stamp / ₹ note held back by a palm, header and BNB mark on, no caption slip. Alternative: 16.2 s (DONE ✓ + CHECKED ✓ → PAY, promised struck), but it carries the caption slip.

## 5. Captions

Paste-ready: `R01_caption.txt` (Instagram: keyword-led, 20 hashtags; Facebook: conversational, a comment question, 4 hashtags). Both carry the education-only line "General guidance for education only. Confirm with your engineer before you pay."

**Alt text:** "Hand-drawn engineer's-notebook animation. 'Don't pay. Not yet.' is stamped over a rupee note held back by a raised hand. A brick wall is drawn and ticked, then a plaster panel slides over and covers it. A 'before you pay' checklist ticks off: walk it with your engineer, match it to the drawing, note what's pending. Done plus checked leads to pay; the word 'promised' is struck out. A bookmark: save this for payment day. Ends on the BUYNBUILD logo."

**Comment-reply template** (for "how much per stage?" / "what percentage should I pay?"): "That depends on your contract, drawing and site, so we won't put a number on it here. Agree the stages in writing, then check each one with your engineer before you pay." Never answer with an amount, rate or percentage.

## 6. Music, voice and rebuild

- **Voice:** AI voice, Kokoro (offline) `am_michael`, speed 1.0. Disclose as AI voice if the platform asks.
- **Music:** original, synthesized by the shared `tools/notebook/make_audio.py` (unchanged): pizzicato bass walk, woody reed, shaker; G major at ≈105 BPM so the slam (2.28 s) lands on a downbeat; bed gates out over the beat before it, then kick + low bass + harp chord; harp on the first orange stroke per page; tonic arpeggio + music box on the logo.
- **SFX:** from the page's own events (`ev.json`): marker hiss, lettering, tick squeaks, page flips, a swish for the sliding plaster panel, rubber-stamp thump on the slam.
- **Mix/master:** voice-led mix (music -12 LU, ducked 10 dB; SFX -16 LU) then ffmpeg two-pass `loudnorm` (linear) to -14 LUFS, TP target -1.8 dBTP → `audio/final_mix_ln.wav`. MP4 measures -14.0 LUFS / -1.7 dBTP.
- **Fonts:** Kalam, Inter, Bebas Neue (SIL OFL). **Logo:** `brand/bnb_mark_orange.png`, `brand/bnb_logo_orange.png`.
- **Rebuild:** `sh r01-payment-check/build.sh` from `bnb-videos/` (~2.5 min: timing.json → events → audio → loudnorm → 3 parallel JPG chunks → encode → frames deleted only after a verified frame count → contact sheet → loudness readout). R01-only extensions (custom elements, header on from frame 0, pre-inked hook page, re-press stamp, sliding plaster panel, end card copy) live in `index.html`; the shared engine is untouched, so R08/R13 renders are unaffected.

## 7. Reviewer checklist (education only)

**Rule:** publish only after a site engineer ticks every line.

| # | Claim as stated / shown | Where | OK? | Note |
|---|---|---|---|---|
| C1 | Don't release a stage payment until that stage has been checked. | L01 · p1 | ☐ | [VERIFY] Engineer: is "don't pay today" fair as a general rule, or should the caption mention payments already agreed in the contract? |
| C2 | Once the next stage starts, the finished one is covered (shown as plaster over a brick wall). | L02 · p2 | ☐ | [VERIFY] Wall → plaster is the example drawn. Confirm the example is correct and the claim holds generally (e.g. steel before the slab pour, plumbing/wiring before plaster). |
| C3 | Walk the stage with your engineer. | L03 · p3 | ☐ | [VERIFY] Assumes the owner has an engineer; should the caption say "your engineer or a site engineer you trust"? |
| C4 | Match the work to the drawing. | L03 · p3 | ☐ | [VERIFY] Drawing = approved/structural drawing; confirm wording. |
| C5 | Note what's pending (shown as a list of squiggles, no items named). | L03 · p3 | ☐ | [VERIFY] Should pending items be noted in writing and shared with the contractor? |
| C6 | Pay for work that's done and checked, not promised. | L04 · p4 | ☐ | [VERIFY] Tone is fair to contractors (no blame implied); does not contradict normal mobilisation advances in a contract. |
| C7 | Disclaimer on end card and captions: "General guidance. Confirm with your engineer before you pay." | end · captions | ☐ | |

**No-number check**

| Check | OK? |
|---|---|
| No number spoken in the VO. | ☐ |
| No amounts, rates, percentages, dates or quantities on screen; the ₹ note has only the ₹ symbol and plain ornaments; pending items are squiggles. | ☐ |
| No digits in captions, cover or hashtags. | ☐ |

**Brand and production**

| Check | OK? |
|---|---|
| No faces (the hand is a plain outline palm). No logos except BNB. | ☐ |
| One orange (#EF4B06) idea per page; exactly one slam (NOT YET re-press). | ☐ |
| Content in y 230–1340; captions y 1376–1566; mark top-right except end card; nothing clipped (contact sheet + stills checked). | ☐ |
| Captions in sync with the VO. Note: word timings are estimated from text length, not forced-aligned; watch L03 and L04 once on a phone. | ☐ |

**Sign-off:** Reviewer ____________ · Date ____________ · Changes required: ____________
