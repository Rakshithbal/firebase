# Y46 chapters — East facing house plan basics

Same contract as `kit3d/y13/chapters/README.md` / `kit3d/y39/chapters/` : each `chN.js` exports `default (env) => ({ from, to, keys, update(t), draw(t), words })`.
- `update(t)` drives the kit (`env.E` = `kit/eastplan46.js`), called every frame after `E.reset()` (the reset shows the finished example house: all rooms with the buffer, verandah + bench, car beside the path, door; utility, fins, pergola, tree, roof, dial hidden). `E.after()` runs after all chapters (windows + sunshade follow their blocks).
- `draw(t)` is 2D only: one dark-glass `gcard` on the left third, chips anchored to plan points (`chip`), chapter cards via `env.chapterCard`.
- `keys` are camera holds (`E.cams.*`, `E.boardCam(board)`); full.js enforces ≥ 1.2 s glides and adds the orbit drift + per-chapter sweep. Keep yaw continuous (back views use yaw ≈ −2 … −3, never jump to +π).
- Plan coordinates: x 0 = south … 30 = north, y 0 = east (road) … 40 = west, z up. `env.night(n)` dims the navy rim/env light too (Y46 full.js).
- Flicker rules: decals ≥ 0.04 ft proud + polygonOffset; blocks inset 0.15 so faces never touch; never show two blocks that overlap in plan (ch5 hides store/toilet when bed2 goes deep).

| file | section | lines |
|---|---|---|
| ch0 | Opening | L1–L3 |
| ch1 | Why facing matters | S1_1–S1_4 |
| ch2 | Entrance | S2_1–S2_5 |
| ch3 | Living areas | S3_1–S3_4 |
| ch4 | Bedrooms | S4_1–S4_4 |
| ch5 | Tips (counter n / 5) + myth | S5_1–S5_5 |
| ch6 | Close + end card | S6_1–S6_2 |
