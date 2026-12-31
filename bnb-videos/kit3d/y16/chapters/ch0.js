// Y16 part 0 — OPENING (0 – S1_1). L1: the three floors stack one by one on the sand plot, the owner floor glows orange on "family", the two
// rental floors take their colours on "rent"; L2: floors float apart, "own home" chips; L3 "done badly": the stair jumps into the middle (red),
// red arrows walk past the owner's door, one red shared pipe on "water bill", "arguments" chip; L4: everything back to good, the title card lands
// and five topic chips pop on their words.
import { W, pill } from './_ui.js';
import { note, floorTag, TEAL, RED } from './_r.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, R, O, ctx, INK } = env;
  const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4');
  const B = { fam: w('L1', 'family'), rent: w('L1', 'rent'), home: w('L2', 'home'), ten: w('L3', 'tenants'), door: w('L3', 'door'), bill: w('L3', 'bill'), arg: w('L3', 'argument'),
    why: w('L4', 'why'), ent: w('L4', 'entries'), str: w('L4', 'structure'), serv: w('L4', 'services'), appr: w('L4', 'approvals') };
  const TITLE = L4 + 0.3;
  const C = R.cams;
  const keys = [HOLD(0, Object.assign({}, C.hero, { s: 10.5, yaw: -0.8 })), HOLD(L2 - 0.4, Object.assign({}, C.hero, { s: 11, yaw: -0.62 })), HOLD(L2 + 0.9, C.floors), HOLD(L3 + 0.2, Object.assign({}, C.floors, { yaw: -0.44 })),
    HOLD(L3 + 1.5, Object.assign({}, C.struct, { s: 13.5, yaw: -0.3, fx: 15, fy: 15, fz: 9, tx: 1150 })), HOLD(L4 - 0.2, Object.assign({}, C.struct, { s: 14, yaw: -0.34, fx: 15, fy: 15, fz: 9, tx: 1150 })),
    HOLD(L4 + 1.1, Object.assign({}, C.hero, { s: 8.6, ty: 330, tx: 960 })), HOLD(to + 0.4, Object.assign({}, C.hero, { s: 8.8, ty: 330, tx: 960, yaw: -0.4 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    const sepA = P(t, L2 - 0.1, L2 + 0.8) * (1 - P(t, L3 - 0.2, L3 + 0.6));
    R.stack(P(t, 0.5, 4.4), 4.5 * U.easeInOut(sepA)); R.stair.set(P(t, 3.6, 5.0)); R.gate.set(P(t, 0.2, 1.2));
    const own = P(t, B.fam - 0.2, B.fam + 0.3), rent = P(t, B.rent - 0.2, B.rent + 0.3);
    R.floors[0].tint(R.FLOOR_COL[0], own); R.floors[1].tint(R.FLOOR_COL[1], rent); R.floors[2].tint(R.FLOOR_COL[2], rent);
    const bad = P(t, B.ten - 0.3, B.ten + 0.4) * (1 - P(t, L4 - 0.3, L4 + 0.5));
    if (bad > 0) { R.stair.mid(1 - bad); R.stair.tint(RED, bad); R.walkMid.set(P(t, B.ten, B.ten + 0.4) * (1 - P(t, L4 - 0.3, L4)), t * 0.12, RED, P(t, B.ten, B.door + 0.4));
      R.ghost.set(0.55 * P(t, B.bill - 0.5, B.bill) * (1 - P(t, L4 - 0.3, L4 + 0.3))); R.water.shared(P(t, B.bill - 0.4, B.bill + 0.6) * (1 - P(t, L4 - 0.3, L4))); R.floors[0].doorGlow(RED, 0); }
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const sepA = P(t, L2 - 0.1, L2 + 0.8) * (1 - P(t, L3 - 0.2, L3 + 0.6)), sep = 4.5 * U.easeInOut(sepA);
    // L1 labels: one for your family · two to rent out
    const la = (1 - P(t, L2 - 0.3, L2)); floorTag(env, 0, 'your family', BRAND.orange, P(t, B.fam, B.fam + 0.3) * la, 0);
    floorTag(env, 1, 'to rent', '#2F5F92', P(t, B.rent, B.rent + 0.3) * la, 0); floorTag(env, 2, 'to rent', '#2F5F92', P(t, B.rent + 0.1, B.rent + 0.4) * la, 0);
    // L2: own small home on each floor
    const ha = P(t, B.home - 0.6, B.home - 0.2) * (1 - P(t, L3 - 0.3, L3));
    [0, 1, 2].forEach((k) => floorTag(env, k, 'its own small home', k === 0 ? BRAND.orange : '#1B4373', ha * P(t, B.home - 0.6 + k * 0.15, B.home - 0.2 + k * 0.15), sep));
    if (ha > 0.01) note(env, ha, 'DONE WELL', [{ s: 'each floor works like', a: 1 }, { s: 'its own small home', c: TEAL }], { w: 520 });
    // L3: done badly
    const ba = P(t, B.ten - 0.4, B.ten) * (1 - P(t, L4 - 0.4, L4));
    if (ba > 0.01) note(env, ba, 'DONE BADLY', [{ s: 'tenants walk past your door', size: 36, cross: P(t, B.ten, B.ten + 0.35), c: '#FFD2CA' },
      { s: 'one shared water bill', size: 36, cross: P(t, B.bill, B.bill + 0.35), a: P(t, B.bill - 0.4, B.bill), c: '#FFD2CA' }, { s: 'an argument every month', size: 36, cross: P(t, B.arg, B.arg + 0.35), a: P(t, B.arg - 0.4, B.arg), c: '#FFD2CA' }], { w: 600 });
    const da = P(t, B.door - 0.1, B.door + 0.25) * (1 - P(t, B.bill - 0.2, B.bill + 0.1)); if (da > 0) { const p = env.scr(15.5, 13.5, R.PL + 4); O.tag('past your door', p[0], p[1], 26, '#fff', RED, da, U.backOut(da)); }
    // L4: title card + five topics
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(410, 640, 1100, 240, 1); env.slam('30\u00D740 G+2 \u00B7 Rental floors', 960, 715, 76, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 240 * e, 762, 480 * e, 6); ctx.restore();
      [['why rent', B.why], ['separate entries', B.ent], ['structure', B.str], ['services', B.serv], ['approvals', B.appr]].forEach(([s, t0], i) => { const k = P(t, t0 - 0.1, t0 + 0.25) * ta;
        O.tag(s, 560 + i * 200, 825, 22, '#fff', i === 1 ? BRAND.orange : '#2F5F92', k, U.backOut(Math.min(1, k))); }); }
  }
  return { from, to, keys, update, draw, words: ['family', 'rent', 'home', 'tenants', 'bill', 'argument'] };
}
