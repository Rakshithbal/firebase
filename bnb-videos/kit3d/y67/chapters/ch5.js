// Y67 chapter 5 — Curing and props (S5_1–S5_5). The finished slab under a hot orange sun: its surface pales and fine red cracks spread. S5_3 rewind:
// low raised edges rise across the slab, dividing it into squares that fill with shimmering water (teal tint); wet sacks drape over the front edge.
// S5_4 a blank calendar ticks day by day "[days: ask your engineer]" and a "who waters it?" card ticks. S5_5 under the slab a prop is pulled early (red)
// and a ghost dip bows down; rewind — the props stay, and a written card rises: "[when and in what order: your engineer]".
// [VERIFY: early drying, strength and cracking; ponding and wet sacks for slabs; curing duration; prop removal time and order — engineer]
import { W, chip, note, under, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, ZS = S.ZS;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { s1: tl.start('S5_1'), home: w('S5_1', 'home'), s2: tl.start('S5_2'), hardens: w('S5_2', 'hardens'), dries: w('S5_2', 'dries'), hot: w('S5_2', 'hot'), strength: w('S5_2', 'strength'), cracks: w('S5_2', 'cracks'),
    s3: tl.start('S5_3'), ponding: w('S5_3', 'ponding'), raised: w('S5_3', 'raised'), filled: w('S5_3', 'filled'), sacks: w('S5_3', 'sacks'),
    s4: tl.start('S5_4'), days: w('S5_4', 'days'), method: w('S5_4', 'method'), call: w('S5_4', "engineer's"), agree: w('S5_4', 'agree'), waters: w('S5_4', 'waters'),
    s5: tl.start('S5_5'), remove: w('S5_5', 'remove'), hard: w('S5_5', 'hard'), when: w('S5_5', 'when'), order: w('S5_5', 'order'), eng: w('S5_5', 'engineer'), writing: w('S5_5', 'writing') };
  const yardCal = { s: 62, yaw: 0.04, pitch: 1.36, tx: 1200, ty: 560, fx: 11.6, fy: 2.0, fz: 7.4 };
  const yardWr = { s: 90, yaw: -0.16, pitch: 1.36, tx: 1240, ty: 560, fx: 21.8, fy: 2.0, fz: 6.5 };
  const keys = [HOLD(from + 0.6, Object.assign({}, K.wide, { s: 16, yaw: -0.55, fz: 9 })), HOLD(B.s2 + 0.3, Object.assign({}, K.top, { s: 21, yaw: -0.3 })), HOLD(B.cracks - 0.2, Object.assign({}, K.top, { s: 29, yaw: -0.12 })),
    HOLD(B.raised - 0.3, Object.assign({}, K.top, { s: 25, yaw: -0.35 })), HOLD(B.filled, Object.assign({}, K.top, { s: 24, yaw: -0.15 })), HOLD(B.sacks - 0.2, Object.assign({}, K.edge, { s: 42, fx: 9, fy: 8.5, fz: ZS + 1, yaw: -0.2 })),
    HOLD(B.s4 + 0.3, yardCal), HOLD(B.s5 - 0.5, Object.assign({}, yardCal, { yaw: -0.05 })), HOLD(B.s5 + 0.2, Object.assign({}, K.front, { s: 26, fy: 13, fz: 6 })),
    HOLD(B.writing - 1.6, Object.assign({}, K.front, { s: 26, fy: 13, fz: 6 })), HOLD(B.writing - 0.3, yardWr), HOLD(to + 0.6, Object.assign({}, yardWr, { yaw: -0.05 }))];
  const fk = (t) => P(t, B.s5 - 0.2, B.s5 + 1.1) * (1 - P(t, B.writing - 1.6, B.writing - 0.3));
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const rw = P(t, B.s3 - 0.4, B.s3 + 0.2);
    S.opening.set(1); S.sleeves.set(1); S.props.set(1, 0, 0, 1, P(t, B.remove - 0.2, B.remove + 0.8) * (1 - P(t, B.when - 0.3, B.when + 0.3)));
    S.concrete.set(1, 1, null, 0, 0, 1, P(t, B.dries - 0.3, B.dries + 1.2) * (1 - rw), 1); S.cracks.top(P(t, B.cracks - 0.3, B.cracks + 1.0) * (1 - rw));
    S.sun.set(P(t, B.hardens - 0.6, B.hardens + 0.2) * (1 - P(t, B.s4 - 0.6, B.s4)));
    S.ponds.set(P(t, B.raised - 0.3, B.raised + 0.6), P(t, B.filled - 0.5, B.filled + 1.5), t, 1 - P(t, B.s4, B.s4 + 1.5)); S.sacks.set(P(t, B.sacks - 0.4, B.sacks + 0.8));
    const ca = P(t, B.s4 - 0.6, B.s4) * (1 - P(t, B.s5 - 0.5, B.s5)); S.calendar.set(ca); const k = P(t, B.days - 0.2, B.agree); S.calendar.redraw('c' + Math.round(k * 21), k);
    S.who.set(P(t, B.s4 - 0.3, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.5, B.s5))); S.who.redraw('w' + (t > B.waters ? 1 : 0), t > B.waters ? 1 : 0);
    const pk = P(t, B.remove, B.remove + 1.0) * (1 - P(t, B.when - 0.3, B.when + 0.3)); S.dip.set(pk, pk, 17, 20);
    S.written.set(P(t, B.writing - 1.2, B.writing - 0.6)); S.written.redraw('x' + Math.round(P(t, B.writing, B.writing + 0.8) * 10), P(t, B.writing, B.writing + 0.8));
    const fkk = fk(t); if (fkk > 0.001) { env.free = under(env, fkk, t, { lx: 18.5, ly: 20, lz: 5.5, px: 14.5, py: 7.2 }); S.underLight.set(fkk); }
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.counter(5, P(t, from + 0.4, from + 1.0) * f);
    env.chapterCard(t, 5, 'Curing and props', from + 0.4);
    note(env, P(t, B.hardens - 0.4, B.hardens) * (1 - P(t, B.s3 - 0.3, B.s3)), 'DRYING OUT TOO EARLY', [['may not reach its designed strength', '#FFD2CA', P(t, B.strength - 0.3, B.strength)], ['fine cracks can appear', '#FFD2CA', P(t, B.cracks - 0.3, B.cracks)]], { kc: '#FF8A7A', w: 660 });
    chip(env, 'fine cracks', S.concrete.top, P(t, B.cracks + 0.3, B.cracks + 0.6) * (1 - P(t, B.s3 - 0.4, B.s3 - 0.1)), RED, 30, 24);
    note(env, P(t, B.ponding - 0.4, B.ponding) * (1 - P(t, B.s4 - 0.3, B.s4)), 'PONDING', [['raised edges, kept filled with water', TEAL, P(t, B.filled - 0.3, B.filled)], ['wet sacks where water won\u2019t stay', TEAL, P(t, B.sacks - 0.3, B.sacks)]], { w: 660 });
    chip(env, 'wet sacks', S.sacks.at, P(t, B.sacks + 0.6, B.sacks + 0.9) * (1 - P(t, B.s4 - 0.4, B.s4 - 0.1)), TEAL, 30, 24);
    note(env, P(t, B.s4 - 0.2, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), 'YOUR ENGINEER\u2019S CALL', [['how many days \u00B7 which method', INK, P(t, B.method - 0.3, B.method)], ['agree who waters it, every day', TEAL, P(t, B.agree - 0.3, B.agree)]], { w: 640 });
    note(env, P(t, B.remove - 0.4, B.remove) * (1 - P(t, B.when - 0.3, B.when)), 'DON\u2019T PULL THE PROPS EARLY', [['just because the slab looks hard', '#FFD2CA', P(t, B.hard - 0.3, B.hard)]], { kc: '#FF8A7A', w: 640 });
    chip(env, 'removed too early', S.props.pullPt, P(t, B.remove + 0.4, B.remove + 0.7) * (1 - P(t, B.when - 0.3, B.when)), RED, 10, 24, 140);
    note(env, P(t, B.when - 0.2, B.when + 0.2) * f, 'WHEN, AND IN WHAT ORDER', [['your engineer decides', TEAL, P(t, B.eng - 0.3, B.eng)], ['get it in writing', TEAL, P(t, B.writing - 0.3, B.writing)]], { w: 600 });
  }
  return { from, to, keys, update, draw, words: ['hardens', 'dries', 'strength', 'cracks', 'ponding', 'raised', 'filled', 'sacks', "engineer's", 'agree', 'waters', 'remove', 'hard', 'engineer', 'writing'] };
};
