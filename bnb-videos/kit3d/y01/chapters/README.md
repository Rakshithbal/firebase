# Y01 chapter modules

`y01/full.js` runs the locked opening (0–20 s), then hands the scene to `ch1.js` … `ch6.js` in this folder.
Page: `y01/full.html` (served from bnb-videos/ on port 8790). Stills: `node render.mjs http://127.0.0.1:8790/kit3d/y01/full.html --stills 30,40 --out <dir>`.

## Contract
```js
export default function (env) {
  const from = env.tl.start('S1_1') - 0.4, to = env.tl.start('S2_1') - 0.4;
  // build your 3D objects ONCE here (add them to env.house.root so they sit on the lifted hero tile,
  // or to env.stage.scene for street-level things), hidden by default.
  return {
    from, to,
    keys: [env.HOLD(t, { s, yaw, pitch, tx, ty }), ...],  // camera framings for YOUR window only
    update(t) { /* called EVERY frame for EVERY t: set your objects' visibility/animation from t only (pure, no state); hide them outside [from, to] */ },
    draw(t) { /* 2D overlay, only called near your window */ },
    words: ['setbacks'],                                  // caption words to highlight orange
  };
}
```

## Camera rules (the locked style — follow strictly)
- Held framings joined by slow pushes, like the reference explainer. Two keys with nearly equal values = a hold (the spline eases in and out).
- A push between framings takes 0.8–1.5 s. No orbiting while things appear. The camera rests while objects move.
- Typical framings: wide `{ s: 9–12, pitch: 0.95–1.0 }`, plot `{ s: 17–19 }`, house `{ s: 24–28, pitch: 0.86–0.95 }`, close-up `{ s: 34–42 }`.
  `yaw` around -0.6 … -1.4 (more negative = the camera swings to look along the right side). `tx/ty` = where the house centre sits on screen (1920×1080).
- Leave the bottom 180 px free for captions; BNB mark is top-right; `env.O.note` disclaimer is top-left.

## Style rules
- Warm one-colour world; BNB orange `env.BRAND.orange` for ONE idea per moment (glow, strip, arrow). Red `#D93A2B` only for mistakes.
- Text lives on dark glass: `env.panel({ big, small, color, pos:[x,y,z], scale, alpha })` (3D floating panel, one at a time) or `env.card(x, y, w, h, alpha)` + `env.O.text(...)` / `env.slam(...)` (2D). White text (`env.INK`).
- Chapter title: `env.chapterCard(t, n, 'Plot and setbacks', from + 0.3)` in `draw`.
- Education only: never state sizes, rules, prices or numbers that are not in the script. Mark uncertain specifics as "[set by your local authority]" style text, as the script does.
- No faces, no brand names, no logos except BNB.

## Toolbox (env)
- `env.house`: `buildIn(t, beats)`, `glowWalls(v)`, `glowWindows(v)`, `ground.doors[i]` ({ pv, open, set(p) }), `ground.doorMaterial`, `roomCentre(i, z)`, `storeys[0].rooms[i]`, `trees`, `root`, `W`.
  The opening leaves the house fully built; calling `env.house.buildIn(t, beats)` in your `update` overrides it (e.g. hide walls in chapter 1: `{ slab:[0,0.1], shell:[999,1000], rooms:[999,...], ... }`). Make sure the next chapter's state is restored (chapter 2 builds rooms itself).
- `env.ov` (3D overlays on the hero tile): `zone(x0,y0,x1,y1,color)`, `block(x0,y0,x1,y1,h,color)`, `columns(pts,h)`, `ghostStorey(foot, y)`, `arrow(from,to,color)`, `pipe(pts,color)` — each returns `{ set(p) }`.
- `env.makeFurniture({ type: 'car' | 'scooter' | 'sofa' | ... })` for props; `env.mono(obj)` re-tints a group into the warm one-colour palette.
- `env.city.group`, `env.setCity(level 0..1)` (neighbours sink/rise), `env.garden`.
- Plan coords: plot x 0..20 (left→right), y 0..30 (y = 0 is the road/front), z up, 1 unit = 1 ft. Use `env.W(x,y,z)` / `env.WL(x,y,z)` (lifted tile) and `env.scr(x,y,z)` → screen [x,y].
  Rooms (plan 20x30_2bhk): Living [1,3,12,13], Stairs [12,3,19,13], Kitchen [1,13,10,20], Toilet [13,13,19,20], Bedroom [1,20,11.5,29], Bedroom [11.5,20,19,29].
- 2D: `env.O` (`text`, `tag`, `label`, `counter`, `checklist`, `note`), `env.ctx`, `env.ring(p,t,t0)`, `env.slam(s,x,y,size,t,t0)`, `env.flash(t,t0,a)`, `env.U` (prog, bump, lerp, easeOut, backOut), `env.smooth`.
- Timing: `env.tl.start('S1_3')`, `env.tl.word('S1_3', 'setbacks')`, `env.tl.wordEnd(...)`. Lines and text are in `y01/timing.json`.
