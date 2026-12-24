# Y10 chapter modules (Khata A vs B in Karnataka — LEGAL TOPIC, sample documents only)

Same contract and style as `../../y01/chapters/README.md` (read it) and `../../y09/chapters/README.md` (this framework is the Y09 one incl. its flicker fixes, with the khata kit). Y10 differences:
- `env.K` = `buildKhata(W)` from `kit/khata.js` (read its header + `kit3d/demo/khata.js`). `K.reset()` runs every frame, then the framework sets plot + pegs + both docs to 1 (standing).
  Pieces: `K.plot`, `K.pegs` (pos), `K.docs.A / .B` (set, highlight(field,a) with 'owner'|'id'|'ward'|'area', fieldAnchor(f), stampAnchor(), topAnchor(), pos),
  `K.stamp.A / .B` (set(p): press + lasting mark), `K.stack` (set(p,n ≤ 6), top(i)), `K.lock` (set, open, pos). Camera presets `K.cams.plot / docs / docA / docB / stack / lock`
  (framework key format with fx/fy/fz). Field highlights are faint — strengthen with your own 2D glow/rings if needed.
- RULES (legal): every statement is "generally" / "usually"; put "[confirm with an advocate]" on cards with legal claims and "[ask your bank]" on loan claims. No real names, IDs,
  numbers, logos or document images — documents say "SAMPLE · NOT A REAL DOCUMENT". No fees, timelines or scheme names. Orange = idea, amber/grey = caution (B), teal = good / verified, red = a risky move.
- Camera keys `{ s, yaw, pitch, tx, ty, fx, fy, fz }` — set fx/fy/fz on every key. Cards in empty space (left third), docs framed right where possible.
- Flicker lessons: never put a new decal/plane in the same plane as another surface (≥ 0.03 ft gap or polygonOffset). Container stills render slowly (~11 s/frame): render ≤ 6 stills per call.
