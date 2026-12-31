// Y36 chapter 2 — Why it matters (S2_1–S2_4). The converted plot (sand, pegs, house outline). A 3D chain of four links builds in front of it with plaques
// "conversion → layout approval → building plan → loan"; the first link glows orange. S2_2 the later links pulse red one by one ("may not"). S2_3 a ghost
// KHATA card floats at the end of the chain ("a different paper · see our khata video"). S2_4 "the land's permission to stop being a farm".
// [VERIFY: effect of missing conversion on layout approval, plan approval, bank loans and the khata — advocate / local authority / bank]
import { W, chip, note, RED, SOFT } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog, C = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { early: w('S2_1', 'early'), chain: w('S2_1', 'chain'), s2: tl.start('S2_2'), layout: w('S2_2', 'layout'), plan: w('S2_2', 'plan'), banks: w('S2_2', 'banks'),
    s3: tl.start('S2_3'), record: w('S2_3', 'record'), khata: w('S2_3', 'khata'), diff: w('S2_3', 'different'), video: w('S2_3', 'video'), s4: tl.start('S2_4'), perm: w('S2_4', 'permission'), farm: w('S2_4', 'farm') };
  const K = G.cams;
  const keys = [HOLD(from + 0.6, C(K.chain, { s: 40, yaw: -0.3, fx: 14 })), HOLD(B.chain, C(K.chain, { s: 44, yaw: -0.15, fx: 14.5 })),
    HOLD(B.s2 + 0.3, C(K.chain, { s: 48, yaw: 0.05, fx: 16 })), HOLD(B.banks + 0.4, C(K.chain, { s: 50, yaw: 0.12, fx: 16.5 })),
    HOLD(B.s3 + 0.5, C(K.chain, { s: 50, yaw: 0.25, fx: 22, tx: 1260 })), HOLD(B.video, C(K.chain, { s: 54, yaw: 0.15, fx: 22.5, tx: 1260 })),
    HOLD(B.s4 + 0.3, C(K.wide, { s: 25, yaw: -0.3, fz: 5, tx: 1100, ty: 640 })), HOLD(to + 0.5, C(K.wide, { s: 26, yaw: -0.5, fz: 5, tx: 1100, ty: 640 }))];
  const inWin = (t) => t >= from && t < to;
  const pulse = (t, t0) => U.bump ? U.bump(t, t0 + 0.25, 0.45) : Math.max(0, 1 - Math.abs(t - t0 - 0.25) / 0.45);
  function update(t) {
    if (!inWin(t)) return;
    G.field.set(1, 1); G.pegs.set(1); G.houseOutline.set(1); G.stone.set(1);
    G.chain.set(P(t, from + 0.5, B.chain + 0.6), t * 0.8);
    G.chain.glow(0, P(t, B.early - 0.3, B.early + 0.3));
    [B.layout, B.plan, B.banks].forEach((t0, i) => G.chain.glow(i + 1, 0.8 * pulse(t, t0) * (1 - P(t, B.s3, B.s3 + 0.3)), RED));
    const kh = G.docs[1]; kh.paint('kh', (x, cw, ch) => G.paintKhata(x, cw, ch));
    const e = G.chain.end; kh.set(P(t, B.record - 0.3, B.record + 0.4), [e[0], e[1], e[2] - 0.6 + 0.2 * Math.sin(t * 1.3)], { w: 4.2, h: 5.3, rotY: -0.25, color: '#E5DCCD', alpha: 0.7 });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Why it matters', from + 0.4);
    note(env, P(t, B.early - 0.4, B.early) * (1 - P(t, B.s2 - 0.3, B.s2)), 'CONVERSION IS USUALLY', [['an early link', BRAND.orange], ['in the chain', INK]]);
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), 'WITHOUT IT', [['a layout, a building plan', INK, P(t, B.layout - 0.4, B.layout)], ['or a loan may be refused', '#FFD2CA', P(t, B.banks - 0.4, B.banks)]],
      { kc: '#FF8A7A', sub: '[confirm with an advocate / bank]' });
    note(env, P(t, B.khata - 0.4, B.khata) * (1 - P(t, B.s4 - 0.3, B.s4)), 'THE KHATA', [['the local body\u2019s property record', INK], ['a different paper', SOFT, P(t, B.diff - 0.4, B.diff)]], { w: 640 });
    chip(env, 'see our khata video', [G.chain.end[0], G.chain.end[1], G.chain.end[2] + 3.2], P(t, B.video - 0.3, B.video + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), '#4C4A47', 10, 24);
    note(env, P(t, B.perm - 0.5, B.perm) * f, 'THINK OF CONVERSION AS', [["the land's permission", BRAND.orange], ['to stop being a farm', INK, P(t, B.farm - 0.4, B.farm)]]);
  }
  return { from, to, keys, update, draw, words: ['early', 'link', 'layout', 'plan', 'banks', 'khata', 'permission', 'farm'] };
};
