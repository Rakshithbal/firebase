// Y55 chapter 4 — Pressure tactics (S4_1–S4_4). Red case 4 opens: the big "TODAY ONLY" clock rises and ticks fast; four red speech-bubble cards pop
// up around it ("Today only." · "Other buyers are waiting." · "Pay a token now, papers later." · "Pay part of it in cash.") and fade to grey; a token
// card on a spring strains toward the plot; S4_3 teal fix: the clock hand slows and stops, the ring turns teal; S4_4 a teal padlock holds the token
// card ("after the papers are checked"); a blank agreement card shows a highlighted "if the deal falls through" line.
// [VERIFY: token payments, refund / forfeiture terms, part-cash payment risks — advocate / CA]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog, RED = '#D93A2B';
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { paper: w('S4_1', 'paper'), press: w('S4_1', 'pressure'), s2: tl.start('S4_2'), today: w('S4_2', 'today'), other: w('S4_2', 'other'), token: w('S4_2', 'token'), cash: w('S4_2', 'cash'),
    s3: tl.start('S4_3'), stop: w('S4_3', 'stop'), gen: w('S4_3', 'genuine'), wait: w('S4_3', 'wait'), some: w('S4_3', 'something'),
    s4: tl.start('S4_4'), never: w('S4_4', 'never'), checked: w('S4_4', 'checked'), agr: w('S4_4', 'agreement'), falls: w('S4_4', 'falls') };
  const K = G.cams, CK = Object.assign({}, K.c4, { fx: 23.5, fy: 31.5, fz: 7.0, s: 66, ty: 540 });
  const keys = [HOLD(from + 0.6, Object.assign({}, CK, { s: 54, yaw: -0.4, fz: 5 })), HOLD(B.press, Object.assign({}, CK, { yaw: -0.25 })), HOLD(B.s2 + 0.3, Object.assign({}, CK, { s: 50, yaw: -0.2, fx: 24.2, fz: 8.5 })),
    HOLD(B.cash, Object.assign({}, CK, { s: 50, yaw: -0.3, fx: 23.5, fz: 7.5 })), HOLD(B.gen - 0.2, Object.assign({}, CK, { s: 75, yaw: -0.15, fz: 7.4 })),
    HOLD(B.never - 0.2, Object.assign({}, CK, { s: 63, fx: 19.5, fy: 29, fz: 4.5, yaw: -0.35 })), HOLD(B.agr, Object.assign({}, CK, { s: 66, fx: 17.5, fy: 28, fz: 5.5, yaw: -0.25 })),
    HOLD(to + 0.5, Object.assign({}, CK, { s: 66, fx: 17.5, fy: 28, fz: 5.5, yaw: -0.4 }))];
  const inWin = (t) => t >= from && t < to;
  // clock hand angle: fast until "genuine", then eases to a stop over 2.4 s (pure function of t)
  const SP = 7.0, D = 2.4; const ang = (t) => { const t0 = B.press; if (t < t0) return 0; const a1 = SP * (Math.min(t, B.gen) - t0); if (t <= B.gen) return a1; const u = Math.min(D, t - B.gen); return a1 + SP * (u - u * u / (2 * D)); };
  const LINES = [['Today only.', B.today, [20.2, 30.0, 12.0]], ['Other buyers are waiting.', B.other, [29.0, 30.6, 12.2]], ['Pay a token now, papers later.', B.token, [19.6, 28.4, 8.4]], ['Pay part of it in cash.', B.cash, [29.4, 28.8, 7.6]]];
  function update(t) {
    if (!inWin(t)) return;
    G.cases[3].set(1, P(t, from + 0.5, from + 1.6), { pulse: 0.4 * U.bump(t, from + 0.8, 0.4) });
    const teal = P(t, B.gen + D - 0.6, B.gen + D);
    G.clock.set(P(t, B.press - 0.6, B.press + 0.2), ang(t), teal, t < B.gen ? 0.5 + 0.5 * Math.sin(t * 10) : 0);
    LINES.forEach(([s, t0, pos], i) => { const c = G.wide[i], grey = t > B.stop ? 1 : 0; c.paint('b' + i + grey, (x, cw, ch) => G.paint.bubble(x, cw, ch, s, grey));
      c.set(P(t, t0 - 0.3, t0 + 0.2) * (1 - P(t, B.never - 0.6, B.never - 0.1)), pos, { w: 4.2, rotY: 0.22, tilt: -0.02, color: grey ? '#4A4F5A' : '#7E2620', alpha: grey ? 0.75 : 1 }); });
    const locked = P(t, B.never, B.never + 0.5), strain = t < B.never ? 0.7 + 0.25 * Math.sin(t * 2.6) : 0.55;
    G.token.set(P(t, B.token - 0.2, B.token + 0.4), strain, locked, P(t, B.never - 0.3, B.never + 0.3));
    const ag = G.cards[0], cl = P(t, B.falls - 0.5, B.falls + 0.2); ag.paint('ag' + Math.round(cl * 8), (x, cw, ch) => G.paint.agreement(x, cw, ch, '', TEAL, cl));
    ag.set(P(t, B.agr - 0.5, B.agr + 0.2), [14.6, 27.6, 6.2], { w: 3.6, rotY: 0.3, tilt: -0.05 });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Pressure tactics', from + 0.4);
    note(env, P(t, B.paper - 0.4, B.paper) * (1 - P(t, B.s2 - 0.3, B.s2)), 'NOT A PAPER AT ALL', [['it\u2019s pressure', RED, P(t, B.press - 0.4, B.press)]], { y: 330 });
    note(env, P(t, B.stop - 0.6, B.stop - 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), 'THESE LINES ARE MEANT', [['to stop you checking', RED], ['a genuine seller can usually wait', '#7FE0D6', P(t, B.gen - 0.4, B.gen)]], { w: 680 });
    chip(env, 'today only', G.clock.top(), P(t, B.press, B.press + 0.3) * (1 - P(t, B.s2 - 0.2, B.s2)), RED, 10, 26);
    note(env, P(t, B.never - 0.4, B.never) * f, 'NEVER PAY A TOKEN', [['before the documents are checked', '#7FE0D6'], ['read what happens to it', INK, P(t, B.agr - 0.4, B.agr)]], { kc: TEAL, w: 660, sub: '[confirm with your advocate]' });
    chip(env, 'papers checked first', G.token.lock(), P(t, B.never + 0.3, B.never + 0.6) * (1 - P(t, B.agr - 0.3, B.agr)), TEAL, 10, 22);
    chip(env, 'if the deal falls through', G.cards[0].top(), P(t, B.falls, B.falls + 0.3) * f, TEAL, 10, 22);
  }
  return { from, to, keys, update, draw, words: ['pressure', 'today', 'token', 'cash', 'stop', 'genuine', 'never', 'checked', 'agreement'] };
};
