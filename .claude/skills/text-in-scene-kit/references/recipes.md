# Recipes

Times in seconds, from the test films.

## X6 Counter inside the scene
**What the reference does:** close on the action, a fast pull-back shows a board hanging in the place, the last digits roll in a blur, then the board changes to a message.
**Ours:** cups on a belt pass a gate; each one adds exactly 1 (974 to 1,000).
- 0 to 1.35 close on the cups. 1.35 to 2.3 pull back to the board. 2.3 to 7.3 slow drift while the number climbs. 7.4 goal: lamps brighten. 7.75 header box turns over to the payoff.
- `passed(t)` is the one clock: belt, wheels, gate lamps and sound all read it. Slow start, faster and faster, soft stop.
- Digits are real wheels with a carry like an old mileage meter, so 0,999 to 1,000 turns every wheel at once. Choose a goal that gives this.
**New subject:** replace the cup block (one empty per object, moved by `passed`) and the room. Keep the gate and board.
**Avoid:** a number that climbs with no visible cause; a board bigger than the frame after the pull-back; a goal above 9,999 without adding a wheel.

## X9 Comment box typing the keyword
**What the reference does:** dark background, one glowing hero, headline with the keyword in the accent colour, box slides in from the right, letters typed one by one, button press with a ring, hero flares.
- 0.1 hook line, 2.35 headline swaps, 2.85 box slides in, 3.95 to 4.58 typing (about 0.15 per letter, a little uneven), 5.35 send: button dips, two rings, flower opens in 1.5, pollen bursts. Hold 3 s so people can read and act.
- The word appears twice, in the headline and in the box, in the same capitals.
- Longer word: add a time per letter to `KEYS` here and to the typing list in `sound.py`.
**New hero:** anything that can wait and then open, light up or take off. Render on pure black; `overlay.py` adds the background.
**Avoid:** more than one word; box over the hero's best part; sending before the word can be read.

## X12 Words built into the place
**What the reference does:** every word gets a different real form, lit words throw their colour on nearby walls, things pass in front, one camera sweeps from word to word with a blur.
**Ours, one street, no cut:** MEET ME (wall paint, 0.05 and 0.6), TONIGHT (bulb sign swings in 1.45, lights 1.85, wall turns red), whip, under / the (bunting 3.75), LIGHTS (roof letters drop 4.35, bulbs 5.2), sweep down, DON'T BE LATE (road paint 6.95, 7.5), pull back so the whole line is seen at once.
- Paint is mixed into the brick or road colour with worn spots, so it takes the bumps and wet patches. `paint()` does this for any surface.
- Small linking words go on small things (flags), key words on big things.
- The wide end view decides the layout. Check there that no word covers another; the sign once hid "under".
**Avoid:** floating text; the same form twice; windows brighter than the words; two words starting at once.

## X15 Key phrase on a carved plate
**What the reference does:** top left, small white serif capitals, below them a copper plate exactly as wide as its words, dark cut letters with a bright lower edge, thin rim, a soft gleam crossing once in under a second, then a quick fade before the next shot.
- Small line slides up at 0, plate lands at +0.14 with a tiny overshoot, gleam from +0.62 to +1.24, fade over the last 0.22.
- `plate(text, metal)` cuts letters into a height map and lights it, so any words work. Metals: copper, brass, slate, marble, wood. Keep one metal for the whole film. Only copper has been tested in a film.
- Small line = the set-up, plate = the point, 1 to 4 words. About 3 s each.
**New shots:** any clip or render. In `CFG` and `src()` point to your frames. Keep the top left calm; the plate covered a flower until the shot was moved.
**Avoid:** full sentences on the plate; a gleam that repeats; unproven numbers.
