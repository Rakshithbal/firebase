# P9: labelled advert break with a timer

**In one line:** stop a story at its question, say honestly that a break has started, count the real seconds, show one short bright advert, then go back to the same spot and answer the question.

## What the reference reel does (measured, reel 47, 0:36 to 1:04)

| Moment | What happens | Measured |
|---|---|---|
| Build | One dark, quiet, underground scene. The machine stops | brightness about 80 to 86 of 255 |
| The question | "The reason?" is asked and *not* answered | 41.4 s |
| Going dark | The picture fades almost to black while the question stays | brightness 85 down to 25 in about 1.5 s; sound falls about 4 dB |
| Break starts | Hard cut to a different world: other place, other colours | 43.0 s, brightness jumps to 88 |
| Label | Appears about 1 s after the cut, near the middle, then slides to the top and stays there | reads 15, small, two parts: what it is / when the story is back |
| Advert | Three looks: person, shop, product on plain bright yellow | brightest shot 190, colour strength 11 up to 95 |
| Hand-back | "Where were we?", push in on the product, sound nearly off | about -37 dB just before the cut |
| Return | Cut to the same machine, closer. The answer reuses the advert's idea (both "took a bite") | 58.7 s, back to the dark colours |
| Later | The advert gets one short mention at the very end | 88 s |

Break length: 15.7 s in a 108 s reel, about 15%.

## The rules, for any subject

1. **Stop on a real question.** The viewer must be able to say what they are waiting for in one sentence. Stop before the answer, never after a hint that gives it away.
2. **Say it is a break.** Label on screen for the whole advert: what it is, and seconds left. It must be true. Never use it to hide an advert.
3. **The number is real time.** Count = seconds left, rounded up. 6 stays for one full second, 1 stays for one full second, 0 lands on the first frame of the story.
4. **Change everything at the cut:** light, colour, place, music, speed. Dark to bright is the easiest to read. The label is the only thing that says both parts belong together.
5. **Keep the advert short:** 5 to 8 s in a 20 to 30 s video, at most about 15% in a longer one. Two or three shots, one name, nothing invented.
6. **Come back to the same place.** Same frame, or the same subject a little closer. Hold for a quarter of a second, then move.
7. **Pay it off quickly:** answer within 1 to 2 s of returning. If you can, let the advert and the answer share an idea.
8. **Sound does half the work:** music stops dead at the question, near silence, a bright and drier advert, silence again, then the story's own sound.

## What to change each time, so it is yours

Story, words, label wording and design, colours, advert, music. Do not reuse the reference's character, burger, label look, lines or music.

## Stories that suit it (Buy n Build)

- A crack over a window: is it only plaster, or the lintel? (stop as the plaster comes off)
- Two slabs look the same from below. One was cured. (stop as water is poured on top)
- A tap drips behind a finished wall. Where is the joint? (stop as the tile lifts)

These are ideas. Check each building fact before using it.

## Two ways to make one

- **From clips you already have** (phone video, drone, any edit): `python scripts/make_break.py my_break.json`. It does the stop, the darkening, the label, the countdown, the sound cuts and the loudness.
- **Fully in 3D code:** use `example-damp-wall/` in this skill as the working example. `timing.json` holds all times (`freeze`, `break0`, `break1`, captions), `js/film.js` holds the cameras, label and captions, `js/story.js` the wall.

## Mistakes to avoid

- A countdown that skips a number, or ends before the story is back.
- Stopping on a nice view instead of a question.
- The label sitting under the phone's own buttons: keep it between 270 and 420 px from the top on a 1920 px tall video.
- A break that is darker or quieter than the story; it then feels like a mistake.
