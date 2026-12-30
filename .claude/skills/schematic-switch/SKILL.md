---
name: schematic-switch
description: Schematic mode switch (editing move T7) for any subject - a realistic 3D shot turns into a dark blue technical view of the same thing, in exactly the same position, glowing arrows show what is hidden or how it works (load, water, heat, air, wiring), then it turns back to the real view. Coded in three.js, rendered frame by frame, with sound. Use when the user asks for T7, schematic switch, blueprint reveal, x-ray view, technical view, "show what's inside the wall", load path arrows, or how a building part works.
---

# Schematic mode switch

**In one line:** the real thing, one second later its blueprint in the same place, arrows explain one idea, then the real thing again.

## Files

```
references/analysis.md   what makes the move work, with measured numbers. Read before planning
kit/js/switch.js         engine: one camera, two scenes, three ways to switch, film grade. No subject inside
kit/js/parts.js          building blocks: brick, mortar, concrete, blue view materials, steel, glowing edges, earth line, flow arrows
kit/js/world.js          sky, sun, street and ground for outdoor scenes
kit/make_audio.py        sound made from the times in timing.json
example-lintel/          window lintel, weight travelling to the footing (12 s, brick-by-brick wave)
example-pipes/           bathroom wall, hot, cold and waste pipes (9 s, scan line)
scripts/                 new_switch.py, render.mjs, run_render.mjs, register.mjs + register.py, check.py, sheet.py, encode.sh, serve.py
```

## Workflow

1. **One idea only.** Say it in one sentence ("the lintel sends the weight to both sides"). List 3 to 6 steps in the order the eye should follow. Each step is a `beats` time in `timing.json`.
2. `python scripts/new_switch.py <folder> --kit <folder with three/ and node_modules/playwright-core> --from lintel|pipes --port <free port>`, then run `python serve.py` in the background.
3. **Write `js/scene.js`:** `buildReal()` returns `{root, set(t)}`; `buildPlan(beats)` returns `{scene, set(t)}`. Build every shape that shows in both views with the **same function and the same numbers**, giving it different materials (see `fixtures()` in example-pipes, `wallCourses()` in example-lintel).
4. **Write `js/film.js`:** camera path, light, and `reveal`:
   - `wave`: opens from the important part and closes back into it. Best for load and structure.
   - `sweep`: a scan line in any direction. Best for things hidden behind a surface.
   - `dissolve`: the part lights up first, then the background drains to blue. Quiet; closest to the reference. Tested as stills only, not as a full film.
   - `cells: gridCells(w, h, [x0,x1,y0,y1], delay, bond)` flips brick by brick or tile by tile.
5. **Stills first:** `node render.mjs --stills 0.5,2.6,5,8 --sub 8 --out out/st`. Show the real view, mid-switch and blue view.
6. **Prove nothing moves:** `node register.mjs && python register.py`, then look at `out/register.jpg`. Lines must cross the tiles without a step.
7. **Sound:** list the steps under `sound` in `timing.json` (tap, hit, glide, water), then `python make_audio.py`.
8. **Final:** `node run_render.mjs 0 <frames> out/frames`, `python check.py`, `bash encode.sh out/frames reel.wav Name_v1`. About 0.6 s a frame on an RTX 3050 Ti. It waits while two other renders are running.

## Rules

- The camera never cuts at a switch. It slows down there and travels between them.
- One colour, one meaning. `COL` has load/cyan, cold/blue, hot/orange, air/green, waste/grey.
- No words on screen, voice or numbers unless the user asks. Never invent a number.
- Get the engineering right: lintel bearing on both sides, main steel at the bottom of a lintel, no load arrows under an opening, hot on the left and cold on the right, waste always falling. Say that positions are typical, not a drawing to build from.
- Do not copy a named creator's subject, words, shots or music. Do not download or install without the user's agreement.
- Say plainly that measurements do not replace listening, if nobody has heard the sound.
