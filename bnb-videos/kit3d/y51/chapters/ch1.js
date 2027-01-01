// Y51 chapter 1 — Plot and setbacks (S1_1–S1_4). The house sinks away to the bare plot; orange setback strips peel in at the front and the back;
// the side strips flicker on and off with the 3D board "side setbacks? depends on your plot + your local rules"; the buildable area glows, the
// dashed line traces it + the 3D board "ask your engineer: the buildable area + which walls can have windows"; S1_3 the house returns, the strips
// pulse ("your only outdoor space", red "not leftovers") + the 3D board "give each strip a job"; S1_4 each strip turns into its job: the front into
// a paved court (scooter), the back into a yard with a drying line, the side into a passage with planters and windows facing it.
// [VERIFY: setbacks incl. side setbacks; windows near the side boundary — local authority / engineer]. No sizes.
import { W, gcard, chip, win, buildK, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { land: w('S1_1', 'land'), setbacks: w('S1_1', 'setbacks'), strips: w('S1_1', 'strips'), auth: w('S1_1', 'authority'), front: w('S1_1', 'front'), back: w('S1_1', 'back'),
    s2: tl.start('S1_2'), sides: w('S1_2', 'sides'), depends: w('S1_2', 'depends'), rules: w('S1_2', 'rules'), eng: w('S1_2', 'engineer'), buildable: w('S1_2', 'buildable'), walls: w('S1_2', 'walls'), windows: w('S1_2', 'windows'),
    s3: tl.start('S1_3'), only: w('S1_3', 'only'), outdoor: w('S1_3', 'outdoor'), leftovers: w('S1_3', 'leftovers'), job: w('S1_3', 'job'),
    s4: tl.start('S1_4'), court: w('S1_4', 'court'), vehicle: w('S1_4', 'vehicle'), back4: w('S1_4', 'back'), yard: w('S1_4', 'yard'), drying: w('S1_4', 'drying'), side: w('S1_4', 'side'), passage: w('S1_4', 'passage'), win4: w('S1_4', 'windows') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.top, { s: 19.2, yaw: -0.5 })), HOLD(B.setbacks - 0.3, Object.assign({}, C.top, { s: 20.5, yaw: -0.35 })),
    HOLD(B.back + 0.2, Object.assign({}, C.top, { s: 20.5, yaw: -0.2 })),
    HOLD(B.depends + 0.2, P.boardCam(P.boards.sides, { yaw: 0.1 })), HOLD(B.eng - 0.3, P.boardCam(P.boards.sides, { yaw: -0.05 })),
    HOLD(B.eng + 0.8, Object.assign({}, C.wide, { s: 19.2, yaw: 0.3, pitch: 0.9, tx: 1150 })), HOLD(B.windows - 0.2, Object.assign({}, C.wide, { s: 19.2, yaw: 0.4, pitch: 0.9, tx: 1150 })),
    HOLD(B.windows + 0.9, P.boardCam(P.boards.engineer, { yaw: -0.25 })), HOLD(B.s3 + 0.3, P.boardCam(P.boards.engineer, { yaw: -0.38 })),
    HOLD(B.s3 + 1.5, Object.assign({}, C.hero, { s: 18.6, yaw: -0.75, tx: 1150 })), HOLD(B.job - 0.5, Object.assign({}, C.hero, { s: 18.6, yaw: -0.55, tx: 1150 })),
    HOLD(B.job + 0.6, P.boardCam(P.boards.jobs, { yaw: -0.25, tx: 1240 })), HOLD(B.s4 + 0.3, P.boardCam(P.boards.jobs, { yaw: -0.35, tx: 1240 })),
    HOLD(B.s4 + 1.4, Object.assign({}, C.front, { s: 24.6, yaw: -0.35, fy: 6 })), HOLD(B.back4 - 0.4, Object.assign({}, C.front, { s: 24.6, yaw: -0.5, fy: 6 })),
    HOLD(B.back4 + 0.6, Object.assign({}, C.back, { s: 26.9, yaw: 2.6, pitch: 0.85, fy: 36, tx: 1100 })), HOLD(B.side - 0.4, Object.assign({}, C.back, { s: 26.9, yaw: 2.8, pitch: 0.85, fy: 36, tx: 1100 })),
    HOLD(B.side + 0.6, { s: 25.6, yaw: 0.85, pitch: 0.8, tx: 1150, ty: 620, fx: 3, fy: 22, fz: 2 }), HOLD(to + 0.3, { s: 25.6, yaw: 0.7, pitch: 0.8, tx: 1150, ty: 620, fx: 3, fy: 22, fz: 2 })];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const k = Math.max(1 - pr(t, from + 0.4, B.land + 0.6), pr(t, B.s3 - 0.2, B.s3 + 1.2)); buildK(P.house, k);
    const kk = U.clamp((k - 0.55) / 0.4); P.counter.set(kk); P.courtFill.set(kk); P.fan.set(kk);
    const sf = (1 - 0.55 * pr(t, B.eng, B.buildable)) * (1 + 0.35 * win(env, t, B.only - 0.2, B.leftovers + 0.4) * (0.5 + 0.5 * Math.sin(t * 7)));
    const fl = (t > B.sides && t < B.eng) ? (Math.sin((t - B.sides) * 9) > 0 ? 1 : 0.15) : 1;   // side strips flicker on and off
    // strips turn into their jobs in S1_4
    const jf = pr(t, B.court - 0.6, B.court + 0.2), jb = pr(t, B.yard - 0.6, B.yard + 0.2), js = pr(t, B.passage - 0.6, B.passage + 0.2);
    P.strips.front.set(pr(t, B.front - 0.2, B.front + 0.4), sf * (1 - jf)); P.strips.back.set(pr(t, B.back - 0.2, B.back + 0.4), sf * (1 - jb));
    const sideOn = pr(t, B.sides - 0.2, B.sides + 0.3); P.strips.left.set(sideOn, fl * sf * (1 - js)); P.strips.right.set(sideOn * (1 - pr(t, B.s3, B.s3 + 0.5)), fl * sf);
    if (t < B.front - 0.2) { const pre = pr(t, B.setbacks - 0.2, B.setbacks + 0.6); ['front', 'back'].forEach((s) => P.strips[s].set(pre, 0.6)); }
    P.boards.sides.set(pr(t, B.depends - 0.5, B.depends) * (1 - pr(t, B.eng + 0.2, B.eng + 0.6)));
    P.buildable.set(pr(t, B.buildable - 0.3, B.buildable + 0.4) * (1 - pr(t, B.s3 - 0.2, B.s3 + 0.4)), 1);
    P.buildLine.set(pr(t, B.buildable - 0.2, B.buildable + 1.2) * (1 - pr(t, B.s3 - 0.2, B.s3 + 0.4)));
    P.boards.engineer.set(pr(t, B.windows + 0.2, B.windows + 0.7) * (1 - pr(t, B.s3 + 0.6, B.s3 + 1.0)));
    P.boards.jobs.set(pr(t, B.job - 0.1, B.job + 0.4) * (1 - pr(t, B.s4 + 0.6, B.s4 + 1.0)));
    P.outdoor.set(jf, jb, js);
    P.parking.scoot.set(pr(t, B.vehicle - 0.4, B.vehicle + 0.6)); P.house.ground.doors[0].open = 0.35 + 0.5 * win(env, t, B.vehicle + 0.3, B.back4);
    P.frontWall.set(0, Math.max(pr(t, B.court - 0.4, B.court + 0.3), 1 - pr(t, from + 0.4, B.land + 0.6)));
    P.house.glowWindows(0.7 * win(env, t, B.win4 - 0.3, to));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Plot and setbacks', from + 0.4);
    const sa = win(env, t, B.front, B.depends) * f; chip(env, 'front', [12.5, 5, 0.6], sa, BRAND.orange); chip(env, 'back', [12.5, 37.5, 0.6], sa * pr(t, B.back, B.back + 0.3), BRAND.orange);
    chip(env, 'sides?', [1.8, 24, 0.6], sa * pr(t, B.sides, B.sides + 0.3), BRAND.orange);
    const ga = win(env, t, B.setbacks + 0.3, B.sides - 0.2) * f;
    gcard(env, ga, 'SETBACKS', [['open strips to leave', INK], ['asked by your local authority', BRAND.orange, pr(t, B.auth - 0.3, B.auth)]], { size: 44 });
    chip(env, 'buildable area', [13.7, 22.6, 1.0], win(env, t, B.buildable + 0.2, B.windows + 0.6) * f, BRAND.orange, 26);
    const oa = win(env, t, B.only - 0.3, B.job - 0.1) * f;
    gcard(env, oa, 'ON A NARROW SITE', [['the strips are your', INK], ['only outdoor space', BRAND.orange, pr(t, B.outdoor - 0.3, B.outdoor)], ['not leftovers', RED, pr(t, B.leftovers - 0.3, B.leftovers)]], { size: 44 });
    chip(env, 'paved court', [6, 5.5, 1.2], win(env, t, B.court, B.back4 + 0.2) * f, TEAL, 26); chip(env, 'vehicle + entrance', [12.1, 9, 3.2], win(env, t, B.vehicle, B.back4 + 0.2) * f, LABEL, 24);
    chip(env, 'small yard', [12.5, 37.6, 1.5], win(env, t, B.yard, B.side + 0.2) * f, TEAL, 26); chip(env, 'washing + drying', [16, 38.2, 5.6], win(env, t, B.drying, B.side + 0.2) * f, LABEL, 24);
    chip(env, 'side passage', [1.7, 18, 1.6], win(env, t, B.passage, to) * f, TEAL, 26); chip(env, 'windows onto it', [3.2, 29, 5.2], win(env, t, B.win4, to) * f, LABEL, 24);
  }
  return { from, to, keys, update, draw, words: ['setbacks', 'authority', 'sides', 'depends', 'engineer', 'buildable', 'windows', 'outdoor', 'leftovers', 'job', 'court', 'yard', 'passage'] };
};
