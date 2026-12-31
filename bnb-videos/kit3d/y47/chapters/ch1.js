// Y47 chapter 1 — When to adjust (S1_1–S1_6). Calm open on the house + compass; then the rooms light up in turn with small problem markers on
// the narrator's words (dark study under a veil, a damp stain in the bath, a stuffy guest room, a cramped entrance full of boxes, a noisy
// bedroom); each gets a teal tick on "Fix those practical problems first"; the compass needle settles on the plan ("measured on site");
// a 3D sign rises in the front yard: "No structural work, please".
import { card, chip, wordOf, SOFT, TEAL, before } from './_y47.js';
export default (env) => {
  const { U, tl, O, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const C = K.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { tradition: w('S1_1', 'tradition'), s2: tl.start('S1_2'), guarantee: w('S1_2', 'guarantee'), worry: w('S1_2', 'worry'), s3: tl.start('S1_3'), notice: w('S1_3', 'notice'),
    dark: w('S1_3', 'dark'), damp: w('S1_3', 'damp'), stuffy: w('S1_3', 'stuffy'), entrance: w('S1_3', 'entrance'), cramped: w('S1_3', 'cramped'), bedroom: w('S1_3', 'bedroom'), noisy: w('S1_3', 'noisy'),
    s4: tl.start('S1_4'), fix: w('S1_4', 'fix'), first: w('S1_4', 'first'), same: w('S1_4', 'same'), s5: tl.start('S1_5'), consultant: w('S1_5', 'consultant'), visit: w('S1_5', 'visit'),
    directions: w('S1_5', 'directions'), measured: w('S1_5', 'measured'), guessed: w('S1_5', 'guessed'), s6: tl.start('S1_6'), structural: w('S1_6', 'structural'), good: w('S1_6', 'good') };
  const HS = Object.assign({}, C.house, { s: 20, yaw: -0.5, fx: 14.5, fy: 21, tx: 1180 });
  const SIGNV = Object.assign({}, C.house, { s: 50, yaw: -0.4, pitch: 0.72, fx: 19.4, fy: 4.0, fz: 4.2, tx: 1220, ty: 540 });
  const keys = [HOLD(from + 1.0, Object.assign({}, C.house, { s: 16.5, yaw: -0.42, fx: 9, tx: 1180 })), HOLD(B.s3 - 0.3, Object.assign({}, C.house, { s: 17, yaw: -0.52, fx: 9, tx: 1180 })),
    HOLD(B.s3 + 0.9, HS), HOLD(B.s4 - 0.2, Object.assign({}, HS, { yaw: -0.42, s: 20.5 })), HOLD(B.s4 + 1.0, Object.assign({}, HS, { yaw: -0.56, s: 21.5 })),
    HOLD(B.s5 + 0.9, Object.assign({}, C.compass, { s: 21, yaw: -0.45 })), HOLD(B.s6 - 0.3, Object.assign({}, C.compass, { s: 22, yaw: -0.36 })),
    HOLD(B.s6 + 0.9, SIGNV), HOLD(to + 0.4, Object.assign({}, SIGNV, { yaw: -0.52, s: 52 }))];
  const inWin = (t) => t >= from && t < to;
  // problem markers: [word time, room, chip text, chip point]
  const PR = [[B.dark, 'study', 'dark', [8, 19.5, K.ZF + 4.6]], [B.damp, 'bath', 'damp', [21.6, 16.8, K.ZF + 2.6]], [B.stuffy, 'guest', 'stuffy', [24, 10.2, K.ZF + 2.4]],
    [B.cramped, 'entrance', 'cramped', [7.0, 8.4, K.ZF + 2.6]], [B.noisy, 'bedroom', 'noisy', [19.0, 33.2, K.ZF + 2.4]]];
  function update(t) { if (!inWin(t)) return; before(K); const f = 1 - P(t, to - 0.6, to); K.compass.set(U.win(t, B.s5 - 1.2, B.s6 + 0.8, 0.9));
    const pf = 1 - P(t, B.s5 - 0.3, B.s5 + 0.6);
    PR.forEach(([t0, room]) => { const a = P(t, t0 - 0.25, t0 + 0.2) * pf; const fixed = P(t, B.fix + 0.1 * PR.findIndex((q) => q[1] === room), B.first + 0.2);
      K.roomsApi.floor(room, a * (1 - 0.6 * fixed), fixed > 0.5 ? TEAL : BRAND.orange, 0.45); });
    K.roomsApi.dark(P(t, B.dark - 0.3, B.dark + 0.2) * (1 - P(t, B.first, B.first + 0.8)) + 0.0);
    K.paint.stain(P(t, B.damp - 0.3, B.damp + 0.2) * (1 - P(t, B.first, B.first + 0.8)));
    K.compass.north(2 * Math.PI * 1.3 * (1 - env.smooth(P(t, B.visit - 0.3, B.measured + 0.6))) * P(t, B.s5 - 0.2, B.s5 + 0.3));
    K.sign.set(0, P(t, B.s6 - 0.1, B.s6 + 0.7) * f, 'nostruct', 19.4, 3.0, 0.36, 1.25); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 1, 'When to adjust', from + 0.4);
    const a1 = P(t, from + 3.2, from + 3.6) * (1 - P(t, B.s3 - 0.4, B.s3)); card(env, 'A CALM THOUGHT', ['A tradition many families follow', t > B.guarantee - 0.2 ? ['not a guarantee, no reason to worry', BRAND.orange] : ['', INK]], a1, { size: 44 });
    const pf = 1 - P(t, B.s5 - 0.4, B.s5);
    PR.forEach(([t0, room, s, p3], i) => { const a = P(t, t0 - 0.1, t0 + 0.25) * pf; const fixed = P(t, B.fix + 0.12 * i, B.fix + 0.12 * i + 0.3); chip(env, (fixed > 0.5 ? '\u2713 ' : '') + s, p3, a, fixed > 0.5 ? TEAL : BRAND.orange, -56, 24); });
    const a2 = P(t, B.s3 - 0.3, B.s3 + 0.1) * (1 - P(t, B.s4 - 0.4, B.s4)); card(env, 'START WITH WHAT YOU NOTICE', ['Dark, damp or stuffy?', 'Cramped or noisy?'], a2, { size: 44 });
    const a3 = P(t, B.s4 - 0.3, B.s4 + 0.1) * (1 - P(t, B.s5 - 0.4, B.s5)); card(env, 'FIRST', [['Fix the practical problems', TEAL], 'often the same way as tradition'], a3, { size: 44 });
    const a4 = P(t, B.s5 - 0.3, B.s5 + 0.1) * (1 - P(t, B.s6 - 0.4, B.s6)); card(env, 'IF VAASTU MATTERS TO YOU', ['A consultant visits the house', t > B.measured - 0.3 ? ['directions measured on site', BRAND.orange] : ['as it is', INK]], a4, { size: 44 });
    const a5 = P(t, B.structural - 0.3, B.structural + 0.1) * f; card(env, 'ASK CLEARLY', ['Suggestions that need', ['no structural work', TEAL]], a5, { size: 44 }); }
  return { from, to, keys, update, draw, words: ['tradition', 'guarantee', 'worry', 'notice', 'dark', 'damp', 'stuffy', 'entrance', 'cramped', 'bedroom', 'noisy', 'practical', 'problems', 'first', 'consultant', 'visit', 'measured', 'site', 'structural', 'understand'] };
};
