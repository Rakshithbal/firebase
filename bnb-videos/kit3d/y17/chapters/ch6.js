// Y17 chapter 6 — Close (S6_1–S6_2 + end card). The whole tile turns slowly with all three layouts; the checklist board rises again fully ticked;
// "the right room in the right place"; teal "get it checked by your engineer". The framework draws the BNB end card from T.endcard.
import { glass, pill, TEAL, W } from './_y17.js';
export default (env) => {
  const { U, tl, BRAND, K, HOLD, T } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard;
  const B = { right: w('S6_1', 'right'), place: w('S6_1', 'place'), s2: tl.start('S6_2'), pick: w('S6_2', 'pick'), checked: w('S6_2', 'checked') };
  const C = K.cams, close = { s: 13.2, yaw: -0.3, pitch: 0.86, tx: 1160, ty: 560, fx: 41, fy: 25, fz: 3 };
  const keys = [HOLD(from + 1.0, close), HOLD(B.s2, Object.assign({}, close, { s: 13.6, yaw: -0.2 })), HOLD(to - 0.4, Object.assign({}, close, { s: 14, yaw: -0.1, pitch: 0.9 }))];
  const inWin = (t) => t >= from && t < to + 0.5;
  function update(t) {
    if (!inWin(t)) return;
    env.tileRoot.rotation.y = 0.22 * U.easeInOut(P(t, from, to));
    K.checklist.set(P(t, B.pick - 0.4, B.pick + 0.4), 7, -1);
  }
  function draw(t) {
    if (!inWin(t) || t > to) return; const f = 1 - P(t, to - 0.5, to);
    glass(env, 'A GOOD 3BHK', 'the right room', 'in the right place', P(t, from + 0.6, from + 1.0) * (1 - P(t, B.s2 - 0.3, B.s2)), { y: 300, c2: BRAND.orange, a2: P(t, B.place - 0.6, B.place - 0.2) });
    glass(env, 'BEFORE YOU BUILD', 'pick the layout that suits', 'your plot and your family', P(t, B.s2, B.s2 + 0.4) * f, { y: 300 });
    pill(env, '\u2713  Get it checked by your engineer', P(t, B.checked - 0.4, B.checked) * f, TEAL);
  }
  return { from, to, keys, update, draw, words: ['right', 'place', 'layout', 'engineer'] };
};
