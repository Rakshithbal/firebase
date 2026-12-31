// Y19 chapter 5 — Practical tips (S5_1–S5_7). Close on the door: shoe zone + swing arc inside; the step glows teal and rain arrows run off it; the lamp
// and a switch chip; the lock glows; a grille slides in front of the door — a checklist builds. Then a finished house (roof slab lands, door fixed):
// card "consultant: simple, non-structural suggestions"; on the side wall a dashed new opening with a red ✕ and the signboard "Engineer first".
import { checklist, card, chip, SOFT, TEAL, RED } from './_y19.js';
export default (env) => {
  const { U, tl, O, E, HOLD, BRAND, INK } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { arch: w('S5_1', 'architect'), s2: tl.start('S5_2'), shoes: w('S5_2', 'shoes'), swing: w('S5_2', 'swing'), s3: tl.start('S5_3'), step: w('S5_3', 'step'), rain: w('S5_3', 'rainwater'),
    s4: tl.start('S5_4'), light: w('S5_4', 'light'), sw: w('S5_4', 'switch'), locked: w('S5_4', 'locked'), s5: tl.start('S5_5'), grille: w('S5_5', 'grille'), drawing: w('S5_5', 'drawing'),
    s6: tl.start('S5_6'), live: w('S5_6', 'live'), worry: w('S5_6', 'worry'), consultant: w('S5_6', 'consultant'), simple: w('S5_6', 'simple'), s7: tl.start('S5_7'), opening: w('S5_7', 'opening'), engineer: w('S5_7', 'engineer') };
  const C = E.cams; const X = 9.75;
  const keys = [HOLD(from + 0.8, Object.assign({}, C.doorIn, { s: 30, fx: 11.5, fy: 7.5, yaw: -0.5 })), HOLD(B.s3 - 0.3, Object.assign({}, C.doorIn, { s: 31, fx: 11.5, fy: 7.5, yaw: -0.44 })),
    HOLD(B.s3 + 0.8, Object.assign({}, C.door, { s: 38, fx: X, yaw: -0.36 })), HOLD(B.s6 - 0.3, Object.assign({}, C.door, { s: 40, fx: X, yaw: -0.3 })),
    HOLD(B.s6 + 0.9, Object.assign({}, C.wide, { s: 15, yaw: -0.85, fx: 16, fy: 16 })), HOLD(B.s7 - 0.2, Object.assign({}, C.wide, { s: 15.5, yaw: -0.9, fx: 16, fy: 16 })),
    HOLD(B.s7 + 0.8, Object.assign({}, C.porch, { s: 21, yaw: -1.05, tx: 1250, fx: 25, fy: 22, fz: 4 })), HOLD(to + 0.4, Object.assign({}, C.porch, { s: 22, yaw: -1.0, tx: 1250, fx: 25, fy: 22, fz: 4 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; const fin = P(t, B.s6 - 0.2, B.live + 0.4); E.compass.set(1 - P(t, from, from + 1.2));
    E.door.set(X, 3.5, 1); E.door.open(0.06 + 0.9 * U.win(t, B.swing - 0.4, B.s3 + 0.4, 0.4));
    E.shoes.set(P(t, B.shoes - 0.3, B.shoes + 0.2) * (1 - fin)); E.swing.set(U.win(t, B.swing - 0.3, B.s3 + 0.4, 0.3), TEAL);
    const st = U.win(t, B.step - 0.3, B.s4, 0.3); E.steps.glow(st); E.rain.set(U.win(t, B.rain - 0.4, B.s4, 0.3), t);
    E.door.lamp(P(t, B.light - 0.3, B.light + 0.2)); E.glowPool.set(0.45 * P(t, B.light - 0.3, B.light + 0.2) * (1 - fin), '#FFD58A', X, 8);
    E.door.lock(U.win(t, B.locked - 0.3, B.s6, 0.3)); E.door.grille(P(t, B.grille - 0.3, B.grille + 0.5));
    E.roof.set(fin); E.cut.set(P(t, B.opening - 0.3, B.opening + 0.3)); E.sign.set(P(t, B.engineer - 0.3, B.engineer + 0.4), 'engineer', 27.7, 17.5, Math.PI / 2 - 0.2); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 5, 'Practical tips', from + 0.4);
    const rows = [['Room for shoes + a full swing', B.shoes], ['A step or slope against rain', B.step], ['Light outside, switch inside', B.light], ['A door that locks securely', B.locked], ['Grille planned in the drawing', B.grille]];
    const a1 = P(t, B.shoes - 0.4, B.shoes) * (1 - P(t, B.s6 - 0.4, B.s6)); checklist(env, 'TELL YOUR ARCHITECT', rows, t, a1, { w: 660, gap: 62 });
    const a0 = P(t, B.arch - 0.3, B.arch + 0.1) * (1 - P(t, B.shoes - 0.5, B.shoes - 0.2)); card(env, 'WHATEVER DIRECTION YOU CHOOSE', ['A few things to', 'tell your architect'], a0 * P(t, from + 3.0, from + 3.3));
    chip(env, 'switch just inside', [X + 2.2, 6.9, 5.2], U.win(t, B.sw - 0.2, B.locked + 0.3, 0.3), TEAL, -60, 22);
    const a2 = P(t, B.worry - 0.3, B.worry + 0.1) * (1 - P(t, B.s7 - 0.3, B.s7)); card(env, 'ALREADY LIVING THERE?', ['Don\u2019t worry', ['Consultant: simple, non-structural ideas', '#7FDCD2']], a2, { kc: '#7FDCD2', size: 42 });
    const a3 = P(t, B.opening - 0.3, B.opening + 0.1) * f; card(env, 'NEVER CUT A NEW OPENING', [['without asking your engineer first', '#FF8A7A']], a3, { kc: '#FF8A7A', size: 42 }); }
  return { from, to, keys, update, draw, words: ['architect', 'shoes', 'swing', 'step', 'rainwater', 'light', 'switch', 'locked', 'grille', 'drawing', 'worry', 'consultant', 'nonstructural', 'opening', 'engineer'] };
};
