// Y28 chapter 6 — Close (S6_1–S6_3). Split view: both options settle side by side; option A's courtyard shaft and option B's side passage pulse
// once; the checklist 3D board (choose first · buildable strip · light in the middle · own entry for tenants · parking for all) lands in front of A;
// then the framework's BNB end card. "Confirm with your engineer and local authority".
import { W, gcard, win, SPLIT, LABEL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P, P2, T } = env;
  const w = W(env), pr = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard;
  const B = { decide: w('S6_1', 'decide'), bigger: w('S6_1', 'bigger'), rental: w('S6_1', 'rental'), s2: tl.start('S6_2'), strip: w('S6_2', 'strip'), light: w('S6_2', 'light'), tenants: w('S6_2', 'tenants'), parking: w('S6_2', 'parking'),
    s3: tl.start('S6_3'), eng: w('S6_3', 'engineer'), auth: w('S6_3', 'authority') };
  const keys = [HOLD(from + 0.9, Object.assign({}, SPLIT, { yaw: -0.45 })), HOLD(B.s2 - 0.3, Object.assign({}, SPLIT, { yaw: -0.25 })),
    HOLD(B.s2 + 0.9, P.boardCam(P.boards.check, { s: 34, yaw: -0.2, tx: 1180, ty: 520 })), HOLD(B.s3 + 0.3, P.boardCam(P.boards.check, { s: 35, yaw: -0.05, tx: 1180, ty: 520 })),
    HOLD(B.s3 + 1.5, Object.assign({}, SPLIT, { s: 12, yaw: -0.3 })), HOLD(to, Object.assign({}, SPLIT, { s: 12, yaw: -0.12 }))];
  function update(t) {
    if (t < from || t >= to + 2) return;
    env.split(pr(t, from - 0.2, from + 1.0));
    P.court.set(1); P2.court.set(1); P2.rentalUnit.set(1, 0.6); P2.passage.set(1, 0.5 + 0.5 * U.bump(t, B.rental + 0.3, 0.5)); P2.passArrow.set(pr(t, B.rental, B.rental + 0.8));
    P.boards.family.set(pr(t, B.bigger - 0.3, B.bigger + 0.2) * (1 - pr(t, B.s2 + 0.1, B.s2 + 0.4))); P2.boards.rental.set(pr(t, B.rental - 0.3, B.rental + 0.2));
    P.boards.check.set(pr(t, B.s2 + 0.5, B.s2 + 1.0) * (1 - pr(t, B.s3 + 1.2, B.s3 + 1.6)));
  }
  function draw(t) {
    if (t < from || t >= to) return; const f = 1 - pr(t, to - 0.8, to - 0.2);
    const da = win(env, t, B.decide - 0.2, B.s2 + 0.3) * f;
    gcard(env, da, 'ON 30×50, DECIDE FIRST', [['a bigger family home', INK, pr(t, B.bigger - 0.3, B.bigger)], ['or a home with a rental', BRAND.orange, pr(t, B.rental - 0.3, B.rental)]], { size: 44 });
    const ca = win(env, t, B.s3 + 1.2, to) * f;
    gcard(env, ca, 'BEFORE YOU BUILD', ['take these ideas to your engineer', ['confirm with your local authority', BRAND.orange, pr(t, B.auth - 0.5, B.auth)]], { size: 40 });
  }
  return { from, to, keys, update, draw, words: ['decide', 'rental', 'strip', 'light', 'tenants', 'parking', 'engineer', 'authority'] };
};
