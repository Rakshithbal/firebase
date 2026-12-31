// Y45 chapter 6 — Close (S6_1–S6_3). The cut-away 2BHK settles between its neighbours; the light-well sun shaft and the breeze arrow pulse once;
// each point lights its prop (buildable line, blind walls, side passage, top light, breeze, car in the front strip); the checklist 3D board
// (buildable strip · which walls get windows · one short passage · light from the top · air front to back · plan the vehicle) lands in front;
// then the framework's BNB end card. "Confirm with your engineer and local authority".
import { W, gcard, win, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P, T } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S6_1') - 0.4, to = T.endcard;
  const B = { line: w('S6_1', 'line'), breathes: w('S6_1', 'breathes'), strip: w('S6_1', 'strip'), windows: w('S6_1', 'windows'),
    s2: tl.start('S6_2'), passage: w('S6_2', 'passage'), top: w('S6_2', 'top'), air: w('S6_2', 'air'), vehicle: w('S6_2', 'vehicle'),
    s3: tl.start('S6_3'), eng: w('S6_3', 'engineer'), auth: w('S6_3', 'authority') };
  const keys = [HOLD(from + 0.9, Object.assign({}, C.hero, { s: 17, yaw: -0.85 })), HOLD(B.s2 - 0.3, Object.assign({}, C.hero, { s: 17, yaw: -0.55 })),
    HOLD(B.s2 + 0.9, P.boardCam(P.boards.check, { s: 34, yaw: -0.2, tx: 1180, ty: 520 })), HOLD(B.s3 + 0.3, P.boardCam(P.boards.check, { s: 35, yaw: -0.05, tx: 1180, ty: 520 })),
    HOLD(B.s3 + 1.5, Object.assign({}, C.hero, { s: 17, yaw: -0.4, tx: 1200 })), HOLD(to, Object.assign({}, C.hero, { s: 17, yaw: -0.2, tx: 1200 }))];
  function update(t) {
    if (t < from || t >= to + 2) return;
    P.well.set(1); P.parking.scoot.set(1, 15.4); P.parking.setCar(pr(t, B.vehicle - 0.6, B.vehicle + 0.4), 10.4, 5.85, 0); P.gates.swing(1, pr(t, B.vehicle - 1.2, B.vehicle - 0.6)); P.parking.clearPath.set(pr(t, B.vehicle, B.vehicle + 0.5), 0.8);
    P.breeze.set(pr(t, B.breathes - 0.3, B.breathes + 0.8) * (1 - pr(t, B.strip, B.strip + 0.4)) + pr(t, B.air - 0.2, B.air + 0.6) * (1 - pr(t, B.vehicle, B.vehicle + 0.4)));
    P.buildLine.set(pr(t, B.strip - 0.3, B.strip + 1.0) * (1 - pr(t, B.s2 + 0.2, B.s2 + 0.6)));
    P.blind.set(win(env, t, B.windows - 0.2, B.s2 + 0.4) * 0.8);
    P.passage.set(win(env, t, B.passage - 0.2, B.top + 0.2), 1);
    P.sources.set(0, 0, win(env, t, B.top - 0.3, B.air + 0.2));
    P.boards.check.set(pr(t, B.s2 + 0.5, B.s2 + 1.0) * (1 - pr(t, B.s3 + 1.2, B.s3 + 1.6)));
  }
  function draw(t) {
    if (t < from || t >= to) return; const f = 1 - pr(t, to - 0.8, to - 0.2);
    const da = win(env, t, B.line - 0.6, B.s2 + 0.3) * f;
    gcard(env, da, 'A GOOD 20×40 PLAN', [['a line that breathes', BRAND.orange], ['mark the buildable strip', INK, pr(t, B.strip - 0.3, B.strip)], ['and the walls that get windows', INK, pr(t, B.windows - 0.3, B.windows)]], { size: 42 });
    const ca = win(env, t, B.s3 + 1.2, to) * f;
    gcard(env, ca, 'BEFORE YOU BUILD', ['take these ideas to your engineer', ['confirm with your local authority', BRAND.orange, pr(t, B.auth - 0.5, B.auth)]], { size: 40 });
  }
  return { from, to, keys, update, draw, words: ['breathes', 'strip', 'windows', 'passage', 'top', 'air', 'vehicle', 'engineer', 'authority'] };
};
