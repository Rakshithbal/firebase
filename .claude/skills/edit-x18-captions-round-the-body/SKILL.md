---
name: edit-x18-captions-round-the-body
description: "Use when one person stands with empty space round them and words can sit behind the head or beside a hand; or when the user says X18 or \"Captions placed round the body\"."
---

# X18 Captions placed round the body

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** one person, whole head visible, space above or beside, background not too busy.

## Steps
1. Big word behind the head with "behind":1.
2. Next word beside the raised hand.
3. Last word in front, lower.
4. Make stills at the first, middle and last moment of the word: a moving head can cover a letter and change the word.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"title","text":"SLOW","size":330,"font":"tall","behind":1,"at":0.5,"until":2.5,"pos":[540,620]}]}
```

**Coded version, no footage needed:** the `editing-moves-kit` skill (code X18).

**Avoid:** the word fully hidden, busy hair and hands, three places at once.

Not looked at the clips yet? Open `edit-footage` first.
