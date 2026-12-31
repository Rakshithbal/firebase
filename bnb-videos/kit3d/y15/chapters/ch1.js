// Y15 chapter 1 — Plot and setbacks (S1_1–S1_5). The house sinks away to the bare sand plot; S1_2 orange setback strips peel in (front, sides, back)
// with "setback" chips and the 3D board "set by your local authority"; S1_3 card (local rules · your plot · the road); S1_4 the buildable area glows
// orange and a dashed line traces it, strips dim; the 3D board "buildable area · marked by your engineer"; S1_5 "check the exact numbers".
// No setback sizes, coverage or totals anywhere [VERIFY: local authority / engineer].
import { W, gcard, chip, win } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P, house } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { land: w('S1_1', 'land'), smaller: w('S1_1', 'smaller'), s2: tl.start('S1_2'), front: w('S1_2', 'front'), sides: w('S1_2', 'sides'), back: w('S1_2', 'back'), setbacks: w('S1_2', 'setbacks'), auth: w('S1_2', 'authority'),
    s3: tl.start('S1_3'), rules: w('S1_3', 'rules'), plot: w('S1_3', 'plot'), road: w('S1_3', 'road'), cover: w('S1_3', 'cover'), total: w('S1_3', 'total'),
    s4: tl.start('S1_4'), build: w('S1_4', 'buildable'), eng: w('S1_4', 'engineer'), s5: tl.start('S1_5'), line: w('S1_5', 'line'), check: w('S1_5', 'check') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.top, { s: 17, yaw: -0.5 })), HOLD(B.s2 - 0.2, Object.assign({}, C.top, { s: 18, yaw: -0.35 })),
    HOLD(B.s2 + 1.1, Object.assign({}, C.wide, { s: 15, yaw: 0.35, pitch: 0.9, tx: 1150 })), HOLD(B.auth - 0.6, Object.assign({}, C.wide, { s: 15.5, yaw: 0.5, pitch: 0.9, tx: 1150 })), HOLD(B.auth + 0.6, P.boardCam(P.boards.authority, { yaw: 0.1 })), HOLD(B.rules + 0.6, P.boardCam(P.boards.authority, { yaw: -0.05 })),
    HOLD(B.rules + 1.9, Object.assign({}, C.wide, { s: 15.5, yaw: 0.45, pitch: 0.9, tx: 1150 })),
    HOLD(B.s4 - 0.4, Object.assign({}, C.top, { s: 17.5, yaw: -0.2, tx: 1180 })), HOLD(B.eng - 0.2, Object.assign({}, C.top, { s: 18, yaw: -0.3, tx: 1180 })),
    HOLD(B.eng + 0.9, P.boardCam(P.boards.engineer, { yaw: -0.25 })), HOLD(B.s5 + 0.3, P.boardCam(P.boards.engineer, { yaw: -0.38 })),
    HOLD(to - 1.2, Object.assign({}, C.hero, { s: 14.5, yaw: -0.5, tx: 1150 })), HOLD(to + 0.3, Object.assign({}, C.hero, { s: 14.5, yaw: -0.55, tx: 1150 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const h = 1.05 - 1.25 * pr(t, from + 0.1, from + 1.3); house.buildIn(h, { slab: [-10, -9], shell: [0, 1], rooms: [0, 0, 0, 0, 0, 0, 0, 0], door: [0, 0.3], window: [0, 0.3], landscape: [0, 0.4] });
    P.dims.front.set(pr(t, B.land - 0.3, B.land + 0.5) * (1 - pr(t, B.s2, B.s2 + 0.4))); P.dims.side.set(pr(t, B.land - 0.1, B.land + 0.7) * (1 - pr(t, B.s2, B.s2 + 0.4)));
    const dk = pr(t, B.build - 0.2, B.build + 0.5), dim = 1 - 0.25 * dk, col = dk > 0.5 ? '#4A5F7A' : '#EF4B06';   // strips go slate when the buildable area takes the orange
    P.strips.front.set(pr(t, B.front - 0.3, B.front + 0.4), dim, col); P.strips.left.set(pr(t, B.sides - 0.3, B.sides + 0.4), dim, col); P.strips.right.set(pr(t, B.sides - 0.1, B.sides + 0.6), dim, col); P.strips.back.set(pr(t, B.back - 0.3, B.back + 0.4), dim, col);
    const bp = pr(t, B.build - 0.2, B.build + 0.4); P.buildable.set(bp, 1 + 0.5 * U.bump(t, B.line + 0.2, 0.25)); P.buildLine.set(pr(t, B.build, B.build + 1.4) + (t > B.s5 ? 1 : 0));
    P.boards.authority.place(15, 42.4); P.boards.engineer.place(15, 42.4);
    P.boards.authority.set(pr(t, B.auth - 0.4, B.auth + 0.1) * (1 - pr(t, B.s4 - 0.3, B.s4)));
    P.boards.engineer.set(pr(t, B.eng - 0.4, B.eng + 0.1) * (1 - pr(t, B.s5 + 1.6, B.s5 + 2.2)));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Plot and setbacks', from + 0.4);
    const la = win(env, t, B.land + 0.2, B.s2); chip(env, 'the land', [15, 20, 1.5], la, '#5A2A12', 26); chip(env, 'the house is always smaller', [15, 25, 1.5], la * pr(t, B.smaller - 0.2, B.smaller + 0.1), BRAND.orange, 24);
    const sa = pr(t, B.setbacks - 0.2, B.setbacks + 0.2) * (1 - pr(t, B.s4 - 0.3, B.s4)) * f;
    chip(env, 'setback', [15, 5, 0.5], sa, BRAND.orange); chip(env, 'setback', [1.6, 26, 0.5], sa * pr(t, B.setbacks, B.setbacks + 0.3), BRAND.orange); chip(env, 'setback', [28.4, 22, 0.5], sa * pr(t, B.setbacks + 0.1, B.setbacks + 0.4), BRAND.orange); chip(env, 'setback', [15, 38.4, 0.5], sa * pr(t, B.setbacks + 0.2, B.setbacks + 0.5), BRAND.orange);
    const ca = win(env, t, B.rules - 0.1, B.s4 - 0.1) * f;
    gcard(env, ca, 'HOW MUCH DEPENDS ON', [['your local rules', INK, pr(t, B.rules - 0.3, B.rules)], ['your plot', INK, pr(t, B.plot - 0.3, B.plot)], ['the road in front', INK, pr(t, B.road - 0.3, B.road)], ['+ limits on cover and total build', '#E9DED3', pr(t, B.cover - 0.3, B.cover)]], { size: 40 });
    const ba = win(env, t, B.build + 0.2, B.s5 - 0.1) * f; chip(env, 'buildable area', [15, 23.5, 1.2], ba, BRAND.orange, 28);
    const ka = pr(t, B.check - 0.4, B.check) * f;
    gcard(env, ka, 'EVERY IDEA SITS INSIDE THIS LINE', [['check the exact numbers', INK], ['with your local authority', BRAND.orange]], { size: 44 });
  }
  return { from, to, keys, update, draw, words: ['setbacks', 'authority', 'buildable', 'engineer', 'line'] };
};
