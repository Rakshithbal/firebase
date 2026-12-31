// Y36 chapter 4 — Risks (S4_1–S4_5). The camera sweeps to NEXT DOOR (the sunk neighbour tile, left): a green farm patch is cut into plots by pegs, chalk lines
// and a thin road, then outlined RED ("unconverted"); the converted plot stays on the right for contrast. S4_2 "no plan approval · no loan · no clean record".
// S4_3 two speech-bubble cards ("conversion is in process", "everyone here has bought") fade to grey. S4_4 an order card covering only part of a survey
// outline flashes red, then a split plot whose new number is on no order. S4_5 a token-payment card with a padlock that locks.
// [VERIFY: risks of unapproved layouts on unconverted land; partial conversion and sub-division issues — advocate]
import { W, chip, note, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog, C = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { trap: w('S4_1', 'trap'), farm: w('S4_1', 'farm'), cut: w('S4_1', 'cut'), road: w('S4_1', 'road'), cheap: w('S4_1', 'cheap'), before: w('S4_1', 'before'), appr: w('S4_1', 'approval'),
    s2: tl.start('S4_2'), plan: w('S4_2', 'plan'), loan: w('S4_2', 'loan'), clean: w('S4_2', 'clean'), s3: tl.start('S4_3'), proc: w('S4_3', 'process'), every: w('S4_3', 'everyone'), bought: w('S4_3', 'bought'),
    s4: tl.start('S4_4'), part: w('S4_4', 'part'), split: w('S4_4', 'split'), num: w('S4_4', 'number', 1), s5: tl.start('S4_5'), line: w('S4_5', 'line'), pay: w('S4_5', 'pay'), hold: w('S4_5', 'hold') };
  const K = G.cams, NZ = G.NZ;
  const keys = [HOLD(from + 0.4, C(K.wide, { s: 14, yaw: -0.2, fx: 4, fz: 1 })), HOLD(B.farm + 0.2, C(K.nb, { s: 21, yaw: 0.25 })), HOLD(B.appr + 0.3, C(K.nb, { s: 23, yaw: 0.4 })),
    HOLD(B.s2 + 0.3, C(K.nb, { s: 17, yaw: 0.05, fx: -6, pitch: 1.0, tx: 1150 })), HOLD(B.clean + 0.3, C(K.nb, { s: 17.5, yaw: 0.0, fx: -6, pitch: 1.0, tx: 1150 })),
    HOLD(B.s3 + 0.3, C(K.nb, { s: 52, yaw: 0.25, pitch: 0.9, fz: NZ + 7, fx: -16.5, fy: 17, ty: 560 })), HOLD(B.bought + 0.3, C(K.nb, { s: 54, yaw: 0.35, pitch: 0.9, fz: NZ + 7, fx: -16.5, fy: 17, ty: 560 })),
    HOLD(B.s4 + 0.3, C(K.nb, { s: 50, yaw: 0.3, pitch: 0.9, fz: NZ + 6, fy: 13, ty: 540 })), HOLD(B.num + 0.2, C(K.nb, { s: 54, yaw: 0.2, pitch: 0.9, fz: NZ + 6, fy: 13, ty: 540 })),
    HOLD(B.s5 + 0.2, C(K.nb, { s: 52, yaw: 0.1, pitch: 0.92, fx: -10, fy: 8, fz: NZ + 4, ty: 560 })), HOLD(to + 0.5, C(K.nb, { s: 50, yaw: 0.2, pitch: 0.92, fx: -10, fy: 8, fz: NZ + 4, ty: 560 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    G.field.set(1, 1); G.pegs.set(1); G.houseOutline.set(1); G.stone.set(1);
    env.nbHide(true); G.nb.set(P(t, from, B.farm + 0.2), P(t, B.cut - 0.2, B.road + 1.0), P(t, B.before, B.appr + 0.6));
    const grey = P(t, B.bought + 0.3, B.bought + 1.3);
    [['conversion is in process', B.proc, [-20, 15, NZ + 6.4]], ['everyone here has bought', B.every, [-13, 19.5, NZ + 8.2]]].forEach(([s, t0, pos], i) => {
      const b = G.wide[i]; b.paint('b' + i + Math.round(grey * 10), (x, cw, ch) => G.paintBubble(x, cw, ch, s, grey));
      b.set(P(t, t0 - 0.6, t0) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.2)), [pos[0], pos[1], pos[2] + 0.2 * Math.sin(t * 1.3 + i)], { w: 8, h: 4, rotY: 0.3, tilt: -0.3, color: '#' + new env.THREE.Color('#FFFFFF').lerp(new env.THREE.Color('#9AA0A8'), grey).getHexString() }); });
    const pc = G.sq[0], mode = t < B.split - 0.1 ? 'part' : 'split', fl = 0.5 + 0.5 * Math.sin(t * 7); pc.paint('p' + mode + Math.round(fl * 6), (x, cw, ch) => G.paintPartial(x, cw, ch, mode, fl));
    pc.set(P(t, B.s4 - 0.4, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5 + 0.2)), [-17.5, 13, NZ + 5.8], { w: 5.6, h: 5.6, rotY: 0.25, tilt: -0.4, color: '#E5DCCD' });
    const lockK = P(t, B.pay - 0.2, B.pay + 0.3); const tk = G.sq[1]; tk.paint('tk0', (x, cw, ch) => G.paintToken(x, cw, ch, 0));
    tk.set(P(t, B.s5 - 0.3, B.s5 + 0.3), [-10.5, 8, NZ + 4.6], { w: 4.6, h: 4.6, rotY: 0.15, tilt: -0.35, color: '#E5DCCD' });
    G.padlock.set(P(t, B.line - 0.2, B.line + 0.3), [-7.9, 6.2, NZ + 1.4], 1 - lockK, 0);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'The risks', from + 0.4);
    note(env, P(t, B.trap - 0.4, B.trap) * (1 - P(t, B.s2 - 0.3, B.s2)), 'THE COMMON TRAP', [['a farm cut into plots, sold cheap', INK, P(t, B.cut - 0.3, B.cut)], ['before any conversion', '#FFD2CA', P(t, B.before - 0.4, B.before)]], { kc: '#FF8A7A', w: 660 });
    chip(env, 'unconverted', G.nb.tag, P(t, B.before + 0.2, B.before + 0.6) * (1 - P(t, B.s3 - 0.3, B.s3)), RED, 0, 28);
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), 'LATER, BUYERS MAY FIND', [['no plan approval · no loan', '#FFD2CA', P(t, B.plan - 0.4, B.plan)], ['no clean record', '#FFD2CA', P(t, B.clean - 0.4, B.clean)]], { kc: '#FF8A7A' });
    note(env, P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), 'WATCH FOR LINES LIKE THESE', [['promises are not papers', INK]], { kc: '#FF8A7A' });
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), 'ALSO WATCH FOR', [['an order covering only part', '#FFD2CA', P(t, B.part - 0.4, B.part)], ['a split plot not on any order', '#FFD2CA', P(t, B.split - 0.4, B.split)]], { kc: '#FF8A7A', w: 640, sub: '[confirm with an advocate]' });
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.3) * f, "IF THE PAPERS DON'T LINE UP", [["don't pay to hold the plot", BRAND.orange, P(t, B.pay - 0.4, B.pay)]], { kc: '#FF8A7A', w: 620 });
  }
  return { from, to, keys, update, draw, words: ['trap', 'cut', 'cheap', 'before', 'conversion', 'plan', 'loan', 'clean', 'process', 'part', 'split', 'pay'] };
};
