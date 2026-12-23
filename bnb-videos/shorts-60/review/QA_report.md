# QA report: BNB Shorts, English (shorts-60)

Branch `shorts-60-scenes`. Checked: all 60 scene clips in `scenes/en/` and all 50 Shorts in `shorts/en/`. All 50 Shorts had their `_caption.txt`, so none were still being built.

## Summary

- **Scene clips:** all 60 are 1080x1920, 30 fps, with AAC 48 kHz audio. I looked at frames at 30%, 60% and 90% of each clip, plus the first and last frame. The BNB mark is top-right in every frame. There are no human faces: hands, slippers and the T11 stick figures have blank round heads only. I found no prices, sizes or numbers, and the quote totals are blurred. Captions are word-synced and readable in every frame I checked. Nothing covers a caption: where a drawing reaches the lower band, it sits under the caption box.
- **Shorts:** every Short ends on the right end card (G01 or G02, checked automatically). Every file decodes cleanly. Loudness is -14.0 to -14.1 LUFS on all 50. True peak is -1.7 to -2.0 dBTP on 49 Shorts; **S20 is -1.3 dBTP**, over the -1.5 limit. Lengths run **33.3–38.5 s**, longer than the 30 s plan.
- **Quiz overlays:** the "YES / NO ?" badge and the "ANSWER" tag never cover a headline or a caption. The YES / NO badge does sit on top of characters and hands, and right up against the caption.
- **Issues found:** 3 to fix before posting, 23 nice to fix.

## Issues

| Item | Time | Problem | Severity | Suggested fix |
|---|---|---|---|---|
| T15-E (S15, S31, S47) | 0.0–3.5 s | The screen is empty: only the blueprint background and the caption for the first 3.5 s of the fix scene. | Fix before posting | Start the drawing → quotes animation at about 0.3 s, or bring in the headline at the start. |
| T12-E (S12, S28, S44) | whole scene | There is no orange anywhere. SCENES.md says the quote line is the orange idea, but the quote card's lines are grey/blue. | Fix before posting | Make one quote line (or the quote card) #EF4B06. |
| S20 | — | True peak -1.3 dBTP, over the -1.5 dBTP limit. Every other Short is -1.7 or lower. | Fix before posting | Remaster S20 with ~0.5 dB more limiter headroom, or a true-peak limiter after the AAC encode. |
| All 50 Shorts | — | 33.3–38.5 s long, against a 30 s plan. The CL and QZ Shorts also keep the full 5 s end card; the plan says to trim it to 4 s. | Nice to fix | Trim G01/G02 to 4 s in CL/QZ. Tighten the scene tails (the C and E scenes run 0.5–2.9 s over target). |
| CL/CO/QZ Shorts (all but S26) | at each D01/D02/D03 join | 0.5–0.7 s of silence around the stingers: the music stops and no voice is playing. | Nice to fix | Keep the music bed going until the next voice starts, or shorten the stinger tail. |
| QZ Shorts (16) | B scene | The YES / NO ? badge (y 1430–1526) sits on Brick, hands or props in T01, T04, T06, T08, T09, T10, T11, T12, T14 and T15-B. It is also flush with the top of the caption. | Nice to fix | Move the badge just under the headline (about y 330), or leave a 30 px gap above the caption. |
| QZ Shorts on cream scenes (S02, S11, S14, S38) | C scene | The white "ANSWER" tag nearly disappears on the cream notebook background. | Nice to fix | Use a dark or outlined tag on the light backgrounds. |
| Shorts with T02/T06/T11/T14 | every join | Shared scenes are navy and these topic scenes are cream, so the screen flips dark ↔ light every 2–4 s. The blueprint and corkboard topics jump less. | Nice to fix | Owner's call: accept it as a topic colour code, or soften the cuts with a short dip. |
| D01 (34 Shorts), D02 (16 Shorts) | last frame | They end on full content (headline, character, caption), not on the plain background the build rules ask for. The next scene then pops in with a hard cut. D02 also starts on VHS lines. | Nice to fix | Add a 4–6 frame fade-out to the background, as the other scenes have. |
| F02, F03, T04-E, T05-C, T05-E, T08-B, T13-C, T15-E | headline on screen | The headline runs nearly edge to edge (15–50 px margin). On the blueprint scenes it touches the frame border. | Nice to fix | Cap the headline width at about 900 px, or drop the font size a step. |
| T10-B, T10-E, T12-B, T12-E, T16-B, T16-C, T16-E | headline on screen | The red pins on the pinned headline cards cover the first or last letter. In T12-E a pin also sits on the word "QUOTE". | Nice to fix | Widen the cards, or move the pins into the corners away from the text. |
| T13-E | 8.5 s–end | The printed receipt (the orange idea) grows down behind the caption box, so its bottom is hidden. | Nice to fix | Shorten the receipt or move it up about 80 px. |
| T01-B, T04-B | whole scene | The owner's arms reach into the caption band and pass behind the caption box. | Nice to fix | Raise the hands/envelope group about 100 px. |
| T15-B | 1.5 s–end | The "=" in "LOWER = BETTER?" is dark blue on blue and nearly invisible, so the headline reads "LOWER BETTER?". | Nice to fix | Draw the "=" in the headline colour. |
| T13-C | 1.0–5.2 s | The winged envelope (the orange idea) flies off in the first second. The rest is a sparse frame (bag, tumbleweed, line) with no orange. | Nice to fix | Keep the envelope flying across slowly, or keep it visible top-right. |
| T05-C, T07-C, T12-C, T16-B | when shown | Possible second orange: the circus tent's red/orange stripes (T05-C), orange-red debris from the truck (T07-C), an orange-red clothes block on the shelf (T12-C), a red spice packet (T16-B). | Nice to fix | Shift these to a clearly red or neutral tone. |
| D03 | 0–0.8 s | "THINK…" is wider than the countdown ring and runs over the orange ring stroke. | Nice to fix | Smaller text, or put "THINK…" outside the ring. |
| T03-B | whole scene | The "handshake" reads as two crossed fists, palms down. | Nice to fix | Redraw as two hands clasped from opposite sides. |
| T07-B | whole scene | The hand isn't on the cart handle: the arm points backwards across the basket. | Nice to fix | Put the hand on the handle (left side, top). |
| T05-B | 1.5–3 s | The eraser moves on its own; the hand floats at the right edge, apart from it. | Nice to fix | Attach the eraser to the hand. |
| T04-C | 3.5 s–end | The worm's "YOU NEVER ASKED." sign overlaps the house outline. | Nice to fix | Bring the worm up at the left of the house, or lower the sign. |
| T14-C | whole scene | The clouds are spiky and look like grass tufts. | Nice to fix | Use rounded cloud shapes. |
| A02 | whole scene | The cinema screen is a blank light-blue box, so the frame looks empty. Brick never covers its eyes; they only close. | Nice to fix | Add a hint of a film on the screen (e.g. a house outline); add the eyes-covered pose. |
| G01, G02 | whole card | The end-card voice line ("Save this…", "Follow BNB…") has no caption. Every other scene is captioned. | Nice to fix | Add the word caption above the disclaimer. |
| T16-E | 5 s–end | The file tab labels (APPROVED PLAN, KHATA…) are about 27 px high, hard to read on a phone. | Nice to fix | Larger labels, or fewer words per tab. |
| All 50 Shorts | last 0.13 s | The audio runs 0.13 s past the last video frame. There is also a 1-frame hold after D01/D02, because their audio is 1 frame longer than their video. Not visible. | Nice to fix | Trim D01/D02 audio to the video length, or use `-shortest` on the concat. |

**Checked with no problems:** no faces anywhere; no invented prices, sizes or numbers; the BNB mark is top-right in every scene; G01/G02 show a clean BNB logo; headlines appear with or just after their spoken words, with nothing appearing long before its line; no decode errors at any join in S01–S03, checked frame by frame; quiz overlays never cover a headline or caption.
