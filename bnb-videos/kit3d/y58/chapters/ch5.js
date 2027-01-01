// Y58 chapter 5 — Five mistakes (S5_1–S5_6), counter "n / 5", red → teal per beat: 1 a block swells to every edge of the buildable area and the thin
// ring flashes red, then it steps back and the open land gathers into one green piece; 2 a compact block with a dark centre room (red) → the room slides to
// an outside wall and its window lights; 3 the courtyard floods (red) → slope + drain (teal); 4 garden, cars and entrance crowd the front → the garden
// slides to the side; 5 bathrooms scattered with red pipes everywhere → snap into one cluster on one wet wall; 3D board "fix it on the drawing".
// [VERIFY: services wording in mistake five — engineer].
import { W, gcard, win, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const S = [2, 3, 4, 5, 6].map((k) => tl.start('S5_' + k));
  const every = w('S5_6', 'every');
  const end = (i) => (i < 4 ? S[i + 1] : every) - 0.35;
  const fx = (i) => S[i] + (end(i) - S[i]) * 0.55;   // red first, teal fix in the second part of each beat
  const keys = [HOLD(from + 0.7, Object.assign({}, C.wide, { s: 14.5, yaw: -0.4 })), HOLD(S[0] + 0.6, Object.assign({}, C.hero, { s: 13.9, yaw: -0.7 })),
    HOLD(S[1] + 0.6, Object.assign({}, C.hero, { s: 13.9, yaw: -0.35, fy: 24 })), HOLD(S[2] - 0.3, Object.assign({}, C.hero, { s: 13.9, yaw: -0.5, fy: 24 })),
    HOLD(S[2] + 0.6, Object.assign({}, C.court, { s: 24.6, yaw: -0.4, pitch: 0.45, fz: 0.5 })), HOLD(S[3] - 0.3, Object.assign({}, C.court, { s: 24.6, yaw: -0.55, pitch: 0.45, fz: 0.5 })),
    HOLD(S[3] + 0.6, Object.assign({}, C.front, { s: 16.7, fx: 20, fy: 9, yaw: -0.35, pitch: 0.95 })), HOLD(S[4] - 0.3, Object.assign({}, C.front, { s: 16.7, fx: 20, fy: 9, yaw: -0.5, pitch: 0.95 })),
    HOLD(S[4] + 0.6, Object.assign({}, C.top, { s: 15.1, yaw: -0.25, pitch: 0.62 })), HOLD(every - 0.3, Object.assign({}, C.top, { s: 15.1, yaw: -0.35, pitch: 0.62 })),
    HOLD(every + 0.8, P.boardCam(P.boards.drawing, { s: 38, yaw: -0.15, tx: 1180, ty: 500 })), HOLD(to + 0.3, P.boardCam(P.boards.drawing, { s: 39, yaw: -0.02, tx: 1180, ty: 500 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    // the house stands for beats 3–5 (and the intro), the massing for beats 1–2
    const kA = (1 - pr(t, S[0] - 0.4, S[0] + 0.2)) + pr(t, S[2] - 0.4, S[2] + 0.4);
    P.houses.A.build(Math.min(1, kA));
    // 1: swell to every edge (ring red) → step back + gather
    const m1 = pr(t, S[0] + 0.1, S[0] + 0.7) * (1 - pr(t, S[1] - 0.3, S[1] + 0.1));
    const m2 = pr(t, S[1] - 0.1, S[1] + 0.4) * (1 - pr(t, S[2] - 0.5, S[2] - 0.1));
    if (m1 > 0.01) P.massing.set(m1, 'full', 'hero', pr(t, fx(0), fx(0) + 0.9)); else P.massing.set(m2, 'block', 'block', 0);
    const ring = pr(t, S[0] + 0.3, S[0] + 0.8) * (1 - pr(t, fx(0), fx(0) + 0.5));
    P.stripAll(ring, 1, RED);
    P.gather.set(pr(t, fx(0) - 0.2, fx(0) + 0.2) * (1 - pr(t, S[1] - 0.3, S[1] + 0.1)), pr(t, fx(0) + 0.2, fx(0) + 1.4));
    // 2: dark centre room → outside wall + window
    P.darkRoom.set(m2, pr(t, fx(1), fx(1) + 0.9));
    // 3: flood → slope + drain
    const c3 = win(env, t, S[2] + 0.1, S[3] - 0.2, 0.4);
    P.court.rain(c3, t); P.court.flood(pr(t, S[2] + 0.3, S[2] + 1.2) * (1 - pr(t, fx(2) + 0.3, fx(2) + 1.2)), 1 - pr(t, fx(2) - 0.2, fx(2) + 0.2));
    P.court.slope(c3 * pr(t, fx(2) - 0.2, fx(2) + 0.5)); P.court.drain(c3 * pr(t, fx(2), fx(2) + 0.6));
    // 4: crowded front → garden slides to the side
    const c4 = win(env, t, S[3] + 0.1, S[4] - 0.1, 0.4); P.parking.setCars(c4); P.entry.set(1);
    if (c4 > 0.01) P.garden.slide(1, pr(t, fx(3), fx(3) + 1.0));
    // 5: scattered baths + pipes everywhere → one cluster
    const c5 = win(env, t, S[4] + 0.1, every + 0.3, 0.4);
    P.bathCluster.set(c5, pr(t, fx(4), fx(4) + 0.9), pr(t, fx(4) + 0.6, fx(4) + 1.0), pr(t, fx(4) + 0.8, fx(4) + 1.4), pr(t, S[4] + 0.3, S[4] + 1.2) * (1 - pr(t, fx(4), fx(4) + 0.4)));
    P.boards.drawing.set(pr(t, every + 0.2, every + 0.7));
  }
  const TXT = [['built to every edge: thin strips', 'gather the open space'], ['a room with no outside wall', 'every room on an outside wall'], ['a courtyard with no drain', 'slope + drain, designed'],
    ['entrance, parking, garden: one front', 'give each its own side'], ['bathrooms scattered, pipes everywhere', 'grouped on one wet wall']];
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Five mistakes', from + 0.4);
    const n = S.filter((s) => t >= s - 0.1).length; env.counter(n, pr(t, from + 0.6, from + 1.0) * f);
    S.forEach((s0, i) => { const e = i < 4 ? S[i + 1] - 0.3 : every - 0.1, a = win(env, t, s0 - 0.05, e) * f; if (a <= 0.01) return; const k = fx(i);
      gcard(env, a, 'MISTAKE ' + (i + 1), [[TXT[i][0], RED, 1 - 0.55 * pr(t, k, k + 0.4)], [TXT[i][1], TEAL, pr(t, k, k + 0.4)]], { size: 42, w: 600 }); });
  }
  return { from, to, keys, update, draw, words: ['edge', 'thin', 'middle', 'window', 'rainwater', 'squeezed', 'scattered', 'drawing'] };
};
