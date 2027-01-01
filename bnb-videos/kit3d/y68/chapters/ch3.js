// Y68 chapter 3 — Water and drains (S3_1–S3_5). The cut-away overhead tank fills; taps in the kitchen, bath and utility open one by one; a slow drip
// forms under the basin (red), then stops (teal, "tightened"); the toilet "refills and stops". A bucket tips on the bath floor: version one, the water
// creeps towards the door and pools in the corner (red); rewind; version two runs to the floor drain (teal ring). The roof settles back: water on the
// terrace flows to the rainwater outlet and out of the spout. The roof hinges open like a lid: a damp spot blooms red on the ceiling, then fades.
// [VERIFY: the bucket test on wet-area floors and the terrace; checking ceilings below wet areas — engineer / plumber]
import { W, chip, note, TEAL, RED } from './_ui.js';
import { pins, scene } from './_snag.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { s1: tl.start('S3_1'), fastest: w('S3_1', 'fastest'), tank: w('S3_1', 'tank'), tap: w('S3_1', 'tap'), shower: w('S3_1', 'shower'),
    s2: tl.start('S3_2'), basin: w('S3_2', 'basin'), drips: w('S3_2', 'drips'), flush: w('S3_2', 'flush'), stop: w('S3_2', 'stop'),
    s3: tl.start('S3_3'), pour: w('S3_3', 'pour'), balcony: w('S3_3', 'balcony'), drain: w('S3_3', 'drain'), puddle: w('S3_3', 'puddle'), door: w('S3_3', 'door'), clear: w('S3_3', 'clear'),
    s4: tl.start('S3_4'), terrace: w('S3_4', 'terrace'), outlets: w('S3_4', 'outlets'),
    s5: tl.start('S3_5'), ceilings: w('S3_5', 'ceilings'), damp: w('S3_5', 'damp'), now: w('S3_5', 'now'), fix: w('S3_5', 'fix'), season: w('S3_5', 'season'), stained: w('S3_5', 'stained') };
  const keys = [HOLD(from + 0.6, cam(K.tank, { s: 26, yaw: -0.6 })), HOLD(B.tap - 0.3, cam(K.kitchen, { s: 30, yaw: -0.3, fx: 10, fy: 29 })), HOLD(B.shower - 0.2, cam(K.bath, { s: 32, yaw: -0.25, fx: 19.5, fy: 29.5 })),
    HOLD(B.basin - 0.3, cam(K.bath, { s: 46, yaw: -0.15, fx: 17.5, fy: 31, fz: 1.5 })),
    HOLD(B.s3 + 0.1, cam(K.bath, { s: 42, yaw: -0.3, fx: 17.5, fy: 28.5 })), HOLD(B.door - 0.2, cam(K.bath, { s: 46, yaw: 0.1, fx: 17.5, fy: 28 })),
    HOLD(B.s4 - 0.2, cam(K.roof, { s: 17, yaw: -0.45 })), HOLD(B.outlets - 0.3, cam(K.roof, { s: 22, yaw: -0.2, fx: 22, fy: 17 })),
    HOLD(B.ceilings - 0.2, cam(K.lid, { s: 12, yaw: -0.5 })), HOLD(B.damp - 0.1, cam(K.lid, { s: 19, yaw: -0.3, pitch: 1.05, fx: 20.5, fy: 36, fz: 21 })), HOLD(B.stained - 0.6, cam(K.lid, { s: 13, yaw: -0.2 }))];
  const inWin = (t) => t >= from && t < to;
  const ROW = [B.drips + 0.5, B.door + 0.4];
  // bucket test: pass 1 (pool) pour → door; rewind; pass 2 (drain)
  const P1 = [B.pour - 0.2, B.door + 0.4], RW = [B.door + 0.6, B.door + 1.3], P2 = [B.door + 1.4, B.clear + 0.6];
  function update(t) {
    if (!inWin(t)) return;
    const upRoof = 1 - P(t, B.s4 - 0.6, B.s4 + 0.6), hinge = P(t, B.ceilings - 1.2, B.ceilings + 0.6);
    S.roof.set(Math.max(upRoof * (1 - hinge), 0) + 0 * hinge, hinge, P(t, B.terrace - 0.2, B.outlets + 2.0), P(t, B.damp - 0.2, B.damp + 1.4), P(t, B.fix - 0.4, B.fix + 0.6) * (1 - P(t, B.stained - 0.2, B.stained + 0.6)));
    let bucket = 0, flow = 0, mode = 'drain';
    if (t < RW[0]) { bucket = P(t, P1[0], P1[0] + 0.6); flow = P(t, P1[0] + 0.4, P1[1]); mode = 'pool'; }
    else if (t < P2[0]) { const u = P(t, RW[0], RW[1]); bucket = 1 - u; flow = 1 - u; mode = 'pool'; }
    else { bucket = P(t, P2[0], P2[0] + 0.5); flow = P(t, P2[0] + 0.3, P2[1]); }
    const bucketOn = P(t, B.s3 - 0.3, B.s3) * (1 - P(t, B.s4 - 0.6, B.s4 - 0.2));
    const dripU = t > B.drips - 0.6 && t < B.flush ? ((t - B.drips + 0.6) % 1.0) : -1;
    S.water.set({ fill: P(t, B.tank - 0.3, B.tap + 0.6), taps: [P(t, B.tap, B.tap + 0.3) * (1 - P(t, B.basin - 0.5, B.basin)), P(t, B.shower - 0.6, B.shower - 0.3) * (1 - P(t, B.basin + 0.3, B.basin + 0.6)), P(t, B.shower, B.shower + 0.3) * (1 - P(t, B.basin, B.basin + 0.4)), P(t, B.shower + 0.3, B.shower + 0.6) * (1 - P(t, B.basin, B.basin + 0.4))],
      dripU, dripTone: 'red', bucket: bucket * bucketOn, showBucket: bucketOn, flow: flow * bucketOn, mode, drainRing: mode === 'drain' ? P(t, P2[1] - 0.8, P2[1] - 0.4) * (1 - P(t, B.s4 - 0.5, B.s4)) : 0 });
    S.wall.set(1, 0.35, 1, 0.4, 1, 0.3, 1, 0.3); S.fl.set(null, [], 1, 0, 0);
    const n = 7 + ROW.reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.3), 0);
    pins(env, n); scene(env, n);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Water and drains', from + 0.4);
    note(env, P(t, B.s1 + 0.3, B.s1 + 0.7) * (1 - P(t, B.s2 - 0.3, B.s2)), 'WHERE FAULTS SPREAD FASTEST', [['fill the overhead tank first', TEAL, P(t, B.tank - 0.4, B.tank)], ['then every tap and shower', INK, P(t, B.tap - 0.4, B.tap)]], { w: 640 });
    chip(env, 'overhead tank', S.water.tank, P(t, B.tank, B.tank + 0.3) * (1 - P(t, B.tap - 0.5, B.tap - 0.2)), '#2F5F92', 20, 22);
    note(env, P(t, B.s2 - 0.2, B.s2 + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), 'UNDER EVERY BASIN AND SINK', [['look for drips', '#FFD2CA', P(t, B.drips - 0.4, B.drips)], ['flush: it refills and stops', TEAL, P(t, B.flush - 0.4, B.flush)]], { w: 620 });
    chip(env, 'slow drip', S.water.basin, P(t, B.drips, B.drips + 0.3) * (1 - P(t, B.flush - 0.3, B.flush)), RED, 40, 22);
    chip(env, 'tightened', S.water.basin, P(t, B.flush, B.flush + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), TEAL, 40, 22);
    note(env, P(t, B.pour - 0.3, B.pour + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), 'THE BUCKET TEST', [['bathroom · balcony · utility', INK], ['it should run to the drain', TEAL, P(t, B.drain - 0.4, B.drain)]], { w: 620, sub: P(t, B.puddle - 0.3, B.puddle) > 0 ? 'not a puddle, not towards the door' : '' });
    chip(env, 'pools, runs to the door', S.water.door, P(t, B.puddle, B.puddle + 0.3) * (1 - P(t, RW[0], RW[0] + 0.3)), RED, 30, 22);
    chip(env, 'runs to the drain', S.water.drain, P(t, P2[0] + 0.8, P2[0] + 1.1) * (1 - P(t, B.s4 - 0.4, B.s4)), TEAL, 40, 22);
    note(env, P(t, B.s4 - 0.2, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), 'THE TERRACE TOO', [['watch it reach the rainwater outlets', TEAL, P(t, B.outlets - 0.5, B.outlets - 0.1)]], { w: 640 });
    chip(env, 'rainwater outlet', S.roof.outlet, P(t, B.outlets - 0.2, B.outlets + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), '#2F5F92', 30, 22);
    note(env, P(t, B.s5 - 0.2, B.s5 + 0.2) * f, 'OVER THE NEXT FEW DAYS', [['ceilings below bathrooms and terrace', INK], ['found now: a small fix', TEAL, P(t, B.now - 0.4, B.now)]], { w: 660, sub: P(t, B.season - 0.3, B.season) > 0 ? 'found after a season: a stained wall' : '' });
    chip(env, 'damp spot', S.roof.underside, P(t, B.damp + 0.3, B.damp + 0.6) * (1 - P(t, B.fix - 0.3, B.fix)), RED, 0, 22);
  }
  return { from, to, keys, update, draw, words: ['water', 'tank', 'tap', 'shower', 'drips', 'flush', 'bucket', 'drain', 'puddle', 'door', 'terrace', 'outlets', 'ceilings', 'damp', 'fix', 'stained'] };
};
