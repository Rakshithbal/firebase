// Y68 part 0 — OPENING (0 – S1_1). L1: the finished house (roof on, fresh paint) on the lifted tile; on "payment" a final-payment token floats out from
// the front door and stops on a plinth by the gate; on "Stop" a glass cover drops over it. L2: the roof lifts into a cut-away; "hollow tile" → a red
// ripple + pin on a living-room tile; "leak" → a damp patch below the bath wall. L3: the snag board rises by the gate; title "The Handover Snag List";
// the definition card. L4: the kit tray slides onto the tile; notebook · coin · lamp · bucket · phone hop on their words.
import { W, chip, note, RED, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, S, ctx, INK } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tFin = w('L1', 'finished'), tPay = w('L1', 'payment'), tStop = w('L1', 'stop'), L2 = tl.start('L2'), tSpread = w('L2', 'spread'), tHollow = w('L2', 'hollow'), tLeak = w('L2', 'leak'), tStain = w('L2', 'stains');
  const L3 = tl.start('L3'), tList = w('L3', 'list'), tSnag = w('L3', 'snag', 1), L4 = tl.start('L4');
  const IT = [w('L4', 'notebook'), w('L4', 'coin'), w('L4', 'lamp'), w('L4', 'bucket'), w('L4', 'phone')];
  const keys = [HOLD(0, cam(K.hero, { s: 15, yaw: -0.55, fz: 5 })), HOLD(tPay - 0.6, cam(K.hero, { s: 17, yaw: -0.3, fy: 14, fz: 5 })),
    HOLD(L2 + 0.4, cam(K.cut, { s: 17, yaw: -0.4 })), HOLD(tHollow - 0.5, cam(K.cut, { s: 21, yaw: -0.25, fx: 13, fy: 20 })),
    HOLD(L3 + 0.3, cam(K.gate, { s: 24, yaw: -0.3, fx: 17, fy: 6, fz: 4, ty: 640 })), HOLD(tSnag - 0.3, cam(K.board, { s: 36, yaw: -0.3, fz: 5.4, tx: 1250 })),
    HOLD(L4 - 0.2, cam(K.tray, { s: 40, yaw: -0.35, fz: 1.4 })), HOLD(to + 0.4, cam(K.tray, { s: 42, yaw: -0.15, fz: 1.4 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    S.roof.set(P(t, L2, L2 + 1.8), 0);
    S.token.set(P(t, tPay - 0.5, tPay), P(t, tPay, tPay + 1.6), P(t, tStop - 0.2, tStop + 0.4));
    const hk = P(t, tHollow - 0.2, tHollow + 0.3), dk = P(t, tLeak - 0.1, tStain + 0.6);
    S.fl.set(null, [[S.fl.hollow[0], S.fl.hollow[1], P(t, tHollow, tHollow + 0.9), 'red'], [S.fl.hollow[0], S.fl.hollow[1], P(t, tHollow + 0.45, tHollow + 1.35), 'red']]);
    S.wall.set(0, 0, dk, dk);
    S.pins.set({ hollow: [hk * (1 - P(t, L3 - 0.5, L3))], damp: [P(t, tLeak, tLeak + 0.4) * (1 - P(t, L3 - 0.5, L3))] });
    S.snag.set(P(t, tList - 0.6, tList + 0.2)); S.snag.redraw('empty', 0, 0, 0);
    S.tray.set(P(t, L4 - 0.6, L4 + 0.5), IT.map((t0) => P(t, t0 - 0.1, t0 + 0.45)));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    note(env, P(t, 0.8, 1.3) * (1 - P(t, tStop + 1.6, tStop + 2.0)), 'LOOKS FINISHED', [['fresh paint, the final payment due', INK], ['stop for one day', BRAND.orange, P(t, tStop - 0.3, tStop + 0.1)]], { w: 660 });
    chip(env, 'final payment', S.token.top, P(t, tPay + 1.2, tPay + 1.6) * (1 - P(t, L2 + 0.6, L2 + 1.0)), '#4A5F7A', 20, 24);
    note(env, P(t, tSpread - 0.5, tSpread) * (1 - P(t, L3 - 0.4, L3)), 'SMALL FAULTS SPREAD', [['a hollow tile cracks', '#FFD2CA', P(t, tHollow - 0.4, tHollow)], ['a slow leak stains a wall', '#FFD2CA', P(t, tLeak - 0.4, tLeak)]], { w: 600 });
    const ta = P(t, tList, tList + 0.3) * (1 - P(t, L4 - 0.4, L4));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(480, 130, 960, 150, 1); env.slam('The Handover Snag List', 960, 200, 74, t, tList + 0.05);
      const e = U.easeOut(P(t, tList + 0.3, tList + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 248, 400 * e, 6); ctx.restore(); }
    note(env, P(t, tSnag - 0.2, tSnag + 0.2) * (1 - P(t, L4 - 0.4, L4)), 'A SNAG IS', [['anything unfinished, damaged', INK], ['or not working', RED]], { w: 580, y: 330 });
    note(env, P(t, L4 - 0.2, L4 + 0.2) * (1 - P(t, to - 0.5, to)), 'CARRY', [['notebook · coin · small lamp', INK], ['bucket · phone for photos', TEAL, P(t, IT[3] - 0.3, IT[3])]], { w: 600 });
  }
  return { from, to, keys, update, draw, words: ['finished', 'payment', 'stop', 'spread', 'hollow', 'leak', 'snag', 'notebook', 'coin', 'lamp', 'bucket', 'phone'] };
}
