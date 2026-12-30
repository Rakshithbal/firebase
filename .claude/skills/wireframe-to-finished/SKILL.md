---
name: wireframe-to-finished
description: Wireframe becomes the finished shot (editing move T15) for any subject - a room, building, product or object is first seen as a clean 3D line model, and on one big sound hit the same framing becomes the finished, lit, realistic shot while the camera keeps moving. Coded in three.js with traced bounced light, rendered frame by frame, with sound. Use when the user asks for T15, wireframe to finished, line model to real, 3D model reveal, design to reality, drawing becomes the building, or a before-and-after from model to final.
---

# Wireframe becomes the finished shot

**In one line:** first the idea in lines, one big hit, then the real thing in exactly the same place, and the camera never stops.

## Files

```
references/analysis.md   what makes the move work, with measured numbers. Read before planning
kit/js/film.js           engine: one camera path, line view, finished view, the change, film grade. No subject inside
kit/js/bake.js           traces bounced light from sky, sun and lamps to every point (run by bake.mjs)
kit/js/geo.js            shapes: box, soft (upholstery), lathe (turned), tube, grid (any surface), leaf, pane (glass). Each makes surface + light copy + lines together
kit/js/glsl.js           sky, sun, noise shared by picture and light
kit/make_audio.py        sound made from timing.json: moving "hit" moves everything
example-home/            double-height living room, evening (12 s). Structure, stair, stone, rug, swing, palms, garden
example-coffee/          brass filter coffee set on a table, morning (8 s). The small, simple starting point
scripts/                 new_wireframe.py, serve.py, render.mjs, gate.sh, align.py, check.py, sheet.py, encode.sh
```

## Workflow

1. **Choose the hero framing first**, the picture at the hit. Then plan backwards: where does the camera come from, and what does it pass close to just before?
2. `python scripts/new_wireframe.py <folder> --kit <folder with three/ and node_modules/playwright-core> --from coffee|home --port <free port>`, then run `python serve.py` in the background.
3. **Write `js/scene.js` only.** `SCENE` holds sun, room box, camera keys, reveal height and the point the finished picture spreads from. `build()` returns shapes and lamps. Make the hero 1 to 6 units big (rooms: 1 unit = 1 m; objects: 1 unit = 10 cm). Line class `cls`: 0 structure (amber), 1 building, 2 objects, 3 floor grid, `null` no line.
4. Set `dur`, `hit` and `ambience` ("garden" or "room") in `timing.json`. Put a camera key exactly at the hit.
5. **Light:** `node bake.mjs 64` for tests, `512` for the final. Run again after any change to scene.js; camera changes do not need it.
6. **Stills:** `node render.mjs --stills 1,3,<hit>,<hit + .1>,6 --sub 12 --out out/st`, then `python sheet.py "out/st/*.png" out/st.jpg 6`. Show them early. Look at full-size crops. In the last still before the hit, tick off every object: is it there in lines?
7. **Prove it lines up:** render the same times with `--view wire` and `--view final`, then `python align.py`. The shift must be 0, 0 (polished metal can fool it by 1 or 2 px; then judge the overlay at full size).
8. **Sound:** `python make_audio.py` writes `sound.wav` and prints loudness.
9. **Final:** `bash gate.sh node render.mjs --from 0 --to <frames> --out out/frames`, `python check.py`, `bash encode.sh out/frames sound.wav Name_v1`. About 0.5 to 1 s a frame on an RTX 3050 Ti. `gate.sh` waits while two other renders are running.

## Rules

- Every visible shape goes through `geo.js`, so the lines and the finished surface come from the same numbers. Never model the two views separately.
- One hit only. Nothing before it may be louder. The camera must be moving at the hit.
- No imitation of a real 3D program's window or logo. No words, voice or numbers unless the user asks.
- Buildings: columns, beams, slabs with thickness, lintels bearing on both sides of every opening. In the line view they are the amber part, so mistakes show.
- Do not copy a named creator's subject, shots or music. Do not download or install without the user's agreement.
- Say plainly if nobody has listened to the sound.
