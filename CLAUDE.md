# Notes for Claude in this repository

## Video work
- The user gives footage, a link to a clip, or asks for a reel or an editing style: open the `edit-footage` skill first. It looks at the clips, chooses moves and makes the film.
- Every editing move has its own skill, `edit-<code>-<name>` (P pace, T joins, C camera, L layouts, X words, G graphics, S sound). Whole film looks are `film-*`. The full list is `.claude/skills/edit-footage/references/moves.md`.
- Drawing and design looks are in `style-recipes`.

## How the user likes it
- Plain, short words. No technique names on screen.
- Premium look. Stills early, then the film. Sound included.
- Do not assume a brand. Use Buy n Build, BiKiBoo or another name only when the user or the footage names it.
- Say plainly what is weak and what was not checked. Nobody has listened to a made sound unless someone did.
- Ask before anything that costs credits, downloads a model, or publishes.
- This repository is public: never add the user's clips, personal details or private files.

## Setting up a cloud computer
`edit-footage` needs ffmpeg and Python with numpy, scipy, Pillow and opencv-python-headless. Kannada and Hindi text need the Noto Sans fonts (`fonts-noto-core`). Word times need `faster-whisper` with a model, words behind a person need `rembg` with u2net_human_seg: ask first, and carry on without them if the answer is no.
The 3D kits need Chrome and `bnb-videos/kit3d` (three.js and playwright-core; it is on the branch `ccr-9834b4be-twc5oq`). In `kit.json` and `film.config.json` set `kit` to its full path and `chrome` to the installed browser.
