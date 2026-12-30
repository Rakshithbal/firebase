---
name: edit-g2-formula-card-counter
description: "Use when a sum, price or rule decides the answer; or when the user says G2 or \"Formula card with a live result\"."
---

# G2 Formula card with a live result

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** a talking clip or a shot of the subject.

## Steps
1. Formula in words first.
2. Put in the real numbers.
3. Result counts up.
4. Then show what it means.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"type","text":"plot area x 1.75 = allowed floor area","at":1,"until":7,"pos":[540,360]},{"type":"count","from":0,"to":2100,"after":" sq ft","at":3,"until":7,"seconds":1.5,"pos":[540,620]}]}
```

**Avoid:** unchecked rules or prices, no date on a rule that can change.

Not looked at the clips yet? Open `edit-footage` first.
