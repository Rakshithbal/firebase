// Y44 chapter 4 — What it misses (S4_1–S4_4). The rail of registered blocks; S4_2 a RED "not shown" gap glows on the rail and four translucent ghost
// blocks hover just outside it as each is named (unregistered agreement · papers with bank · court case · tax dues); S4_3 a stone survey marker splits
// in two and an "OLD NO." block appears on the rail, turns red and drifts off; S4_4 a teal 3D card "a clean EC: good sign, not a guarantee".
// [VERIFY: what an EC generally does not show; changed / sub-divided survey numbers — advocate]
import { W, chip, note, railAll, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { only: w('S4_1', 'only'), reg: w('S4_1', 'registered'), sro: w('S4_1', 'subregistrar'), s2: tl.start('S4_2'), wont: w('S4_2', "won't"), unreg: w('S4_2', 'unregistered'), loans: w('S4_2', 'loans'),
    dep: w('S4_2', 'depositing'), bank: w('S4_2', 'bank'), court: w('S4_2', 'court'), taxes: w('S4_2', 'taxes'), s3: tl.start('S4_3'), survey: w('S4_3', 'survey'), split: w('S4_3', 'split'),
    changed: w('S4_3', 'changed'), old: w('S4_3', 'old'), missed: w('S4_3', 'missed'), s4: tl.start('S4_4'), clean: w('S4_4', 'clean'), good: w('S4_4', 'good'), guar: w('S4_4', 'guarantee') };
  const K = G.cams;
  const GP = [[16.6, 19, 19.0], [20.2, 19, 20.0], [23.8, 19, 19.2], [27.2, 19, 20.0]];
  const GT = [B.unreg, B.dep, B.court, B.taxes];
  const keys = [HOLD(from + 0.6, Object.assign({}, K.rail, { s: 45, yaw: -0.15 })), HOLD(B.sro, Object.assign({}, K.rail, { s: 48, yaw: -0.3 })),
    HOLD(B.s2 + 0.5, Object.assign({}, K.railR, { s: 56, yaw: -0.25, fx: 21.5, fz: 15.5, fy: 21, ty: 600 })), HOLD(B.court - 0.2, Object.assign({}, K.railR, { s: 58, yaw: -0.1, fx: 21.5, fz: 15.5, fy: 21, ty: 600 })), HOLD(B.taxes + 0.3, Object.assign({}, K.railR, { s: 54, yaw: -0.05, fx: 21.5, fz: 15, fy: 21, ty: 600 })),
    HOLD(B.s3 + 0.4, Object.assign({}, K.stone, { s: 44, fz: 4, ty: 520 })), HOLD(B.changed + 0.2, Object.assign({}, K.stone, { s: 48, yaw: -0.15, fz: 4, ty: 520 })),
    HOLD(B.old + 0.1, Object.assign({}, K.rail, { s: 56, yaw: -0.2, fx: 15, fz: 12 })), HOLD(B.s4 + 0.4, Object.assign({}, K.rail, { s: 50, yaw: -0.3, fx: 15, fy: 17, fz: 10.5 })),
    HOLD(to + 0.5, Object.assign({}, K.rail, { s: 51, yaw: -0.45, fx: 15, fy: 17, fz: 10.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    railAll(env, 1, { t, teal: 0.25 * (1 - P(t, B.wont - 0.3, B.wont + 0.3)) });
    G.gap.set(P(t, B.wont - 0.3, B.wont + 0.4), 0.5 + 0.5 * Math.sin(t * 5));
    G.ghosts.forEach((g, i) => g.set(P(t, GT[i] - 0.3, GT[i] + 0.4) * (1 - 0.6 * P(t, B.s3 - 0.3, B.s3 + 0.4)) * (1 - P(t, B.s4 - 0.4, B.s4 + 0.3)), [GP[i][0], GP[i][1], GP[i][2] + 0.3 * Math.sin(t * 1.3 + i)], { rot: 0.2, roll: 0.05 * Math.sin(t + i) }));
    G.stone.set(P(t, B.survey - 0.6, B.survey) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.4)), P(t, B.split - 0.1, B.split + 0.5));
    const dr = U.easeInOut(P(t, B.old + 0.1, B.missed + 0.6));
    G.oldBlock.set(P(t, B.changed - 0.2, B.changed + 0.4) * (1 - P(t, B.missed + 0.4, B.missed + 1.0)), 0.52, { state: t > B.old - 0.1 ? 'red' : 'dim', pulse: 0.6, drift: [-1.5 * dr, -4 * dr, -6 * dr], tip: -0.5 * dr, swing: 0.25 * dr, alpha: 1 - 0.5 * dr });
    const gc = G.cards[0]; gc.paint('good', G.paint.good); gc.set(P(t, B.clean - 0.3, B.clean + 0.4), [12.5, 13, 8.2], { w: 6.2, h: 6.2, rotY: 0.32, tilt: -0.08, color: '#163E45' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'What it misses', from + 0.4);
    note(env, P(t, B.only - 0.4, B.only) * (1 - P(t, B.s2 - 0.3, B.s2)), 'AN EC ONLY SHOWS', [['what was registered', BRAND.orange, P(t, B.reg - 0.4, B.reg)], ['with the sub-registrar', INK, P(t, B.sro - 0.4, B.sro)]]);
    chip(env, 'not shown', G.gap.mid, P(t, B.wont, B.wont + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), RED, -60, 26);
    note(env, P(t, B.wont - 0.4, B.wont) * (1 - P(t, B.s3 - 0.3, B.s3)), 'IT USUALLY WON\u2019T SHOW', [['things never registered', '#FFD2CA']], { kc: '#FF8A7A', sub: '[confirm with an advocate]' });
    chip(env, 'survey no. split or changed', G.stone.top(), P(t, B.split, B.split + 0.3) * (1 - P(t, B.old - 0.2, B.old + 0.1)), BRAND.orange, 10, 24);
    note(env, P(t, B.survey - 0.4, B.survey) * (1 - P(t, B.s4 - 0.3, B.s4)), 'SURVEY NO. SPLIT OR CHANGED?', [['entries under the old number', INK, P(t, B.survey - 0.2, B.survey + 0.2)], ['can be missed', '#FFD2CA', P(t, B.missed - 0.4, B.missed)]], { kc: '#FF8A7A' });
    chip(env, 'old number', G.oldBlock.below(), P(t, B.old, B.old + 0.3) * (1 - P(t, B.missed + 0.2, B.missed + 0.6)), RED, -30, 22);
    note(env, P(t, B.clean - 0.4, B.clean) * f, 'SO A CLEAN EC IS', [['a good sign', '#7FE0D6', P(t, B.good - 0.4, B.good)], ['not a guarantee', BRAND.orange, P(t, B.guar - 0.4, B.guar)]], { kc: TEAL });
  }
  return { from, to, keys, update, draw, words: ['only', 'registered', 'unregistered', 'bank', 'court', 'taxes', 'split', 'old', 'guarantee'] };
};
