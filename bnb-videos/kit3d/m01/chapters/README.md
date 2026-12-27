# M01 chapter modules (BNB Build Line · palette B · Navy studio)

One chapter = one segment = one station. File `sNN.js` (NN = 01…45). `../full.js?part=N` loads the 5 chapters of part N
(S01–S05 = part 1, S06–S10 = part 2, …). A missing or crashing chapter is skipped: its station shows an empty calm hold with chrome +
captions, so you can work on one chapter at a time. **`s01.js` is the golden reference: read it first and copy its patterns.**

Read before you start: `youtube/BNB_BuildLine_style.md` (locked style), `youtube/M01_style_map.md` (your lead verb), your segment in
`scripts/M01/part_N.md` (VO, Visual, [VERIFY]), and `kit3d/buildline/buildline.js` (the kit: verbs, materials, overlay).

Preview / stills (server: `cd bnb-videos && python3 -m http.server 8790 --bind 127.0.0.1 &`):
`cd kit3d && node render.mjs "http://127.0.0.1:8790/kit3d/m01/full.html?part=N" --stills 130,150 --out <dir>` (~20 s per still in the
cloud; ≤ 6 stills per call). Syntax check: copy to `.mjs`, `node --check`. Until `m01/partN/timing.json` exists the framework runs on
draft timing estimated from `lines.json` (a "DRAFT TIMING" note shows top-right) — word cues are approximate then.

## Contract
```js
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X } = env;      // X = this station's world x (= env.SX(env.n))
  const { span, block, snap, unfoldSheet, printText /* … */ } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;                             // your window (precomputed by the framework)
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);   // build ONCE, station-local coords
  return {
    from, to,
    update(t) { /* EVERY frame (and sub-frames for motion blur): set all your objects from t alone — pure, no state */ },
    draw(t)   { /* 2D on top of the frame, called near your window: leaders, chips, ticks */ },
    keys: [K(from, env.n, { … }), K(at('S07_3'), env.n, { dx: 2, dist: 22 }), …],   // camera framings for YOUR window
    heads: [[t0, 'Headline with one *orange* word.', 'optional deck line'], …],          // text column, by beat
    figs:  [[t0, 'FIG caption text · not to scale'], …],                                  // bottom band "FIG. NN · …"
    notes: [[t0, t1, '[CONFIRM WITH AN ADVOCATE]'], …],                                   // on-screen [VERIFY] notes
    verbs: ['UNFOLD', 'PRINT'],                                                           // lead verb first (chip filled)
    words: ['khata', 'advocate'],                                                         // caption words lit orange when spoken
  };
}
```
- `from` = 0.4 s before your first line; `to` = the next segment's `from` (last segment: the end card). The framework draws the chrome
  (rail `M01 · ACT n · ACT NAME · PART n`, `NN/` + title, headline, deck, verb chips, notes, band, station ticks, captions, BNB mark) —
  you only supply `heads / figs / notes / verbs / words`.
- **Before `from`: everything of yours hidden. After `to`: your station may keep a settled, static "finished" model** (the line
  remembers; the camera may see it from the next station). Overlays, labels, pucks and mistakes must be gone after `to`.
- Pure update: no `+=`, no stored progress, no `Math.random()` in update (use `env.kit.rng(seed)` at build time). `snap()` stores the home
  position on first call — set positions before you call it.
- Exceptions in your module → the framework logs `chapter sNN skipped` and shows the stub. Check the render log for PAGE ERRORS.

## What env exposes
| Name | What |
|---|---|
| `THREE`, `V(x,y,z)` | three.js and a Vector3 shortcut |
| `kit` (also spread on `env`) | from `buildline.js`: `block(w,h,d,mat,{r,at})`, `span(x0,x1,y0,y1,z0,z1,mat,r)`, `storey(w,d,h,{t,front,back,left,right,mat})`, `wallWithOpenings(len,h,t,openings,mat)`, `buildHouse({w,d,s})`, `tree(seed,h,{kind})`, `rock()`, `printPlane(w,h,draw,{px,y})`, `printText(s,{size,weight,color,spacing,align})` (`.userData.w`), `printLine(x0,z0,x1,z1,w,color,opacity,y)`, `hatchTex`, `worldUV`, `ease`, `easeOut`, `clamp01`, `lerp`, `rng` |
| verbs (in `kit`) | **Snap** `snap(obj,u,{drop,settle})` · **Travel** `travel(obj, env.table, s)` (s = fractional station) or slide along the track at z = 0 · **Explode** `explode(parts,{axis,gap,u,base})` + `ghostGuides(corners,y0,y1)` · **Cut** `secBox(min,max,mat,capMat)` + `cut(group,{axis,at,keep,capMat})` (hatched section caps) · **Turn** `flowLine(points,{color,width,dash,gap,normal,arrows,opacity})`, `gear({r,teeth,mat})` · **Unfold** `unfoldSheet({w,h,angle,draw,base})`, set the angle per frame with `sheet.userData.pivot.rotation.x = -(π/2 − angle)`, `sheetPoint(sheet,u,v)` · **Stack** `stack({n,w,d,unit,mat,landing})` or your own blocks + `snap` · **Print** `printPlane` / `printText` / `printLine` flat on the table · **Hold** = calm camera keys, nothing else |
| `MAT` | palette-B material set (`paletteMats`): `model core concrete concreteCut pcc pccCut brick brickCut brickBack aac grass screed mortar lintel plinthBase soilSide soilCut slab slabCut tile tray house parapet termSlab`, `budget[3]` (concrete/water/timber), `chart[3]` colours, `water` (hex), `tileLine(a)` |
| `M` | kit base materials (`M.orange` = BNB orange with glow — the one idea; `M.section`, `M.soil`, `M.top`, `M.ink`, `M.tree`, …) |
| `PP` | the palette object (hex): `paper` navy, `ink` chalk, `label` light blue, `orange`, `brick`, `aac`, `concrete`, `soil`, `soilDark`, `grass`, `timber`, `steel`, `water`, `tile`, `light`… |
| `COL` | overlay colours: `navy chalk label orange red teal water` |
| `PAL` | kit colours after the palette: `PAL.ink` = chalk (use for printed text on the table), `PAL.red`, `PAL.teal` |
| `world`, `table`, `SP`, `TW`, `SX(n)` | the root group; the table (`table.X(i)`); station spacing **24** along +X; table width 30 (z −15…+15); station n's x |
| `n`, `seg`, `X`, `from`, `to` | your segment number, `{ n, title, lines, code, verb, part, act }`, your station x, your window |
| `tl` | `start(id)`, `end(id)`, `word(id,'word',nth)` (start time of the word; case/punctuation-insensitive; falls back to the line start), `wordEnd`, `secStart(n)`, `secEnd(n)`, `has(id)`, `lines`, `open`, `endcard`, `total` |
| `T` | the raw timing.json (`open` = cinematic lead-in seconds: 12 for part 1, 10 otherwise) |
| `K(t, n, o)` | camera key for station n: defaults `{ fx: SX(n), fy: 1.0, fz: -0.8, yaw: -28, pitch: 26, dist: 30, fov: 30, tx: 1180, ty: 540 }`, `o.dx` = x offset from the station |
| `prog(t,a,d)`, `smooth`, `vis(t,t0,t1,fi,fo)`, `fade(t,at,dur)` | 0..1 progress; smoothstep; presence alpha (in at t0, out at t1); `{a, dy}` for an 8 px slide-in |
| `proj(v)` | world → screen `[x, y]` (camera at t, valid in `draw`) |
| `leader(p, to, text, opts, alpha)` | manual callout: dot at `p` (Vector3 or `[x,y]`), elbow `to` = `[x,y]` or `{dx,dy}`; opts `{ side, num, hot, sub, color }` (default label blue; `color: COL.red` mistakes, `COL.teal` fixes) |
| `chip(text, x, y, { kind, a, align, size, fill })` | mono caps in a thin box; kind `label` / `teal` / `red` / `orange` / `chalk`; returns width |
| `tick(x,y,s,a,color)`, `cross(x,y,s,a,color)`, `ring(p,t,t0,color,r0,r1)` | teal tick (verified/fixed), red cross (mistake), expanding ring on a cue |
| `txt(s,x,y,{f,color,align,spacing,alpha,base,shadow})`, `ctx`, `O`, `W`, `H`, `GRID`, `FONT` | raw 2D text and the canvas; `GRID.m` = 96 px margin, text column = left 4 columns (`GRID.w4` ≈ 560 px) |
| `light({ center, extent })` | (in update) override the shadow box for this frame; default follows the camera target, extent 20 |
| `free(cam)` | (in update) override the camera for this frame with a full `{fx,fy,fz,yaw,pitch,dist,fov,tx,ty}` (rarely needed) |
| `SEG`, `SEGS`, `PART`, `ACT`, `RAIL`, `plates` | all 45 stations, this part's 5, part/act numbers, the rail string, the printed station plates |

## World + camera
- Units = buildline model units (house model ≈ 3–6 wide). Track printed along x at z = 0 (rails at z ±0.42); keep flat prints off the rails.
  Put your station's models at x ∈ X−10 … X+11, z ≈ −4 … −0.7 (behind the track) and use z ≈ +1 … +5 (in front) for printed labels /
  front-row props. Station plates (`NN/ TITLE`) are printed at z ≈ −12; the edge numbers at the back edge.
- Keys `{ t, fx, fy, fz, yaw, pitch, dist, fov, tx, ty }` (degrees). yaw 0 = camera on +Z; negative = camera swings to −X and looks up the
  line. Typical: station wide `dist 30–42, pitch 28–36`, a model `dist 18–22, pitch 24–28`, close-up `dist 12–16`, tilt down to read a print
  `pitch 40–50`. Keep `tx ≈ 1160–1220` so the model sits in the right 8 columns and the text column stays clear.
- Keys from all chapters are merged and sorted; the framework moves keys so every change of framing takes **≥ 1.2 s**; plan pushes of 0.8–1.5 s
  and holds between them. Two (near) equal keys = a hold. Camera only dollies along the line, tilts down to read, pushes in — no orbits, no spins.
- Your first key should be at `from` (the camera arrives from the previous station during the 1.4 s gap). Part openers: the framework holds
  0 … `T.open` on the first segment's first framing (the Blender cinematic opener is cut in there, matching that frame).

## The 9 verbs — one lead verb per station (style map), ≤ 2 supporting, a change of verb always motivated by the narration
| Verb | Code | Use it for | Stations (lead) |
|---|---|---|---|
| HOLD | W | where are we, layouts — calm glide over the model | 01, 06, 12, 26, 35 |
| SNAP | B | parts drop in and click with a short settle (plain blocks, no studs/logos) | 02, 20, 25, 28, 37 |
| TRAVEL | A | items ride the track in a fixed order — "this before that" | 15, 19, 23, 34, 39 |
| EXPLODE | T | lift apart along one axis, ghost guides, leaders — layers, what's inside | 13, 21, 29, 33, 40 |
| CUT | MT | section plane, hatched cut faces, numbered manual callouts | 11, 24, 31, 36, 42 |
| TURN | M | thin orange flow lines / small gears in the cut — water, moisture, steel, loan releases | 08, 22, 27, 32, 41 |
| UNFOLD | P | paper sheets fold up 90° with crease shadows — deeds, khata, approvals | 04, 07, 14, 18, 43 |
| STACK | D | blocks rise into labelled stacks ("demo values") — money, quantities, comparisons | 03, 09, 17, 38, 45 |
| PRINT | S | a flat chart printed on the table, camera tilts down to read — charts, recaps, timelines | 05, 10, 16, 30, 44 |

## Rules (locked)
- **One orange idea per moment** (`M.orange` / `COL.orange`, the headline's `*word*`): it arrives on the narrator's word. When the next idea
  takes the orange, turn the old one calm (see the key in s01: `M.orange` → brass after S01_23).
- **Red only for mistakes** (`COL.red`, red leaders / crosses). **Teal only for fixes** / the right answer / who confirms (`COL.teal`).
- **No invented numbers, prices, rates, sizes, percentages, fees, timelines or rule/section numbers** — only what the script says. Stacks and
  charts show "demo values" without digits, or relative sizes only.
- Every `[VERIFY]` item of your segment becomes an on-screen note in `notes` (e.g. `[CONFIRM WITH AN ADVOCATE]`, `[SET BY YOUR LOCAL
  AUTHORITY]`, `[CONFIRM WITH YOUR ENGINEER]`, `[ASK YOUR BANK]`). Legal statements are "usually / generally".
- Documents are blank samples: draw them with `rgba(21,21,21,a)` ink on `#FBFAF7` and print `SAMPLE · NOT A REAL DOCUMENT`. No seals, real
  names, IDs, logos. **No faces, no brands** (BNB mark only, drawn by the framework). People, if ever needed, are faceless low-poly blocks.
- Flicker: never put a new decal/plane in the same plane as another surface — **≥ 0.03 gap or `polygonOffset`** (`printPlane`/`printText`/
  `printLine` already use polygonOffset; lift them `y ≥ 0.004` above the table and 0.003+ above a model face). Nested skins (plaster, paint)
  need their own ≥ 0.01 gap. Don't create geometry or canvases in `update`/`draw`.
- Text on the table: `printText(…, { color: PAL.ink })` (chalk) or `PP.label`. 2D text only through the helpers (chalk on navy).
- Keep the bottom 180 px for the band + captions, the left 4 columns for the text column, top-right for the BNB mark.
- Headlines: Inter 800, sentence case, ≤ 6 words, exactly one `*orange*` word. Decks ≤ 2 lines.
