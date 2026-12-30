---
name: edit-g29-two-way-question
description: "Use when comments are wanted without begging for likes; or when the user says G29 or \"Two-way question at the end\"."
---

# G29 Two-way question at the end

**Made from:** the footage itself, with the `edit-footage` tool.

**Right footage:** the last 3 s of any edit.

## Steps
1. Two words to choose from.
2. Both are fair answers.
3. On screen and spoken.
4. Stop there.

## Ready piece for plan.json
Change the file names, words, times and positions to the real clips. Other keys: `edit-footage/references/plan.md`.
```json
{"text":[{"type":"boards","text":"What do you say?","a":"RAITA","b":"ಮೊಸರುಬಜ್ಜಿ","at":10,"until":13}]}
```

**Avoid:** questions that insult one side, a third option.

Not looked at the clips yet? Open `edit-footage` first.
