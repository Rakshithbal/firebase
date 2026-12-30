---
name: edit-s4-black-open
description: "Use when the first shot is truly big and has strong sound; or when the user says S4 or \"One second of black, then the big shot\"."
---

# S4 One second of black, then the big shot

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** one spectacular shot with sound.

## Steps
1. 0.5 to 1 s of black with a low sound or one line.
2. Then full picture and full sound together.
3. Never in a slow reel.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"shots":[{"seconds":0.7,"bg":"#000000"},{"src":"big.mov","in":0,"out":4}],"sound":{"fx":[[0,"riser",0.6],[0.7,"hit",0.9]]}}
```

**Avoid:** a weak first shot, black longer than 1 s.

Not looked at the clips yet? Open `edit-footage` first.
