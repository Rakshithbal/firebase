---
name: edit-x9-comment-box-typing
description: "Use when the reel asks people to comment a word to get something; or when the user says X9 or \"Comment box that types the word\"."
---

# X9 Comment box that types the word

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** the last 3 to 4 s of any edit, or a calm shot.

## Steps
1. Exact word, typed letter by letter.
2. Post is pressed.
3. A reply bubble shows what they get.
4. Only promise what will really be sent.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"comment","text":"HOUSE","reply":"Sent! Check your messages","at":20,"until":23.5}]}
```

**Coded version, no footage needed:** the `text-in-scene-kit` skill.

**Avoid:** a promise nobody will keep, more than one word.

Not looked at the clips yet? Open `edit-footage` first.
