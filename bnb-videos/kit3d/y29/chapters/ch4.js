// Y29 chapter 4 — Structure (S4_1–S4_5). S4_2 side version in cut-away: the homes turn translucent and lift, footings + column stubs glow under them;
// the unit shifts apart on "separate", settles a touch differently on "settle", the dashed joint glows orange on "joint"; the soil board + core
// rise on "soil"; S4_3 ground-floor version: a column grid glows from footing to roof; S4_4 side version: a dashed ghost floor appears over the unit;
// S4_5 a "watch next: G+2 with rental floors" card (Y16). [VERIFY: attached vs separate + the joint; foundation / columns for two or a future floor — engineer].
import { W, GREY } from './_ui.js';
import { note, chip, layoutAt, TEAL } from './_r.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, R, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { s1: tl.start('S4_1'), opt: w('S4_1', 'option'), s2: tl.start('S4_2'), att: w('S4_2', 'attached'), sep: w('S4_2', 'separate'), save: w('S4_2', 'save'), settle: w('S4_2', 'settle'), dec: w('S4_2', 'decide'), soil: w('S4_2', 'soil'), joint: w('S4_2', 'joint'),
    s3: tl.start('S4_3'), two: w('S4_3', 'twofloor'), found: w('S4_3', 'foundation'), both: w('S4_3', 'both'), soil3: w('S4_3', 'soil'),
    s4: tl.start('S4_4'), add: w('S4_4', 'add'), now: w('S4_4', 'now'), carry: w('S4_4', 'carry'), conf: w('S4_4', 'confirm'), s5: tl.start('S4_5'), watch: w('S4_5', 'watch') };
  const { famS, rentS, rentG, famG } = R.homes;
  const SEQ = [[from, 'side'], [B.s3 - 0.3, 'gf'], [B.s4 - 0.3, 'side']];
  const C = R.cams;
  const keys = [HOLD(from + 0.8, Object.assign({}, C.wide, { s: 14.5, yaw: -0.4 })), HOLD(B.s2 - 0.1, Object.assign({}, C.wide, { s: 14.8, yaw: -0.46 })),
    HOLD(B.s2 + 1.0, Object.assign({}, C.side, { s: 16.5, yaw: -0.7, pitch: 0.86, fy: 24, fz: 4 })), HOLD(B.soil - 0.5, Object.assign({}, C.side, { s: 16.8, yaw: -0.62, pitch: 0.86, fy: 24, fz: 4 })),
    HOLD(B.soil + 0.6, Object.assign({}, C.yard, { s: 21, pitch: 1.0, fx: 11, fy: 0, fz: 4, tx: 1180 })), HOLD(B.s3 - 0.3, Object.assign({}, C.yard, { s: 21.3, yaw: -0.42, pitch: 1.0, fx: 11, fy: 0, fz: 4, tx: 1180 })),
    HOLD(B.s3 + 0.9, Object.assign({}, C.hero, { s: 13.5, yaw: -0.5, fz: 8, tx: 1150 })), HOLD(B.s4 - 0.3, Object.assign({}, C.hero, { s: 13.8, yaw: -0.62, fz: 8, tx: 1150 })),
    HOLD(B.s4 + 0.9, Object.assign({}, C.side, { s: 15, yaw: -0.82, fy: 26, fz: 7 })), HOLD(B.s5 - 0.3, Object.assign({}, C.side, { s: 15.3, yaw: -0.74, fy: 26, fz: 7 })),
    HOLD(B.s5 + 0.9, Object.assign({}, C.hero, { s: 13.5, yaw: -0.85, tx: 1250 })), HOLD(to + 0.6, Object.assign({}, C.hero, { s: 13.8, yaw: -0.78, tx: 1250 }))];
  const inWin = (t) => t >= from && t < to;
  let cur = 'side';
  function update(t) {
    if (!inWin(t)) return; cur = layoutAt(env, t, SEQ, 1.0);
    [rentS, rentG].forEach((h) => h.tint(R.RENT, 0.6)); [famS, famG].forEach((h) => h.tint(R.FAM, 0.3)); R.path.set('side', cur === 'side' ? 1 : 0);
    if (t < B.s3 - 0.2) { const cut = P(t, B.s2 - 0.2, B.s2 + 1.0) * (1 - P(t, B.s3 - 1.0, B.s3 - 0.2)); R.ghost.set(0.65 * cut); R.struct.side(cut); famS.lift(3.4 * U.easeInOut(cut));
      const dx = 1.6 * U.easeInOut(P(t, B.sep - 0.3, B.sep + 0.6) * (1 - P(t, B.dec - 0.4, B.dec + 0.4))); const st = 0.7 * Math.sin(Math.PI * P(t, B.settle - 0.2, B.settle + 0.8));
      rentS.lift(3.4 * U.easeInOut(cut) - st); rentS.shift(dx); R.struct.shiftR(dx); R.struct.joint(P(t, B.joint - 0.3, B.joint + 0.2) + 0.5 * P(t, B.sep, B.sep + 0.4) * (1 - P(t, B.dec - 0.4, B.dec)));
      R.boards.soil.set(P(t, B.soil - 0.4, B.soil + 0.4) * (1 - P(t, B.s3 - 0.6, B.s3 - 0.2))); R.core.set(P(t, B.soil - 0.2, B.soil + 0.5) * (1 - P(t, B.s3 - 0.6, B.s3 - 0.2))); }
    if (cur === 'gf' && t < B.s4) { const g = P(t, B.s3 + 0.4, B.s3 + 1.2) * (1 - P(t, B.s4 - 0.6, B.s4 - 0.2)); R.ghost.set(0.65 * g); R.struct.gf(P(t, B.found - 0.4, B.both + 0.6) * (1 - P(t, B.s4 - 0.6, B.s4 - 0.2)));
      R.boards.soil.set(P(t, B.soil3 - 0.4, B.soil3 + 0.4) * (1 - P(t, B.s4 - 0.6, B.s4 - 0.2))); R.core.set(P(t, B.soil3 - 0.2, B.soil3 + 0.4) * (1 - P(t, B.s4 - 0.6, B.s4 - 0.2))); }
    if (t > B.s4 - 0.3) { R.struct.ghostFloor(P(t, B.add - 0.2, B.add + 0.8) * (1 - P(t, to - 0.8, to))); const fa = P(t, B.carry - 0.4, B.carry + 0.4) * (1 - P(t, B.s5 - 0.3, B.s5 + 0.3)); R.ghost.set(0.55 * fa); R.struct.side(fa); }
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Structure', from + 0.4);
    const a1 = P(t, B.opt - 0.6, B.opt - 0.2) * (1 - P(t, B.s2 - 0.3, B.s2)) * f;
    if (a1 > 0.01) note(env, a1, 'THE STRUCTURE', [{ s: 'depends on the option', size: 40 }, { s: 'you chose', size: 40, c: BRAND.orange }], { w: 500 });
    const a2 = P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)) * f;
    if (a2 > 0.01) note(env, a2, 'ATTACHED OR SEPARATE?', [{ s: 'attached may save a wall', size: 34, a: P(t, B.save - 0.3, B.save) }, { s: 'but may settle differently', size: 34, c: '#FFD2CA', a: P(t, B.settle - 0.3, B.settle) },
      { s: 'your engineer decides', size: 38, c: BRAND.orange, a: P(t, B.dec - 0.3, B.dec), tick: P(t, B.dec, B.dec + 0.3) }, { s: 'from the soil, and designs the joint', size: 28, c: '#E9DED3', a: P(t, B.joint - 0.5, B.joint) }], { w: 580 });
    chip(env, 'attached', [19.6, 28, 13.5], '#2F5F92', P(t, B.att, B.att + 0.3) * (1 - P(t, B.sep - 0.3, B.sep)) * f, 22);
    chip(env, 'separate', [21, 28, 13.5], '#2F5F92', P(t, B.sep, B.sep + 0.3) * (1 - P(t, B.dec - 0.3, B.dec)) * f, 22);
    chip(env, 'joint', R.struct.jointPt, BRAND.orange, P(t, B.joint, B.joint + 0.3) * (1 - P(t, B.s3 - 0.4, B.s3)) * f, 22, 0);
    chip(env, 'footings', [10.5, 8.5, 1.2], BRAND.orange, P(t, B.s2 + 1.2, B.s2 + 1.5) * (1 - P(t, B.sep - 0.4, B.sep)) * f, 20, 30);
    const a3 = P(t, B.s3 + 0.3, B.s3 + 0.7) * (1 - P(t, B.s4 - 0.3, B.s4)) * f;
    if (a3 > 0.01) note(env, a3, 'GROUND-FLOOR UNIT + FAMILY ABOVE', [{ s: 'a two-floor building', size: 40, a: P(t, B.two - 0.3, B.two) }, { s: 'foundation + columns', size: 36, a: P(t, B.found - 0.3, B.found), tick: P(t, B.both, B.both + 0.3) },
      { s: 'for both floors, from the start', size: 32, c: BRAND.orange, a: P(t, B.both - 0.3, B.both) }, { s: 'based on a soil check', size: 30, c: '#E9DED3', a: P(t, B.soil3 - 0.3, B.soil3) }], { w: 600 });
    chip(env, 'column grid', [21.9, 8.5, 2 * R.H + 1.5], BRAND.orange, P(t, B.both, B.both + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)) * f, 22);
    const a4 = P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)) * f;
    if (a4 > 0.01) note(env, a4, 'A FLOOR ON TOP ONE DAY?', [{ s: 'tell your engineer now', size: 38, c: BRAND.orange, a: P(t, B.now - 0.3, B.now), tick: P(t, B.now, B.now + 0.3) },
      { s: 'a foundation for one floor', size: 32, a: P(t, B.carry - 0.8, B.carry - 0.4) }, { s: 'may not carry two', size: 32, c: '#FFD2CA', a: P(t, B.carry - 0.3, B.carry) },
      { s: '[confirm with your engineer]', size: 22, f: 'Inter', c: GREY, a: P(t, B.conf - 0.3, B.conf) }], { w: 560 });
    chip(env, 'future floor?', R.struct.ghostPt, BRAND.orange, P(t, B.add + 0.3, B.add + 0.6) * (1 - P(t, B.s5 - 0.3, B.s5)) * f, 22);
    const a5 = P(t, B.s5 - 0.1, B.s5 + 0.3) * f;
    if (a5 > 0.01) { note(env, a5, 'STACKED RENTAL FLOORS?', [{ s: 'watch our', size: 36, c: '#E9DED3' }, { s: 'G+2 rental floors video', size: 40, c: BRAND.orange, a: P(t, B.watch - 0.3, B.watch) }], { w: 540 }); }
  }
  return { from, to, keys, update, draw, words: ['attached', 'separate', 'settle', 'engineer', 'soil', 'joint', 'twofloor', 'both', 'now', 'carry', 'watch'] };
};
