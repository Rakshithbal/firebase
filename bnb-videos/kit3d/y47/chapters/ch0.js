// Y47 chapter 0 — Opening (L1–L4). The lived-in cut-away house on the lifted tile (as found: clutter, closed curtain, bed under the beam);
// title "Vaastu Without Demolition"; on "bedroom" / "kitchen" the two rooms glow with chips; on "Breaking walls" a hammer drifts towards the
// bedroom wall, turns red and fades out on "answer"; the bed and the desk turn gently in place instead; the compass rises beside the tile; the
// five chapters stack on the left.
import { chip, wordOf, SOFT, TEAL, before, BED0, DESK0 } from './_y47.js';
export default (env) => {
  const { U, tl, O, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const C = K.cams;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const B = { moved: w('L1', 'moved'), l2: tl.start('L2'), resale: w('L2', 'resale'), l3: tl.start('L3'), bedroom: w('L3', 'bedroom'), kitchen: w('L3', 'kitchen'), wrong: w('L3', 'wrong'),
    breaking: w('L3', 'breaking'), answer: w('L3', 'answer'), l4: tl.start('L4'), when: w('L4', 'when'), simple: w('L4', 'simple'), layout: w('L4', 'layout'), what: w('L4', 'what'), keep: w('L4', 'keep') };
  const keys = [HOLD(0, Object.assign({}, C.wide, { s: 13.5, yaw: -0.38 })), HOLD(B.l2 - 0.4, Object.assign({}, C.house, { s: 18.5, yaw: -0.46 })), HOLD(B.l3 - 0.2, Object.assign({}, C.house, { s: 19.5, yaw: -0.56 })),
    HOLD(B.breaking - 0.6, Object.assign({}, C.struct, { s: 44, yaw: -0.36, fy: 20.5 })), HOLD(B.answer + 0.2, Object.assign({}, C.struct, { s: 46, yaw: -0.28, fy: 20.5 })),
    HOLD(B.l4 + 1.2, Object.assign({}, C.house, { s: 17, yaw: -0.5, fx: 10, tx: 1180 })), HOLD(to + 0.4, Object.assign({}, C.house, { s: 17.5, yaw: -0.6, fx: 10, tx: 1180 }))];
  const inWin = (t) => t >= from && t < to + 0.4;
  function update(t) { if (!inWin(t)) return; before(K);
    K.compass.set(P(t, B.l4 - 0.2, B.l4 + 1.4)); K.compass.north(0.8 * (1 - env.smooth(P(t, B.l4 + 0.2, B.l4 + 2.4))));
    K.roomsApi.floor('bedroom', 0.8 * U.win(t, B.bedroom - 0.2, B.breaking, 0.3)); K.kitchen.glow(0.6 * U.win(t, B.kitchen - 0.2, B.breaking, 0.3));
    // hammer: drifts in from the living room towards the bedroom wall, turns red, fades out
    const ha = P(t, B.breaking - 0.5, B.breaking) * (1 - P(t, B.answer - 0.1, B.answer + 0.5)); const hu = env.smooth(P(t, B.breaking - 0.5, B.answer - 0.2));
    K.tools.hammer(ha, U.lerp(15.5, 17.8, hu), U.lerp(15.5, 21.4, hu), K.ZF + U.lerp(7.5, 3.6, hu), 0.35, U.lerp(-0.2, -1.05, hu) + 0.12 * Math.sin(t * 3), P(t, B.breaking + 0.4, B.breaking + 0.9));
    K.struct.glow(0.8 * U.win(t, B.breaking + 0.5, B.answer + 0.3, 0.3), BRAND.orange);
    // instead: the bed and the desk turn gently in place (and back)
    const wob = Math.sin(Math.PI * P(t, B.answer + 0.3, B.l4 + 2.6)); K.bed.place(BED0[0], BED0[1], BED0[2] - 0.45 * wob); K.desk.place(DESK0[0], DESK0[1], DESK0[2] - 0.5 * wob);
    K.ring.set(0.6 * wob); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    const ta = P(t, 1.0, 1.5) * (1 - P(t, B.l3 - 0.5, B.l3 - 0.1));
    if (ta > 0.01) { env.card(70, 300, 760, 196, ta); O.text('BNB · VAASTU', 110, 344, 22, SOFT, 800, 'left', ta, 'Inter', 6); env.slam('Vaastu Without', 110, 402, 56, t, 1.1, INK, 'Cormorant', 'left');
      env.slam('Demolition', 110, 460, 70, t, 1.3, BRAND.orange, 'Cormorant', 'left'); }
    chip(env, 'bedroom', [20, 29.5, K.ZF + 3.6], P(t, B.bedroom - 0.1, B.bedroom + 0.3) * (1 - P(t, B.breaking - 0.6, B.breaking - 0.2)), BRAND.orange, -60, 24);
    chip(env, 'kitchen', [8, 30.5, K.ZF + 7.8], P(t, B.kitchen - 0.1, B.kitchen + 0.3) * (1 - P(t, B.breaking - 0.6, B.breaking - 0.2)), BRAND.orange, -60, 24);
    const ba = P(t, B.breaking - 0.2, B.breaking + 0.2) * (1 - P(t, B.l4 - 0.5, B.l4 - 0.1)); if (ba > 0.01) { env.card(70, 300, 600, 160, ba); O.text('BREAKING WALLS', 110, 344, 22, '#FF8A7A', 800, 'left', ba, 'Inter', 5); O.text('is rarely the answer', 110, 404, 46, INK, 700, 'left', ba, 'Cormorant'); }
    const la = P(t, B.l4 - 0.2, B.l4 + 0.2) * f; const rows = [['When to adjust', B.when], ['Simple remedies', B.simple], ['Layout tweaks', B.layout], ['What not to do', B.what], ['Balance', B.keep]];
    if (la > 0.01) { const n = rows.filter(([, t0]) => t > t0 - 0.3).length; env.card(70, 290, 620, 80 + 60 * Math.max(1, n), la); O.text('IN THIS VIDEO', 110, 332, 22, SOFT, 800, 'left', la, 'Inter', 5);
      rows.forEach(([s, t0], i) => { const kk = P(t, t0 - 0.3, t0) * la; if (kk <= 0) return; const cur = i === n - 1; O.text(String(i + 1), 112, 392 + i * 60, 30, cur ? BRAND.orange : TEAL, 800, 'left', kk, 'Inter');
        O.text(s, 150, 392 + i * 60, 40, cur ? BRAND.orange : INK, 700, 'left', kk, 'Cormorant'); }); } }
  return { from, to, keys, update, draw, words: ['vaastu', 'moved', 'resale', 'inherited', 'bedroom', 'kitchen', 'wrong', 'breaking', 'walls', 'answer', 'adjustment', 'simple', 'layout', 'balance'] };
};
