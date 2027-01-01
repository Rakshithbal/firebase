// Y64 chapter 1 — Where each one comes from (S1_1–S1_4). A riverbed strip glows behind the warm heap: water flows past rounded grains ("natural · riverbeds").
// A simple stone-crusher outline behind the grey heap: stones drop into the hopper, sand-sized grains slide down a screen under a wash spray into a small
// grey heap (chips "crush" · "screen" · "wash" on the words). A dark-glass card "[local rules on sand · check with your local authority]"; the river
// strip dims while the warm heap shrinks a little ("harder to get"); the grey heap gets the one orange ring ("widely used").
// [VERIFY: definitions (crushing, screening, washing); river sand availability and local rules — engineer / local authority]
import { W, chip, note } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, L = S.LAY;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { s1: tl.start('S1_1'), natural: w('S1_1', 'natural'), river: w('S1_1', 'riverbeds'), rolled: w('S1_1', 'rolled'),
    s2: tl.start('S1_2'), manu: w('S1_2', 'manufactured'), crush: w('S1_2', 'crushing'), stone: w('S1_2', 'stone'), screen: w('S1_2', 'screening'), wash: w('S1_2', 'washing'), grains: w('S1_2', 'grains'),
    s3: tl.start('S1_3'), harder: w('S1_3', 'harder'), rules: w('S1_3', 'rules'), s4: tl.start('S1_4'), widely: w('S1_4', 'widely') };
  const CR = L.crusher;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.source, { s: 35, yaw: -0.55 })), HOLD(B.natural - 0.2, Object.assign({}, K.heapR, { s: 64, fy: 18, fz: 1.6, yaw: -0.35 })),
    HOLD(B.rolled - 0.3, Object.assign({}, K.heapR, { s: 72, fy: 20, fz: 1.0, yaw: -0.2 })),
    HOLD(B.s2 + 0.2, Object.assign({}, K.heapM, { s: 58, fx: 21, fy: 19, fz: 2.0, yaw: -0.3 })), HOLD(B.crush, Object.assign({}, K.heapM, { s: 72, fx: 21.5, fy: 22.5, fz: 2.4, yaw: -0.3 })),
    HOLD(B.wash, Object.assign({}, K.heapM, { s: 81, fx: 23, fy: 22.5, fz: 1.8, yaw: -0.15 })),
    HOLD(B.s3 + 0.2, Object.assign({}, K.source, { s: 35, fy: 17, yaw: -0.4 })), HOLD(B.s4 + 0.1, Object.assign({}, K.heaps, { s: 37, fy: 15, yaw: -0.2 })), HOLD(to + 0.5, Object.assign({}, K.heaps, { s: 39, fy: 15, yaw: -0.3 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const scarce = P(t, B.harder - 0.3, B.harder + 0.4);
    S.heapR.set(1, ...L.heapR, 0, 1 - 0.25 * scarce); S.heapM.set(1, ...L.heapM, 0, 1, P(t, B.widely - 0.2, B.widely + 0.2) * 0.6, BRAND.orange);
    S.stakeR.set(1, L.heapR[0], L.heapR[1] - 4.6); S.stakeM.set(1, L.heapM[0], L.heapM[1] - 4.6);
    S.river.set(P(t, from + 0.4, B.natural + 0.2) * (1 - 0.55 * scarce), ...L.river, t);
    const run = P(t, B.crush - 0.4, B.crush);
    S.crusher.set(P(t, B.manu - 0.6, B.manu), CR[0], CR[1], t, run, P(t, B.wash - 0.4, B.wash), P(t, B.grains - 0.6, B.grains + 0.6) * 0.6 + 0.4 * run);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Where each one comes from', from + 0.4);
    note(env, P(t, B.natural - 0.4, B.natural) * (1 - P(t, B.s2 - 0.3, B.s2)), 'RIVER SAND', [['natural sand from riverbeds', INK], ['rolled by water for a long time', BRAND.orange, P(t, B.rolled - 0.3, B.rolled)]], { w: 640 });
    chip(env, 'rounded by water', S.river.pt(), P(t, B.rolled, B.rolled + 0.3) * (1 - P(t, B.s2 - 0.3, B.s2)), BRAND.orange, 30, 24);
    note(env, P(t, B.manu - 0.4, B.manu) * (1 - P(t, B.s3 - 0.3, B.s3)), 'M-SAND', [['manufactured sand', INK], ['crushed hard stone', BRAND.orange, P(t, B.stone - 0.3, B.stone)]], { w: 560 });
    const cf = 1 - P(t, B.s3 - 0.3, B.s3);
    chip(env, 'crush', S.crusher.hopPt(), P(t, B.crush, B.crush + 0.3) * cf, '#3E4856', 20, 24);
    chip(env, 'screen', S.crusher.scrPt(), P(t, B.screen, B.screen + 0.3) * cf, '#3E4856', 30, 24);
    chip(env, 'often washed', [CR[0] + 4.6, CR[1], 3.6], P(t, B.wash, B.wash + 0.3) * cf, '#2F5F92', 60, 24);
    note(env, P(t, B.harder - 0.5, B.harder - 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), 'IN MANY AREAS', [['river sand is harder to get', INK], ['local rules may control it', INK, P(t, B.rules - 0.3, B.rules)]],
      { w: 640, sub: '[local rules on sand · check with your local authority]' });
    note(env, P(t, B.s4 - 0.2, B.s4 + 0.2) * f, 'ONE REASON', [['M-sand is now widely used', BRAND.orange, P(t, B.widely - 0.3, B.widely)]], { w: 600 });
  }
  return { from, to, keys, update, draw, words: ['natural', 'riverbeds', 'manufactured', 'crushing', 'screening', 'washing', 'harder', 'rules', 'widely'] };
};
