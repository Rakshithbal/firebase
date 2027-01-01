// Y63 chapter 5 — Water, plaster and cracks (S5_1–S5_4). Rain streaks hit the outside face of the three samples, a plaster coat spreads on each with a blank
// tag "[plaster · as your engineer advises]" (S5_1–S5_2); on the RCC frame a fine red crack runs where a wall meets a column, a mesh strip lays across the
// joint in teal and plaster closes over it (S5_3); a delivery pallet lifts in, the chipped unit flags red, clean ones tick teal, a card points to the brick
// calculator video (S5_4). [VERIFY: plaster by wall material; outside walls; wall–column cracks + mesh; delivery checks — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples, Fr = C.frame;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { water: w('S5_1', 'water'), plaster: w('S5_1', 'plaster'), s2: tl.start('S5_2'), rain: w('S5_2', 'rain'), s3: tl.start('S5_3'), cracks: w('S5_3', 'cracks'), column: w('S5_3', 'column'),
    mesh: w('S5_3', 'mesh'), plaster3: w('S5_3', 'plaster'), needed: w('S5_3', 'needed'), s4: tl.start('S5_4'), check: w('S5_4', 'check'), edges: w('S5_4', 'edges'), broken: w('S5_4', 'broken'), calc: w('S5_4', 'calculator') };
  const keys = [HOLD(from + 0.6, cam(K.samples, { s: 30, yaw: -0.36 })), HOLD(B.plaster - 0.4, cam(K.samples, { s: 36, yaw: -0.12 })), HOLD(B.s2 + 0.2, cam(K.s1, { s: 46, yaw: -0.22 })),
    HOLD(B.s3 + 0.1, cam(K.frame, { s: 26, yaw: -0.3 })), HOLD(B.column - 0.3, cam(K.joint, { yaw: -0.24 })), HOLD(B.plaster3 - 0.4, cam(K.joint, { s: 52, yaw: -0.1 })),
    HOLD(B.s4 + 0.1, cam(K.pallet, { s: 48, yaw: -0.3 })), HOLD(B.broken - 0.5, cam(K.pallet, { s: 66, yaw: -0.14 })), HOLD(B.calc - 0.6, cam(K.pallet, { s: 62, yaw: -0.06 })), HOLD(to + 0.4, cam(K.pallet, { s: 62, yaw: 0 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const away = P(t, B.s4 - 0.6, B.s4 + 0.2);
    S.forEach((s, i) => s.set({ show: 1 - P(t, B.s3 - 0.6, B.s3 + 0.4), plaster: P(t, B.plaster - 0.3 + i * 0.4, B.plaster + 1.2 + i * 0.4), plasterGlow: i === 1 ? P(t, B.s2, B.s2 + 0.4) * (1 - P(t, B.s3 - 0.3, B.s3)) : 0 }));
    C.loose.forEach((u) => u.set({ show: 1 - away }));
    C.rain.set({ t, a: P(t, B.water - 0.4, B.water + 0.2) * (1 - P(t, B.s3 - 0.5, B.s3)) + P(t, B.rain - 0.3, B.rain) * 0 });
    Fr.set({ t, show: P(t, B.s3 - 0.8, B.s3), rise: 1, walls: [1, 1, 1], crack: P(t, B.cracks - 0.2, B.cracks + 1.2), mesh: P(t, B.mesh - 0.2, B.mesh + 0.6), plaster: P(t, B.plaster3 - 0.2, B.plaster3 + 1.0), roof: 0 });
    C.pallet.set({ show: P(t, B.check - 0.8, B.check + 0.2), tick: P(t, B.edges - 0.2, B.edges + 0.4), flag: P(t, B.broken - 0.3, B.broken + 0.2) });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Water, plaster and cracks', from + 0.4);
    note(env, P(t, B.water - 0.4, B.water) * (1 - P(t, B.s2 - 0.3, B.s2)), 'WATER AND PLASTER', [['each material soaks up water differently', INK], ['plaster and prep may need to change', '#FFB37E', P(t, B.plaster - 0.4, B.plaster)]], { w: 720 });
    chip(env, '[ plaster · as your engineer advises ]', S[1].top, P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), TEAL, 20, 24);
    note(env, P(t, B.rain - 0.5, B.rain) * (1 - P(t, B.s3 - 0.3, B.s3)), 'OUTSIDE WALLS', [['they take the rain', INK], ['ask what the plaster should be', TEAL]], { w: 560 });
    chip(env, 'wall meets column', Fr.crackAt, P(t, B.column - 0.1, B.column + 0.3) * (1 - P(t, B.mesh - 0.4, B.mesh)), RED, 60, 24);
    chip(env, 'mesh across the joint', Fr.crackAt, P(t, B.mesh + 0.2, B.mesh + 0.5) * (1 - P(t, B.s4 - 0.3, B.s4)), TEAL, 60, 24);
    note(env, P(t, B.cracks - 0.4, B.cracks) * (1 - P(t, B.s4 - 0.3, B.s4)), 'CRACKS OFTEN APPEAR', [['where a wall meets a column or beam', RED], ['mesh under the plaster can help', TEAL, P(t, B.mesh - 0.3, B.mesh + 0.1)], ['ask where it\'s needed', INK, P(t, B.needed - 0.4, B.needed)]], { w: 700 });
    note(env, P(t, B.check - 0.4, B.check) * (1 - P(t, B.calc - 0.8, B.calc - 0.4)), 'CHECK WHAT ARRIVES', [['clean edges · even shapes', TEAL, P(t, B.edges - 0.4, B.edges)], ['not many broken pieces', INK, P(t, B.broken - 0.4, B.broken)]], { w: 560 });
    chip(env, 'broken', C.pallet.chipAt, P(t, B.broken, B.broken + 0.3) * (1 - P(t, B.calc - 0.8, B.calc - 0.4)), RED, 50, 24);
    note(env, P(t, B.calc - 0.4, B.calc) * f, 'HOW MANY TO ORDER?', [['watch our brick calculator video', BRAND.orange]], { w: 640 });
  }
  return { from, to, keys, update, draw, words: ['water', 'plaster', 'rain', 'cracks', 'column', 'mesh', 'needed', 'check', 'edges', 'broken', 'calculator'] };
};
