---
name: edit-footage
description: Use when the user gives video clips, photos, a folder or a phone recording and wants a reel, says "edit this", "here is my footage", "make this better" or "which edit suits this", or asks for an editing move or style without saying which. Start here before any edit-* or film-* skill.
---

# Edit footage: start here

**Look first, choose moves that fit what is really in the clips, show stills, then make the film.**
Each move has its own skill, `edit-<code>-<name>`. This one decides which to open, and has the tools to make them.

## 1. Look
```
python scripts/look.py CLIP1 CLIP2 ... --out work        (Windows: python, Linux: python3)
```
It takes about 20 s a clip, longer for 4K. Then **open every `*_sheet.jpg` with Read**. The numbers do not tell you what is in the picture. Note for each clip: who or what, best second, worst second, free space, words already burned in, what is said.

- `WARNING already edited`: text and music are baked in. Say so, ask for the original clips, and offer only a re-cut.
- `hdr: True`: `reel.py` corrects the colour by itself. Other tools will look washed out unless told.
- `speech_is: UNCLEAR`: never caption from it. Plan the picture, ask for the words.
- Speech is machine-heard. Check names, numbers, Kannada and Hindi with the user before captioning. If it is unclear, ask; do not guess.
- `person_box` is a rough outline of people and can be wrong. Trust the sheet.

## 2. Decide what kind of footage it is

| In the clips | Start with | Then maybe |
|---|---|---|
| One person talking, space above the head | X14, X18 | T9, L6, G15, X9 |
| One person talking, still camera, wants a fast premium film | `film-sticker-cards` | G15, X9 |
| One person talking, face fills the frame | X2, X11 | C3 push-ins, T10, T12 |
| Person posing, outfits, places, no speech | S1, T2, P5 | P6, X18, L2 |
| Food, product, craft | C1, P10, C4 | S5, P5, X10 |
| Work from start to finish | S5, T5, C4 | L1, X5, C6 |
| Two versions of one view | L1 | L9, T1 |
| Drone, plots, buildings | C2, G5, C6 | G6, G7, T8 |
| Event, crowd, party | P8, S1, P2 | P5, T14, G28 |
| Screen recording | T11, L3 | X10, L6 |
| A mistake, crack or clue | G1, G16 | P11, G11 |
| Many photos | P10, T5 | P2, C5 |
| A story told in words | P11, G11 | G28, G19, P4 |
| Already edited video, "make it better" | see below | S1, C1 |
| A thing hidden inside or underground | T7, L7, G12 | T10 |

Full list with one line each: `references/moves.md`. Story shapes, hooks, endings and length: `references/formats.md`.

**Already edited, and no originals:** say what holds it back (weak first second, text on every shot, too many cuts), then offer a shorter re-cut: strongest shot first, fewer and longer shots, burned-in text cropped away with `zoom` where it can be, clip sound muted and a new song. Make it only after the user agrees, because old text and music cannot be removed cleanly.

**No words given by the user?** Use none, or one short word that names what is visible, and tell the user it is yours to change. Never invent claims, prices, places or names.

**Pick 2 to 4 moves**: one that shapes the whole reel, one for words, one for joins or sound. Open those `edit-*` skills and read "Right footage" before using them. If the footage does not fit, choose another move; never force the famous one.

**The user named a move?** Use it. If the clips cannot carry it, say what is missing and offer the closest one that works.

## 3. Say the plan in a few lines
What is in the footage, the length, what happens at which second, which moves and why, what is weak. Ask only what changes the film: the song, unclear words, order, a missing clip. If nothing important is open, go on to stills without waiting.

Do not assume any brand. Use Buy n Build, BiKiBoo or another name only when the user or the footage names it.

## 4. Make it
Write `plan.json` (format: `references/plan.md`; every `edit-*` skill has a ready piece) and run:
```
python scripts/reel.py plan.json --stills 0,1.5,4,7      look at these, fix, then show the user
python scripts/reel.py plan.json                          film, sound, checks
```
Moves marked "drawn" cannot come from footage alone. Use the build skill named inside them, export a clip, and place it as a shot in the same plan.

## 5. Check before sending
Open `*_check.jpg` and read the printed line. Fix: words on a face, words outside x 65-1015 or y 220-1500, spelling, a black or frozen part, loudness far from -14.
Send the film with one honest line about what is weak. Say that nobody has listened to it, unless someone has. For phone sending keep a copy under 30 MB.

## Rules
- First picture is the strongest one, inside the first second. No logo opening.
- Voice reel: cut where the sentence ends. Music reel: cut on the beat. Not both.
- New picture or movement every 2 to 4 s. One accent colour. At most 3 flashes a second.
- No technique names on screen.
- Never change a person's face or body. Use people only from clips the user gave, and never show a made picture as a real result.
- Never overwrite the user's clips. Do not upload, post or download models without asking.
- `warm` can turn sunlit skin orange: compare with `none` in the stills.
- Music: use what the user gives. Otherwise leave it out and give the beat speed, so they can add the song in Instagram.
