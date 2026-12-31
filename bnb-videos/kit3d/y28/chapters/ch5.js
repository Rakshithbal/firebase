// Y28 chapter 5 — Five mistakes (S5_1–S5_7), counter "n / 5", red → teal per beat (option A tile): 1 rooms spill over the whole plot, then pull
// back to the buildable line; 2 a roof cap darkens the long middle, then slides off and the courtyard shaft lights it; 3 a tenant path cuts through
// the living room (red), then reroutes to the stair near the gate (teal); 4 a thin footing grows into one designed for the extra floor; 5 one shared
// meter box splits into two; S5_7 the 3D board "on paper: easy to fix · in concrete: hard". [VERIFY: wording of 4 — engineer; 5 — local authority].
import { W, gcard, chip, win, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const S = [2, 3, 4, 5, 6].map((k) => tl.start('S5_' + k));
  const end = (i) => tl.start('S5_' + (i + 3)) - 0.35;
  const s7 = tl.start('S5_7');
  const keys = [HOLD(from + 0.7, Object.assign({}, C.wide, { s: 12, yaw: -0.4 })), HOLD(S[0] + 0.6, Object.assign({}, C.wide, { s: 12, yaw: -0.65 })),
    HOLD(S[1] + 0.6, Object.assign({}, C.mid, { s: 19, yaw: -0.4 })), HOLD(S[2] - 0.2, Object.assign({}, C.mid, { s: 19, yaw: -0.55 })),
    HOLD(S[2] + 0.8, Object.assign({}, C.front, { s: 17, fy: 12, yaw: -0.35 })), HOLD(S[3] - 0.2, Object.assign({}, C.front, { s: 17, fy: 12, yaw: -0.5 })),
    HOLD(S[3] + 0.8, Object.assign({}, C.gate, { fx: 7, fy: 6, s: 22, yaw: 0.3, pitch: 0.85 })), HOLD(S[4] - 0.2, Object.assign({}, C.gate, { fx: 7, fy: 6, s: 22, yaw: 0.2, pitch: 0.85 })),
    HOLD(S[4] + 0.8, Object.assign({}, C.gate, { fx: 18.8, fy: 4, s: 30, yaw: -0.3 })), HOLD(s7 - 0.2, Object.assign({}, C.gate, { fx: 18.8, fy: 4, s: 30, yaw: -0.45 })),
    HOLD(s7 + 0.8, P.boardCam(P.boards.paper, { s: 40, yaw: -0.15, tx: 1180, ty: 500 })), HOLD(to + 0.3, P.boardCam(P.boards.paper, { s: 41, yaw: -0.02, tx: 1180, ty: 500 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const fx = (i) => S[i] + (end(i) - S[i]) * 0.66;   // red first, teal fix in the second half of each beat
    P.mistakes.spill(pr(t, S[0] + 0.2, S[0] + 1.0) * (1 - pr(t, S[1] - 0.2, S[1] + 0.2)), pr(t, fx(0), fx(0) + 0.8));
    P.court.set(pr(t, fx(1), fx(1) + 0.8) * (1 - pr(t, S[2] + 0.4, S[2] + 1)), win(env, t, S[1] + 0.3, S[2] + 0.5), pr(t, fx(1) - 0.3, fx(1) + 0.6)); P.middle.set(pr(t, S[1] + 0.3, S[1] + 0.9) * (1 - pr(t, fx(1), fx(1) + 0.7)), 0);
    P.mistakes.path(pr(t, S[2] + 0.2, S[2] + 1.4) * (1 - pr(t, fx(2), fx(2) + 0.5)), pr(t, fx(2), fx(2) + 1.0) * (1 - pr(t, S[3] + 0.2, S[3] + 0.6)));
    P.stair.set(pr(t, fx(2), fx(2) + 0.5) * (1 - pr(t, S[3] + 0.2, S[3] + 0.6)), 1, TEAL);
    P.mistakes.footing.set(pr(t, S[3] + 0.2, S[3] + 1.0) * (1 - pr(t, S[4] + 0.2, S[4] + 0.6)), pr(t, fx(3), fx(3) + 0.9)); P.ghost.set(pr(t, S[3] + 0.4, S[3] + 1.2) * (1 - pr(t, S[4], S[4] + 0.5)), 0.5, '#7FB2E5');
    P.meters.set(pr(t, S[4] + 0.2, S[4] + 0.7) * (1 - pr(t, to - 0.8, to - 0.3)), pr(t, fx(4), fx(4) + 0.8), pr(t, fx(4), fx(4) + 0.8));
    P.boards.paper.set(pr(t, s7 + 0.2, s7 + 0.7));
  }
  const TXT = [['rooms across the whole plot', 'check the setbacks first'], ['a long, dark middle', 'add a courtyard or shaft'], ['tenant path through your home', 'give tenants their own way in'],
    ['rental floor decided too late', 'design the structure first'], ['one line for both homes', 'plan to separate them']];
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Five mistakes', from + 0.4);
    const n = S.filter((s) => t >= s - 0.1).length; env.counter(n, pr(t, from + 0.6, from + 1.0) * f);
    S.forEach((s0, i) => { const e = i < 4 ? S[i + 1] - 0.3 : s7 - 0.2, a = win(env, t, s0 - 0.05, e) * f; if (a <= 0.01) return; const fx = s0 + (end(i) - s0) * 0.66;
      gcard(env, a, 'MISTAKE ' + (i + 1), [[TXT[i][0], RED, 1 - 0.55 * pr(t, fx, fx + 0.4)], [TXT[i][1], TEAL, pr(t, fx, fx + 0.4)]], { size: 42, w: 520 }); });
    chip(env, 'shared meter', [18.8, 2, 5.4], win(env, t, S[4] + 0.6, S[4] + 3.0) * f, RED);
  }
  return { from, to, keys, update, draw, words: ['setbacks', 'dark', 'courtyard', 'tenant\u2019s', "tenant's", 'foundation', 'separate', 'paper', 'concrete'] };
};
