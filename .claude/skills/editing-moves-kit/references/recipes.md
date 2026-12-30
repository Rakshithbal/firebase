# Recipes

Times are from the test films. "Change" says what to edit first.

## P1 One continuous shot
**Idea:** the camera rides ahead of the subject and never cuts. Words stand in the world, so you pass them.
**Steps:** steady backward camera, subject held in the middle third. Each word starts beside the lens and falls back past the subject, one about every 0.75 s, left and right in turn. Fog lets old words fade.
**Sound:** wind bed, one soft breath of air per word.
**Change:** `SAY` (word, x, height, time). **Avoid:** words across the face, any cut, more than 7 words.

## T2 Whip-blur cut
**Idea:** a fast turn of the camera hides the change from speaker to screen.
**Steps:** settle on the speaker, whip sideways for about 0.6 s with 28 blended samples per frame, land a little past the target and settle back. Then point at one detail.
**Sound:** whoosh through the turn, hit on landing.
**Change:** the headline, the screen drawing `mkS`, the pointer target. **Avoid:** whipping in the opposite direction to the landing, a slow whip, more than one per 5 s.

## G20 Connection board
**Idea:** close on one picture at a time, a line leads to the next, then zoom out and the whole story shows.
**Steps:** picture pops, name appears, line grows sideways then down, camera follows. At the end pull back in one move, lines turn red, closing line on top.
**Sound:** pop per picture, pencil per line, whoosh and hit on the pull-back.
**Change:** `N` (x, y, name, drawing). **Avoid:** over 6 pictures, lines through names.

## G21 Black and white, one accent colour
**Idea:** grey cut-outs with a thin red edge and rough big letters. Only one word is in colour.
**Steps:** typed date, hard cut to the hero with two stacked words, torn paper label, then a second scene with the line that explains it.
**Sound:** typing, hit per word, paper for the label, rumble for the launch.
**Change:** `rough(...)` words, date, labels, cut-out drawings. **Avoid:** two accent colours in one word group, clean smooth letters, wrong dates.

## G25 Rude comment as the hook
**Idea:** open on a comment that doubts you, answer with two words, then show proof.
**Steps:** comment alone in the middle, short reply sticker, comment moves up, before and after pictures slide in, checklist ticks.
**Sound:** pop for the comment, whoosh for the pictures, tick per line.
**Change:** comment text, reply, `assets/g25` pictures (a = after, s = before), checklist. **Avoid:** real people's comments, insults back, proof that does not answer the comment.

## G27 Landmarks rise with titles
**Idea:** open land, the building grows out of it, its name appears, the camera turns to the next one.
**Steps:** parts rise from the ground up over about 1.5 s with dust, title after the top part lands, fast turn to the next place, repeat.
**Sound:** rumble while rising, hit when it lands, whoosh for the turn.
**Change:** the building functions and titles. **Avoid:** titles over busy detail, wrong shapes for a real monument (check photos first), more than 3 places in 10 s.

**Long form with the better engine (code W7, 40 s).** Prefer this engine for any new place.
- Look at real photos and check the main sizes first; build in metres.
- Each place is one entry in `WON` (`js/wonders.js`): name, country, length, `build()` for land + parts, `cam(t,d)` for the camera. Parts added with `Parts.add(..., {d: delay})` rise by themselves; people on a rising platform need `people(S, list, [delay, depth])`.
- `world({...})` sets sky, sun, haze and brightness. Put the sun in front of the building, or the front goes flat and dark.
- Keep the whole landmark in frame: portrait is narrow, so stand far back. Title sits in the lower third, on plain ground.
- Places change through a cloud in under half a second. The first frame must already show the title.
- Render in parts at the same time: `node render.mjs W7 --part 0,11.8`, join with ffmpeg concat, then `sound.py`, `check.py`. The raw file is very large, so make a 16 Mbit copy and a phone copy under 30 MB.

## X13 Text curved round the speaker
**Idea:** the first half of the line curves over the head in grey, the second half curves under it, big and red.
**Steps:** letters arrive one by one along the curve, swap the person for an object on the middle line, then come closer for the last word.
**Change:** the `arc(...)` lines. **Avoid:** over 3 words on a curve, red on both curves, covering the mouth.

## X14 One big word, one small line
**Idea:** the small line carries the sentence, the big word above it carries the point.
**Steps:** small words appear as they are said, the big word lands last, everything clears before the next pair. The camera slowly moves in.
**Change:** `L` (small line, big word, start time). **Avoid:** two big lines, big words that are not the point, placing it over the face.

## X17 Each font in its own poster
**Idea:** the word, its letters and its background all say the same mood.
**Steps:** hard cut every 1.55 s to a complete new poster with one small movement each (letters pop, pen writes, stamp lands).
**Change:** the five poster functions in `P`. **Avoid:** the same layout twice, a fade between posters, small text that repeats the big word.

## X18 Captions placed round the body
**Idea:** words live in the room: behind the head, beside a raised hand, on the chest.
**Steps:** back layer (word), person, front layer (word). A word follows the hand. End inside the safe area.
**Change:** words and times in `X18.draw`. **Avoid:** the back word fully hidden, words under app buttons, three places at once.

## X19 A sentence told through app screens
**Idea:** each part of one sentence is shown by the screen that would hold it: typing, map, alarm, chat, camera.
**Steps:** five screens, one shape carries over from each to the next, the whole sentence keeps growing in small type below.
**Change:** the sentence and the five screens. **Avoid:** real app logos, unreadable small screens, screens that do not say their part of the sentence.
