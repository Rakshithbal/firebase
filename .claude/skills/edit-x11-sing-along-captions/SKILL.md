---
name: edit-x11-sing-along-captions
description: "Use when there is a song, poem or a line to repeat; or when the user says X11 or \"Captions with the active word coloured\"."
---

# X11 Captions with the active word coloured

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** singing, chanting or clear speech.

## Steps
1. One line at a time.
2. Colour the word exactly when it is heard.
3. Same place throughout.
4. Kannada and Hindi letters work in the tool, but a native speaker should check them.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"sing","words":[[0,0.4,"ಬಾ"],[0.4,0.9,"ಬಾ"],[0.9,1.5,"ಗೆಳೆಯ"]],"at":0,"until":4}]}
```

**Avoid:** copying a film song's words without the right to use it.

Not looked at the clips yet? Open `edit-footage` first.
