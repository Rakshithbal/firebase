// Y69 chapter 5 — The advocate check (S5_1–S5_4). S5_1 every deed card lifts off its plinth (teal glow) and files into the teal TITLE PAPERS folder on
// the advocate desk ("every deed, not just the latest"); S5_2 blank EC and LAND RECORD cards join it; S5_3 a magnifier runs over the folder and a teal
// dotted line runs from the desk to the sub-registrar office block ("check against the official records"); S5_4 a sealed WRITTEN OPINION card lands and
// the TOKEN card unlocks ("in writing, before any token").
// [VERIFY: collecting every deed, the EC and the land record; what an advocate's title check covers; written title opinion — advocate]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, INK, G, HOLD, BRAND } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { copies: w('S5_1', 'copies'), every: w('S5_1', 'every'), latest: w('S5_1', 'latest'), s2: tl.start('S5_2'), enc: w('S5_2', 'encumbrance'), record: w('S5_2', 'record'), hand: w('S5_2', 'hand'), own: w('S5_2', 'own'),
    s3: tl.start('S5_3'), check: w('S5_3', 'check'), official: w('S5_3', 'official'), trace: w('S5_3', 'trace'), missing: w('S5_3', "what's"), s4: tl.start('S5_4'), opinion: w('S5_4', 'opinion'), writing: w('S5_4', 'writing'), token: w('S5_4', 'token') };
  const K = G.cams, N = G.N;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.chain, { s: 22, yaw: -0.5 })), HOLD(B.latest, Object.assign({}, K.chain, { s: 20, yaw: -0.35, fx: 13, fy: 26, fz: 4 })),
    HOLD(B.s2 + 0.3, Object.assign({}, K.desk, { s: 40, fx: 8, fy: 27, fz: 4, yaw: -0.5 })), HOLD(B.own + 0.2, Object.assign({}, K.desk, { s: 44, fx: 7, fy: 28.5, fz: 4, yaw: -0.4 })),
    HOLD(B.official - 0.3, Object.assign({}, K.wide, { s: 19, yaw: -0.4, fx: 14, fy: 19, ty: 560 })), HOLD(B.missing + 0.3, Object.assign({}, K.wide, { s: 20, yaw: -0.5, fx: 14, fy: 19, ty: 560 })),
    HOLD(B.s4 + 0.6, Object.assign({}, K.desk, { s: 46, fx: 8.5, fy: 27, fz: 4.2, yaw: -0.4 })), HOLD(to + 0.4, Object.assign({}, K.desk, { s: 44, fx: 8.5, fy: 27, fz: 4.2, yaw: -0.55 }))];
  const inWin = (t) => t >= from && t < to;
  const lerp3 = (a, b, u) => [U.lerp(a[0], b[0], u), U.lerp(a[1], b[1], u), U.lerp(a[2], b[2], u)];
  function update(t) {
    if (!inWin(t)) return;
    const fp = G.desk.surface(); const fo = [fp[0], fp[1], fp[2]];
    G.folder.set(P(t, B.every - 0.6, B.every), fo, P(t, B.every - 0.2, B.every + 0.3) * (1 - P(t, B.own - 0.2, B.own + 0.3)), 0.45, 0.3 + 0.7 * P(t, B.every, B.record + 0.4));
    G.deeds.forEach((d, i) => { const t0 = B.every - 0.2 + (N - 1 - i) * 0.12, t1 = B.latest + 0.2 + (N - 1 - i) * 0.35; const lift = P(t, t0, t0 + 0.5), fly = U.easeInOut(P(t, t1, t1 + 1.1));
      const base = [d.base[0], d.base[1], G.PLH + 0.12 + G.CH / 2 + 0.1]; const up = [base[0], base[1], base[2] + 1.2 * lift];
      const mid = [(up[0] + fo[0]) / 2, (up[1] + fo[1]) / 2, Math.max(up[2], fo[2]) + 4]; const pos = fly < 0.5 ? lerp3(up, mid, fly * 2) : lerp3(mid, [fo[0], fo[1], fo[2] + 0.6], fly * 2 - 1);
      d.set(1 - P(t, t1 + 0.95, t1 + 1.1), {}, { pos, scale: 1 - 0.65 * fly, glow: 0.8 * lift * (1 - fly), glowCol: TEAL, rotY: 0.45 + 0.3 * fly }); });
    [['EC', B.enc, [13.0, 14.0, 5.5], '#5A3F8C'], ['LAND RECORD', B.record, [15.5, 15.0, 5.5], '#2F7F6E']].forEach(([s, tt, p0, band], k) => { const c = G.cards[2 + k]; c.paint('d' + s, (x, cw, ch) => G.paint.doc(x, cw, ch, s, band, 0));
      const fly = U.easeInOut(P(t, tt + 0.5, tt + 1.6)); const pos = lerp3(p0, [fo[0], fo[1], fo[2] + 0.6], fly); pos[2] += 3 * Math.sin(Math.PI * fly);
      c.set(P(t, tt - 0.4, tt) * (1 - P(t, tt + 1.45, tt + 1.6)), pos, { w: 2.6 * (1 - 0.6 * fly), tilt: -0.1 }); });
    const mu = P(t, B.check - 0.2, B.missing + 0.3); G.magnifier.set(P(t, B.check - 0.5, B.check) * (1 - P(t, B.s4, B.s4 + 0.4)), [fo[0] - 0.8 + 1.6 * Math.sin(mu * Math.PI * 2), fo[1] + 0.4, fo[2] + 1.8], 0.45);
    G.dotLine.set(P(t, B.official - 0.5, B.official + 0.8) * (1 - P(t, B.s4 + 0.5, B.s4 + 1.0)), [fo[0] + 2.4, fo[1] - 2.2], G.office.door(), TEAL);
    G.office.set(1, P(t, B.official + 0.3, B.official + 0.8) * (1 - P(t, B.s4 + 0.5, B.s4 + 1.0)));
    const op = G.cards[4]; op.paint('op' + (t >= B.writing ? 1 : 0), (x, cw, ch) => G.paint.opinion(x, cw, ch, t >= B.writing ? 1 : 0)); op.set(P(t, B.opinion - 0.4, B.opinion + 0.2), [fo[0] + 3.4, fo[1] - 2.2, 4.4], { w: 2.6, tilt: -0.1, drop: 2.5 });
    const ok = t >= B.token + 0.2 ? 1 : 0; const tk = G.cards[5]; tk.paint('tok' + ok, (x, cw, ch) => G.paint.token(x, cw, ch, ok)); tk.set(P(t, B.s4 + 0.2, B.s4 + 0.6), [fo[0] + 6.6, fo[1] - 3.6, 4.2], { w: 2.4, tilt: -0.1 });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'The advocate check', from + 0.4);
    note(env, P(t, B.copies - 0.4, B.copies) * (1 - P(t, B.s2 - 0.3, B.s2)), 'ASK THE SELLER FOR', [['every deed in the chain', INK, P(t, B.every - 0.4, B.every)], ['not just the latest one', '#7FE0D6', P(t, B.latest - 0.4, B.latest)]], { kc: TEAL });
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), 'ADD', [['the encumbrance certificate', INK, P(t, B.enc - 0.4, B.enc)], ['and the land record', INK, P(t, B.record - 0.4, B.record)], ['then: your own advocate', '#7FE0D6', P(t, B.own - 0.4, B.own)]], { kc: TEAL, w: 660 });
    note(env, P(t, B.s3 - 0.1, B.s3 + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), 'THEY CAN', [['check against official records', INK, P(t, B.check - 0.3, B.check + 0.2)], ['trace names and numbers', INK, P(t, B.trace - 0.4, B.trace)], ['tell you what\u2019s missing', '#7FE0D6', P(t, B.missing - 0.4, B.missing)]], { kc: TEAL, w: 680 });
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.2) * f, 'BEFORE ANY TOKEN', [['their opinion, in writing', '#7FE0D6', P(t, B.writing - 0.4, B.writing)]], { kc: TEAL, w: 640 });
    chip(env, 'official records', G.office.top(), P(t, B.official + 0.5, B.official + 0.8) * (1 - P(t, B.s4, B.s4 + 0.3)), TEAL, 10, 22);
    chip(env, 'token: after the check', G.cards[5].top(), P(t, B.token + 0.2, B.token + 0.5) * f, BRAND.orange, 10, 22);
  }
  return { from, to, keys, update, draw, words: ['every', 'deed', 'latest', 'encumbrance', 'certificate', 'record', 'advocate', 'official', 'records', 'names', 'numbers', 'opinion', 'writing', 'token'] };
};
