---
name: editing-moves-kit
description: Eleven ready-made editing moves for vertical reels, coded in canvas and three.js, for any subject - P1 one continuous shot with words standing in the scene, T2 whip-blur cut, G20 connection board that zooms out, G21 black-and-white cut-outs with one accent colour, G25 rude comment as the hook, G27 landmarks rising out of the land with titles, X13 text curved round the speaker, X14 one big word with one small line, X17 each font in its own poster, X18 captions placed round the body, X19 a sentence told through app screens. Use when the user names one of these codes, asks for word placement around a person, a comment-reply hook, a story board with lines, a whip cut, rising monuments, or wants to know which editing move fits an idea.
---

# Editing moves kit

Eleven moves, each a small coded scene of 5 to 9 seconds with its own sound. Swap the words and the subject, keep the timing.

**Subject:** ask for it, or use a neutral one close to the move. Do not assume Buy n Build.

## Pick a move

| Code | Use it when | Length | Where |
|---|---|---|---|
| P1 | one calm thought, a journey | 7 s | `js/deep_moves.js` |
| G27 | places, history, travel | 9 s | `js/deep_moves.js` |
| W7 (G27, long form) | seven world wonders in one reel, better land, sky and stone | 40 s | `js/wonders.js`, `js/w7_engine.js` |
| G20 | how things are linked | 8.2 s | `js/graphic_moves.js` |
| G21 | a date, an event, a story from the past | 7.2 s | `js/graphic_moves.js` |
| G25 | answering doubt with proof | 6.5 s | `js/graphic_moves.js` |
| X13 | a short punchy line with a speaker | 7 s | `js/text_moves.js` |
| X14 | captions for a talking video | 7 s | `js/text_moves.js` |
| X17 | lists where each item has a mood | 7.75 s | `js/text_moves.js` |
| X18 | captions that use the space round a person | 8 s | `js/text_moves.js` |
| X19 | an invitation or message | 8.6 s | `js/text_moves.js` |
| T2 | going from the speaker to what they talk about | 5 s | `js/text_moves.js` |

`references/recipes.md` has the steps, timing and mistakes for each one. Read the one you need.

## Make one

1. Copy `kit/` to a work folder. In `kit.json` set `kit` to a folder that has `three/` (three.js r170) and `node_modules/playwright-core`, set the Chrome path and a free port.
2. Change the words and subject inside the move. A move is `{dur, draw(ctx,t), sfx:[[time,name,loudness]], pad:[notes in Hz]}`.
3. `python serve.py` in the background, then `node render.mjs X14 --stills 1,3,5` and look at the stills. Show them to the user before the full render.
4. `node render.mjs X14`, `python sound.py X14`, `python check.py X14`. The finished file is `out/X14.mp4` (1080x1920, 30 fps, about -14.5 LUFS).
5. Read the jump times that `check.py` prints. Planned cuts and hits are fine, anything else is a fault. Stop the server at the end.

Sound names: whoosh, hit, tick, pop, click, type, riser, paper, pencil, rumble, ding, shutter, air, wind. If you move a hit in the picture, move it in `sfx` too.

## Use a real person

X13, X14, X18 and T2 use a simple drawn presenter as a stand-in. For a real one:
`python cutout.py clip.mp4 0 8`, then set `REAL.on=true` and `REAL.n` to the printed number in `js/speaker.js`. Film upright with space above the head and an even background. Use only clips of people who agreed. The cut-out model must already be on the computer; ask before downloading it. It has only been tried on the drawn presenter (small gaps appeared by a dark sleeve over a dark shirt), so look at the cut-out first. In X18 the hand box follows the drawn hand only, so set its path by hand for a real clip.

## Rules

- Words inside x 65 to 1015 and y 220 to 1500, so app buttons do not cover them. Large words used as a backdrop may go wider.
- No technique names on screen.
- G25 comments are invented: use a plain handle such as `example_viewer`, never a real person's comment without permission.
- One accent colour per piece. No more than 3 flashes a second.
