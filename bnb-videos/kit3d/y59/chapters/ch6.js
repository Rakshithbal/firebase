// Y59 chapter 6 — Close (S6_1–S6_3). The zoned house settles on the long tile (front court, courtyard sun shaft, lawn + low tree); the three bands
// pulse once on "front · middle · back"; S6_2 the checklist 3D board (three bands · no long corridor · light from above · cars at the front · a rear
// garden) lands in front; S6_3 "take these ideas to your engineer · confirm with your local authority"; then the framework's BNB end card.
import { W, gcard, win, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P, T } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S6_1') - 0.4, to = T.endcard;
  const B = { bands: w('S6_1', 'bands'), front: w('S6_1', 'front'), middle: w('S6_1', 'middle'), back: w('S6_1', 'back'),
    s2: tl.start('S6_2'), s3: tl.start('S6_3'), eng: w('S6_3', 'engineer'), auth: w('S6_3', 'authority') };
  const keys = [HOLD(from + 0.9, Object.assign({}, C.hero, { s: 14, yaw: -0.85 })), HOLD(B.s2 - 0.3, Object.assign({}, C.hero, { s: 14, yaw: -0.55 })),
    HOLD(B.s2 + 0.9, P.boardCam(P.boards.check, { s: 33, yaw: -0.2, tx: 1180, ty: 520 })), HOLD(B.s3 + 0.3, P.boardCam(P.boards.check, { s: 34, yaw: -0.05, tx: 1180, ty: 520 })),
    HOLD(B.s3 + 1.5, Object.assign({}, C.hero, { s: 14.6, yaw: -0.4, tx: 1200 })), HOLD(to, Object.assign({}, C.hero, { s: 14.6, yaw: -0.2, tx: 1200 }))];
  function update(t) {
    if (t < from || t >= to + 2) return;
    P.court.set(1, 1); P.parking.setCar(1); P.house.ground.doors[0].open = 0.8; P.house.ground.doors[6].open = 0.9; P.house.ground.doors[7].open = 0.9;
    const pulse = (t0) => U.bump(t, t0 + 0.3, 0.6);
    P.bands.set(pulse(B.front), pulse(B.middle), pulse(B.back), 0.8);
    P.widen.set(0); P.boards.check.set(pr(t, B.s2 + 0.5, B.s2 + 1.0) * (1 - pr(t, B.s3 + 1.2, B.s3 + 1.6)));
  }
  function draw(t) {
    if (t < from || t >= to) return; const f = 1 - pr(t, to - 0.8, to - 0.2);
    gcard(env, win(env, t, B.bands - 0.6, B.s2 + 0.3) * f, 'ON 30×60, THINK IN BANDS', [['the outside world at the front', INK, pr(t, B.front - 0.5, B.front)], ['the family in the middle', INK, pr(t, B.middle - 0.5, B.middle)], ['quiet at the back', TEAL, pr(t, B.back - 0.5, B.back)]], { size: 40 });
    const ca = win(env, t, B.s3 + 1.2, to) * f;
    gcard(env, ca, 'BEFORE YOU BUILD', ['take these ideas to your engineer', ['confirm with your local authority', BRAND.orange, pr(t, B.auth - 0.5, B.auth)]], { size: 40 });
  }
  return { from, to, keys, update, draw, words: ['thirty', 'sixty', 'bands', 'front', 'middle', 'back', 'corridor', 'courtyard', 'cars', 'garden', 'engineer', 'authority'] };
};
