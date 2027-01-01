// Y66 chapter 1 — What they are (S1_1–S1_3). The granite sample splits on "natural": its cut face shows interlocking grains; a row of small granite
// tiles rises behind it, every tile a different speckle ("no two alike"). The quartz sample splits on "engineered": chips held in a binder, the binder glows
// orange on "resin"; a row of quartz tiles rises, all matching ("more even"). S1_3: both cut faces side by side — "natural stone vs stone held with resin".
// [VERIFY: granite = quarried natural stone with variation; quartz = crushed quartz + resin binder, more uniform look — supplier]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples, Rw = C.rows;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { nat: w('S1_1', 'natural'), quarry: w('S1_1', 'quarry'), pol: w('S1_1', 'polished'), same: w('S1_1', 'same'), s2: tl.start('S1_2'), eng: w('S1_2', 'engineered'), crushed: w('S1_2', 'crushed'),
    resin: w('S1_2', 'resin'), factory: w('S1_2', 'factory'), even: w('S1_2', 'even'), s3: tl.start('S1_3'), diff: w('S1_3', 'difference'), vs: w('S1_3', 'versus'), res2: w('S1_3', 'resin'), follows: w('S1_3', 'follows') };
  const keys = [HOLD(from + 0.6, cam(K.gra, { s: 62, yaw: -0.26, fy: C.at.SYC + 2.5, fz: 1.0 })), HOLD(B.nat + 0.9, cam(K.gra, { s: 70, yaw: -0.16, pitch: 1.0, fy: C.at.SYC + 1.2 })),
    HOLD(B.same - 0.6, cam(K.gra, { s: 50, yaw: -0.3, pitch: 0.98, fy: 12.5, fz: 0.6 })),
    HOLD(B.s2 + 0.1, cam(K.qua, { s: 62, yaw: 0.2, fy: C.at.SYC + 2.5, fz: 1.0 })), HOLD(B.eng + 0.9, cam(K.qua, { s: 70, yaw: 0.1, pitch: 1.0, fy: C.at.SYC + 1.2 })),
    HOLD(B.even - 0.5, cam(K.qua, { s: 50, yaw: 0.22, pitch: 0.98, fy: 12.5, fz: 0.6 })),
    HOLD(B.s3 + 0.1, cam(K.samples, { s: 46, yaw: -0.08, pitch: 1.0, fy: 7.4 })), HOLD(to + 0.4, cam(K.samples, { s: 44, yaw: -0.16, fy: 7.4 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    S[0].set({ show: 1, split: P(t, B.nat - 0.2, B.nat + 1.0), glow: P(t, B.vs - 0.2, B.vs + 0.2) });
    S[1].set({ show: 1, split: P(t, B.eng - 0.2, B.eng + 1.0), binder: P(t, B.resin - 0.2, B.resin + 0.3) * (1 - P(t, B.even - 0.3, B.even + 0.2)) + P(t, B.res2 - 0.2, B.res2 + 0.3) });
    Rw[0].set(P(t, B.same - 0.9, B.same + 0.4) * (1 - P(t, B.s3 + 0.2, B.s3 + 1.0)), P(t, B.same, B.same + 0.3) * (1 - P(t, B.s2 - 0.3, B.s2)));
    Rw[1].set(P(t, B.even - 0.9, B.even + 0.4) * (1 - P(t, B.s3 + 0.2, B.s3 + 1.0)), P(t, B.even, B.even + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'What they are', from + 0.4);
    note(env, P(t, from + 3.2, from + 3.6) * (1 - P(t, B.s2 - 0.3, B.s2)), 'GRANITE', [['natural stone', INK], ['quarried and polished', INK, P(t, B.quarry - 0.3, B.quarry)]], { w: 560 });
    chip(env, 'interlocking grains', S[0].cut(0.5), P(t, B.nat + 0.9, B.nat + 1.3) * (1 - P(t, B.same - 0.8, B.same - 0.4)), '#2F5F92', -70, 24, 0);
    chip(env, 'no two slabs alike', Rw[0].at, P(t, B.same, B.same + 0.35) * (1 - P(t, B.s2 - 0.3, B.s2)), '#2F5F92', 60, 24);
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), 'QUARTZ COUNTERS', [['engineered', INK], ['crushed quartz + a resin binder', INK, P(t, B.crushed - 0.3, B.crushed)]], { w: 620 });
    chip(env, 'resin binder', S[1].cut(0.5), P(t, B.resin, B.resin + 0.3) * (1 - P(t, B.even - 0.8, B.even - 0.4)), BRAND.orange, -70, 26);
    chip(env, 'more even, slab to slab', Rw[1].at, P(t, B.even, B.even + 0.35) * (1 - P(t, B.s3 - 0.3, B.s3)), TEAL, 60, 24);
    note(env, P(t, B.diff - 0.4, B.diff) * f, 'ONE DIFFERENCE', [['natural stone', INK], ['vs stone held with resin', BRAND.orange, P(t, B.vs - 0.3, B.vs)]], { w: 600 });
    chip(env, 'granite', S[0].cut(0.5), P(t, B.vs - 0.5, B.vs - 0.1) * f, '#2F5F92', -70, 24);
    chip(env, 'quartz', S[1].cut(0.5), P(t, B.vs, B.vs + 0.4) * f, '#2F5F92', -70, 24);
  }
  return { from, to, keys, update, draw, words: ['natural', 'quarry', 'polished', 'same', 'engineered', 'crushed', 'resin', 'binder', 'factory', 'even', 'difference', 'versus', 'follows'] };
};
