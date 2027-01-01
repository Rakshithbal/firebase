---
name: film-sticker-cards
description: "Use when one person talks to a still camera and the reel should look like a fast, premium sticker film: the speaker is cut out with a white edge and the whole look changes every 1 to 3 seconds with the words (yellow copy and paste cards, red word corridor, search page, zip and checklist, comment box, chat, giant word behind the head, a word that breaks and is built again, pop-art grid). Also when the user says copy this edit, Claude edited reel, sticker cut-out style, or wants strong layered sound effects under a voice."
---

# Sticker film

The speaker is cut out like a sticker. Every few seconds the page behind changes completely, and each change shows what the words mean. Everything is code: no credits, no stock clips, no cut-out model needed.

**Right footage:** one person, still camera, plain and mostly light background, head and shoulders in frame, 15 to 60 s, clear voice. A moving camera or a busy background needs a cut-out model: ask before downloading it.
**Wrong footage:** two people, walking shots, hands-only clips. Use `edit-footage` to choose something else.

## Steps
1. **Look** with `edit-footage/scripts/look.py` and open the sheet. Note if the camera really is still and if words are burned in.
2. **Words and times.** Use the speech model if the user allows it, or read burned-in captions frame by frame. Every change must land on its word, within 2 frames.
3. **Choose looks** from `references/looks.md`. Pick the one that shows the meaning of the sentence, not the prettiest. 6 to 14 looks for 30 s. Never the same look twice in a row. Yellow is home: start and end there.
4. **Copy `kit/` to a work folder outside the repository.** Then cut him out:
   ```
   python3 cutout.py clip.mp4 --face 551 945 330 --dark --test        look at person_test.jpg
   python3 cutout.py clip.mp4 --face 551 945 330 --dark               about 2.5 minutes for 10 s of clip on 4 cores
   ```
   `--face` is the middle of the face and its height with the clip at 1080x1920. Add `--captions 1170 1310` to remove white words burned in between those rows. Use the whole clip, not a short piece: the empty room is rebuilt from the moments when he moves.
5. **Write `story.js`.** The sample uses every look once. Each look ends exactly where the next begins. `render.cjs` prints a line when they do not.
6. **Stills first:** `node render.cjs stills 1,3.5,7` then open `stills.jpg` and show the user.
7. **Film:** `node render.cjs film`, then `python3 sound.py clip.mp4 film.mp4`.
8. **Check** with the list below, then send. Say that nobody has listened to it, unless someone has.

Try it without footage: `python3 demo_person.py`, `node render.cjs film`, `python3 sound.py - sample.mp4`.
Needs ffmpeg, Python with numpy, scipy, Pillow and opencv-python-headless, and Node with Playwright (set `PLAYWRIGHT` and `CHROME` if they are in unusual places).

## Check before sending
- Shoulders, hair and hands at 8 places in the clip. Missing bits: move `--face`, add `--dark`, or `--ignore` a dark object beside him.
- His cut edge never shows: keep his size at 1 or more, unless a sheet or a box covers the edge. All looks here already do.
- Words inside x 65 to 1015 and y 220 to 1500. No highlight over the tail of a letter in the line above.
- At most 3 flashes a second. Quick looks are 0.35 s or longer.
- `sound.py` prints the closest moments between voice and effects. Under 4 dB: soften that sound or move it off the word. With a speech model, compare the words heard in the clip and in the film: they must match.
- A big hit never sits on the first letter of an important word. Put it 2 frames before, or just after the sentence. The last burst comes after the last word.
- Plain claims only. Small invented words (a comment, a message, a search) are fine when they are clearly a joke: list them for the user. Never use a real person's name or comment there.

## Rules
- Use people only from clips the user gave. If the clip carries someone else's name, tell the user to get permission before posting.
- Never change a face or body. `cutout.py` only lifts the light a little; `--grade 0` turns that off.
- Do not copy another creator's sounds, pictures or words. Copy the idea.
- Never commit `person/`, clips or films. `.gitignore` in the kit already blocks them.

`references/looks.md`: every look, when to use it, its words and times. `references/sound.md`: how the sound is built and where to get more.
