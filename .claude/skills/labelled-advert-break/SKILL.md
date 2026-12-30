---
name: labelled-advert-break
description: Labelled advert break with a timer (editing move P9) for any video - the story stops at its most curious moment, the video openly says it is an advert break and counts the real seconds left, a short bright advert plays, then the story returns to exactly the same frame and pays off. A Python tool makes it from any two clips, or it can be coded in three.js. Use when the user asks for P9, advert break, ad break with countdown, "story returns in", an honest sponsor or brand break inside a reel, or a cliffhanger followed by an advert.
---

# Labelled advert break with a timer

**In one line:** stop on the question, say it is a break, count the real seconds, one short bright advert, back to the same frame, answer.

## Files

```
references/analysis.md    measured analysis of the reference, 8 rules, story ideas, mistakes. Read before planning
scripts/make_break.py     makes the whole edit from any two clips and a small JSON file
scripts/example_break.json  the settings to copy
scripts/check_timer.py    reads the countdown back from a video made with example-damp-wall
example-damp-wall/        a full 22 s film in three.js (damp wall, 6 s break) as working source
```

## From clips the user already has

1. Pick the stop: the viewer must be able to say in one sentence what they are waiting for. Agree it with the user.
2. Copy `example_break.json` next to the clips and set `story`, `stop_at`, `advert`, `break_seconds` (whole number, 5 to 8) and the label words.
3. Run `python <this skill>/scripts/make_break.py my_break.json`. Needs ffmpeg, numpy, scipy and Pillow.
4. Look at a contact sheet. Every number must show for a full second, and the story must return on the frame where it stopped.

## Fully in 3D code

Copy `example-damp-wall/`. Set the three.js folder and Chrome path in `film.config.json` and all times in `timing.json`. Replace the story in `js/story.js`, and the cameras, label and captions in `js/film.js`.
Run `python serve.py`, then `node render.mjs --stills 1,5,8,12,15 --sub 4 --out out/st`. Show stills before the full render. Then: `python audio/make_audio.py`, `node render.mjs --from 0 --to 657 --out out/frames`, `python check.py`, `bash encode.sh out/frames audio/reel.wav NAME`, `python check_timer.py NAME.mp4`.
Never run more than two renders at once on a 4 GB card.

## Rules

- The label is on screen for the whole advert and the countdown is true. Never use this move to hide an advert.
- Invent nothing in the advert: no prices, offers, phone numbers or client claims the user did not give.
- Building facts must be correct and simple.
- Do not copy the reference's story, character, food, label design, words or music.
- Say plainly what was not watched or heard.
