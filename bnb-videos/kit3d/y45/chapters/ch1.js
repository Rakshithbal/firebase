// Y45 chapter 1 — Plot and setbacks (S1_1–S1_4). The house sinks away to the bare narrow plot ("every foot of width counts" on the 20 ft bar);
// orange setback strips peel in at the front and back, the side strips flicker on and off with the 3D board "side setbacks? depends on your local
// rules"; the buildable strip glows orange; with side space the house gets narrower, built close to the side boundary the long walls grey out
// ("blind walls?") and the neighbour blocks press close; S1_4 the dashed buildable line + the 3D board "before any room: the buildable strip +
// walls that can have openings". [VERIFY: setbacks incl. side setbacks; openings near the side boundary — local authority / engineer]. No sizes.
import { W, gcard, chip, win, buildK, LABEL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { narrow: w('S1_1', 'narrow'), width: w('S1_1', 'width'), counts: w('S1_1', 'counts'), setbacks: w('S1_1', 'setbacks'), s2: tl.start('S1_2'), auth: w('S1_2', 'authority'), front: w('S1_2', 'front'),
    sides: w('S1_2', 'sides'), back: w('S1_2', 'back'), road: w('S1_2', 'road'), s3: tl.start('S1_3'), differ: w('S1_3', 'differ'), whole: w('S1_3', 'whole'), must: w('S1_3', 'must'), narrower: w('S1_3', 'narrower'),
    closer: w('S1_3', 'closer'), boundary: w('S1_3', 'boundary'), windows: w('S1_3', 'windows'), s4: tl.start('S1_4'), eng: w('S1_4', 'engineer'), strip: w('S1_4', 'strip'), openings: w('S1_4', 'openings'), room: w('S1_4', 'room') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.top, { s: 16, yaw: -0.5 })), HOLD(B.setbacks - 0.3, Object.assign({}, C.top, { s: 17, yaw: -0.35 })),
    HOLD(B.s2 + 0.6, Object.assign({}, C.wide, { s: 15.5, yaw: 0.35, pitch: 0.9, tx: 1150 })), HOLD(B.road, Object.assign({}, C.wide, { s: 16, yaw: 0.5, pitch: 0.9, tx: 1150 })),
    HOLD(B.differ + 0.2, P.boardCam(P.boards.authority, { yaw: 0.1 })), HOLD(B.must - 0.3, P.boardCam(P.boards.authority, { yaw: -0.05 })),
    HOLD(B.must + 0.9, Object.assign({}, C.top, { s: 17, yaw: -0.2, tx: 1180 })), HOLD(B.closer - 0.3, Object.assign({}, C.top, { s: 17.5, yaw: -0.3, tx: 1180 })),
    HOLD(B.closer + 0.9, Object.assign({}, C.right, { s: 18, yaw: -1.1, pitch: 0.85, fy: 24 })), HOLD(B.s4 - 0.2, Object.assign({}, C.right, { s: 18, yaw: -0.9, pitch: 0.85, fy: 24 })),
    HOLD(B.s4 + 0.9, P.boardCam(P.boards.engineer, { yaw: -0.25 })), HOLD(to + 0.3, P.boardCam(P.boards.engineer, { yaw: -0.38 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const k = Math.max(1 - pr(t, from + 0.4, B.narrow + 0.4), pr(t, B.closer - 0.6, B.closer + 1.0)); buildK(P.house, k);
    P.gates.wall(k); P.gates.swing(k);
    P.dims.front.set(pr(t, B.width - 0.4, B.width + 0.4) * (1 - pr(t, B.s2 + 0.6, B.s2 + 1.2))); P.dims.side.set(pr(t, B.narrow - 0.2, B.narrow + 0.8) * (1 - pr(t, B.s2 + 0.6, B.s2 + 1.2)));
    const fl = (t > B.sides && t < B.s3 + 0.2) || (t > B.differ && t < B.must) ? (Math.sin((t - B.sides) * 9) > 0 ? 1 : 0.15) : 1;   // side strips flicker on and off
    const sf = 1 - 0.6 * pr(t, B.s4, B.s4 + 0.8);
    P.strips.front.set(pr(t, B.front - 0.2, B.front + 0.4), sf); P.strips.back.set(pr(t, B.back - 0.2, B.back + 0.4), sf);
    const sideOn = pr(t, B.sides - 0.2, B.sides + 0.3) * (1 - pr(t, B.closer - 0.4, B.closer + 0.2)); P.strips.left.set(sideOn, fl * sf); P.strips.right.set(sideOn, fl * sf);
    if (t < B.front - 0.2) { const pre = pr(t, B.setbacks - 0.2, B.setbacks + 0.6); ['front', 'left', 'right', 'back'].forEach((s) => P.strips[s].set(pre, 0.6)); }
    P.boards.authority.set(pr(t, B.differ - 0.5, B.differ) * (1 - pr(t, B.must + 0.2, B.must + 0.6)));
    P.buildable.set(pr(t, B.must - 0.2, B.must + 0.5) * (1 - pr(t, B.closer + 0.6, B.closer + 1.2)), 1);
    P.buildLine.set(pr(t, B.strip - 0.3, B.strip + 1.2));
    P.blind.set(pr(t, B.windows - 1.0, B.windows - 0.2) * (1 - pr(t, to - 0.8, to - 0.2)));
    P.neighbours.set(0.42 + 0.25 * pr(t, B.boundary - 0.4, B.boundary + 0.6) * (1 - pr(t, B.s4 + 0.2, B.eng + 0.6)), 1);
    P.boards.engineer.set(pr(t, B.eng + 0.2, B.eng + 0.7));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Plot and setbacks', from + 0.4);
    chip(env, 'every foot of width counts', [10, -1.6, -0.2], win(env, t, B.width, B.s2 + 0.8) * f, BRAND.orange, 24); chip(env, '40 ft', [-1.6, 20, -0.2], win(env, t, B.narrow + 0.4, B.s2 + 0.8) * f, LABEL, 24);
    const sa = win(env, t, B.front, B.differ) * f; chip(env, 'front', [10, 5, 0.6], sa, BRAND.orange); chip(env, 'sides?', [0.8, 26, 0.6], sa * pr(t, B.sides, B.sides + 0.3), BRAND.orange); chip(env, 'back', [10, 39, 0.6], sa * pr(t, B.back, B.back + 0.3), BRAND.orange);
    const ga = win(env, t, B.s2 + 0.6, B.differ - 0.4) * f;
    gcard(env, ga, 'SETBACKS', [['open space to leave', INK], ['set by your local authority', BRAND.orange, pr(t, B.auth - 0.3, B.auth)]], { size: 44 });
    const ba = win(env, t, B.must + 0.3, B.closer + 0.6) * f; chip(env, 'buildable strip', [10, 24, 1.0], ba, BRAND.orange, 26); chip(env, 'side space: a narrower house', [10, 31, 1.0], ba * pr(t, B.narrower - 0.2, B.narrower + 0.2), LABEL);
    chip(env, 'blind walls?', [18.8, 22, 6.2], win(env, t, B.windows - 0.6, B.s4 + 0.6) * f, '#5B6676', 26);
    const na = win(env, t, B.closer + 0.6, B.s4 + 0.3) * f;
    gcard(env, na, 'BUILT CLOSE TO THE SIDE', [['side walls may have', INK], ['no windows at all', BRAND.orange, pr(t, B.windows - 0.4, B.windows)]], { size: 44 });
  }
  return { from, to, keys, update, draw, words: ['narrow', 'width', 'setbacks', 'authority', 'sides', 'narrower', 'boundary', 'windows', 'engineer', 'strip', 'openings'] };
};
