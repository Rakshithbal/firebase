# Kannada and Hindi text: change log and flags

Source: `bnb-videos/shorts-60/SCENES.md` (KN and HI rows). Output: `build/lines_all_kn.json`, `build/lines_all_hi.json`, `build/onscreen_all_kn.json`, `build/onscreen_all_hi.json`. Each has the same 60 scene IDs as the English files. The on-screen files also have `G01_disclaimer` and `G02_disclaimer`.

SCENES.md itself was not edited. If these fixes are accepted, copy them back into SCENES.md so the two stay in step.

## How the files were made

- Voice and on-screen text were taken straight from the KN/HI table rows (a script, no retyping), then the changes below were applied by exact find-and-replace.
- **G01/G02:** `onscreen` holds only the short line (ಸೇವ್ · ಶೇರ್ / सेव · शेयर, BNB ಫಾಲೋ ಮಾಡಿ / BNB फ़ॉलो करो). The disclaimer is under `G01_disclaimer` / `G02_disclaimer`, with the markdown `*…*` italics removed. SCENES.md has G02 pointing at G01 ("(G01 ಡಿಸ್ಕ್ಲೈಮರ್)" / "(G01 वाला डिस्क्लेमर)"); G02_disclaimer holds G01's full text instead.
- Same layout as the English files: a flat `{id: string}` object, UTF-8, no escaping. ZWNJ characters in Kannada (e.g. ಸ್ಲ್ಯಾಬ್‌ಗೂ) are kept as written.
- In T07-C the two quoted bubbles are kept as `"…" "…"`, because `ONX()` in `build/index.html` splits that line on the quote marks.

## Changes (29)

| # | ID | Lang | Field | Before | After | Why |
|---|---|---|---|---|---|---|
| 1 | T03-C | KN | voice | ಕೆಲವು ತಿಂಗಳ ಆಮೇಲೆ, | ಕೆಲವು ತಿಂಗಳು ಆದ್ಮೇಲೆ, | Grammar: ಆಮೇಲೆ does not take the genitive (ತಿಂಗಳ). Uses the same form as T05-C/T16-C (ಕೆಲವು ವರ್ಷ ಆದ್ಮೇಲೆ). |
| 2 | T03-E | KN | on-screen | ಬರೆದು ಕೊಡಿ. ಸಾಲು ಸಾಲಾಗಿ. | ಬರೆಸಿ. ಸಾಲು ಸಾಲಾಗಿ. | Meaning: ಬರೆದು ಕೊಡಿ means "write it and give it to me", which is the contractor's job, not the viewer's. ಬರೆಸಿ ("get it written") matches T12-E and is shorter. |
| 3 | T04-E | KN | voice | ಮಣ್ಣು ಪರೀಕ್ಷೆ (ಸಾಯಿಲ್ ಟೆಸ್ಟ್) | ಸಾಯಿಲ್ ಟೆಸ್ಟ್ | Voice-ready: a bracket cannot be spoken. Kept the family word (Kanglish, as in the HI line and the on-screen ಟೆಸ್ಟ್). Also shortens a long line. |
| 4 | T06-E | KN | voice | ಪೇಂಟ್ ಮುಂಚೆ | ಪೇಂಟ್ ಮಾಡೋ ಮುಂಚೆ | Grammar: ಮುಂಚೆ needs a verb (ಮಾಡೋ ಮುಂಚೆ) or a dative; "ಪೇಂಟ್ ಮುಂಚೆ" is broken. |
| 5 | T08-E | KN | voice | ಸಿಮೆಂಟ್–ಸ್ಟೀಲ್ | ಸಿಮೆಂಟ್, ಸ್ಟೀಲ್ | Voice-ready: TTS may skip or misread the en dash; a comma gives the intended "cement and steel" pause. |
| 6 | T09-E | KN | voice | ಸ್ಲ್ಯಾಬ್ ಹಾಕೋ ಮುಂಚೆ ಅಂಥ ಮುಖ್ಯ ಹಂತಗಳಲ್ಲಿ | ಸ್ಲ್ಯಾಬ್ ಹಾಕೋ ಮುಂಚಿನಂಥ ಮುಖ್ಯ ಹಂತಗಳಲ್ಲಿ | Grammar: "stages like before the slab" needs ಮುಂಚಿನ + ಅಂಥ (ಮುಂಚಿನಂಥ); "ಮುಂಚೆ ಅಂಥ" does not join. |
| 7 | T10-E | KN | voice | ಕೆಲಸ ಶುರು ಮುಂಚೆ | ಕೆಲಸ ಶುರು ಆಗೋ ಮುಂಚೆ | Grammar: ಮುಂಚೆ needs a verb; same phrase as T07-E (ಕೆಲಸ ಶುರು ಆಗೋ ಮುಂಚೆ). |
| 8 | T13-E | KN | voice | ಎಲ್ಲಾ ಬರೆದು ತಗೊಳ್ಳಿ. | ಎಲ್ಲಾ ಬರೆಸಿ ತಗೊಳ್ಳಿ. | Meaning: ಬರೆದು ತಗೊಳ್ಳಿ can read as "write it down yourself"; ಬರೆಸಿ ತಗೊಳ್ಳಿ = "get it written (by them)", matching the on-screen ಬರೆಸಿ and EN "get it in writing". |
| 9 | T14-E | KN | voice | ಮಳೆ ಮುಂಚೆ | ಮಳೆಗಾಲಕ್ಕೆ ಮುಂಚೆ | Grammar: ಮುಂಚೆ needs a dative (ಮಳೆಗಾಲಕ್ಕೆ). Also matches EN "before the rains". |
| 10 | T14-E | KN | on-screen | ಮಳೆ ಮುಂಚೆ ರಿಪೇರಿ. | ಮಳೆಗೆ ಮುಂಚೆ ರಿಪೇರಿ. | Grammar: same fix as the voice line, kept short (ಮಳೆಗೆ, +1 character). |
| 11 | D02 | KN | on-screen | ◀◀ ರಿವೈಂಡ್ | ರಿವೈಂಡ್ | Removed ◀◀ (U+25C0, an emoji-capable symbol that may not render in the text font). The rewind arrows are already drawn in the visual (the scene's orange idea). |
| 12 | T09-B | KN | on-screen | 👍 = ಸೈಟ್ ವಿಸಿಟ್? | ಥಂಬ್ಸ್-ಅಪ್ = ಸೈಟ್ ವಿಸಿಟ್? | Removed 👍 emoji; replaced with the word used in the voice line (ಥಂಬ್ಸ್-ಅಪ್). The thumbs-up stays in the visual. |
| 13 | T09-C | KN | on-screen | ಇನ್ಸ್‌ಪೆಕ್ಷನ್ ಮುಗೀತು ✅ | ಇನ್ಸ್‌ಪೆಕ್ಷನ್ ಮುಗೀತು | Removed ✅ emoji. If a tick is wanted, draw it in the visual layer. |
| 14 | T09-E | KN | on-screen | ನೋಡಿ. 👍 ಸಾಕಾಗಲ್ಲ. | ನೋಡಿ. ಥಂಬ್ಸ್-ಅಪ್ ಸಾಕಾಗಲ್ಲ. | Removed 👍 emoji; replaced with the word ಥಂಬ್ಸ್-ಅಪ್ so the line still makes sense. |
| 15 | T14-C | KN | on-screen | ಟಪ್ ಟಪ್ ಕಚೇರಿ 🎵 | ಟಪ್ ಟಪ್ ಕಚೇರಿ | Removed 🎵 emoji. A drawn note can go in the visual layer. |
| 16 | T15-C | KN | on-screen | "ಸಣ್ಣ ವಿಷಯ" 🙃 | "ಸಣ್ಣ ವಿಷಯ" | Removed 🙃 emoji; the quotes already carry the sarcasm. |
| 17 | A03 | HI | voice | आपके घर | तुम्हारे घर | Grammar: register mix in one line ("मत करो" is तुम, "आपके" is आप). Matched to the तुम imperatives used in every HI line. (Alternative: keep आपके and say "मत कीजिए".) |
| 18 | T02-E | HI | voice | कंक्रीट जितना गीला रहता है, उतना मज़बूत होता जाता है। | कंक्रीट जब तक गीला रहता है, मज़बूत होता जाता है। | Meaning: जितना…उतना says "the wetter, the stronger". EN (and the [VERIFY] line) say "keeps getting stronger while it stays wet" = जब तक. Also slightly shorter. |
| 19 | T02-E | HI | voice | क्योरिंग | क्यूरिंग | Spelling: "curing" is written क्यूरिंग; क्योरिंग reads "kyoring". |
| 20 | T08-E | HI | voice | गड्ढे बचाओ | गड्ढों को पानी से बचाओ | Meaning: "गड्ढे बचाओ" reads as "save the pits"; the point is protecting them from water (as in KN ಗುಂಡಿಗೆ ನೀರು ತುಂಬದಂತೆ ನೋಡಿ). |
| 21 | T12-E | HI | voice | उल्टी दिशा में चिपकी पतली परतें | एक-दूसरे पर आड़ी चिपकी पतली परतें | Meaning: "crosswise" is across each other, not "उल्टी दिशा" (opposite direction). Matches KN ಒಂದರ ಮೇಲೊಂದು ಅಡ್ಡ. |
| 22 | T15-E | HI | voice | टोटल मत मिलाओ। | टोटल की तुलना मत करो। | Meaning: "टोटल मत मिलाओ" can be heard as "don't add up the total". EN is "Don't compare totals". (The later "लाइन से लाइन मिलाओ" = match line by line is fine.) |
| 23 | T16-C | HI | voice | दराज़ से निकला मिठाई | दराज़ से निकले मिठाई | Grammar: two subjects joined by और (बिल और मिर्च) take a plural verb: निकले. |
| 24 | D02 | HI | on-screen | ◀◀ रिवाइंड | रिवाइंड | Removed ◀◀ (U+25C0, emoji-capable symbol). The rewind arrows are drawn in the visual. |
| 25 | T09-B | HI | on-screen | 👍 = साइट विज़िट? | थम्स-अप = साइट विज़िट? | Removed 👍 emoji; replaced with the voice-line word थम्स-अप. |
| 26 | T09-C | HI | on-screen | इंस्पेक्शन पूरा ✅ | इंस्पेक्शन पूरा | Removed ✅ emoji. If a tick is wanted, draw it in the visual layer. |
| 27 | T09-E | HI | on-screen | देखो। सिर्फ़ 👍 नहीं। | देखो। सिर्फ़ थम्स-अप नहीं। | Removed 👍 emoji; replaced with the word थम्स-अप. |
| 28 | T14-C | HI | on-screen | टप-टप कॉन्सर्ट 🎵 | टप-टप कॉन्सर्ट | Removed 🎵 emoji. |
| 29 | T15-C | HI | on-screen | "छोटी सी बात" 🙃 | "छोटी सी बात" | Removed 🙃 emoji; the quotes carry the sarcasm. |

Total: 16 Kannada, 13 Hindi. Of these, 12 remove emoji or symbols (6 per language): ◀◀ (D02), 👍 (T09-B, T09-E), ✅ (T09-C), 🎵 (T14-C), 🙃 (T15-C). Where the emoji carried meaning (👍), the word from the voice line was used instead (ಥಂಬ್ಸ್-ಅಪ್ / थम्स-अप). Where it was decoration, it was dropped; draw it in the visual layer if wanted. The arrows → (T01-E) and the dots · are kept: they are not emoji, but check that the chosen Kannada and Devanagari fonts have them.

No other wording was changed. Lines that read a little stiff but are correct were left alone; see "Other native-speaker checks" below.

## Flags

### 1. Voice lines that run long (nearly all of them, as estimated)

**Finding:** almost every KN and HI line is more than 25% longer than its English line in spoken time. Most are 1.5 to 2.4 times as long. This is a whole-script problem, not a few bad lines, so no lines were cut here. The owner needs to choose: trim the KN/HI lines, speed up the voice, or give KN/HI scenes longer slots.

**How this was measured (an estimate, check it with real recordings):**
- English: real durations from `build/audio_en/dur.json` for the 7 S01 scenes. For the others, syllables ÷ 4.85 syllables per second (the median of those 7 clips), plus the pauses `paced_tts.py` adds.
- Kannada and Hindi: speaking rate taken from the real trial files in `voice-trials/` (T01-B + F01 together; EN takes 5.9 s for both, the KN trials take 11.4–15.0 s, the HI trials 11.8–13.3 s, pauses included). Median rate: KN 3.77, HI 3.61 syllables per second. Each line = syllables ÷ rate + `paced_tts.py` pauses. Syllables are counted by script rule (Hindi final schwa dropped), so expect ±15%.
- The free trial voices are slow (about 3.5–4 syllables per second), so every line also comes out over its slot. A faster or professional voice will shrink the seconds. The ratio to English is the part to act on.

Estimated seconds. **Bold** = over the 25% limit. ⚠ = over the scene's slot length (the slot is what the scene is built for; SCENES.md leaves about 0.5 s of slack).

| ID | Slot (s) | EN (s) | KN (s) | KN × EN | HI (s) | HI × EN |
|---|---|---|---|---|---|---|
| A01 | 3 | 3.2 | 5.0 ⚠ | **1.57** | 6.1 ⚠ | **1.90** |
| A02 | 3 | 2.7* | 6.0 ⚠ | **2.20** | 5.4 ⚠ | **1.98** |
| A03 | 3 | 2.7* | 5.4 ⚠ | **2.00** | 5.9 ⚠ | **2.18** |
| A04 | 3 | 2.9* | 5.3 ⚠ | **1.82** | 5.2 ⚠ | **1.79** |
| D01 | 2 | 1.4 | 3.3 ⚠ | **2.40** | 2.3 ⚠ | **1.68** |
| D02 | 2 | 2.1* | 2.8 ⚠ | **1.32** | 3.1 ⚠ | **1.50** |
| D03 | 2 | 1.7* | 4.1 ⚠ | **2.37** | 2.6 ⚠ | **1.49** |
| F01 | 4 | 2.8 | 4.9 ⚠ | **1.75** | 5.7 ⚠ | **2.01** |
| F02 | 4 | 3.5* | 6.3 ⚠ | **1.80** | 5.8 ⚠ | **1.64** |
| F03 | 4 | 3.5* | 6.6 ⚠ | **1.87** | 6.1 ⚠ | **1.73** |
| G01 | 4 | 3.0 | 5.2 ⚠ | **1.75** | 5.9 ⚠ | **2.01** |
| G02 | 4 | 2.7* | 5.2 ⚠ | **1.90** | 5.4 ⚠ | **1.98** |
| T01-B | 4 | 3.1 | 7.3 ⚠ | **2.38** | 6.8 ⚠ | **2.21** |
| T01-C | 5 | 4.8 | 7.4 ⚠ | **1.56** | 7.4 ⚠ | **1.56** |
| T01-E | 8 | 7.4 | 13.0 ⚠ | **1.76** | 11.1 ⚠ | **1.50** |
| T02-B | 4 | 2.9* | 5.7 ⚠ | **1.95** | 4.5 ⚠ | **1.55** |
| T02-C | 5 | 5.2* | 10.1 ⚠ | **1.95** | 9.6 ⚠ | **1.85** |
| T02-E | 8 | 7.7* | 14.0 ⚠ | **1.84** | 15.5 ⚠ | **2.03** |
| T03-B | 4 | 4.2* | 4.9 ⚠ | 1.18 | 6.1 ⚠ | **1.47** |
| T03-C | 5 | 4.4* | 6.6 ⚠ | **1.49** | 5.5 ⚠ | 1.24 |
| T03-E | 8 | 7.3* | 11.9 ⚠ | **1.62** | 11.5 ⚠ | **1.57** |
| T04-B | 4 | 3.3* | 8.0 ⚠ | **2.41** | 7.5 ⚠ | **2.26** |
| T04-C | 5 | 4.7* | 9.1 ⚠ | **1.95** | 7.8 ⚠ | **1.67** |
| T04-E | 8 | 8.7* | 12.7 ⚠ | **1.46** | 12.9 ⚠ | **1.49** |
| T05-B | 4 | 2.9* | 6.8 ⚠ | **2.31** | 5.9 ⚠ | **2.03** |
| T05-C | 5 | 6.6* | 10.2 ⚠ | **1.55** | 10.3 ⚠ | **1.56** |
| T05-E | 8 | 8.6* | 13.7 ⚠ | **1.60** | 14.9 ⚠ | **1.74** |
| T06-B | 4 | 2.1* | 4.6 ⚠ | **2.21** | 4.5 ⚠ | **2.17** |
| T06-C | 5 | 4.3* | 5.6 ⚠ | **1.28** | 5.8 ⚠ | **1.33** |
| T06-E | 8 | 7.4* | 14.9 ⚠ | **2.01** | 14.2 ⚠ | **1.91** |
| T07-B | 4 | 3.5* | 6.2 ⚠ | **1.74** | 5.8 ⚠ | **1.65** |
| T07-C | 5 | 3.7* | 7.8 ⚠ | **2.11** | 6.8 ⚠ | **1.83** |
| T07-E | 8 | 7.3* | 14.3 ⚠ | **1.96** | 14.7 ⚠ | **2.00** |
| T08-B | 4 | 4.3* | 6.9 ⚠ | **1.58** | 7.2 ⚠ | **1.64** |
| T08-C | 5 | 5.9* | 8.1 ⚠ | **1.37** | 10.1 ⚠ | **1.71** |
| T08-E | 8 | 8.3* | 15.1 ⚠ | **1.81** | 14.4 ⚠ | **1.72** |
| T09-B | 4 | 5.4* | 6.9 ⚠ | **1.28** | 8.0 ⚠ | **1.49** |
| T09-C | 5 | 5.0* | 5.9 ⚠ | 1.18 | 7.0 ⚠ | **1.40** |
| T09-E | 8 | 7.4* | 12.0 ⚠ | **1.61** | 11.3 ⚠ | **1.52** |
| T10-B | 4 | 4.3* | 9.0 ⚠ | **2.07** | 8.3 ⚠ | **1.90** |
| T10-C | 5 | 6.0* | 8.5 ⚠ | **1.41** | 9.1 ⚠ | **1.52** |
| T10-E | 8 | 8.1* | 14.2 ⚠ | **1.77** | 15.0 ⚠ | **1.87** |
| T11-B | 4 | 4.5* | 7.7 ⚠ | **1.69** | 9.0 ⚠ | **1.98** |
| T11-C | 5 | 4.5* | 7.8 ⚠ | **1.72** | 8.7 ⚠ | **1.92** |
| T11-E | 8 | 7.4* | 15.3 ⚠ | **2.06** | 18.2 ⚠ | **2.44** |
| T12-B | 4 | 3.3* | 6.8 ⚠ | **2.03** | 6.8 ⚠ | **2.03** |
| T12-C | 5 | 5.2* | 9.0 ⚠ | **1.74** | 10.5 ⚠ | **2.03** |
| T12-E | 8 | 7.8* | 16.4 ⚠ | **2.09** | 17.9 ⚠ | **2.28** |
| T13-B | 4 | 3.7* | 6.3 ⚠ | **1.70** | 7.4 ⚠ | **1.99** |
| T13-C | 5 | 4.6* | 8.0 ⚠ | **1.74** | 6.4 ⚠ | **1.38** |
| T13-E | 8 | 9.3* | 14.7 ⚠ | **1.59** | 13.4 ⚠ | **1.44** |
| T14-B | 4 | 3.7* | 7.7 ⚠ | **2.06** | 6.6 ⚠ | **1.77** |
| T14-C | 5 | 4.1* | 7.8 ⚠ | **1.90** | 8.2 ⚠ | **2.00** |
| T14-E | 8 | 9.2* | 16.3 ⚠ | **1.78** | 16.2 ⚠ | **1.77** |
| T15-B | 4 | 3.3* | 5.3 ⚠ | **1.60** | 5.5 ⚠ | **1.65** |
| T15-C | 5 | 5.2* | 8.9 ⚠ | **1.73** | 7.9 ⚠ | **1.53** |
| T15-E | 8 | 7.7* | 12.1 ⚠ | **1.59** | 13.0 ⚠ | **1.70** |
| T16-B | 4 | 3.5* | 5.6 ⚠ | **1.58** | 6.0 ⚠ | **1.71** |
| T16-C | 5 | 5.4* | 11.0 ⚠ | **2.04** | 10.1 ⚠ | **1.87** |
| T16-E | 8 | 8.8* | 11.6 ⚠ | **1.32** | 13.7 ⚠ | **1.56** |

\* English estimated, not measured. Some English lines are over their own slot too (e.g. T05-C, T09-B, T13-E, T14-E).

Over the 25% limit: KN 58/60, HI 59/60. Over the slot length: KN 60/60, HI 60/60.

**Worst cases to fix first** (short slots where the line is about double the English):
- D01 (2 s): KN ಒಂದ್ನಿಮಿಷ ತಡೀರಿ. ಹಿಂಗ್ ಮಾಡ್ರಿ. A possible trim, if the owner agrees: ತಡೀರಿ. ಹಿಂಗ್ ಮಾಡ್ರಿ.
- D03 (2 s): KN ಯೋಚನೆ ಮಾಡಿ… ಮೂರು, ಎರಡು, ಒಂದು. The count itself is long in Kannada. Option: keep the voice to ಯೋಚನೆ ಮಾಡಿ… and let the 3 · 2 · 1 on screen do the count.
- T01-B, T04-B, T05-B, T06-B, T12-B, T14-B (4 s B slots): KN and HI are about 2× English. For example, T01-B KN could drop ದುಡ್ಡು (ಇವತ್ತೇ ಮುಂದಿನ ಕಂತು ಕೊಟ್ಟುಬಿಡೋಣ), and T04-B could drop ಚೆನ್ನಾಗೇ/तो. These are suggestions only, not applied, and need a native speaker.
- T11-E and T12-E (8 s): the longest E lines in both languages (about 15–18 s estimated).

### 2. On-screen line length

Two counts are given: Unicode code points (what a plain character count reports) and visible letters, where a Kannada/Devanagari letter cluster such as ಸ್ಲ್ಯಾ or क्ष counts as one. **No line is over 22 visible letters**, so none was cut. The lines below are over 22 code points; check them in a test render. The EN length is shown for comparison: many English lines are over 22 too. `txt()` in `index.html` shrinks text that is wider than its box, so long lines get smaller rather than cut off.

| ID | Lang | Text | Code points | Visible | EN chars |
|---|---|---|---|---|---|
| A01 | KN | ದುಬಾರಿ ತಪ್ಪು ಲೋಡ್ ಆಗ್ತಿದೆ… | 26 | 13 | 23 |
| F01 | KN | ಚೆಕ್: ಫ್ರೀ. ರಿಪೇರಿ: ಫ್ರೀ ಅಲ್ಲ. | 30 | 16 | 28 |
| T01-C | KN | ಒಳಗೆ ಏನೈತಿ? ದೇವ್ರಿಗೇ ಗೊತ್ತು | 27 | 15 | 23 |
| T01-E | KN | ಚೆಕ್ → ಹೋಲಿಸಿ → ಬರೆದಿಡಿ → ಪೇ | 28 | 18 | 26 |
| T02-E | KN | ತೇವ ಇರಲಿ. ಎಷ್ಟು ದಿನ ಕೇಳಿ. | 25 | 17 | 26 |
| T04-C | KN | ಎರೆಹುಳು: "ನೀವು ಕೇಳ್ಲೇ ಇಲ್ಲ ರೀ!" | 31 | 19 | 24 |
| T04-E | KN | ಮೊದಲು ಟೆಸ್ಟ್. ಆಮೇಲೆ ಡಿಸೈನ್. | 27 | 14 | 26 |
| T05-E | KN | ಮುಂದಿನ ಮಹಡಿ ಈಗಲೇ ಪ್ಲಾನ್ | 23 | 14 | 33 |
| T07-C | KN | "ನೀವೇ ಹೇಳಿದ್ರಿ!" "ಇಲ್ಲ, ನೀವೇ!" | 30 | 19 | 27 |
| T07-E | KN | ಯಾರು · ಯಾವುದು · ಯಾರು ಚೆಕ್ | 25 | 16 | 24 |
| T09-B | KN | ಥಂಬ್ಸ್-ಅಪ್ = ಸೈಟ್ ವಿಸಿಟ್? | 25 | 11 | 15 |
| T09-E | KN | ನೋಡಿ. ಥಂಬ್ಸ್-ಅಪ್ ಸಾಕಾಗಲ್ಲ. | 26 | 13 | 19 |
| T11-E | KN | ಅಡುಗೆ ಮಾಡೋರಿಗೆ ತಕ್ಕ ಎತ್ತರ | 25 | 15 | 34 |
| T12-E | KN | ಯಾವ ಬೋರ್ಡ್ ಎಲ್ಲಿ? ಬರೆಸಿ. | 24 | 13 | 30 |
| T13-B | KN | "ಒಳ್ಳೆ ಮನುಷ್ಯ ಅನ್ಸುತ್ತೆ" | 24 | 12 | 15 |
| T13-C | KN | ಕೆಲಸ: ಇನ್ನೂ ಲೋಡ್ ಆಗ್ತಿದೆ… | 25 | 14 | 20 |
| T14-E | KN | ಒಣಗಿದಾಗ ಚೆಕ್. ಮಳೆಗೆ ಮುಂಚೆ ರಿಪೇರಿ. | 33 | 20 | 27 |
| T15-E | KN | ಒಂದೇ ಪಟ್ಟಿ. ಸಾಲು ಸಾಲಾಗಿ. | 24 | 14 | 24 |
| A01 | HI | महंगी गलती लोड हो रही है… | 25 | 18 | 23 |
| F01 | HI | चेक: फ़्री। रिपेयर: फ़्री नहीं। | 31 | 18 | 28 |
| T01-C | HI | अंदर क्या है? भगवान जाने | 24 | 16 | 23 |
| T01-E | HI | चेक → मिलान → नोट → पेमेंट | 26 | 19 | 26 |
| T03-E | HI | लिखित में। लाइन से लाइन। | 24 | 17 | 25 |
| T04-C | HI | केंचुआ: "आपने पूछा ही नहीं।" | 28 | 19 | 24 |
| T04-E | HI | पहले टेस्ट। फिर डिज़ाइन। | 24 | 16 | 26 |
| T05-E | HI | आगे की मंज़िल, अभी प्लान | 24 | 15 | 33 |
| T07-C | HI | "आपने कहा था!" "नहीं, आपने!" | 28 | 22 | 27 |
| T09-E | HI | देखो। सिर्फ़ थम्स-अप नहीं। | 26 | 16 | 19 |
| T11-E | HI | खाना बनाने वाले के हिसाब से | 27 | 17 | 34 |
| T12-E | HI | कौन सा बोर्ड कहाँ? लिखवाओ। | 26 | 17 | 30 |
| T13-C | HI | काम: अभी लोड हो रहा है… | 23 | 17 | 20 |
| T14-E | HI | सूखे में चेक। बारिश से पहले ठीक। | 32 | 22 | 27 |
| T15-E | HI | एक लिस्ट। लाइन से लाइन। | 23 | 17 | 24 |

33 lines listed. The longest in visible letters: T07-C HI and T14-E HI (22 each). Both split naturally into two lines (two bubbles, or at the full stop).

The disclaimers (`G01_disclaimer`, `G02_disclaimer`) are full sentences meant for small print, so they are not held to 22.

### 3. [JOKE CHECK]: native speaker to confirm the joke lands

All scenes marked [JOKE CHECK] in SCENES.md, in both KN and HI: A01, A02, A03, F01, F02, F03, and every C scene (T01-C to T16-C). That is 22 scenes × 2 languages = 44 lines. Points worth a closer look:
- **A03 HI:** changed आपके → तुम्हारे (change 17). Check that तुम sounds right to the viewer here, or switch the whole line to आप (स्क्रॉल मत कीजिए। आपके घर…).
- **T01-C:** KN/HI on-screen use the "only God knows" punch, not the English "CASE CLOSED. LITERALLY." pun. The voice and screen match, so this works, but the visual (MISSING poster) belongs to the English joke.
- **T05-C:** ಭವ್ಯ ಮೆಟ್ಟಿಲು / शाही सीढ़ी: check that the irony is clear with only the ladder image.
- **T06-C:** knock-knock jokes are not a native Kannada or Hindi format. ಟೊಳ್ಳು used alone as a noun ("a hollow") may need ಟೊಳ್ಳು ಜಾಗ to be clear.
- **T09-C:** with ✅ removed, ಇನ್ಸ್‌ಪೆಕ್ಷನ್ ಮುಗೀತು / इंस्पेक्शन पूरा relies on the visual for the joke. Check that it still reads as a joke.
- **T12-C:** the shelf "sulking" (ಮುನಿಸಿಕೊಂಡು / रूठकर).
- **T14-C:** ಸಂಗೀತ ಕಚೇರಿ (a classical concert) is a nice local touch. Check that it reads as a joke and not as an odd word choice.
- **T15-C:** with 🙃 removed, the sarcasm of "ಸಣ್ಣ ವಿಷಯ" / "छोटी सी बात" depends on the quote marks and the voice.

### 4. [VERIFY]: facts for the engineer or advocate (carried over unchanged)

These apply to the KN and HI lines as much as the English. No numbers or facts were added.
- **T02-C:** engineer confirms the wording that drying out early can cause surface cracks
- **T02-E:** engineer confirms "keeps gaining strength while kept moist"
- **T04-E:** engineer confirms when a soil test is advised for a house
- **T05-E:** engineer confirms the foundation and column wording for a future floor
- **T09-E:** engineer lists which stages need a site visit
- **T10-C:** advocate confirms that a loan or sale can ask for the approved plan
- **T10-E:** engineer/advocate confirm the wording on changes and fresh approval
- **T12-E:** carpenter/engineer confirm the board descriptions
- **T13-E:** advocate reviews the advance wording, as with R06
- **T16-E:** advocate confirms the document list, as with R42
- **T02-E HI:** the change to जब तक गीला रहता है (change 18) brings the Hindi in line with the claim being verified ("keeps gaining strength while kept moist"). The old Hindi said "the wetter, the stronger", which is a different claim.
- **T12-E HI:** the change to एक-दूसरे पर आड़ी (change 21) falls under the same board-description check.
- T13-E and T16-E refer to "R06" and "R42", which are not in this folder. Copied as written.

### 5. Other native-speaker checks (not changed)

- **G02 KN voice:** ಪ್ರತಿ ವೀಡಿಯೋದಲ್ಲೂ ಒಂದು ಸೈಟ್ ಪಾಠ means "one site lesson in every video". The English is "one site lesson at a time". Close enough, but the meaning shifts slightly.
- **A01 HI:** गलती has no nukta, but ग़लत in T07-C and T12-C does. Both spellings are accepted. Pick one for consistency.
- **T03-E and T15-E HI on-screen:** "लाइन से लाइन" is a common calque for "line by line". लाइन-दर-लाइन is the more standard form.
- **A04 KN:** ಹೌದಾ, ಇಲ್ಲಾ? works in speech. ಹೌದಾ, ಇಲ್ವಾ? is the more usual question form.
- **T02-C KN:** ಸಣ್ಣ ಸಣ್ಣ ಬಿರುಕು ಕಾಣಿಸ್ಕೊಳ್ತಿವೆ uses a singular noun with a plural verb, which is normal in speech. ಬಿರುಕು ಬಿಡ್ತಿದೆ is the more idiomatic phrase.
- **T11-E HI:** बनने से पहले has no subject. प्लेटफ़ॉर्म बनने से पहले is clearer but makes a long line longer.
- **Style guide check:** every KN fix line (E) is in neutral spoken Kannada. The Hubballi-Dharwad touches (ಐತಿ, ಹಿಂಗ್, ಮಾಡ್ರಿ, ಕಳಿಸ್ಯಾನ, ರೀ) appear only in character and owner lines (A, B, C, D, F). The G lines and disclaimers are polite standard Kannada. No changes were needed for style.
