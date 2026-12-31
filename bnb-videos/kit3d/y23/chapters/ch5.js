// Y23 chapter 5 — On site (S5_1–S5_4). A bar bends cold round a teal pin on a bench; a flame by a second bar turns red, gets a cross and fades.
// A column cage rises on its footing and cover blocks click onto it; a "before the pour" board ticks grade · size · number of bars · spacing;
// concrete rises round the cage only after the last tick; card links to the foundation mistakes video.
// [VERIFY: cold bending / no heating; laps and cover as per drawing; pre-pour inspection points — engineer]
import { W, chip, note, cross, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { s1: tl.start('S5_1'), bent: w('S5_1', 'bent'), drawing: w('S5_1', 'drawing'), heating: w('S5_1', 'heating'), easier: w('S5_1', 'easier'),
    s2: tl.start('S5_2'), overlaps: w('S5_2', 'overlaps'), cover: w('S5_2', 'cover'), formwork: w('S5_2', 'formwork'), s3: tl.start('S5_3'), concrete: w('S5_3', 'concrete'),
    grade: w('S5_3', 'grade'), size: w('S5_3', 'size'), number: w('S5_3', 'number'), spacing: w('S5_3', 'spacing'), s4: tl.start('S5_4'), covered: w('S5_4', 'covered'), again: w('S5_4', 'again'), foundation: w('S5_4', 'foundation') };
  const keys = [HOLD(from + 0.6, Object.assign({}, K.bend, { s: 56, yaw: 0.5 })), HOLD(B.s1 + 1.0, K.bend), HOLD(B.heating - 0.2, Object.assign({}, K.bend, { fx: 10.5, s: 76, yaw: 0.05 })),
    HOLD(B.s2 + 0.6, K.cage), HOLD(B.cover + 0.4, Object.assign({}, K.cage, { s: 58, fz: 5.4, fx: 17, fy: 14 })), HOLD(B.s3 + 0.6, Object.assign({}, K.cage, { s: 50, fx: 20.5, fy: 12, fz: 4, yaw: -0.3 })),
    HOLD(B.s4 + 0.2, Object.assign({}, K.cage, { s: 50, fx: 20.5, fy: 12, fz: 4, yaw: -0.2 })), HOLD(to + 0.6, Object.assign({}, K.cage, { s: 46, fx: 19.5, fy: 13, fz: 4, yaw: -0.45 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const ba = P(t, from + 0.2, B.s1 + 0.5) * (1 - P(t, B.s2 - 0.2, B.s2 + 0.5));
    const fl = P(t, B.heating - 0.3, B.heating + 0.2) * (1 - P(t, B.easier + 0.6, B.s2 - 0.3));
    S.bend.set(ba, 1.57 * U.easeInOut(P(t, B.bent - 0.3, B.drawing + 0.3)), fl, P(t, B.heating + 0.3, B.heating + 0.7), t);
    const n = P(t, B.grade - 0.1, B.grade + 0.3) + P(t, B.size - 0.1, B.size + 0.3) + P(t, B.number - 0.1, B.number + 0.3) + P(t, B.spacing - 0.1, B.spacing + 0.3);
    S.cage.set(P(t, B.s2 - 0.4, B.s2 + 0.4), P(t, B.s2 - 0.2, B.overlaps + 0.4), P(t, B.cover - 0.3, B.cover + 0.9), P(t, Math.max(B.s4, B.spacing + 0.6), B.covered + 0.4));
    S.pour.set(P(t, B.s3 - 0.3, B.s3 + 0.4)); S.pour.redraw('p' + Math.round(n * 10), n);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'On site', from + 0.4);
    note(env, P(t, B.bent - 0.4, B.bent) * (1 - P(t, B.s2 - 0.3, B.s2)), 'CUT AND BENT AS PER THE DRAWING', [['bend cold', TEAL], ['no heating to make it easier', '#FFD2CA', P(t, B.heating - 0.3, B.heating)]], { w: 680 });
    chip(env, 'cold bend', S.bend.pinPt, P(t, B.bent, B.bent + 0.3) * (1 - P(t, B.s2 - 0.4, B.s2)), TEAL, 20, 24);
    const fa = P(t, B.heating, B.heating + 0.2) * (1 - P(t, B.easier + 0.6, B.s2 - 0.3));
    if (fa > 0) { const p = env.scr(...S.bend.flamePt); ctx.save(); ctx.globalAlpha *= fa; cross(ctx, p[0] + 70, p[1] - 30, P(t, B.heating + 0.4, B.heating + 0.8), RED, 1.4); ctx.restore(); chip(env, 'no heating', S.bend.flamePt, fa, RED, 70, 24); }
    note(env, P(t, B.overlaps - 0.4, B.overlaps) * (1 - P(t, B.s3 - 0.3, B.s3)), 'OVERLAPS + COVER BLOCKS', [['follow the drawing too', TEAL, P(t, B.formwork - 0.6, B.formwork)]], { sub: '[VERIFY with your engineer]' });
    chip(env, 'cover blocks', S.cage.coverPt, P(t, B.cover + 0.3, B.cover + 0.6) * (1 - P(t, B.s3 - 0.3, B.s3)), '#2F5F92', 0, 22, -120);
    note(env, P(t, B.concrete - 0.4, B.concrete) * (1 - P(t, B.s4 - 0.3, B.s4)), 'BEFORE ANY CONCRETE', [['your engineer checks the steel', BRAND.orange]], { w: 640 });
    note(env, P(t, B.covered - 0.4, B.covered) * (1 - P(t, B.foundation - 0.6, B.foundation - 0.2)), "ONCE IT'S COVERED", [["you can't see it again", BRAND.orange]]);
    const la = P(t, B.foundation - 0.4, B.foundation) * f;
    note(env, la, 'WATCH NEXT', [['Foundation mistakes', INK]], { w: 520 });
  }
  return { from, to, keys, update, draw, words: ['bent', 'cold', 'heating', 'overlaps', 'cover', 'grade', 'size', 'number', 'spacing', 'covered', 'foundation'] };
};
