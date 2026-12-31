// Y17 chapter 2 — Three layout options (S2_1–S2_9). Camera glides A → B → C (Y03 pattern). Each option gets a dark-glass label card and a soft
// dotted path; strengths = teal chips, weaknesses = grey chips. A: a light shaft opens in the middle. B: bedrooms on both sides light up with windows,
// short-corridor note. C: the upper floor lifts off (exploded view) over the stair; ground bedroom orange = elder / guest; "confirm with your engineer".
// [VERIFY: layouts vs typical plot widths and setbacks; upper-floor structure planned from day one — engineer]
import { glass, chip, TEAL, GREY, W, win } from './_y17.js';
export default (env) => {
  const { U, tl, O, BRAND, K, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const s = (k) => tl.start('S2_' + k);
  const B = { liv: w('S2_2', 'living'), kit: w('S2_2', 'kitchen'), bed: w('S2_2', 'bedrooms'), simple: w('S2_3', 'simple'), dark: w('S2_3', 'dark'), win: w('S2_3', 'windows'), shaft: w('S2_3', 'shaft'),
    both: w('S2_4', 'both'), outside: w('S2_4', 'outside'), width: w('S2_5', 'width'), corr: w('S2_5', 'corridors'), short: w('S2_5', 'short'),
    two: w('S2_6', 'two'), one: w('S2_6', 'one'), up: w('S2_6', 'upstairs'), elder: w('S2_7', 'elder'), priv: w('S2_7', 'privacy'),
    stair: w('S2_8', 'staircase'), struct: w('S2_8', 'structure'), conf: w('S2_8', 'confirm'), dep: w('S2_9', 'depends'), faces: w('S2_9', 'faces'), road: w('S2_9', 'road'), rules: w('S2_9', 'rules') };
  const C = K.cams;
  const keys = [HOLD(from + 0.8, Object.assign({}, C.wide, { s: 13.6, yaw: -0.5 })), HOLD(s(2) + 0.6, C.A), HOLD(s(3) - 0.2, Object.assign({}, C.A, { yaw: -0.65 })),
    HOLD(B.dark - 0.3, C.Amid), HOLD(s(4) - 0.4, Object.assign({}, C.Amid, { yaw: -0.3, s: 36 })),
    HOLD(s(4) + 1.0, C.B), HOLD(s(5) - 0.2, Object.assign({}, C.B, { yaw: -0.25 })), HOLD(s(5) + 1.0, Object.assign({}, C.B, { s: 26, fx: 39, fy: 22, yaw: -0.3, pitch: 1.12 })),
    HOLD(s(6) + 0.8, C.C), HOLD(B.two + 0.8, Object.assign({}, C.Cup)), HOLD(s(8) - 0.2, Object.assign({}, C.Cup, { yaw: -0.8 })),
    HOLD(s(8) + 1.0, Object.assign({}, C.Cup, { s: 20, fz: 5, fy: 18, fx: 76, tx: 1150, yaw: -0.7, pitch: 0.9 })), HOLD(s(9) + 0.4, Object.assign({}, C.wide, { s: 13.4, yaw: -0.5 })),
    HOLD(to + 0.4, Object.assign({}, C.wide, { s: 13.8, yaw: -0.35, pitch: 1.04 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    // A
    const fa = 1 - P(t, s(4) - 0.6, s(4)); K.paths.A.set(P(t, B.liv - 0.4, B.bed + 0.8), fa * 0.95);
    K.zones.aMid.set(P(t, B.dark - 0.2, B.dark + 0.3) * (1 - P(t, B.shaft - 0.2, B.shaft + 0.4)) * fa, 0.35); K.shaft.set(P(t, B.shaft - 0.4, B.shaft + 0.8) * (1 - P(t, s(4) + 0.6, s(4) + 1.2)));
    // B
    const fb = 1 - P(t, s(6) - 0.6, s(6)); K.paths.B.set(P(t, s(4) + 1.5, s(4) + 3.5), fb); K.paths.B2.set(P(t, s(4) + 2.5, s(4) + 3.8), fb);
    [0, 1, 2].forEach((j) => K.zones['bBed' + j].set(P(t, B.both - 0.2 + j * 0.15, B.both + 0.3 + j * 0.15) * (1 - P(t, s(5) - 0.3, s(5))), 0.4));
    K.houses[1].glowWindows(0.9 * P(t, B.outside, B.outside + 0.4) * (1 - P(t, s(5) - 0.3, s(5))));
    const co = P(t, B.corr - 0.2, B.corr + 0.3) * fb; K.zones.bCorr.set(co, 0.6); K.zones.bCorr2.set(co, 0.6);
    // C: exploded upper floor
    const fc = 1 - P(t, s(9) - 0.4, s(9) + 0.6); K.house.lift(P(t, B.two - 0.2, B.two + 1.2) * fc);
    K.paths.C.set(P(t, s(6) + 0.8, s(6) + 2.6), (1 - P(t, B.two, B.two + 0.6)));
    K.zones.cBed.set(P(t, B.one - 0.2, B.one + 0.3) * fc, 0.5); K.zones.cUpBeds.set(P(t, B.up - 0.3, B.up + 0.2) * (1 - P(t, B.elder - 0.2, B.elder + 0.2)) * fc, 0.45);
    K.zones.cUpBeds2.set(P(t, B.up - 0.3, B.up + 0.2) * (1 - P(t, B.elder - 0.2, B.elder + 0.2)) * fc, 0.45); K.zones.cStairs.set(P(t, B.stair - 0.2, B.stair + 0.3) * fc, 0.6);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Three layout options', from + 0.4);
    const la = P(t, from + 1.0, from + 1.4) * (1 - P(t, s(2) - 0.3, s(2)));
    [['A', 0, 10], ['B', 1, 16], ['C', 2, 10]].forEach(([q, i, x], k) => chip(env, q, env.scrK(i, x, -2.2, 0.5), la * P(t, from + 1.0 + k * 0.2, from + 1.3 + k * 0.2), BRAND.orange, 30));
    // A
    glass(env, 'OPTION A \u00B7 NARROWER PLOT', 'the long single floor', 'living \u2192 kitchen + dining \u2192 bedrooms', win(U, t, s(2) + 0.4, s(3) + 0.2), { y: 300, size: 42, a2: P(t, B.liv - 0.3, B.liv) });
    chip(env, '\u2713 simple to build', env.scrK(0, 10, 8, 7), win(U, t, B.simple, s(4) - 0.4), TEAL);
    chip(env, 'middle rooms can get dark', env.scrK(0, 4.8, 25.5, 7), win(U, t, B.dark, B.shaft + 0.2), GREY);
    glass(env, 'THE FIX', 'a window on a side setback', 'or a small open shaft', win(U, t, B.win, s(4) - 0.2), { y: 300, size: 42, kc: '#9FE3D6', a2: P(t, B.shaft - 0.4, B.shaft) });
    chip(env, 'open shaft', env.scr(...K.shaft.pos.slice(0, 2), 12), win(U, t, B.shaft + 0.4, s(4) - 0.2), TEAL);
    // B
    glass(env, 'OPTION B \u00B7 WIDER PLOT', 'the wide single floor', 'living + dining in the centre', win(U, t, s(4) + 0.4, s(5) + 0.1), { y: 300, size: 42 });
    chip(env, '\u2713 every bedroom: outside wall + window', env.scrK(1, 16, -2.5, 0.5), win(U, t, B.outside, s(5) - 0.1), TEAL, 22);
    chip(env, 'needs more plot width', env.scrK(1, 16, 8, 7), win(U, t, B.width, s(6) - 0.4), GREY);
    chip(env, 'keep corridors short', env.scrK(1, 9, 19, 7), win(U, t, B.corr + 0.2, s(6) - 0.4), GREY);
    // C
    glass(env, 'OPTION C \u00B7 NARROWER PLOT', 'two floors', 'ground: living, kitchen, 1 bedroom', win(U, t, s(6) + 0.4, s(7) - 0.1), { y: 300, size: 42, a2: P(t, B.one - 1.0, B.one - 0.6) });
    chip(env, 'two bedrooms upstairs', env.scr(...K.house.up(10, 20, 6)), win(U, t, B.up, s(8) - 0.2), GREY);
    chip(env, 'elder / guest', env.scrK(2, 10, 33.5, 4.5), win(U, t, B.elder, s(9) - 0.3), BRAND.orange, 26);
    chip(env, '\u2713 privacy upstairs', env.scr(...K.house.up(6, 8.5, 6)), win(U, t, B.priv, s(8) + 0.2), TEAL);
    chip(env, 'the stair takes space', env.scrK(2, 16, 17.5, 6), win(U, t, B.stair, s(9) - 0.3), GREY);
    glass(env, 'THE WEAKNESS', 'structure planned for the upper', 'floor from day one', win(U, t, B.struct - 0.2, s(9) - 0.2), { y: 300, size: 42 });
    pillE(t, '\u2713  Confirm with your engineer', B.conf, s(9) - 0.1);
    glass(env, 'THE RIGHT CHOICE DEPENDS ON', 'plot width \u00B7 which way it faces', 'the road \u00B7 your local rules', P(t, B.dep - 0.3, B.dep + 0.1) * f, { y: 300, size: 42, a2: P(t, B.road - 0.3, B.road) });
  }
  function pillE(t, s0, a, b) { const k = win(U, t, a, b); if (k <= 0.01) return; const { ctx } = env; ctx.save(); ctx.globalAlpha *= k; ctx.font = '700 40px "Cormorant"'; const ww = ctx.measureText(s0).width + 56, h = 70; const sc = U.backOut(Math.min(1, k));
    ctx.translate(960, 850); ctx.scale(sc, sc); ctx.fillStyle = TEAL; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 16; ctx.beginPath(); ctx.roundRect(-ww / 2, -h / 2, ww, h, h / 2); ctx.fill(); ctx.shadowBlur = 0;
    O.text(s0, 0, 2, 40, '#fff', 700, 'center', 1, 'Cormorant'); ctx.restore(); }
  return { from, to, keys, update, draw, words: ['simple', 'dark', 'shaft', 'both', 'window', 'corridors', 'upstairs', 'elder', 'privacy', 'confirm', 'engineer'] };
};
