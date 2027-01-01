// Y53 chapter 1 — Site visits (S1_1–S1_6). A phone-style photo card of a shiny house flips to a blank back (red); a dotted path runs across the tile
// to one running site and two small finished houses; at a finished house a detail sample (wall corner · tile joints · bathroom slope) gets teal rings;
// three blank question cards pop beside the other; at the running site: bags on a raised platform under a cover, a drawing in a sleeve, a helmet
// ("someone in charge"); S1_6 three contractor cards with the same rows tick through.
// [VERIFY: none — process advice only]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { s1: tl.start('S1_1'), s2: tl.start('S1_2'), photos: w('S1_2', 'photos'), little: w('S1_2', 'little'), two: w('S1_2', 'two'), finished: w('S1_2', 'finished'), built: w('S1_2', 'built'),
    s3: tl.start('S1_3'), details: w('S1_3', 'details'), wall: w('S1_3', 'wall'), corners: w('S1_3', 'corners'), tile: w('S1_3', 'tile'), slope: w('S1_3', 'slope'),
    s4: tl.start('S1_4'), owners: w('S1_4', 'owners'), time: w('S1_4', 'time'), bill: w('S1_4', 'bill'), problems: w('S1_4', 'problems'),
    s5: tl.start('S1_5'), kept: w('S1_5', 'kept'), material: w('S1_5', 'material'), drawings: w('S1_5', 'drawings'), charge: w('S1_5', 'charge'),
    s6: tl.start('S1_6'), three: w('S1_6', 'three'), same: w('S1_6', 'same'), lowest: w('S1_6', 'lowest'), cheapest: w('S1_6', 'cheapest') };
  const keys = [HOLD(from + 0.6, cam(K.board, { s: 44, fy: 5, fz: 6.6, yaw: -0.2 })), HOLD(B.little - 0.4, cam(K.board, { s: 48, fy: 5, fz: 6.6, yaw: 0.15 })),
    HOLD(B.two - 0.3, cam(K.site, { s: 20, yaw: -0.35 })), HOLD(B.built - 0.2, cam(K.site, { s: 23, yaw: 0.05, fy: 26 })),
    HOLD(B.s3 + 0.2, cam(K.fin, { s: 34, yaw: -0.35, fx: 20, fy: 29 })), HOLD(B.wall - 0.5, cam(K.detail, { s: 80, yaw: -0.35, fz: 1.0 })), HOLD(B.slope - 0.4, cam(K.detail, { s: 86, yaw: 0.1, fz: 0.9 })),
    HOLD(B.s4 + 0.2, cam(K.fin, { s: 30, yaw: 0.1, fx: 25.5, fy: 30, fz: 5, ty: 680 })), HOLD(B.bill - 0.3, cam(K.fin, { s: 31, yaw: -0.15, fx: 25.5, fy: 30, fz: 5, ty: 680 })),
    HOLD(B.s5 + 0.2, cam(K.run, { s: 34, yaw: -0.4 })), HOLD(B.drawings - 0.4, cam(K.run, { s: 38, yaw: 0.1, fx: 22.5 })), HOLD(B.charge - 0.3, cam(K.run, { s: 40, yaw: 0.3, fx: 26 })),
    HOLD(B.s6 + 0.2, cam(K.boards, { s: 28, fy: 3, fz: 2.8, ty: 680, yaw: -0.15 })), HOLD(to + 0.5, cam(K.boards, { s: 29, fy: 3, fz: 2.8, ty: 680, yaw: 0.12 }))];
  const inWin = (t) => t >= from && t < to;
  const RC = [B.three - 0.2, B.three + 0.5, B.same - 0.2];
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    S.house.set(2.5);
    S.photo.set(P(t, from + 0.4, from + 1.0) * (1 - P(t, B.two - 0.6, B.two)), P(t, B.little - 0.5, B.little + 0.3), P(t, B.little, B.little + 0.4));
    const sa = P(t, B.two - 0.6, B.two) * (1 - P(t, B.s6 + 0.2, B.s6 + 1.0));
    S.site.set(sa, P(t, B.two - 0.2, B.built + 0.6), P(t, B.two, B.finished + 0.3), P(t, B.built - 0.4, B.built + 0.3), P(t, B.details - 0.4, B.details + 0.2) * (1 - P(t, B.s5 - 0.5, B.s5)),
      [P(t, B.corners - 0.2, B.corners + 0.3), P(t, B.tile - 0.2, B.tile + 0.3), P(t, B.slope - 0.2, B.slope + 0.3)]);
    S.questions.set([B.time, B.bill, B.problems].map((t0) => P(t, t0 - 0.6, t0 - 0.2) * (1 - P(t, B.s5 - 0.4, B.s5 + 0.2))));
    const ca = P(t, B.s6 - 0.2, B.s6 + 0.6);
    S.ccards.forEach((c, i) => { c.set(clamp3(ca * 3 - i)); const n = P(t, RC[0], RC[2] + 1.6) * 4; c.redraw('c' + Math.round(n * 6), n); c.tint('teal', U.bump(t, B.same + 0.5, 1.0) * 0.6); });
    env.counter(1, P(t, from + 0.4, from + 1) * f);
  }
  const clamp3 = (x) => Math.max(0, Math.min(1, x));
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Site visits', from + 0.4);
    note(env, P(t, B.s1, B.s1 + 0.4) * (1 - P(t, B.s2 - 0.3, B.s2)), 'MISTAKE ONE', [['hiring without seeing their work', '#FFD2CA']], { w: 640 });
    note(env, P(t, B.photos - 0.4, B.photos) * (1 - P(t, B.two - 0.5, B.two - 0.1)), 'PHOTOS AND A GOOD TALK', [['tell you very little', '#FFD2CA', P(t, B.little - 0.4, B.little)]]);
    note(env, P(t, B.two - 0.2, B.two + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), 'ASK TO SEE', [['two or three finished houses', TEAL], ['and one still being built', INK, P(t, B.built - 0.5, B.built - 0.1)]], { w: 640 });
    chip(env, 'finished', S.site.A, P(t, B.finished - 0.2, B.finished + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), TEAL, 10, 24);
    chip(env, 'running site', S.site.run, P(t, B.built - 0.1, B.built + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), '#2F5F92', 10, 24);
    note(env, P(t, B.details - 0.4, B.details) * (1 - P(t, B.s4 - 0.3, B.s4)), 'LOOK AT THE DETAILS', [['wall finish · straight corners', INK], ['tile joints · bathroom slope', TEAL, P(t, B.tile - 0.4, B.tile)]], { w: 620 });
    ['corner', 'tile joints', 'slope'].forEach((s, i) => chip(env, s, S.site.hi[i], P(t, [B.corners, B.tile, B.slope][i], [B.corners, B.tile, B.slope][i] + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)), TEAL, 34, 22));
    note(env, P(t, B.owners - 0.4, B.owners) * (1 - P(t, B.s5 - 0.3, B.s5)), 'ASK THE OWNERS', [['finished close to the promised time?', INK, P(t, B.time - 0.6, B.time - 0.2)], ['final bill matched the quote?', INK, P(t, B.bill - 0.6, B.bill - 0.2)]], { w: 700, sub: 'and how were problems handled?' });
    note(env, P(t, B.kept - 0.4, B.kept) * (1 - P(t, B.s6 - 0.3, B.s6)), 'AT THE RUNNING SITE', [['material stored properly? drawings on site?', INK], ['someone clearly in charge?', TEAL, P(t, B.charge - 0.5, B.charge - 0.1)]], { w: 720 });
    chip(env, 'stored, covered', S.site.bags, P(t, B.material - 0.1, B.material + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), TEAL, 20, 22);
    chip(env, 'drawings on site', S.site.sleeve, P(t, B.drawings - 0.1, B.drawings + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), TEAL, 20, 22);
    chip(env, 'someone in charge', S.site.helm, P(t, B.charge - 0.1, B.charge + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), TEAL, 20, 22);
    note(env, P(t, B.s6 - 0.2, B.s6 + 0.2) * f, 'TWO OR THREE CONTRACTORS', [['the same questions each time', TEAL, P(t, B.same - 0.4, B.same)], ['lowest quote isn\'t always the cheapest house', BRAND.orange, P(t, B.lowest - 0.3, B.lowest + 0.1)]], { w: 820 });
  }
  return { from, to, keys, update, draw, words: ['work', 'little', 'finished', 'built', 'details', 'corners', 'slope', 'owners', 'stored', 'drawings', 'charge', 'same', 'cheapest'] };
};
