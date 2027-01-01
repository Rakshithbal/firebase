// Y41 chapter 5 — Balance (S5_1–S5_5). Three 3D blocks build a small tower in front of the row: "Papers · safety" at the base, "Access · drainage ·
// water" in the middle, "Tradition" on top (glowing orange). Red beat: the widening plot gets a doubtful (grey, red "?") document and standing water,
// then sinks and fades. A 3D advance board stays locked until the consultant card and the advocate card both turn teal; plot 1 glows teal for
// "planned inside a good plot".
import { card, chip, wordOf, SOFT, TEAL, RED } from './_y41.js';
export default (env) => {
  const { U, tl, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const C = K.cams;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { box: w('S5_1', 'box'), order: w('S5_1', 'order'), s2: tl.start('S5_2'), documents: w('S5_2', 'documents'), first: w('S5_2', 'first'), doubtful: w('S5_2', 'doubtful'), flooding: w('S5_2', 'flooding'),
    worth: w('S5_2', 'worth'), tradition: w('S5_2', 'tradition'), s3: tl.start('S5_3'), basics: w('S5_3', 'basics'), access: w('S5_3', 'access'), water: w('S5_3', 'water'), then: w('S5_3', 'then'), trad3: w('S5_3', 'tradition'),
    s4: tl.start('S5_4'), consultant: w('S5_4', 'consultant'), site: w('S5_4', 'site'), advance: w('S5_4', 'advance'), registration: w('S5_4', 'registration'),
    s5: tl.start('S5_5'), entrance: w('S5_5', 'entrance'), kitchen: w('S5_5', 'kitchen'), good: w('S5_5', 'good'), bad: w('S5_5', 'bad'), away: w('S5_5', 'away') };
  const TX = 31, TY = 4.4, AX = 19, AY = 4.6;
  const VW = Object.assign({}, C.row, { s: 15.5, fx: 30, fy: 15, fz: 2, yaw: -0.25, pitch: 0.88 }), VT = Object.assign({}, C.front, { s: 40, fx: TX, fy: TY, fz: 4.8, yaw: -0.12, pitch: 0.78 });
  const V4 = Object.assign({}, C.plot1, { s: 41.6, fx: 52, fy: 15, fz: 2, yaw: -0.32, pitch: 0.8 }), VA = Object.assign({}, C.front, { s: 44, fx: AX, fy: AY, fz: 6.5, yaw: -0.15, pitch: 0.74 });
  const VP = Object.assign({}, C.plot1, { s: 41.6, fx: 18, fy: 15, fz: 2, yaw: -0.4, pitch: 0.82 });
  const keys = [HOLD(from + 1.0, VW), HOLD(B.order - 0.2, Object.assign({}, VW, { yaw: -0.3 })), HOLD(B.documents + 0.2, VT), HOLD(B.doubtful - 0.6, Object.assign({}, VT, { yaw: -0.3 })),
    HOLD(B.doubtful + 0.6, V4), HOLD(B.s3 - 0.2, Object.assign({}, V4, { yaw: -0.25 })), HOLD(B.s3 + 1.0, VT), HOLD(B.s4 - 0.2, Object.assign({}, VT, { yaw: -0.18 })),
    HOLD(B.s4 + 1.1, VA), HOLD(B.s5 - 0.1, Object.assign({}, VA, { yaw: -0.22 })), HOLD(B.s5 + 1.1, VP), HOLD(to + 0.4, Object.assign({}, VP, { yaw: -0.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    const k = U.lerp(0, 1 / 3, P(t, B.documents - 0.3, B.documents + 0.5)) + U.lerp(0, 1 / 3, P(t, B.basics - 0.3, B.basics + 0.5)) + U.lerp(0, 1 / 3, P(t, B.trad3 - 0.3, B.trad3 + 0.5));
    K.tower.set(Math.max(k, 0.001 * P(t, B.order - 0.2, B.order)) * (1 - P(t, B.s4 + 0.6, B.s4 + 1.2)), P(t, B.trad3, B.trad3 + 0.4), TX, TY, -0.05, 1.4);
    // red beat on plot 4: a doubtful title and standing water, then it sinks and fades
    const p4 = K.plots[4]; const red = P(t, B.doubtful - 0.3, B.doubtful + 0.2), gone = env.smooth(P(t, B.worth - 0.2, B.worth + 1.4));
    if (red > 0.01) p4.glow(0.5 * red * (1 - gone), RED);
    K.water4.set(env.smooth(P(t, B.flooding - 0.3, B.flooding + 0.9)) * (1 - gone), 1 - gone);
    p4.tilt(0, 0, 0, -2.4 * gone); p4.fade(1 - 0.85 * gone);
    K.docs.set(P(t, B.doubtful - 0.4, B.doubtful + 0.3) * (1 - gone), [4], 54.2, 6.6, -0.1, 2.0, 1);
    // advance board: locked until the consultant and the advocate both say yes
    K.advance.set(P(t, B.s4 + 0.2, B.s4 + 1.0) * (1 - P(t, B.s5 + 0.6, B.s5 + 1.2)), P(t, B.site - 0.1, B.site + 0.1), P(t, B.registration - 0.1, B.registration + 0.1), AX, AY, 0.02, 1.7);
    const g1 = 0.5 * P(t, B.entrance - 0.3, B.entrance + 0.3) * f; if (g1 > 0.01) K.P1.glow(g1, TEAL); }
  function draw(t) { if (!inWin(t)) return;
    env.chapterCard(t, 5, 'Balance', from + 0.4);
    const a1 = P(t, B.box, B.box + 0.35) * (1 - P(t, B.s2, B.s2 + 0.35)) * P(t, from + 3.0, from + 3.4);
    card(env, 'FEW PLOTS TICK EVERY BOX', ['Decide your order', ['before you start looking', BRAND.orange]], a1, { size: 46 });
    const a2 = P(t, B.s2, B.s2 + 0.35) * (1 - P(t, B.s4 - 0.4, B.s4));
    const L = [['1  Documents and safety', TEAL]]; if (t > B.basics - 0.3) L.push(['2  Access · drainage · water', '#9CC4F0']); if (t > B.trad3 - 0.3) L.push(['3  Then tradition', BRAND.orange]);
    card(env, 'YOUR ORDER', L, a2, { size: 42 });
    chip(env, 'doubtful title', K.docs.card(0), P(t, B.doubtful + 0.1, B.doubtful + 0.5) * (1 - P(t, B.worth, B.worth + 0.4)), RED, -60, 22);
    chip(env, 'floods', [54, 24, 1.6], P(t, B.flooding + 0.2, B.flooding + 0.6) * (1 - P(t, B.worth, B.worth + 0.4)), RED, -70, 24);
    const a3 = P(t, B.s4, B.s4 + 0.35) * (1 - P(t, B.s5 - 0.4, B.s5));
    card(env, 'BEFORE THE ADVANCE', ['Take your Vaastu consultant', ['to the site', TEAL], 'not after the registration'], a3, { size: 42 });
    const a4 = P(t, B.s5, B.s5 + 0.35) * (1 - P(t, to - 0.6, to - 0.2));
    card(env, 'PLANNED INSIDE A GOOD PLOT', [['Entrance, kitchen: yes', TEAL]].concat(t > B.bad - 0.3 ? [['a bad document or flooding: no', RED]] : []), a4, { size: 44 });
    chip(env, 'entrance · kitchen: planned inside', [18, 20, 1.2], P(t, B.entrance + 0.2, B.entrance + 0.6) * (1 - P(t, to - 0.6, to - 0.2)), TEAL, -70, 24); }
  return { from, to, keys, update, draw, words: ['order', 'documents', 'safety', 'first', 'doubtful', 'title', 'flooding', 'basics', 'access', 'drainage', 'water', 'tradition', 'consultant', 'site', 'advance', 'registration', 'entrance', 'kitchen', 'planned'] };
};
