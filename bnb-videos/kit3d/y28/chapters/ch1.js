// Y28 chapter 1 — Plot and setbacks (S1_1–S1_4). The house sinks away to the bare long plot ("30 ft faces the road · 50 runs back");
// orange setback strips peel in (front, sides, back) + the 3D board "set by your local authority"; card "rules may also limit: cover · floors";
// S1_3 the buildable strip glows orange with a dashed line ("a long, narrow strip"); S1_4 the house returns, a sun sweeps over, the middle dims
// while both ends stay bright; the 3D board "the buildable strip · drawn by your engineer". No setback sizes, coverage or floor limits anywhere.
import { W, gcard, chip, win, buildK, LABEL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { thirty: w('S1_1', 'thirty'), fifty: w('S1_1', 'fifty'), take: w('S1_1', 'take'), setbacks: w('S1_1', 'setbacks'), s2: tl.start('S1_2'), auth: w('S1_2', 'authority'), front: w('S1_2', 'front'), sides: w('S1_2', 'sides'), back: w('S1_2', 'back'),
    rules: w('S1_2', 'rules'), cover: w('S1_2', 'cover'), floors: w('S1_2', 'floors'), s3: tl.start('S1_3'), build: w('S1_3', 'buildable'), strip: w('S1_3', 'strip'), shape: w('S1_3', 'shape'),
    s4: tl.start('S1_4'), light: w('S1_4', 'light'), middle: w('S1_4', 'middle'), dark: w('S1_4', 'dark'), eng: w('S1_4', 'engineer'), first: w('S1_4', 'first') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.top, { s: 14.5, yaw: -0.5 })), HOLD(B.take - 0.3, Object.assign({}, C.top, { s: 15, yaw: -0.35 })),
    HOLD(B.s2 + 0.3, Object.assign({}, C.wide, { s: 13.5, yaw: 0.35, pitch: 0.9, tx: 1150 })), HOLD(B.back + 0.3, Object.assign({}, C.wide, { s: 14, yaw: 0.5, pitch: 0.9, tx: 1150 })),
    HOLD(B.rules + 0.2, P.boardCam(P.boards.authority, { yaw: 0.1 })), HOLD(B.s3 - 0.3, P.boardCam(P.boards.authority, { yaw: -0.05 })),
    HOLD(B.s3 + 1.0, Object.assign({}, C.top, { s: 15, yaw: -0.2, tx: 1180 })), HOLD(B.s4 - 0.3, Object.assign({}, C.top, { s: 15.5, yaw: -0.3, tx: 1180 })),
    HOLD(B.s4 + 1.0, Object.assign({}, C.hero, { s: 12.5, yaw: -0.75, pitch: 0.95, tx: 1150 })), HOLD(B.eng - 0.3, Object.assign({}, C.hero, { s: 12.5, yaw: -0.55, pitch: 0.95, tx: 1150 })),
    HOLD(B.eng + 0.9, P.boardCam(P.boards.engineer, { yaw: -0.25 })), HOLD(to + 0.3, P.boardCam(P.boards.engineer, { yaw: -0.38 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const k = Math.max(1 - pr(t, from + 0.4, B.thirty), pr(t, B.s4 - 0.4, B.s4 + 1.2)); buildK(P.house, k);
    P.dims.front.set(pr(t, B.thirty - 0.3, B.thirty + 0.5) * (1 - pr(t, B.s2 + 1, B.s2 + 1.6))); P.dims.side.set(pr(t, B.fifty - 0.3, B.fifty + 0.8) * (1 - pr(t, B.s2 + 1, B.s2 + 1.6)));
    const sf = 1 - 0.65 * pr(t, B.build, B.build + 0.8);
    P.strips.front.set(pr(t, B.front - 0.2, B.front + 0.4), sf); P.strips.left.set(pr(t, B.sides - 0.2, B.sides + 0.4), sf); P.strips.right.set(pr(t, B.sides, B.sides + 0.6), sf); P.strips.back.set(pr(t, B.back - 0.2, B.back + 0.4), sf);
    if (t < B.front - 0.2) { const pre = pr(t, B.setbacks - 0.2, B.setbacks + 0.6); P.strips.front.set(pre, 0.6); P.strips.left.set(pre, 0.6); P.strips.right.set(pre, 0.6); P.strips.back.set(pre, 0.6); }
    P.boards.authority.set(pr(t, B.auth - 0.4, B.auth + 0.2) * (1 - pr(t, B.s3 + 0.6, B.s3 + 1.0)));
    P.buildable.set(pr(t, B.build - 0.2, B.build + 0.5), 1 - 0.6 * pr(t, B.s4, B.s4 + 0.8)); P.buildLine.set(pr(t, B.build, B.build + 1.4));
    P.sun.set(pr(t, B.light - 0.6, B.dark + 1.4), pr(t, B.light - 0.8, B.light - 0.4) * (1 - pr(t, B.eng + 0.4, B.eng + 0.9)));
    P.middle.set(pr(t, B.middle - 0.3, B.dark + 0.3), pr(t, B.light, B.light + 0.6) * (1 - pr(t, B.eng + 0.6, B.eng + 1.2)));
    P.boards.engineer.set(pr(t, B.eng + 0.2, B.eng + 0.7));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Plot and setbacks', from + 0.4);
    const da = win(env, t, B.thirty, B.s2 + 1.2) * f; chip(env, '30 ft · faces the road', [15, -1.6, -0.2], da, LABEL, 24); chip(env, '50 ft · runs back', [-1.6, 25, -0.2], da * pr(t, B.fifty, B.fifty + 0.3), LABEL, 24);
    const sa = win(env, t, B.front, B.rules) * f; chip(env, 'front', [15, 5, 0.6], sa, BRAND.orange); chip(env, 'side', [1.7, 30, 0.6], sa * pr(t, B.sides, B.sides + 0.3), BRAND.orange); chip(env, 'back', [15, 48.5, 0.6], sa * pr(t, B.back, B.back + 0.3), BRAND.orange);
    const ra = win(env, t, B.cover - 0.6, B.s3 + 0.2) * f;
    gcard(env, ra, 'RULES MAY ALSO LIMIT', [['how much of the plot you cover', INK, pr(t, B.cover - 0.3, B.cover)], ['how many floors you build', INK, pr(t, B.floors - 0.3, B.floors)], ['[set by your local authority]', BRAND.orange, pr(t, B.floors + 0.2, B.floors + 0.6)]], { size: 40 });
    const ba = win(env, t, B.build + 0.2, B.s4 + 0.4) * f; chip(env, 'buildable area', [15, 22, 1.2], ba, BRAND.orange, 26); chip(env, 'a long, narrow strip', [15, 36, 1.2], ba * pr(t, B.strip - 0.2, B.strip + 0.2), LABEL);
    const la = win(env, t, B.light + 0.6, B.eng) * f; chip(env, 'bright', [15, 13, 6.5], la, '#B8862F'); chip(env, 'dark middle', [15, 26, 6.5], la * pr(t, B.dark - 0.2, B.dark + 0.2), '#2A3B52'); chip(env, 'bright', [15, 41, 6.5], la, '#B8862F');
  }
  return { from, to, keys, update, draw, words: ['thirty', 'fifty', 'setbacks', 'authority', 'buildable', 'strip', 'middle', 'dark', 'engineer'] };
};
