---
name: landmarks-rise-3d
description: "Full working source for the realistic 40 s film in which landmarks rise out of one landscape - one unbroken drone-like flight, dust, a title for each place, original score and sound, built in Blender from code (first film: Karnataka, written in stone - Mirjan Fort, Badami, Hampi, Gol Gumbaz). Use when the user asks for the Karnataka film again or changed, forts, temples, monuments or city landmarks rising from the ground with their names, the forts film seen on a laptop in a saved reel, G27 as a premium long film, or a tourism, heritage or local-pride film."
---

# Landmarks rise out of one landscape

**The feel:** a drone flies in low over the sea at sunrise. It never cuts. At each place the ground opens in dust, the real building comes up piece by piece, a deep hit lands and its name appears.

Everything is made in code: land, buildings, light, titles, music. No footage, AI video or downloads.

## Where am I running?
- **The user's PC (Blender and an NVIDIA card):** the whole film, about 2 hours of rendering.
- **A cloud session or any computer without a graphics card:** plan, change code, make the land, sound and small stills (`--cpu --scale 20 --spp 8`) if Blender is there. Do not start the full film; give the user the changed kit to render at home. If Blender is missing, ask before installing it.

## Start
Copy `kit/` into a new folder in the user's project and work there, never inside the skill. Needs Python with numpy, scipy, opencv-python, pillow, soundfile, plus ffmpeg and Blender 5.
```
python run.py land                 land, trees, flight; look at out/map.png   (1 min)
python run.py stills 60,285,585    finished-looking stills with titles -> out/stills.jpg
python run.py render               all 1200 frames; run it again to continue after a stop
python run.py finish My_film_v1    colour, titles, sound, checks, three mp4 sizes
```
Run `render` in the background. Use `render 1` if another program is using the card.

## What to change
| The user wants | Change |
|---|---|
| Other words, title times or places on screen | `film.json` titles, then `finish` only. No new rendering |
| Other music | `audio/make.py`, then `finish` |
| Other rise times | `film.json` places, then render those seconds again |
| Another place or a new region | `references/new-places.md` |
| Other light, haze or speed | `references/look-and-traps.md` |

To redo some frames, move their `.hdr` files out of `out/hdr` and run `render`.

## Workflow
1. Agree the list of places (4 or 5 for 40 s, best known last) and the small line under each name.
2. Look at real photos and main sizes of each building. Check every fact on screen; say when historians disagree.
3. Build, then send the user a sheet of stills **before** the full render.
4. Check movement with small frames (`stills` around each rise, `--scale 40`).
5. Render, `finish`, and read what `check.py` says. A `flash` inside the film often means something popped up in one frame. Many `one-frame blotches` are normal when things pass close to the camera.
6. Look at a sheet of the final mp4, then send the `_small` copy (under 30 MB) in chat.
7. Say plainly what is weak: computer-made look, places moved close together, sizes changed, sound not listened to.

## Rules
- Real shapes and sizes first; respect temples and tombs.
- Never copy the reference film's shots, words or music.
- Titles over calm ground, in the lower third.
- No voice-over unless asked.
