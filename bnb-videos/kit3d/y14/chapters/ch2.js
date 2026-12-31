// Y14 chapter 2 — Content that works (S2_1–S2_6). The phone's grid fills; three 3D post cards float in a row over the plot (walkthrough · explainer ·
// area guide), each with an orange "helps the buyer" band; S2_4 a caption card; S2_5 a "questions → posts" card; S2_6 a teal "owner's permission" card.
import { W } from './_ui.js'; import { grid, face } from './_screen.js'; import { hl } from './_hl.js';
export default (env) => {
  const { U, tl, O, BRAND, PH, HOLD } = env; const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { helps: w('S2_1', 'helps'), walk: w('S2_1', 'walkthrough'), honest: w('S2_1', 'honestly'), expl: w('S2_2', 'explainers'), area: w('S2_3', 'area'), cap: w('S2_4', 'captions'), right: w('S2_4', 'right'),
    q: w('S2_5', 'questions'), post: w('S2_5', 'post'), pace: w('S2_6', 'pace'), perm: w('S2_6', 'permission') };
  const C = PH.cams;
  const ROW = (i) => [9.5 + i * 7.2, 12 + i * 1.6, 11.5];
  const keys = [HOLD(from + 1.0, Object.assign({}, C.phoneWide, { s: 30.8, pitch: 1.0, fz: 11 })), HOLD(B.cap - 0.4, Object.assign({}, C.phoneWide, { s: 30.8, pitch: 1.0, fz: 11, yaw: -0.5, fx: 14, fy: 13 })), HOLD(B.cap + 0.9, Object.assign({}, C.phoneWide, { s: 35.0, pitch: 1.0, fz: 11, fx: 15, fy: 13, fz: 11, yaw: -0.36 })), HOLD(to + 0.6, Object.assign({}, C.phoneWide, { s: 33.6, pitch: 1.0, fz: 11, fx: 15, fy: 13, fz: 11, yaw: -0.3 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const n = (t > B.walk ? 1 : 0) + (t > B.expl ? 1 : 0) + (t > B.area ? 1 : 0) + (t > B.post ? 3 : 0) + (t > B.pace ? 2 : 0); PH.phone.paint('grid' + n, (x, W2, H2) => grid(x, W2, H2, n));
    const out = 1 - P(t, B.perm - 0.6, B.perm - 0.2);
    [['walk', B.walk, 'walkthrough'], ['check', B.expl, 'explainer'], ['map', B.area, 'area guide']].forEach(([kind, t0, s], i) => { const c = PH.cards[i]; c.paint('post' + i, (x, W2, H2) => face(x, W2, H2, { kind, sub: 'helps the buyer' })); c.set(P(t, t0 - 0.1, t0 + 0.4) * out, ROW(i), { w: 6.96, h: 6.96, rotY: 0.45 }); });
    const cp = PH.cards[3]; cp.paint('cap', (x, W2, H2) => face(x, W2, H2, { kicker: 'caption', title: 'where it is +\nwhat kind it is' })); cp.set(P(t, B.cap - 0.1, B.cap + 0.4) * (1 - P(t, B.q - 0.4, B.q)), [17, 10, 17.5], { w: 7.92, h: 6.48 });
    const cq = PH.cards[4]; cq.paint('q', (x, W2, H2) => face(x, W2, H2, { kicker: 'every repeated question', title: 'can become\na post' })); cq.set(P(t, B.q - 0.1, B.q + 0.4) * (1 - P(t, B.pace - 0.4, B.pace)), [17, 10, 17.5], { w: 7.92, h: 6.48 });
    const cm = PH.cards[5]; cm.paint('perm', (x, W2, H2) => face(x, W2, H2, { kicker: 'before you film', title: 'owner\u2019s\npermission', sub: '\u2713 asked + agreed', accent: '#1FA39A' })); cm.set(P(t, B.perm - 0.2, B.perm + 0.3), [17, 10, 17.5], { w: 7.92, h: 7.92 });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Content that works', from + 0.4);
    hl(env, 'CONTENT THAT HELPS', 'filmed honestly, in real light', P(t, B.walk - 0.3, B.walk) * (1 - P(t, B.cap - 0.4, B.cap)) * f, BRAND.orange);
    hl(env, 'CAPTIONS', 'so the right people find it', P(t, B.cap - 0.3, B.cap) * (1 - P(t, B.q - 0.4, B.q)) * f);
    hl(env, 'LISTEN', 'questions buyers repeat', P(t, B.q - 0.3, B.q) * (1 - P(t, B.pace - 0.4, B.pace)) * f);
    hl(env, 'A PACE YOU CAN KEEP', 'and always ask the owner', P(t, B.pace - 0.3, B.pace) * f);
  }
  return { from, to, keys, update, draw, words: ['helps', 'walkthrough', 'explainers', 'captions', 'permission'] };
};
