---
name: style-recipes
description: Library of 69 visual style recipes (palette hex codes, shape & line, texture, lighting, type, motion, signature, avoid, build-with) for code-generated video, motion graphics, animation and illustration. Use whenever the user names a look or asks for a style — e.g. woodblock/ukiyo-e, risograph, Swiss, Bauhaus, Memphis, pop art, editorial, minimal, maximalism, neobrutalism, ransom note, Victorian, handwritten, kinetic type, minimal essay mono, sumi ink, watercolour sticker, paper collage, paper-cut, Madhubani, Rajasthani miniature, line art, glow sketch, chalkboard, graffiti, boho, 1930s rubber-hose cartoon, noir comic, comic art, flat vector, clay 3D, clay diorama, knitted puppet, brick toy, pixel art, PS2, CRT vector, Y2K chrome, synthwave, vaporwave, glitch, retro 70s, glassmorphism, futuristic HUD, cyberpunk, aurora, particles, surreal, isometric, low poly, CGI product motion, 3D explainer, 3D data chart, 3D medical explainer, glowing atom, cinematic 3D environment film (Banaras ghat style), labelled advert break with a timer (P9), schematic mode switch / blueprint reveal (T7), editing moves (P1 one continuous shot, T2 whip cut, G20 connection board, G21 one accent colour, G25 comment hook, G27 landmarks rise, X13 curved text, X14 one big word, X17 font posters, X18 captions round the body, X19 app screens) — or when filling a "[YOUR STYLE]" slot in a prompt, picking a style for a reel/brand intro, or asking "what style should this be".
---

# Style recipes

The full recipe book is in `references/styles.md`. Each style lists: Aliases · Source · Lemo-Opuscar match · Palette · Shape & line · Texture · Lighting · Type · Motion · Signature · Avoid · Build with.

## How to use

1. **Find the style.** Grep `references/styles.md` for the style name or any alias (e.g. `grep -n -i "ukiyo\|woodcut" references/styles.md`) and read only that section (each starts with `## `). Do not load the whole file unless comparing styles.
2. **Commit to it completely.** Turn every field into concrete build decisions: use the exact hex palette, the stated line/texture treatment, the lighting rule, the type choice and the motion rule. Put the **Signature** in the piece; respect every **Avoid**.
3. **Pick the engine from "Build with".** Route to the matching installed skill: GSAP / HyperFrames (`hyperframes`, `gsap-*`), Remotion (`remotion-*`, `klik-anim`), Three.js (`threejs-skill-router` and the `threejs-*` skills), canvas/p5.js (`algorithmic-art`), Manim (`manimce-best-practices`).
4. **Lemo-Opuscar shortcut.** If the recipe names a `lemo-opuscar` style and that skill fits the request, you may use its ready-made style instead of building from scratch.
5. **Show stills first.** Before a full render, show 3 stills (or a 6–8 frame contact sheet) so the user can approve the look.

## Choosing a style

If the user hasn't picked one, suggest 2–3 recipes that fit the subject and mood, with one line each on why, and let them choose. Section groups in the file: Print & graphic · Ink, paint & paper · Cartoon & comic · Tactile & toy · Retro digital · Modern UI & light · 3D & explainer · Editing moves.

## Rules that apply to every style

- Describe a look, never imitate a named creator or trademark (no "Dan Koe", "ZackD", "Lego", minifigs, or copyrighted cartoon characters).
- Treat cultural styles (Madhubani, Rajasthani miniature, ukiyo-e, sumi-e) respectfully: follow the tradition's conventions, no caricature or costume mash-ups.
- Glitch/flash effects: keep under 3 flashes per second.
- Seed all randomness (grain, particles, rain) so renders are repeatable.
