// Y60 chapter 1 — Plot and setbacks (S1_1–S1_4). The house sinks away to the bare plot; the buildable area glows + the dashed line traces it;
// orange setback strips peel in at the front and the back + a dark-glass card "set by your local authority" and a chip "ask your engineer to mark
// it"; S1_2 the house returns and the services drop in one by one with labels: sump lid, overhead tank on its stand, meter box, drain chamber, the
// front wall with its gates; S1_3 the car rolls in and stops on top of the sump lid (red); S1_4 the car backs off, the sump slides aside (teal), the
// car fits + the 3D board "services first: mark them on the plan · engineer + local authority".
// [VERIFY: setbacks; location rules for the sump, septic / drain connection and meter box — local authority / engineer]. No sizes.
import { W, gcard, chip, win, buildK, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { buildable: w('S1_1', 'buildable'), setbacks: w('S1_1', 'setbacks'), auth: w('S1_1', 'authority'), front: w('S1_1', 'front'), back: w('S1_1', 'back'), eng: w('S1_1', 'engineer'), mark: w('S1_1', 'mark'),
    s2: tl.start('S1_2'), outside: w('S1_2', 'outside'), sump: w('S1_2', 'sump'), overhead: w('S1_2', 'overhead'), meter: w('S1_2', 'meter'), drain: w('S1_2', 'drain'), gate: w('S1_2', 'gate'),
    s3: tl.start('S1_3'), spot: w('S1_3', 'spot'), rules: w('S1_3', 'rules'), forget: w('S1_3', 'forget'), car: w('S1_3', 'car'), stand: w('S1_3', 'stand'),
    s4: tl.start('S1_4'), plan: w('S1_4', 'plan'), first: w('S1_4', 'first'), eng4: w('S1_4', 'engineer'), check: w('S1_4', 'check'), auth4: w('S1_4', 'authority') };
  const FRONTR = { s: 23.5, yaw: -0.35, pitch: 0.9, tx: 1150, ty: 600, fx: 14, fy: 12, fz: 1.5 };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.top, { s: 19.2, yaw: -0.5 })), HOLD(B.buildable - 0.2, Object.assign({}, C.top, { s: 20.5, yaw: -0.35 })),
    HOLD(B.back + 0.2, Object.assign({}, C.top, { s: 20.5, yaw: -0.15 })), HOLD(B.s2 - 0.2, Object.assign({}, C.top, { s: 20.5, yaw: -0.05 })),
    HOLD(B.s2 + 1.1, FRONTR), HOLD(B.overhead - 0.2, Object.assign({}, FRONTR, { yaw: -0.25 })),
    HOLD(B.overhead + 1.0, Object.assign({}, FRONTR, { s: 30.1, pitch: 0.82, fy: 17, fz: 4, yaw: -0.5 })), HOLD(B.drain - 0.1, Object.assign({}, FRONTR, { s: 30.1, pitch: 0.82, fy: 17, fz: 4, yaw: -0.7 })),
    HOLD(B.gate + 0.2, Object.assign({}, C.gate, { s: 34.4, yaw: -0.2, pitch: 0.9, fy: 6 })), HOLD(B.car - 0.3, Object.assign({}, C.gate, { s: 34.4, yaw: -0.35, pitch: 0.9, fy: 6 })),
    HOLD(B.car + 0.9, Object.assign({}, C.gate, { s: 40.6, yaw: -0.5, pitch: 0.95, fx: 16, fy: 6 })), HOLD(B.s4 + 2.2, Object.assign({}, C.gate, { s: 40.6, yaw: -0.35, pitch: 0.95, fx: 16, fy: 6 })),
    HOLD(B.eng4 + 0.3, P.boardCam(P.boards.services, { yaw: -0.25, tx: 1240 })), HOLD(to + 0.3, P.boardCam(P.boards.services, { yaw: -0.38, tx: 1240 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const k = Math.max(1 - pr(t, from + 0.4, B.buildable + 0.4), pr(t, B.s2 - 0.3, B.s2 + 1.0)); buildK(P.house, k);
    const kk = U.clamp((k - 0.55) / 0.4); P.stair.set(kk, 'inside'); P.yard.set(kk); P.fans.set(kk);
    P.court.set(Math.max(1 - pr(t, from + 0.2, from + 0.9), pr(t, B.s2, B.s2 + 0.8)));
    const sb = pr(t, B.setbacks - 0.2, B.setbacks + 0.4) * (1 - pr(t, B.s2 - 0.3, B.s2 + 0.3));
    const pf = 1 + 0.4 * U.bump(t, B.front + 0.1, 0.25), pb = 1 + 0.4 * U.bump(t, B.back + 0.1, 0.25);
    P.strips.front.set(sb, pf); P.strips.back.set(sb, pb);
    P.buildable.set(pr(t, B.buildable - 0.3, B.buildable + 0.4) * (1 - pr(t, B.s2 - 0.3, B.s2 + 0.2)), 1);
    P.buildLine.set(pr(t, B.buildable - 0.2, B.buildable + 1.2) * (1 - pr(t, B.s2 - 0.3, B.s2 + 0.2)));
    // services drop in one by one
    const sIn = pr(t, B.sump - 0.3, B.sump + 0.3);
    P.tank.set(pr(t, B.overhead - 0.3, B.overhead + 0.5) * (1 - pr(t, to - 0.8, to - 0.2))); P.meter.set(pr(t, B.meter - 0.3, B.meter + 0.3)); P.drain.set(pr(t, B.drain - 0.3, B.drain + 0.3));
    P.frontWall.set(Math.max(1 - pr(t, from + 0.2, from + 0.9), pr(t, B.gate - 0.3, B.gate + 0.4)), 0, win(env, t, B.car - 1.2, B.stand));
    // the car rolls in onto the sump (red) → backs off, the sump slides aside (teal), the car fits
    const back = win(env, t, B.plan - 0.4, B.first + 1.0, 0.5), moved = pr(t, B.plan, B.first + 0.5);
    const red = pr(t, B.stand - 0.6, B.stand) * (1 - pr(t, B.plan - 0.2, B.plan + 0.3));
    P.sump.set(sIn, moved, red);
    P.parking.setCar(pr(t, B.car - 1.0, B.car + 0.6), undefined, undefined, 0, red * 0.8, back);
    P.parking.scoot.set(pr(t, B.s4 + 1.5, B.s4 + 2.3));
    P.boards.services.set(pr(t, B.eng4 - 0.2, B.eng4 + 0.3));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Plot and setbacks', from + 0.4);
    chip(env, 'buildable area', [11, 23, 1.0], win(env, t, B.buildable + 0.2, B.setbacks + 0.2) * f, BRAND.orange, 26);
    const sa = win(env, t, B.front, B.s2) * f; chip(env, 'front', [12, 5.5, 0.6], sa, BRAND.orange); chip(env, 'back', [12, 37.5, 0.6], sa * pr(t, B.back, B.back + 0.3), BRAND.orange);
    const ga = win(env, t, B.setbacks + 0.2, B.s2 - 0.1) * f;
    gcard(env, ga, 'SETBACKS', [['the open space to leave', INK], ['set by your local authority', BRAND.orange, pr(t, B.auth - 0.3, B.auth)], ['ask your engineer to mark it', TEAL, pr(t, B.mark - 0.4, B.mark)]], { size: 42 });
    const oa = win(env, t, B.outside - 0.3, B.s3 - 0.1) * f;
    gcard(env, oa, 'OUTSIDE THE ROOMS', [['each needs a spot', INK]], { size: 44 });
    chip(env, 'sump lid', [P.SUMP[0], P.SUMP[1], 3.0], win(env, t, B.sump + 0.1, B.s3) * f, LABEL, 24);
    chip(env, 'overhead tank', [16.9, 20.7, 9.2], win(env, t, B.overhead + 0.2, B.s3) * f, LABEL, 24);
    chip(env, 'meter box', [9.6, 2.3, 6.2], win(env, t, B.meter + 0.1, B.s3) * f, LABEL, 24);
    chip(env, 'drain chamber', [22.1, 24.6, 2.8], win(env, t, B.drain + 0.1, B.s3) * f, LABEL, 24);
    chip(env, 'gate', [17, 0.6, 5.2], win(env, t, B.gate + 0.1, B.s3 + 0.5) * f, LABEL, 24);
    const ra = win(env, t, B.spot - 0.3, B.forget + 0.3) * f;
    gcard(env, ra, 'SOME HAVE RULES', [['where they can go', INK], ['check with your local authority', BRAND.orange, pr(t, B.rules - 0.3, B.rules)]], { size: 42 });
    chip(env, 'right where the car stands', [P.SUMP[0], P.SUMP[1], 4.6], win(env, t, B.stand - 0.3, B.plan) * f, RED, 24);
    const sp = P.sump.pos(1); chip(env, 'moved aside', [sp[0], sp[1], 3.0], win(env, t, B.first + 0.3, B.eng4 + 0.2) * f, TEAL, 24);
    chip(env, 'the car fits', [P.parking.CAR[0], P.parking.CAR[1], 4.2], win(env, t, B.first + 0.9, B.eng4 + 0.2) * f, TEAL, 24);
  }
  return { from, to, keys, update, draw, words: ['buildable', 'setbacks', 'authority', 'engineer', 'sump', 'overhead', 'meter', 'drain', 'septic', 'gate', 'rules', 'car', 'stand', 'plan', 'first'] };
};
