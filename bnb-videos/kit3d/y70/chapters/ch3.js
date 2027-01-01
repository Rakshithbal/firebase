// Y70 chapter 3 — Stages and inspections (S3_1–S3_5). The stage tiles light one by one on "foundation", "slab", "walls", "finishing" (example stages).
// S3_2 the foundation is done: tile 1 glows orange ("ask for the next release"). S3_3 the inspection clipboard hovers over it and ticks it teal.
// S3_4 only then the vault door opens and one stack slides to the tile; "to you / to the builder" chips; the slab stage follows the same way.
// S3_5 the third release waits in red beside an empty BILLS slot in the document tray; a sample bill drops in and the stack moves on in teal.
// [VERIFY: typical stages (examples only); inspection, photos, bills or engineer's certificate before release; who the money is paid to — bank]
import { W, note, chip, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { s1: tl.start('S3_1'), mile: w('S3_1', 'milestones'), fnd: w('S3_1', 'foundation'), slab: w('S3_1', 'slab'), walls: w('S3_1', 'walls'), fin: w('S3_1', 'finishing'),
    s2: tl.start('S3_2'), done: w('S3_2', 'done'), rel: w('S3_2', 'release'), s3: tl.start('S3_3'), insp: w('S3_3', 'inspect'), photos: w('S3_3', 'photos'), cert: w('S3_3', 'certificate'),
    s4: tl.start('S3_4'), paid: w('S3_4', 'paid'), you: w('S3_4', 'you'), bldr: w('S3_4', 'builder'), s5: tl.start('S3_5'), plan: w('S3_5', 'plan'), bills: w('S3_5', 'bills'), waits: w('S3_5', 'waits'), paper: w('S3_5', 'paper') };
  const K = S.cams;
  const tR0 = B.paid - 0.6, tR1 = B.bldr + 0.2, tR2 = B.paper + 0.1;   // releases: foundation, slab, walls
  const keys = [HOLD(from + 0.6, Object.assign({}, K.rail, { s: 36, yaw: -0.36 })), HOLD(B.fin + 0.4, Object.assign({}, K.rail, { s: 38, yaw: -0.22 })),
    HOLD(B.s2 + 0.9, Object.assign({}, K.rail, { s: 56, yaw: -0.3, fx: 9.5, fy: 15.5, fz: 2.2 })), HOLD(B.s3 + 0.2, Object.assign({}, K.rail, { s: 58, yaw: -0.22, fx: 9.5, fy: 15.5, fz: 2.2 })),
    HOLD(B.cert - 0.2, Object.assign({}, K.rail, { s: 58, yaw: -0.18, fx: 9.5, fy: 15.5, fz: 2.2 })), HOLD(B.s4 + 0.4, Object.assign({}, K.railVault, { s: 34, yaw: -0.38, fx: 10, fy: 20 })),
    HOLD(B.bldr + 0.6, Object.assign({}, K.railVault, { s: 34, yaw: -0.28, fx: 12, fy: 20 })), HOLD(B.s5 + 1.0, Object.assign({}, K.tray, { s: 48, yaw: -0.32, fx: 9, fy: 18.5, fz: 2 })),
    HOLD(B.paper - 0.4, Object.assign({}, K.tray, { s: 48, yaw: -0.24, fx: 9, fy: 18.5, fz: 2 })), HOLD(B.paper + 0.9, Object.assign({}, K.hero, { s: 26, yaw: -0.36, fx: 15, fy: 19, fz: 3.5 })), HOLD(to + 0.5, Object.assign({}, K.hero, { s: 27, yaw: -0.3, fx: 15, fy: 19, fz: 3.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const u0 = P(t, tR0, tR0 + 1.4), u1 = P(t, tR1, tR1 + 1.4), u2 = P(t, tR2, tR2 + 1.4);
    const wait = P(t, B.s5 + 0.6, B.s5 + 1.2) * (1 - P(t, B.paper - 0.1, B.paper + 0.2));
    const open = Math.max(P(t, tR0 - 0.5, tR0) * (1 - P(t, tR0 + 1.0, tR0 + 1.5)), P(t, tR1 - 0.5, tR1) * (1 - P(t, tR1 + 1.0, tR1 + 1.5)), P(t, B.s5 + 0.2, B.s5 + 0.7) * (1 - P(t, tR2 + 1.0, tR2 + 1.5)));
    S.vault.set(1, open, 0.5 * (U.bump(t, tR0, 0.5) + U.bump(t, tR1, 0.5)));
    S.stackGo(0, u0, { glow: U.bump(t, tR0 + 1.4, 0.5) }); S.stackGo(1, u1, { glow: U.bump(t, tR1 + 1.4, 0.5) });
    S.stackGo(2, wait > 0.01 && u2 <= 0 ? 0.24 * P(t, B.s5 + 0.6, B.s5 + 1.2) : Math.max(u2, 0.24 * (t > B.s5 + 1.2 ? 1 : 0)), Object.assign({ tint: [u2 > 0 ? TEAL : RED, Math.max(wait, U.bump(t, tR2 + 1.2, 0.8) * 0.8)], glow: wait * 0.6 }, u2 <= 0.3 && t > B.s5 + 0.6 ? { s: 0.36 + 0.5 * P(t, B.s5 + 0.6, B.s5 + 1.2) } : {}));
    S.stackGo(3, 0);
    // house: foundation done at the start, slab after release 2, walls after release 3
    S.house.set(2 + 2 * P(t, tR1 + 1.2, tR1 + 3.2) + P(t, tR2 + 1.2, tR2 + 3.0));
    const lit = (i, t0) => U.bump(t, t0 + 0.2, 0.5) > 0.3;
    const st = [u0 >= 1 || t > B.insp + 1.2 ? 2 : (t > B.done - 0.2 || lit(0, B.fnd)) ? 1 : 0, u1 >= 1 ? 2 : (t > B.you || lit(1, B.slab)) ? 1 : 0, u2 >= 1 ? 2 : wait > 0.3 ? 3 : lit(2, B.walls) ? 1 : 0, lit(3, B.fin) ? 1 : 0];
    S.rail.set({ k: 1, st, lamp: [P(t, B.insp + 0.6, B.insp + 1.2), P(t, B.you + 0.6, B.you + 1.2), P(t, tR2 - 0.5, tR2), 0] });
    S.own.set(1, S.rail.pad(0.18), { count: 2.5 });
    // clipboard: over tile 0 (S3_3 ticks), then over tile 1 quickly before the slab release
    const cbA = P(t, B.insp - 0.6, B.insp) * (1 - P(t, B.s4 + 0.2, B.s4 + 0.6)) + P(t, B.paid, B.paid + 0.3) * (1 - P(t, B.you + 1.2, B.you + 1.6));
    const onSecond = t > B.s4 + 0.4;
    S.clipboard.set(cbA, S.rail.tileAt(onSecond ? 1 : 0, 3.2), onSecond ? P(t, B.you - 0.4, B.you + 0.4) : P(t, B.photos - 0.2, B.cert + 0.4));
    S.tray.set(1, [1, P(t, B.plan - 0.3, B.plan + 0.2), P(t, B.plan + 0.2, B.plan + 0.7), P(t, B.paper - 0.4, B.paper)], [0, 0, 0, wait], [0, 0, 0, P(t, B.paper, B.paper + 0.3) * (1 - P(t, to - 0.6, to))]);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Stages and inspections', from + 0.4);
    note(env, P(t, B.s1 + 1.0, B.s1 + 1.4) * (1 - P(t, B.s2 - 0.3, B.s2)), 'AGREE MILESTONES', [['with your bank', INK], ['foundation \u00B7 slab \u00B7 walls \u2026', BRAND.orange, P(t, B.fnd - 0.3, B.fnd)]], { sub: 'examples only \u00B7 [your bank sets the stages]' });
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), 'STAGE DONE?', [['ask for the next release', BRAND.orange]]);
    note(env, P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), 'THE BANK MAY CHECK', [['inspection \u00B7 photos \u00B7 bills', INK], ['engineer\u2019s certificate', '#7FE0D6', P(t, B.cert - 0.4, B.cert)]], { kc: TEAL, sub: '[confirm with your bank]' });
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), 'THEN THE MONEY IS PAID', [['after the check', BRAND.orange]], { sub: 'to you, or to the builder \u00B7 [your bank decides]' });
    chip(env, 'to you?', S.rail.tileAt(0, 3.4), P(t, B.you - 0.2, B.you + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), '#51607A', 10, 22, -40);
    chip(env, 'to the builder?', S.rail.tileAt(1, 3.4), P(t, B.bldr - 0.2, B.bldr + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), '#51607A', 10, 22, 40);
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.3) * f, 'KEEP PAPERS IN ORDER', [['plan \u00B7 estimate \u00B7 bills', INK], ['no release waits', '#7FE0D6', P(t, B.paper - 0.4, B.paper)]], { kc: TEAL });
    chip(env, 'missing paper', S.tray.slot(3, 3.4), P(t, B.s5 + 0.8, B.s5 + 1.2) * (1 - P(t, B.paper - 0.2, B.paper + 0.1)), RED, 10, 22);
  }
  return { from, to, keys, update, draw, words: ['stages', 'milestones', 'foundation', 'slab', 'walls', 'finishing', 'release', 'inspect', 'certificate', 'paid', 'paper'] };
};
