# Y09 chapter modules (cement by type — NO brand names, NO brand ranking)

Same contract and style as `../../y01/chapters/README.md` (read it) and `../../y07/chapters/README.md` (this framework is the Y07 one + the cement kit). Y09 differences:
- `env.S` = the Y07 site (`kit/site.js`); default each frame `S.timelapse(0.62)` (walls up, slab done). You may call `S.reset(); S.timelapse(u)` and set pieces in your window
  (footings, columns, slab, walls, plaster, curing(t,a), …) — see `kit3d/y07/chapters/README.md` for the site API.
- `env.C` = `buildCement(W)` from `kit/cement.js` (read its header + `kit3d/demo/cement.js`). `C.reset()` is called every frame. Pieces: `C.bags.OPC/PPC/PSC` (set, spin, fly(p,[x,y,z],arcH), pos),
  `C.pallet, C.stack (set(p,n), top(n)), C.cover, C.ground, C.tooHigh, C.fifo (posOut/posIn), C.lumpy (set(p,red)), C.torn, C.mixer (set, spin(t), mouth), C.measure (boxes), C.extraWater,
  C.truck (set, unload, unloadPos), C.rmc (set, spin(t)), C.ticket, C.register`, `C.yard`. Camera presets in `C.cams` (yard, hero, mixer, lane) in framework key format.
  Objects added under `S.root`/`C.root` use local (x, z, −y); objects in `env.stage.scene` use `env.WL(x, y, z)`.
- Camera keys `{ s, yaw, pitch, tx, ty, fx, fy, fz }`; default `{ s: 30, yaw: -0.55, pitch: 0.9, tx: 960, ty: 600, fx: 15, fy: 14, fz: 5 }`. Set fx/fy/fz on every key.
- RULES: no brand names, no rankings, no numbers for grades/strength/durations/shelf life (labels show "GRADE ——", "DATE ——/——"). Every "use X for Y" is general guidance:
  put "[confirm with your engineer]" on those cards. Qualitative chips only ("faster early strength", "blended · workable", "blended"). Orange = idea, red = mistake, teal = right way.
