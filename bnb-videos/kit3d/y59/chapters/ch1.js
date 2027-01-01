// Y59 chapter 1 — Plot and setbacks (S1_1–S1_4). The house sinks away to the bare long plot ("30 ft faces the road · 60 runs back"); orange
// setback strips peel in at the front, the sides and the back + the 3D board "setbacks · set by your local authority + coverage and floors";
// S1_3 the long buildable strip glows and the dashed line traces it ("ask your engineer to draw it"), then it splits into three translucent
// slabs "front · middle · back" + the 3D board "on a long plot · order before size"; S1_4 the rear open space turns from bare sand to a lawn
// with a low tree ("a real garden, not a leftover"). [VERIFY: setbacks, coverage, floors for 30x60 — local authority / engineer]. No sizes.
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { road: w('S1_1', 'road'), sixty: w('S1_1', 'sixty'), runs: w('S1_1', 'runs'), setbacks: w('S1_1', 'setbacks'),
    s2: tl.start('S1_2'), auth: w('S1_2', 'authority'), front: w('S1_2', 'front'), sides: w('S1_2', 'sides'), back: w('S1_2', 'back'), rules: w('S1_2', 'rules'), cover: w('S1_2', 'cover'), floors: w('S1_2', 'floors'),
    s3: tl.start('S1_3'), strip: w('S1_3', 'strip'), eng: w('S1_3', 'engineer'), draw: w('S1_3', 'draw'), three: w('S1_3', 'three'), bfront: w('S1_3', 'front'), bmiddle: w('S1_3', 'middle'), bback: w('S1_3', 'back'),
    order: w('S1_3', 'order'), size: w('S1_3', 'size'),
    s4: tl.start('S1_4'), look: w('S1_4', 'look'), garden: w('S1_4', 'garden'), leftover: w('S1_4', 'leftover') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.top, { s: 15.2, yaw: -0.5 })), HOLD(B.setbacks - 0.3, Object.assign({}, C.top, { s: 16.5, yaw: -0.35 })),
    HOLD(B.front + 0.2, Object.assign({}, C.top, { s: 16.5, yaw: -0.2 })), HOLD(B.rules - 0.2, Object.assign({}, C.top, { s: 16.5, yaw: -0.1 })),
    HOLD(B.rules + 0.9, P.boardCam(P.boards.rules, { yaw: 0.05 })), HOLD(B.s3 - 0.2, P.boardCam(P.boards.rules, { yaw: -0.1 })),
    HOLD(B.s3 + 1.0, Object.assign({}, C.wide, { s: 15.2, yaw: 0.35, pitch: 0.9, tx: 1150 })), HOLD(B.three - 0.2, Object.assign({}, C.wide, { s: 15.2, yaw: 0.45, pitch: 0.9, tx: 1150 })),
    HOLD(B.three + 0.9, Object.assign({}, C.hero, { s: 14.6, yaw: -0.7, tx: 1150 })), HOLD(B.order - 0.5, Object.assign({}, C.hero, { s: 14.6, yaw: -0.55, tx: 1150 })),
    HOLD(B.order + 0.5, P.boardCam(P.boards.order, { yaw: -0.25, tx: 1240 })), HOLD(B.s4 + 0.2, P.boardCam(P.boards.order, { yaw: -0.35, tx: 1240 })),
    HOLD(B.s4 + 1.3, Object.assign({}, C.back, { s: 17, yaw: 2.7, pitch: 0.85, fy: 52, tx: 1100 })), HOLD(to + 0.3, Object.assign({}, C.back, { s: 17, yaw: 2.85, pitch: 0.85, fy: 52, tx: 1100 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const k = 1 - pr(t, from + 0.4, B.road + 0.4); buildK(P, k);
    P.outdoor.set(0, pr(t, B.s4 - 0.4, B.s4 + 0.3), pr(t, B.garden - 0.5, B.garden + 0.4));
    P.stair.set(U.clamp((k - 0.3) / 0.4));
    const sf = 1 - 0.5 * pr(t, B.strip, B.strip + 0.6);
    P.strips.front.set(pr(t, B.front - 0.2, B.front + 0.4), sf); P.strips.back.set(pr(t, B.back - 0.2, B.back + 0.4), sf * (1 - pr(t, B.garden - 0.5, B.garden + 0.2)));
    const sd = pr(t, B.sides - 0.2, B.sides + 0.4); P.strips.left.set(sd, sf); P.strips.right.set(sd, sf);
    if (t < B.front - 0.2) { const pre = pr(t, B.setbacks - 0.2, B.setbacks + 0.6); ['front', 'left', 'right', 'back'].forEach((s) => P.strips[s].set(pre, 0.55)); }
    P.boards.rules.set(pr(t, B.rules - 0.1, B.rules + 0.4) * (1 - pr(t, B.s3 + 0.3, B.s3 + 0.7)));
    const bo = 1 - pr(t, B.three - 0.2, B.three + 0.4);
    P.buildable.set(pr(t, B.strip - 0.3, B.strip + 0.4) * bo, 1);
    P.buildLine.set(pr(t, B.draw - 0.3, B.draw + 1.1) * (1 - pr(t, B.s4 - 0.2, B.s4 + 0.4)));
    const bl = 1 - 0.55 * pr(t, B.s4 - 0.2, B.s4 + 0.5);
    P.bands.set(pr(t, B.bfront - 0.4, B.bfront + 0.2), pr(t, B.bmiddle - 0.3, B.bmiddle + 0.3), pr(t, B.bback - 0.3, B.bback + 0.3), bl);
    P.boards.order.set(pr(t, B.order - 0.2, B.order + 0.3) * (1 - pr(t, B.s4 + 0.6, B.s4 + 1.0)));
  }
  const buildK = (P, k) => P.house.buildIn(k, { slab: [-10, -9], shell: [0.3, 0.75], rooms: [0.05, 0.2, 0.24, 0.28, 0.32, 0.36, 0.45, 0.5, 0.54, 0.58, 0.62], door: [0.7, 0.95], window: [0.65, 0.95], landscape: [5, 6] });
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Plot and setbacks', from + 0.4);
    const da = win(env, t, B.road - 0.3, B.setbacks + 0.2) * f; chip(env, '30 ft faces the road', [15, -1.8, -0.2], da, LABEL, 24); chip(env, '60 ft runs back', [-1.8, 30, -0.2], da * pr(t, B.sixty, B.sixty + 0.3), LABEL, 24);
    const sa = win(env, t, B.front, B.rules + 0.6) * f; chip(env, 'front', [15, 5, 0.6], sa, BRAND.orange); chip(env, 'sides', [1.7, 30, 0.6], sa * pr(t, B.sides, B.sides + 0.3), BRAND.orange);
    chip(env, 'back', [15, 54, 0.6], sa * pr(t, B.back, B.back + 0.3), BRAND.orange);
    gcard(env, win(env, t, B.setbacks + 0.2, B.rules + 0.5) * f, 'SETBACKS', [['open space left around the house', INK], ['asked by your local authority', BRAND.orange, pr(t, B.auth - 0.3, B.auth)]], { size: 42 });
    chip(env, 'a long strip', [15, 30, 1.2], win(env, t, B.strip, B.three) * f, BRAND.orange, 26);
    gcard(env, win(env, t, B.eng - 0.3, B.three) * f, 'ASK YOUR ENGINEER', [['to draw the buildable strip', INK]], { size: 42 });
    const ba = win(env, t, B.bfront - 0.2, B.s4 + 0.6) * f;
    chip(env, 'front', [15, 16, 2.6], ba, BRAND.orange, 26); chip(env, 'middle', [15, 28.5, 2.6], ba * pr(t, B.bmiddle - 0.1, B.bmiddle + 0.2), BRAND.orange, 26); chip(env, 'back', [15, 41.5, 2.6], ba * pr(t, B.bback - 0.1, B.bback + 0.2), BRAND.orange, 26);
    chip(env, 'bare sand', [15, 54, 1.2], win(env, t, B.look - 0.1, B.garden - 0.2) * f, RED, 24);
    chip(env, 'a real garden', [15, 54, 2.6], win(env, t, B.garden + 0.1, to) * f, TEAL, 26);
    gcard(env, win(env, t, B.garden - 0.2, to) * f, 'THE BACK', [['a real garden', TEAL], ['not a leftover', INK, pr(t, B.leftover - 0.3, B.leftover)]], { size: 46 });
  }
  return { from, to, keys, update, draw, words: ['thirty', 'road', 'sixty', 'setbacks', 'authority', 'sides', 'cover', 'floors', 'strip', 'engineer', 'three', 'bands', 'order', 'size', 'garden', 'leftover'] };
};
