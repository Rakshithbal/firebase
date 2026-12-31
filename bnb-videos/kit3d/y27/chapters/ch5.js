// Y27 chapter 5 — Mistakes (S5_1–S5_4). Five quick beats, red then teal, each on its station: 1 the four channel slabs collapse to one steady slab;
// 2 a "bought list" slab is struck through; 3 a red "call you later…" slab, then a calendar cube flips; 4 house A's pin goes dark, then relights teal
// with its arc; 5 a red "guaranteed!" slab turns into a teal "confirm first".
import { W } from './_ui.js'; import { hl } from './_hl.js'; import { stations } from './_base.js'; import { face } from '../../kit/leads27.js';
export default (env) => {
  const { U, tl, O, BRAND, LD, HOLD, ctx } = env; const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { one: w('S5_1', 'one'), every: w('S5_1', 'every'), giving: w('S5_1', 'giving'), two: w('S5_2', 'two'), buying: w('S5_2', 'buying'), asked: w('S5_2', 'asked'),
    three: w('S5_3', 'three'), nostep: w('S5_3', 'step'), four: w('S5_3', 'four'), forget: w('S5_3', 'forgetting'), done: w('S5_3', 'done'), five: w('S5_4', 'five'), prom: w('S5_4', 'promising'), conf: w('S5_4', 'confirm') };
  const BEAT = [B.one, B.two, B.three, B.four, B.five];
  const C = LD.cams;
  const keys = [HOLD(from + 1.0, Object.assign({}, C.contentWide, { s: 38, fx: 7, fy: 12, fz: 5.5 })), HOLD(B.two + 0.3, Object.assign({}, C.contentWide, { s: 38, fx: 7, fy: 12, fz: 5.5, yaw: -0.55 })), HOLD(B.three + 0.9, Object.assign({}, C.calDesk, { s: 40, fz: 5.5 })),
    HOLD(B.four - 0.1, Object.assign({}, C.calDesk, { s: 40, fz: 5.5, yaw: -0.62 })), HOLD(B.four + 1.1, Object.assign({}, C.houseA, { s: 30, fx: 12, fy: 24, fz: 7 })), HOLD(B.five - 0.1, Object.assign({}, C.houseA, { s: 30, fx: 12, fy: 24, fz: 7, yaw: -0.4 })),
    HOLD(B.five + 1.1, Object.assign({}, C.desk, { s: 44, fz: 6.5 })), HOLD(to + 0.6, Object.assign({}, C.desk, { s: 43, fz: 6.5, yaw: -0.58 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    stations(env, { ref: 1, cal: 1, tracker: 1 });
    // 1: channels collapse to one steady slab
    LD.content.set(1, { chans: 4, split: 1, ideaP: 1, collapse: P(t, B.giving + 0.2, B.giving + 1.0), dim: t < B.giving + 0.2 ? 1 : 0 });
    // 2: bought list struck through
    const st = P(t, B.buying + 0.3, B.buying + 0.9); const bl = LD.cards[0]; bl.paint('bl' + Math.round(st * 6), (x, W2, H2) => face(x, W2, H2, { kind: 'list', kicker: 'bought list', title: '', strike: st }));
    bl.set(P(t, B.two - 0.2, B.two + 0.3) * (1 - P(t, B.three - 0.2, B.three + 0.3)), [10.2, 9.0, 7.0], { w: 5.0, h: 5.0, rotY: 0.45, color: '#7A2418' });
    // 3: no next step → a cube flips
    const g3 = P(t, B.nostep + 0.3, B.nostep + 0.6); const cl = LD.cards[1]; cl.paint('cl' + (g3 > 0.5 ? 'g' : ''), (x, W2, H2) => face(x, W2, H2, { kicker: g3 > 0.5 ? 'add a date' : 'no next step', title: 'call you\nlater\u2026', accent: '#D93A2B' }));
    cl.set(P(t, B.three - 0.2, B.three + 0.3) * (1 - P(t, B.four - 0.3, B.four + 0.2)), [19.0, 11.2, 8.2], { w: 4.6, h: 4.6, rotY: 0.45, color: g3 > 0.5 ? '#4A4F57' : '#7A2418' });
    LD.cal.set(1, [0, 0, 1, P(t, B.nostep + 0.4, B.nostep + 1.0), 0], 0.9);
    // 4: past-client pin goes dark, then relights with its arc
    const dark = t > B.forget - 0.2 && t < B.done + 0.2; LD.pins.A.set(1, dark ? 'dark' : 'teal', t > B.done + 0.2 && t < B.five ? (t - B.done) * 0.9 : -1);
    LD.arcs.A1.set(t > B.four - 0.2 && t < B.done + 0.2 ? 0 : t < B.four ? 1 : P(t, B.done + 0.2, B.done + 1.0));
    // 5: "guaranteed!" → "confirm first"
    const fx = P(t, B.conf - 0.1, B.conf + 0.3); const gc = LD.cards[2];
    gc.paint('g' + (fx > 0.5 ? 'c' : ''), (x, W2, H2) => face(x, W2, H2, fx > 0.5 ? { kicker: 'instead', title: 'confirm\nfirst', accent: '#1FA39A' } : { kicker: 'never promise', title: 'guaranteed!', size: 84 }));
    gc.set(P(t, B.five - 0.2, B.five + 0.3), [14.6, 13.2, 8.6], { w: 4.6, h: 4.6, rotY: 0.42, color: fx > 0.5 ? '#14524C' : '#7A2418' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Mistakes that leak leads', from + 0.4);
    const M = [['every channel at once', 'pick one or two \u00B7 keep going'], ['bought lists \u00B7 unasked messages', 'only people who asked'], ['no next step', 'agree a date before it ends'],
      ['forgetting past clients', 'stay in touch after the deal'], ['promising what you can\u2019t confirm', 'confirm first']];
    const FIX = [B.giving + 0.2, B.asked + 0.1, B.nostep + 0.4, B.done + 0.2, B.conf - 0.1];
    M.forEach(([bad, good], i) => { const t0 = BEAT[i], t1 = i < 4 ? BEAT[i + 1] : to; const a = P(t, t0 - 0.3, t0) * (1 - P(t, t1 - 0.3, t1)) * f; if (a <= 0.01) return; const g = t > FIX[i];
      hl(env, 'MISTAKE ' + (i + 1) + ' OF 5', g ? good : bad, a, g ? '#9FE3D6' : '#FF8A7A'); });
  }
  return { from, to, keys, update, draw, words: ['channel', 'buying', 'step', 'forgetting', 'confirm'] };
};
