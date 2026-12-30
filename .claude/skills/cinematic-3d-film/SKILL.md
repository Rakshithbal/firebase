---
name: cinematic-3d-film
description: Make a cinematic 3D environment film with code (Three.js rendered frame by frame) - stylized realism with FPV fly-throughs, tracking, crane, close-up and pull-back shots, real lens blur and motion blur, golden hour turning to lamp-lit night, warm film grade, drone-to-close-up pacing and an original sound track. Made first as the 45-second Banaras ghat film. Use when the user asks for "the Banaras ghat style", "ghat film style", "cinematic 3D film", "cinematic CGI environment", "FPV fly-through in 3D", an archviz-style film of a temple, house, street, resort or monument, or a premium realistic look for a 3D reel. For flat motion graphics, cartoons or edited real footage, use another skill.
---

# Cinematic 3D environment film

Style name: **cinematic 3D environment film** (stylized realism, close to archviz). Everything is modelled in code; there is no real footage and no AI-generated video.

**The feel in one line:** a camera crew visited a place at golden hour, stayed until the lamps were lit, and cut the best eleven shots together.

## Folder

```
SKILL.md                 this workflow
references/look.md       THE LOOK: camera, lens, light, colour, detail rules and numbers. Read before writing any shot
references/lessons.md    mistakes already made and their fixes. Read before the first render
example-ghat/            the full Banaras ghat film (11 shots, 45 s) as working source
scripts/new_film.py      start a new film folder from the example
scripts/serve.py render.mjs sheet.py check.py encode.sh   local server, renderer, contact sheet, frame checks, final files
```

In `example-ghat/js/`, `film.js` (cameras, exposure blending, grade) and `world.js` (sky, sun, fog, contact shade) are the reusable engine. `ghat.js`, `extras.js`, `people.js` and `city.js` are the place itself: replace them for a new subject, and reuse pieces such as stone, water, flames, brass and draped people.

## Workflow

1. **Agree the place and the shots.** Write a shot list in `timing.json`: 9 to 12 shots of 3 to 6 s for 45 s, every shot in a *different* part of the place. Mix the camera moves (see `look.md`). Default to no words on screen and no voice; ask only if the user wants them.
2. **Start a folder:** `python scripts/new_film.py <folder> --kit <folder with three/ and node_modules/playwright-core>`, then run `python serve.py` in the background.
3. **Build the place** in real units (the example uses feet). Get wide shots right first, then add detail only where a camera goes close.
4. **Write the camera curves** in `Q` in `film.js`, then look at stills: `node render.mjs --stills 0.6,2.2,7 --sub 8 --out out/st` and `python sheet.py "out/st/*.png" out/st.jpg 6`. Show the user a contact sheet early.
5. **Zoom into full-size crops** of every close shot: faces, hands, flames, cloth, joins. A small contact sheet hides most faults.
6. **Sound follows the fixed timing**, one place-sound per shot, one big moment (the bell in the example). See `look.md`.
7. **Final render** in two halves at once: `node render.mjs --from 0 --to 675 --out out/frames` and `--from 675 --to 1350`. Expect about 25 to 30 minutes for 45 s on an RTX 3050 Ti. Never run more than two renders at once on a 4 GB card.
8. **Check and pack:** `python check.py`, then `bash encode.sh out/frames sound.wav Name_v1`. Send the phone copy and say plainly what was not watched or heard.

To change one shot later, render only its frames into a new folder, hard-link the unchanged frames beside them, and encode again. Keep the previous version.

## Rules

- Get building work right: lintels over openings, beams, columns, slabs with thickness.
- Treat real places and rituals with respect; do not copy a named creator's shots, characters, words or music.
- Use a fixed seed for all randomness, so a frame rendered twice is identical.
- Do not download or install anything without the user's agreement.
