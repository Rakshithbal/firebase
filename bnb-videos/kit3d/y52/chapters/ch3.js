// Y52 chapter 3 — Symbols (S3_1–S3_6). Walls stay low so the inside reads: the stair block rises with an orange UP arrow over the flight (+ "UP"
// label); the bath fills with fitting blocks (toilet, basin, shower tray), the kitchen platform with its sink rises; the dashed loft outline lifts
// off the sheet into a slab hovering above the platform; the section mark A–A glows, a vertical plane slices the model and the front half drops
// (cut-away); a small step appears at the entrance with a level marker; the 3D "electrical" and "plumbing" sheets slide in behind, the legend
// board stands at the back corner. [VERIFY: stair, fixture, dashed-line, section-mark and level-mark conventions; separate drawings — engineer].
import { W, gcard, chip, win, lift, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { symbols: w('S3_1', 'symbols'), stairs: w('S3_1', 'stairs'), steps: w('S3_1', 'steps'), arrow: w('S3_1', 'arrow'), up: w('S3_1', 'up'), climb: w('S3_1', 'climb'),
    s2: tl.start('S3_2'), fittings: w('S3_2', 'fittings'), toilet: w('S3_2', 'toilet'), basin: w('S3_2', 'basin'), shower: w('S3_2', 'shower'), kitchen: w('S3_2', 'kitchen'), platform: w('S3_2', 'platform'), sink: w('S3_2', 'sink'),
    s3: tl.start('S3_3'), dashed: w('S3_3', 'dashed'), above: w('S3_3', 'above'), loft: w('S3_3', 'loft'),
    s4: tl.start('S3_4'), line: w('S3_4', 'line'), letter: w('S3_4', 'letter'), section: w('S3_4', 'section'), cut: w('S3_4', 'cut'),
    s5: tl.start('S3_5'), level: w('S3_5', 'level'), entrance: w('S3_5', 'entrance'), bathroom: w('S3_5', 'bathroom'),
    s6: tl.start('S3_6'), electrical: w('S3_6', 'electrical'), plumbing: w('S3_6', 'plumbing'), vary: w('S3_6', 'vary'), legend: w('S3_6', 'legend'), first: w('S3_6', 'first') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.hero, { s: 14, yaw: -0.45 })), HOLD(B.stairs - 0.2, Object.assign({}, C.hero, { s: 14.5, yaw: -0.6 })),
    HOLD(B.stairs + 1.0, Object.assign({}, C.lobby, { s: 30, yaw: -0.3, pitch: 0.72, fx: 18.5, fy: 12 })), HOLD(B.climb, Object.assign({}, C.lobby, { s: 31, yaw: -0.5, pitch: 0.72, fx: 18.5, fy: 12 })),
    HOLD(B.s2 + 0.4, Object.assign({}, C.bath, { s: 32, yaw: -0.8 })), HOLD(B.shower, Object.assign({}, C.bath, { s: 33, yaw: -0.95 })),
    HOLD(B.kitchen + 0.2, Object.assign({}, C.mid, { s: 28, yaw: 0.55, pitch: 0.8, fx: 6, fy: 23, tx: 1150 })), HOLD(B.s3 + 0.3, Object.assign({}, C.mid, { s: 28, yaw: 0.45, pitch: 0.8, fx: 6, fy: 23, tx: 1150 })),
    HOLD(B.above, Object.assign({}, C.mid, { s: 30, yaw: 0.5, pitch: 0.92, fx: 6, fy: 23, fz: 4, tx: 1150 })), HOLD(B.s4 - 0.3, Object.assign({}, C.mid, { s: 30, yaw: 0.35, pitch: 0.92, fx: 6, fy: 23, fz: 4, tx: 1150 })),
    HOLD(B.s4 + 0.9, Object.assign({}, C.mid, { s: 19, yaw: -0.25, pitch: 0.72, fy: 23, tx: 1130 })), HOLD(B.cut - 0.2, Object.assign({}, C.mid, { s: 19.5, yaw: -0.4, pitch: 0.8, fy: 23, tx: 1130 })),
    HOLD(B.s5 + 0.3, Object.assign({}, C.front, { s: 32, yaw: -0.55, pitch: 0.85, fx: 7.5, fy: 7.5, tx: 1150 })), HOLD(B.entrance, Object.assign({}, C.front, { s: 32, yaw: -0.4, pitch: 0.85, fx: 7.5, fy: 7.5, tx: 1150 })),
    HOLD(B.s6 + 0.6, { s: 17, yaw: -0.25, pitch: 1.02, tx: 1120, ty: 560, fx: 16, fy: 40, fz: 7 }), HOLD(to + 0.3, { s: 17.5, yaw: -0.1, pitch: 1.02, tx: 1120, ty: 560, fx: 16, fy: 40, fz: 7 })];
  const inWin = (t) => t >= from && t < to;
  const slideIn = (b, u, pos) => { b.g.position.copy(P.W(pos[0], pos[1] + 10 * (1 - env.smooth(u)), pos[2])); };
  function update(t) {
    if (!inWin(t)) return;
    const cut = pr(t, B.cut - 0.5, B.cut + 0.4) * (1 - pr(t, B.s5 - 0.4, B.s5 + 0.3));
    lift(P, 0.5, 0.6, { cut });
    P.stair.set(pr(t, B.stairs - 0.4, B.stairs + 0.4), pr(t, B.arrow - 0.3, B.arrow + 0.5));
    P.fittings.set(pr(t, B.fittings - 0.3, B.shower + 0.3), pr(t, B.platform - 0.4, B.platform + 0.3));
    P.loft.set(pr(t, B.dashed - 0.3, B.dashed + 0.6) * (1 - pr(t, B.s4 + 0.5, B.s4 + 1.0)), pr(t, B.above - 0.2, B.loft + 0.3) * (1 - pr(t, B.s4 + 0.5, B.s4 + 1.0)));
    P.section.set(pr(t, B.line - 0.2, B.letter + 0.3) * (1 - pr(t, B.s5 - 0.4, B.s5)), cut);
    P.level.set(pr(t, B.level - 0.3, B.level + 0.4), pr(t, B.level + 0.1, B.level + 0.6));
    const e = pr(t, B.electrical - 0.4, B.electrical + 0.6), pl = pr(t, B.plumbing - 0.4, B.plumbing + 0.6);
    P.boards.elec.set(e); slideIn(P.boards.elec, e, P.boards.elec.pos); P.boards.plumb.set(pl); slideIn(P.boards.plumb, pl, P.boards.plumb.pos);
    P.boards.legend.set(pr(t, B.legend - 0.5, B.legend + 0.1));
    P.cutFront(cut);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Symbols', from + 0.4);
    const sa = win(env, t, B.steps - 0.3, B.s2 - 0.1) * f; gcard(env, sa, 'STAIRS', [['a row of steps + an arrow', INK], ['"up" = the way you climb', BRAND.orange, pr(t, B.up - 0.3, B.up)]], { size: 44 });
    chip(env, 'UP', [18.5, 13.6, 6.6], win(env, t, B.up - 0.2, B.s2 + 0.3) * f, BRAND.orange, 30);
    chip(env, 'A', [1.2, 23.2, 2.4], win(env, t, B.letter, B.s5 - 0.2) * f, BRAND.orange, 30); chip(env, 'A', [28.8, 23.2, 2.4], win(env, t, B.letter, B.s5 - 0.2) * f, BRAND.orange, 30);
    chip(env, 'toilet', [25.9, 25.4, 3.2], win(env, t, B.toilet, B.kitchen) * f, '#5A2A12', 24); chip(env, 'basin', [22.2, 26.1, 3.6], win(env, t, B.basin, B.kitchen) * f, '#5A2A12', 24);
    chip(env, 'shower area', [25.4, 20.8, 1.6], win(env, t, B.shower, B.kitchen) * f, '#5A2A12', 24);
    chip(env, 'platform', [4.4, 21.5, 3.6], win(env, t, B.platform, B.s3) * f, '#5A2A12', 24); chip(env, 'sink', [4.4, 24.7, 3.6], win(env, t, B.sink - 0.1, B.s3) * f, '#5A2A12', 24);
    const la = win(env, t, B.dashed, B.s4 - 0.2) * f; gcard(env, la, 'DASHED LINES', [['something above', BRAND.orange, pr(t, B.above - 0.3, B.above)], ['a loft, a beam, a sunshade', INK, pr(t, B.loft - 0.3, B.loft)]], { size: 44 });
    const ca = win(env, t, B.section - 0.2, B.s5 - 0.2) * f; gcard(env, ca, 'SECTION MARK', [['another drawing shows', INK], ['the house cut open here', BRAND.orange, pr(t, B.cut - 0.3, B.cut)]], { size: 44 });
    chip(env, 'level change', [6.5, 6.9, 3.2], win(env, t, B.level + 0.2, B.s6) * f, BRAND.orange, 26);
    chip(env, 'electrical', [6, 42.6, 15], win(env, t, B.electrical + 0.3, to) * f, '#5A2A12', 24); chip(env, 'plumbing', [16.5, 42.6, 15], win(env, t, B.plumbing + 0.3, to) * f, '#5A2A12', 24);
    const ga = win(env, t, B.legend - 0.2, to) * f; gcard(env, ga, 'SYMBOLS VARY', [['read the legend first', TEAL]], { size: 46 });
  }
  return { from, to, keys, update, draw, words: ['symbols', 'stairs', 'arrow', 'up', 'fittings', 'toilet', 'basin', 'shower', 'platform', 'sink', 'dashed', 'above', 'loft', 'section', 'cut', 'level', 'electrical', 'plumbing', 'legend'] };
};
