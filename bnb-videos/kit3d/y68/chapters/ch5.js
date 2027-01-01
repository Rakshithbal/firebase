// Y68 chapter 5 — Fixing it before you pay (S5_1–S5_5). The snag board gets a blank "who · by when" pair on every row; an "each snag" card by the
// tray spot gets a contractor tick and an owner tick ("in writing"). The final-payment token stays under its glass: "[held until snags are fixed]".
// Walk again: the red pins in the house turn teal one by one while the board rows tick; "leaks and cracks: not later". The last row ticks and the
// glass lifts. A document folder fills by the gate (approved plan · pipes + wires · bills · warranties, all blank); "after move-in: ask your advocate".
// [VERIFY: holding back part of the final payment until snags are fixed + its wording; the papers to collect; defects fixed after moving in and for
// how long — advocate]
import { W, chip, note, TEAL, RED } from './_ui.js';
import { pins, scene, PIN_ORDER } from './_snag.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { s1: tl.start('S5_1'), action: w('S5_1', 'action'), contractor: w('S5_1', 'contractor'), photos: w('S5_1', 'photos'), who: w('S5_1', 'who'), when: w('S5_1', 'when'), writing: w('S5_1', 'writing'),
    s2: tl.start('S5_2'), hold: w('S5_2', 'hold'), cleared: w('S5_2', 'cleared'), use: w('S5_2', 'use'), now: w('S5_2', 'now'),
    s3: tl.start('S5_3'), walk: w('S5_3', 'walk'), tick: w('S5_3', 'tick'), leaks: w('S5_3', 'leaks'), later: w('S5_3', 'later'),
    s4: tl.start('S5_4'), papers: w('S5_4', 'papers'), plan: w('S5_4', 'plan'), drawings: w('S5_4', 'drawings'), bills: w('S5_4', 'bills'), warranties: w('S5_4', 'warranties'),
    s5: tl.start('S5_5'), defects: w('S5_5', 'defects'), long: w('S5_5', 'long'), advocate: w('S5_5', 'advocate') };
  const T0 = B.walk - 0.3, T1 = B.s4 + 0.6;   // the teal wave: pins + rows, T0 → T1
  const keys = [HOLD(from + 0.6, cam(K.board, { s: 34, yaw: -0.4, tx: 1250 })), HOLD(B.who - 0.3, cam(K.board, { s: 42, yaw: -0.15, tx: 1250 })),
    HOLD(B.writing - 0.5, cam(K.gate, { s: 36, yaw: -0.2, fx: 8.4, fy: 6.8, fz: 4.2 })),
    HOLD(B.s2 - 0.1, cam(K.gate, { s: 40, yaw: -0.35, fx: 15, fy: 7.6, fz: 3.6 })), HOLD(B.use - 0.2, cam(K.gate, { s: 46, yaw: -0.1, fx: 15, fy: 7.6, fz: 3.6 })),
    HOLD(B.walk - 0.5, cam(K.cut, { s: 17, yaw: -0.45 })), HOLD(B.leaks - 0.6, cam(K.cut, { s: 19, yaw: -0.15, fy: 20 })),
    HOLD(B.s4 - 0.4, cam(K.board, { s: 34, yaw: -0.5, fx: 20, fy: 6, fz: 4.8, tx: 1250 })),
    HOLD(B.plan - 0.2, cam(K.gate, { s: 30, yaw: -0.25, fx: 8, fy: 7.6, fz: 5 })), HOLD(B.s5 + 0.2, cam(K.gate, { s: 33, yaw: 0.05, fx: 8.5, fy: 7.6, fz: 5 })), HOLD(to + 0.5, cam(K.gate, { s: 34, yaw: 0.1, fx: 8.5, fy: 7.6, fz: 5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const teal = P(t, T0, T1) * 11;
    S.wall.set(1, 0.35, 1, 0.4, 1, 0.3, 1, 0.3, [0, 1, 2, 3].map((i) => P(t, T0 + ([2, 3, 4, 4][i] + 0.5) / 11 * (T1 - T0), T0 + ([2, 3, 4, 4][i] + 1) / 11 * (T1 - T0))));
    S.fl.set(null, [], 1, 0, 0);
    pins(env, 11 * (1 - P(t, B.s4 + 1.2, B.s4 + 2.0)), teal);
    scene(env, 11, teal, P(t, B.who - 0.3, B.when + 0.6));
    S.token.set(1, 1, 1, P(t, T1 - 0.1, T1 + 0.9), T1 > t ? 'orange' : null, U.bump(t, B.hold + 0.4, 1.2) * 0.8);
    S.agree.set(P(t, B.writing - 0.8, B.writing - 0.2) * (1 - P(t, B.s2 - 0.3, B.s2 + 0.3))); S.agree.redraw('a' + Math.round(P(t, B.writing, B.writing + 0.4) * 5) + Math.round(P(t, B.writing + 0.5, B.writing + 0.9) * 5), P(t, B.writing, B.writing + 0.4), P(t, B.writing + 0.5, B.writing + 0.9));
    S.folder.set(P(t, B.papers - 0.6, B.papers), [B.plan, B.drawings, B.bills, B.warranties].map((t0) => P(t, t0 - 0.1, t0 + 0.4)));
    S.water.set({ fill: 1 }); S.door.set(0);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Fixing it before you pay', from + 0.4);
    note(env, P(t, B.action - 0.3, B.action + 0.1) * (1 - P(t, B.s2 - 0.3, B.s2)), 'WITH YOUR CONTRACTOR', [['room by room, with the photos', INK], ['who fixes it, by when: in writing', TEAL, P(t, B.who - 0.4, B.who)]], { w: 660 });
    note(env, P(t, B.s2 - 0.2, B.s2 + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), 'MANY OWNERS AGREE AT THE START', [['hold back a small part', BRAND.orange], ['until the snags are cleared', INK, P(t, B.cleared - 0.4, B.cleared)]], { w: 640, sub: P(t, B.now - 0.4, B.now) > 0 ? 'not in your agreement? try to agree it now' : '' });
    chip(env, '[held until snags are fixed]', S.token.top, P(t, B.hold + 0.2, B.hold + 0.6) * (1 - P(t, B.s3 - 0.3, B.s3)), '#4A5F7A', 30, 24);
    note(env, P(t, B.walk - 0.3, B.walk + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), 'WALK THE HOUSE AGAIN', [['tick each item off', TEAL, P(t, B.tick - 0.4, B.tick)], ['leaks and cracks: not "later"', '#FFD2CA', P(t, B.leaks - 0.4, B.leaks)]], { w: 620 });
    note(env, P(t, B.papers - 0.3, B.papers + 0.1) * (1 - P(t, B.s5 - 0.3, B.s5)), 'BEFORE YOU PAY: THE PAPERS', [['approved plan · pipe and wire drawings', INK, P(t, B.plan - 0.5, B.plan)], ['bills and warranties', INK, P(t, B.bills - 0.5, B.bills)]], { w: 680 });
    chip(env, 'fixed', S.token.top, P(t, T1 + 0.5, T1 + 0.8) * (1 - P(t, B.papers + 0.6, B.papers + 1.0)), TEAL, 30, 24);
    note(env, P(t, B.s5 - 0.2, B.s5 + 0.2) * f, 'AFTER YOU MOVE IN', [['which defects are still fixed, how long', INK], ['ask your advocate to check the wording', BRAND.orange, P(t, B.advocate - 0.5, B.advocate - 0.1)]], { w: 700 });
  }
  return { from, to, keys, update, draw, words: ['action', 'photos', 'who', 'when', 'writing', 'hold', 'cleared', 'walk', 'tick', 'leaks', 'cracks', 'papers', 'plan', 'bills', 'warranties', 'defects', 'advocate'] };
};
