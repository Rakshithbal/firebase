---
name: edit-s6-lesson-becomes-song
description: "Use when teaching a few words, steps or names; or when the user says S6 or \"Question and answer that becomes a song\"."
---

# S6 Question and answer that becomes a song

**Made from:** footage where possible. Parts that were never filmed must be drawn or made in 3D and then placed as a shot.

**Right footage:** two people, or one person playing both.

## Steps
1. Ask, answer, one word at a time.
2. Words stay on screen.
3. Then all of them together to a beat.
4. Under 60 s.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"list","text":"Learn 4 words","items":[[2,"ಹಾಲು  haalu  milk"],[6,"ನೀರು  neeru  water"]],"at":0,"until":12}]}
```

**Drawing it:** 2D with canvas, SVG or HTML; 3D with three.js or Blender. `editing-moves-kit` has a small canvas and three.js renderer with sound to start from. Export an mp4 and use it as a shot.

**Avoid:** more than 8 words.

Not looked at the clips yet? Open `edit-footage` first.
