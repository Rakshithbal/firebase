// Y18 chapter 1 — Principles (S1_1–S1_7). The main house rises (twins sink). P1: a busy front (arches, angled fins, a curved hump, extra ledges)
// collects red water drops on its ledges, then simplifies to the clean box. P2: sunshades, stair wall, balcony and parapet glow orange one by one
// ("already being built"). P3: the PLAN + FRONT board rises on the tile; the elevation windows snap into line with the plan (teal).
import { say, chip, win, ORANGE, RED, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B, H } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const s2 = tl.start('S1_2'), s3 = tl.start('S1_3'), s4 = tl.start('S1_4'), s5 = tl.start('S1_5'), s6 = tl.start('S1_6'), s7 = tl.start('S1_7');
  const tPlain = w('S1_2', 'plain'), tWater = w('S1_3', 'water'), tSun = w('S1_4', 'sunshades'), tStair = w('S1_4', 'staircase'), tBal = w('S1_4', 'balcony'), tPar = w('S1_4', 'parapet');
  const tAnyway = w('S1_5', 'anyway'), tLine = w('S1_6', 'line'), tSlip = w('S1_7', 'slip');
  const C = B.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 21 })), HOLD(s2 - 0.3, Object.assign({}, C.wide, { s: 22 })), HOLD(s2 + 1.0, C.front), HOLD(s3 - 0.3, Object.assign({}, C.front, { s: 25 })),
    HOLD(s3 + 0.9, { s: 26, yaw: -0.55, pitch: 1.1, tx: 1150, ty: 620, fx: 14, fy: 4, fz: 13.5 }), HOLD(s4 - 0.2, { s: 27, yaw: -0.58, pitch: 1.1, tx: 1150, ty: 620, fx: 14, fy: 4, fz: 13.5 }),
    HOLD(s4 + 1.0, Object.assign({}, C.wide, { yaw: -0.5, s: 23 })), HOLD(s5 + 2.0, Object.assign({}, C.wide, { yaw: -0.56, s: 24 })), HOLD(s6 - 0.2, Object.assign({}, C.wide, { yaw: -0.5, s: 24 })),
    HOLD(s6 + 1.1, C.board), HOLD(s7 - 0.2, Object.assign({}, C.board, { s: 48 })), HOLD(s7 + 1.0, Object.assign({}, C.wide, { s: 22 })), HOLD(to + 0.4, Object.assign({}, C.wide, { s: 23, yaw: -0.36 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (t < from - 0.4 || t >= to + 0.05) return;
    if (t < from + 1.6) { B.twins.set(1 - P(t, from - 0.3, from + 0.6), { mess: 1, stain: 1 }); H.root.scale.set(1, Math.max(0.001, U.easeOut(P(t, from + 0.3, from + 1.4))), 1); }
    if (!inWin(t)) return;
    const busyP = P(t, from + 1.2, from + 2.4) * (1 - P(t, tl.end('S1_3') - 0.1, s4 + 0.6)); B.busy.set(busyP, P(t, tWater - 0.4, tWater + 0.2), P(t, tWater - 1.8, tWater + 0.2));
    const out = 1 - P(t, s6 - 0.2, s6 + 0.6);
    H.chajjas.set(P(t, tSun - 0.3, tSun + 0.6) * out); H.balcony.set(P(t, tBal - 0.3, tBal + 0.7) * out); H.parapetDrip.set(P(t, tPar - 0.3, tPar + 0.5) * out);
    const gOut = 1 - P(t, s6 - 0.6, s6);
    [[tSun], [tStair], [tBal], [tPar]].forEach(([t0], i) => B.glow.set(i, P(t, t0 - 0.1, t0 + 0.3) * gOut * (0.75 + 0.25 * Math.sin(t * 5 + i))));
    B.boards.plan.set(P(t, s6 + 0.2, s6 + 1.2) * (1 - P(t, s7 + 0.9, s7 + 1.6)), Math.round(30 * P(t, tLine - 1.0, tLine + 0.1)));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 1, 'Principles', from + 0.4);
    say(env, win(env, t, s2 + 0.2, s4 - 0.1) * f, 'PRINCIPLE 1', 'Keep the shape simple', 'every extra corner = more work');
    chip(env, 'curves + cut-outs', [13.5, 3.5, 27.5], win(env, t, s2 + 1.6, tPlain + 0.6) * f, RED, -20);
    chip(env, 'water sits here', [21.7, 3.2, 12.2], win(env, t, tWater + 0.3, s4 - 0.3) * f, RED);
    say(env, win(env, t, s4 + 0.2, s6 - 0.1) * f, 'PRINCIPLE 2', 'Let the structure do the design');
    chip(env, 'sunshades', [24.75, 2.4, 21.2], win(env, t, tSun + 0.1, s6 - 0.2) * f, ORANGE, -16, 22);
    chip(env, 'stair wall', [5.5, 3.2, 26.4], win(env, t, tStair + 0.1, s6 - 0.2) * f, ORANGE, -16, 22);
    chip(env, 'balcony', [12.4, 0.6, 12.2], win(env, t, tBal + 0.1, s6 - 0.2) * f, ORANGE, 0, 22);
    chip(env, 'parapet', [26, 4.4, 26], win(env, t, tPar + 0.1, s6 - 0.2) * f, ORANGE, -16, 22);
    chip(env, 'already being built', [15, 4, 1.2], win(env, t, tAnyway, s6 - 0.2) * f, TEAL, 30);
    say(env, win(env, t, s6 + 0.3, s7) * f, 'PRINCIPLE 3', 'Plan the front with the house', 'windows line up \u00B7 nothing redone');
    say(env, win(env, t, s7 + 0.1, to) * f, 'ADDED AT THE END', 'is where budgets usually slip', null, { kc: '#FF8A7A' });
  }
  return { from, to, keys, update, draw, words: ['simple', 'water', 'structure', 'design', 'plan', 'slip'] };
}
