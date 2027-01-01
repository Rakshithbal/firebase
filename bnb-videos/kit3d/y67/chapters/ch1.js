// Y67 chapter 1 — Shuttering and props (S1_1–S1_6). Front view: chips "shuttering" (the temporary floor) and "props" (the supports). S1_3 the camera
// flies under the slab and looks up: one plate SAGS (red), a joint OPENS (red glow) and a grey drip leaks through. S1_4 a prop stands tilted on a broken
// brick (red), no bracing. S1_5 a ghost dip bows down under the slab. S1_6 rewind: the plate snaps level, the joint closes, the prop stands straight on
// its base plate, teal cross-braces lock in; the camera rises to the slab top where a level vial centres its bubble; "your engineer approves".
// [VERIFY: shuttering and prop checks — level, gaps, firm bearing, bracing — engineer]
import { W, chip, note, under, site, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { s1: tl.start('S1_1'), holds: w('S1_1', 'holds'), s2: tl.start('S1_2'), shut: w('S1_2', 'shuttering'), temp: w('S1_2', 'temporary'), props: w('S1_2', 'props'), shape: w('S1_2', 'shape'),
    s3: tl.start('S1_3'), walk: w('S1_3', 'walk'), look: w('S1_3', 'look'), level: w('S1_3', 'level'), sag: w('S1_3', 'sagging'), gaps: w('S1_3', 'gaps'), leak: w('S1_3', 'leak'),
    s4: tl.start('S1_4'), straight: w('S1_4', 'straight'), firm: w('S1_4', 'firm'), broken: w('S1_4', 'broken'), braced: w('S1_4', 'braced'), wobble: w('S1_4', 'wobble'),
    s5: tl.start('S1_5'), sinks: w('S1_5', 'sinks'), dip: w('S1_5', 'dip'), worse: w('S1_5', 'worse'), s6: tl.start('S1_6'), eng: w('S1_6', 'engineer'), approve: w('S1_6', 'approve'), first: w('S1_6', 'first') };
  const fix = (t) => P(t, B.s6 - 0.2, B.s6 + 0.6);
  const keys = [HOLD(from + 0.6, Object.assign({}, K.front, { s: 22, yaw: -0.4, fz: 8 })), HOLD(B.s2 + 0.3, Object.assign({}, K.front, { s: 27, yaw: -0.15, fy: 11, fz: 9.5 })),
    HOLD(B.props - 0.1, Object.assign({}, K.front, { s: 27, yaw: 0.1, fy: 13, fz: 5.5 })), HOLD(B.walk - 0.4, Object.assign({}, K.front, { s: 26, yaw: 0.0, fy: 13, fz: 6 })),
    HOLD(B.approve + 0.3, Object.assign({}, K.front, { s: 26, yaw: 0.0, fy: 13, fz: 6 })), HOLD(B.approve + 1.7, Object.assign({}, K.edge, { s: 52, fx: 12, fy: 10.6, fz: S.ZS + 0.6, yaw: -0.25 })),
    HOLD(to + 0.6, Object.assign({}, K.edge, { s: 46, fx: 12.5, fy: 11.5, fz: S.ZS + 0.6, yaw: 0.05 }))];
  const fk = (t) => P(t, B.walk - 0.3, B.walk + 1.1) * (1 - P(t, B.approve + 0.3, B.approve + 1.7));
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = fix(t);
    site(env, { chairs: 0, brace: P(t, B.s6 + 0.3, B.s6 + 1.6) });
    const sag = P(t, B.sag - 0.4, B.sag + 0.3) * (1 - f), gap = P(t, B.gaps - 0.3, B.gaps + 0.3) * (1 - f), drip = t > B.leak - 0.3 ? P(t, B.leak - 0.3, B.leak + 0.4) + (t - B.leak) * 0.5 : 0;
    S.plates.set(1, sag, gap, f < 0.5 ? drip : 0, sag);
    const bad = P(t, B.broken - 0.5, B.broken + 0.1); S.props.set(1, bad, f, P(t, B.s6 + 0.3, B.s6 + 1.6), 0, bad);
    const dk = P(t, B.sinks - 0.2, B.dip + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6 + 0.2)); S.dip.set(dk, dk, 12.5, 12);
    S.level.set(P(t, B.approve - 0.2, B.approve + 0.4), 1 - P(t, B.approve + 1.6, B.approve + 2.6));
    const k = fk(t); if (k > 0.001) { const m = P(t, B.s4 - 0.5, B.s4 + 0.7) * (1 - P(t, B.s5 - 0.4, B.s5 + 0.6)), L = (a, b) => U.lerp(a, b, U.easeInOut(m));
      env.free = under(env, k, t, { lx: L(13.6, 12.6), ly: L(15.5, 11.6), lz: L(10.4, 2.6), px: L(15, 16.6), py: L(5.8, 4.0), pz: L(3.4, 3.2) }); S.underLight.set(k); }
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.counter(1, P(t, from + 0.4, from + 1.0) * f);
    env.chapterCard(t, 1, 'Shuttering and props', from + 0.4);
    chip(env, 'shuttering', [15, 7.8, S.ZS], P(t, B.shut, B.shut + 0.3) * (1 - P(t, B.props - 0.4, B.props - 0.1)), BRAND.orange, 30, 26);
    chip(env, 'props', [9, 11, 6.5], P(t, B.props, B.props + 0.3) * (1 - P(t, B.shape - 0.5, B.shape - 0.2)), BRAND.orange, 30, 26);
    note(env, P(t, B.temp - 0.4, B.temp) * (1 - P(t, B.s3 - 0.3, B.s3)), 'WHAT HOLDS THE SLAB', [['concrete takes the exact shape', INK, P(t, B.shape - 0.6, B.shape - 0.2)], ['of whatever holds it', BRAND.orange, P(t, B.shape - 0.3, B.shape + 0.1)]], { w: 620 });
    note(env, P(t, B.look - 0.3, B.look + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), 'LOOK UP FIRST', [['plates level, no sagging?', INK, P(t, B.level - 0.3, B.level)], ['gaps at the joints?', INK, P(t, B.gaps - 0.3, B.gaps)]], { w: 580 });
    chip(env, 'sagging', S.plates.sagPt, P(t, B.sag + 0.1, B.sag + 0.4) * (1 - P(t, B.s4 - 0.3, B.s4)), RED, 20, 24, -60);
    chip(env, 'gap: concrete can leak', S.plates.gapPt, P(t, B.leak - 0.2, B.leak + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), RED, 20, 24, 110);
    note(env, P(t, B.s4 - 0.3, B.s4 + 0.1) * (1 - P(t, B.s5 - 0.3, B.s5)), 'THE PROPS', [['straight, on firm ground?', INK, P(t, B.straight - 0.3, B.straight)], ['braced, so they don\u2019t wobble?', INK, P(t, B.braced - 0.3, B.braced)]], { w: 600 });
    chip(env, 'on broken bricks', S.props.badPt, P(t, B.broken + 0.1, B.broken + 0.4) * (1 - P(t, B.s5 - 0.3, B.s5)), RED, 10, 24, 120);
    note(env, P(t, B.s5 - 0.3, B.s5 + 0.1) * (1 - P(t, B.s6 - 0.3, B.s6)), 'DURING THE POUR', [['a prop that sinks or slips', '#FFD2CA'], ['can leave a dip, or worse', '#FFD2CA', P(t, B.dip - 0.3, B.dip)]], { kc: '#FF8A7A', w: 600 });
    chip(env, 'a dip in the slab', [12.5, 12, S.ZS - 1.4], P(t, B.dip, B.dip + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), RED, 10, 24);
    chip(env, '\u2713 braced', S.props.mid, P(t, B.s6 + 0.8, B.s6 + 1.1) * (1 - P(t, B.approve + 0.2, B.approve + 0.5)), TEAL, 10, 24, 160);
    note(env, P(t, B.eng - 0.4, B.eng) * f, 'BEFORE THE FIRST LOAD GOES UP', [['your engineer checks', INK], ['and approves', TEAL, P(t, B.approve - 0.3, B.approve)]], { w: 640 });
    chip(env, '\u2713 level', S.level.at, P(t, B.approve + 2.4, B.approve + 2.7) * f, TEAL, 40, 24);
  }
  return { from, to, keys, update, draw, words: ['shuttering', 'props', 'shape', 'look', 'level', 'sagging', 'gaps', 'leak', 'straight', 'broken', 'braced', 'dip', 'engineer', 'approve'] };
};
