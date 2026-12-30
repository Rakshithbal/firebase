---
name: edit-g23-honest-note
description: "Use when a fact is an estimate, a drawing, an opinion or not to scale; or when the user says G23 or \"Honest note on screen\"."
---

# G23 Honest note on screen

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** any edit with such a claim.

## Steps
1. One tiny plain line while the claim is on screen.
2. Low in the frame.
3. Say it the same way every time.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"note","text":"Popular estimate. Historians differ.","at":4,"until":7}]}
```

**Avoid:** hiding it for a few frames.

Not looked at the clips yet? Open `edit-footage` first.
