// Y39 chapter 2 — Entrance (S2_1–S2_5). Room footprints on the plot; the door marker on the north side glows; the gate and the door slide along the
// north side and stop ("you still choose where"); the car rolls in near the gate; an orange dotted walk gate → door; the porch slab, posts and
// canopy rise over the door, a shoe rack beside it, rain arrows run off the canopy. Red beat: the gate swings (red arcs on the sand) into the car;
// teal beat: the car moves back and the arcs swing clear. 3D board "many families also consider · Vaastu · ask a consultant", then the link
// board "watch next · Main entrance Vaastu". [VERIFY: Vaastu view of a north entrance — Vaastu consultant; gate/porch/parking in the front
// setback — local authority / engineer].
import { W, gcard, chip, win, blk, bare, FOOT, TEAL, RED, COOLC } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, E, T } = env;
  const w = W(env), pr = U.prog, C = E.cams;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { entrance: w('S2_1', 'entrance'), north: w('S2_1', 'north'), road: w('S2_1', 'road'), choose: w('S2_1', 'choose'), side: w('S2_1', 'side'),
    s2: tl.start('S2_2'), gate: w('S2_2', 'gate'), parking: w('S2_2', 'parking'), walk: w('S2_2', 'walk'), simple: w('S2_2', 'simple'), porch: w('S2_2', 'porch'), shade: w('S2_2', 'shade'), shoes: w('S2_2', 'shoes'), rain: w('S2_2', 'rain'), thresh: w('S2_2', 'threshold'),
    s3: tl.start('S2_3'), swings: w('S2_3', 'swings'), car: w('S2_3', 'car'), fight: w('S2_3', 'fight'), space: w('S2_3', 'space'),
    s4: tl.start('S2_4'), vaastu: w('S2_4', 'vaastu'), trad: w('S2_4', 'tradition'), good: w('S2_4', 'good'), consultant: w('S2_4', 'consultant'), door: w('S2_4', 'door'),
    s5: tl.start('S2_5'), video: w('S2_5', 'video'), whatever: w('S2_5', 'whatever'), arch: w('S2_5', 'architect'), parking2: w('S2_5', 'parking') };
  const keys = [HOLD(from + 0.8, Object.assign({}, C.front, { s: 18, yaw: -0.45 })), HOLD(B.road + 0.2, Object.assign({}, C.front, { s: 19, yaw: -0.3 })),
    HOLD(B.choose, Object.assign({}, C.front, { s: 20, yaw: -0.15, pitch: 1.0 })), HOLD(B.s2 + 0.2, Object.assign({}, C.front, { s: 20, yaw: -0.2, pitch: 1.0 })),
    HOLD(B.walk, Object.assign({}, C.gate, { s: 24, fx: 13, fy: 7, yaw: -0.4 })), HOLD(B.porch - 0.4, Object.assign({}, C.gate, { s: 24, fx: 13, fy: 7, yaw: -0.3 })),
    HOLD(B.porch + 0.6, Object.assign({}, C.porch, { yaw: -0.45 })), HOLD(B.thresh + 0.2, Object.assign({}, C.porch, { yaw: -0.2 })),
    HOLD(B.s3 + 0.6, Object.assign({}, C.gate, { s: 27, fx: 9.5, fy: 6, pitch: 0.5, yaw: -0.15 })), HOLD(B.s4 - 0.3, Object.assign({}, C.gate, { s: 27, fx: 9.5, fy: 6, pitch: 0.5, yaw: 0.05 })),
    HOLD(B.vaastu + 0.3, E.boardCam(E.boards.vaastu, { s: 34, yaw: -0.2, tx: 1180, ty: 520 })), HOLD(B.good, E.boardCam(E.boards.vaastu, { s: 35, yaw: -0.08, tx: 1180, ty: 520 })),
    HOLD(B.consultant + 0.6, Object.assign({}, C.porch, { s: 26, yaw: -0.25, fy: 10 })), HOLD(B.s5 - 0.2, Object.assign({}, C.porch, { s: 26, yaw: -0.1, fy: 10 })),
    HOLD(B.video + 0.2, E.boardCam(E.boards.link, { s: 34, yaw: -0.15, tx: 1180, ty: 520 })), HOLD(B.whatever + 0.1, E.boardCam(E.boards.link, { s: 35, yaw: -0.05, tx: 1180, ty: 520 })),
    HOLD(B.arch + 0.4, Object.assign({}, C.front, { s: 17, yaw: -0.5 })), HOLD(to + 0.3, Object.assign({}, C.front, { s: 17, yaw: -0.35 }))];
  const FT = ['living', 'kitchen', 'dining', 'bed1', 'bed2'];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    bare(E); FT.forEach((k) => blk(E, k, 1, FOOT, [0, 0], k === 'bed2' ? E.ROOMS.bed2.wide : null));
    // gate + door slide along the north side, then stop
    const g = Math.sin(Math.PI * U.easeInOut(pr(t, B.choose - 0.3, B.s2 - 0.1)));
    const doorGlow = 0.9 * win(env, t, B.entrance, B.road + 1.0) + 0.9 * win(env, t, B.door - 0.6, B.s5 + 0.3) + 0.4 * win(env, t, B.choose - 0.3, B.s2);
    E.door.set(18 + 5.5 * g, 1, doorGlow); E.gate.glow(0.9 * win(env, t, B.choose - 0.3, B.s2) + 0.8 * win(env, t, B.gate - 0.2, B.gate + 1.2));
    // car: rolls in at "parking" to the red spot; teal: moves back clear of the swing
    const fix = pr(t, B.fight - 0.4, B.space);
    E.car.set(pr(t, B.parking - 1.0, B.parking + 0.4), 9, U.lerp(5.6, 8.8, U.easeInOut(fix)), U.bump(t, B.car + 0.3, 0.6) * (1 - fix));
    const sw = pr(t, B.swings - 0.3, B.swings + 0.6) * (1 - pr(t, B.car + 0.6, B.fight)) + pr(t, B.space - 0.1, B.space + 0.6) * (1 - pr(t, B.s4 + 0.6, B.s4 + 1.4));
    E.gate.set(9 + 11 * g, sw);
    E.gate.arc(win(env, t, B.swings - 0.2, B.s4 + 1.2, 0.4), fix > 0.5 ? TEAL : RED);
    E.path.set(pr(t, B.walk - 0.4, B.simple + 0.3) * (1 - pr(t, B.porch + 1.0, B.porch + 1.6)), [[10.5, -1.8, -0.15], [10.5, 1.2, 0.02], [14, 4.6, 0.02], [17.6, 9.6, 0.02], [18, 11.4, 0.64]]);
    E.porch.set(pr(t, B.porch - 0.4, B.porch + 0.4), pr(t, B.shoes - 0.4, B.shoes + 0.2)); E.rain.set(win(env, t, B.rain - 0.2, B.s3 + 0.2), t);
    E.boards.vaastu.set(pr(t, B.vaastu - 0.4, B.vaastu + 0.2) * (1 - pr(t, B.consultant + 0.2, B.consultant + 0.6)));
    E.boards.link.set(pr(t, B.video - 0.5, B.video + 0.1) * (1 - pr(t, B.arch - 0.3, B.arch + 0.2)));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 2, 'The entrance', from + 0.4);
    const ea = win(env, t, B.entrance - 0.2, B.s2) * f;
    gcard(env, ea, 'THE ENTRANCE', [['usually on the north,', INK], ['towards the road', INK, pr(t, B.road - 0.4, B.road)], ['you still choose where', BRAND.orange, pr(t, B.choose - 0.3, B.choose)]], { size: 42 });
    const ka = win(env, t, B.s2, B.porch - 0.2) * f;
    gcard(env, ka, 'KEEP THE WALK SHORT', [['gate + door', INK], ['close to the parking', BRAND.orange, pr(t, B.parking - 0.4, B.parking)]], { size: 44 });
    chip(env, 'gate', [9, -0.6, 2.6], win(env, t, B.gate, B.porch - 0.2) * f, LABELC(), 24); chip(env, 'parking', [9, 6.5, 2.8], win(env, t, B.parking + 0.2, B.porch - 0.2) * f, LABELC(), 24);
    const pa = win(env, t, B.porch - 0.2, B.s3) * f;
    gcard(env, pa, 'A SIT-OUT OR PORCH', [['shade', INK, 0.35 + 0.65 * pr(t, B.shade - 0.3, B.shade)], ['a place for shoes', INK, pr(t, B.shoes - 0.3, B.shoes)], ['rain off the threshold', TEAL, pr(t, B.rain - 0.3, B.rain)]], { size: 44 });
    const red = 1 - pr(t, B.fight - 0.4, B.space);
    const ga = win(env, t, B.s3, B.s4) * f;
    gcard(env, ga, red > 0.5 ? 'GATE SWING vs CAR' : 'GATE SWING + CAR', [[red > 0.5 ? 'they fight for the same space' : 'each gets its own space', red > 0.5 ? RED : TEAL]], { size: 44, kc: red > 0.5 ? '#FF8A7A' : '#9FE3D6' });
    const va = win(env, t, B.trad - 0.2, B.consultant + 1.4) * f;
    gcard(env, va, 'IN THAT TRADITION', [['a north entrance is', INK], ['often seen as a good choice', INK, pr(t, B.good - 0.4, B.good)], ['a consultant suggests where', '#8FB3DA', pr(t, B.consultant - 0.3, B.consultant)]], { size: 40 });
    chip(env, 'which part of the north side?', [18 + 0, 14, 5.0], win(env, t, B.door - 1.0, B.s5) * f, '#2F5F92', 24);
    const aa = win(env, t, B.whatever - 0.2, to) * f;
    gcard(env, aa, 'WHATEVER YOU FOLLOW', [['your architect fits it', INK], ['to the road and the parking', BRAND.orange, pr(t, B.parking2 - 0.4, B.parking2)]], { size: 44 });
  }
  const LABELC = () => '#5A2A12';
  return { from, to, keys, update, draw, words: ['entrance', 'north', 'choose', 'parking', 'porch', 'shoes', 'rain', 'swings', 'car', 'vaastu', 'consultant', 'architect'] };
};
