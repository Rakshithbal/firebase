// Y15 chapter 5 — Mistakes (S5_1–S5_7). Counter "n / 5" top-right; five quick beats, each red then fixed in teal: (1) a block spills over the
// whole plot, then pulls back to the buildable line; (2) a long corridor appears and shrinks away; (3) a windowless bedroom in the middle slides to an
// outside wall; (4) a thin column grows into a properly sized one; (5) a dashed stair slot appears on the side wall. S5_7 the 3D "paper vs concrete" board.
// [VERIFY: structural wording in mistake four — engineer].
import { W, gcard, chip, win, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P, house } = env;
  const w = W(env), pr = U.prog, C = P.cams, M = P.mistakes;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const S = [2, 3, 4, 5, 6].map((k) => tl.start('S5_' + k)), E = [2, 3, 4, 5, 6].map((k) => tl.end('S5_' + k));
  const B = { sketch: w('S5_2', 'sketching'), approval: w('S5_2', 'approval'), corr: w('S5_3', 'corridors'), paid: w('S5_3', 'paid'), beds: w('S5_4', 'bedrooms'), window: w('S5_4', 'window'),
    found: w('S5_5', 'foundation'), second: w('S5_5', 'second'), stairs: w('S5_6', 'stairs'), s7: tl.start('S5_7'), paper: w('S5_7', 'paper'), concrete: w('S5_7', 'concrete') };
  const keys = [HOLD(from + 0.5, Object.assign({}, C.hero, { s: 13.5, yaw: -0.75 })), HOLD(S[0] + 0.6, Object.assign({}, C.hero, { s: 13.5, yaw: -0.55, tx: 1150 })),
    HOLD(S[1] + 0.2, Object.assign({}, C.top, { s: 17, yaw: -0.4, tx: 1150 })), HOLD(S[2] + 0.2, Object.assign({}, C.top, { s: 17.5, yaw: -0.2, tx: 1150 })),
    HOLD(S[3] + 0.4, Object.assign({}, C.hero, { s: 19, fy: 17, yaw: -0.6, pitch: 1.0, tx: 1150 })), HOLD(S[4] + 0.1, Object.assign({}, C.stairs, { s: 23 })), HOLD(B.paper - 1.3, Object.assign({}, C.stairs, { s: 23, yaw: -0.8 })),
    HOLD(B.paper - 0.1, P.boardCam(P.boards.paper, { yaw: -0.2, s: 38, tx: 960 })), HOLD(to + 0.3, P.boardCam(P.boards.paper, { yaw: -0.32, s: 38, tx: 960 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    // the house steps back to floors + low walls so the mistake blocks read clearly
    const low = pr(t, from + 0.2, from + 1.0) * (1 - pr(t, B.s7 - 0.4, B.s7 + 0.4)); house.storeys[0].walls.forEach((wl) => wl.set(1 - 0.75 * low)); house.storeys[0].furniture.forEach((f) => f.set(1 - low)); house.storeys[0].doors.forEach((d) => d.set(1 - low)); house.storeys[0].windows.forEach((x) => x.set(1 - low));
    P.buildLine.set(1, 0.6 * pr(t, S[0], S[0] + 0.4) * (1 - pr(t, S[1] - 0.2, S[1] + 0.2)));
    M.spill(pr(t, B.sketch - 0.3, B.sketch + 0.4) * (1 - pr(t, S[1] - 0.3, S[1])), pr(t, B.approval + 0.4, B.approval + 1.2));
    M.corridor.set(pr(t, B.corr - 0.3, B.corr + 0.4) * (1 - pr(t, B.paid + 0.3, S[2] - 0.1)));
    M.bed.set(pr(t, B.beds - 0.3, B.beds + 0.4) * (1 - pr(t, S[3] - 0.3, S[3])), pr(t, B.window + 0.2, B.window + 1.0));
    M.column.set(pr(t, B.found - 0.3, B.found + 0.4) * (1 - pr(t, S[4] - 0.3, S[4])), pr(t, B.second + 0.1, B.second + 0.9));
    P.stairs.set(pr(t, B.stairs - 0.5, B.stairs + 0.5) * (1 - pr(t, B.paper - 1.2, B.paper - 0.8)), pr(t, B.stairs + 0.3, B.stairs + 0.9) * (1 - pr(t, B.paper - 1.2, B.paper - 0.8)), t < B.stairs + 0.6 ? '#D93A2B' : '#2BB3A8');
    P.boards.paper.set(pr(t, B.paper - 1.0, B.paper - 0.5));
  }
  const ITEMS = [['rooms across the full plot', 'start from the buildable line'], ['long corridors', 'keep corridors short'], ['bedrooms with no window', 'every bedroom on an outside wall'], ['structure for one floor only', 'tell your engineer about the future floor'], ['no space for the stairs', 'keep a stair slot on a side wall']];
  const FIX = [B.approval + 0.5, B.paid + 0.3, B.window + 0.3, B.second + 0.2, B.stairs + 0.6];
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Five mistakes', from + 0.4, 2.6);
    let n = 0; S.forEach((s0) => { if (t >= s0 - 0.1) n++; }); env.counter(n, pr(t, S[0] - 0.4, S[0]) * (1 - pr(t, B.s7 + 1.5, B.s7 + 2.0)) * f);
    S.forEach((s0, i) => { const e = i < 4 ? S[i + 1] - 0.15 : B.paper - 0.9; const a = win(env, t, s0 + 0.05, e, 0.25) * f; if (a <= 0.01) return;
      gcard(env, a, 'MISTAKE ' + (i + 1), [[ITEMS[i][0], '#FF8A7A'], ['\u2192 ' + ITEMS[i][1], TEAL, pr(t, FIX[i] - 0.2, FIX[i] + 0.2)]], { size: 42 }); });
    chip(env, 'setback', [15, 5, 1.2], win(env, t, B.sketch + 0.3, S[1]) * f, RED, 22);
    chip(env, 'thin', [17, 18.5, 8.2], win(env, t, B.found + 0.2, B.second + 0.2) * f, RED, 22); chip(env, 'sized for the future floor', [17, 18.5, 8.8], win(env, t, B.second + 0.6, S[4]) * f, TEAL, 22);
    chip(env, 'no outside wall', [15.2, 23.3, 6.6], win(env, t, B.beds + 0.2, B.window + 0.4) * f, RED, 22);
  }
  return { from, to, keys, update, draw, words: ['setbacks', 'corridors', 'window', 'foundation', 'stairs', 'paper', 'concrete'] };
};
