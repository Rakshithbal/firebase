// Y16 chapter 1 — Why rental floors (S1_1–S1_8). S1_1 G · +1 · +2 chips; S1_2 owner floor orange, rentals sand / sky, "keep one free" chip;
// S1_3 the floors float apart with "own kitchen · own bath · own bedrooms · own door" card; S1_4 "shared building · separate daily life";
// S1_5 the orange owner marker hops ground ↔ top with the reasons; S1_6 "decide this first"; S1_7 "floors allowed? [local authority]"; S1_8 tenants card.
import { W, pill, SOFT, GREY } from './_ui.js';
import { note, floorTag, TEAL } from './_r.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, R, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { g: w('S1_1', 'ground'), two: w('S1_1', 'two'), s2: tl.start('S1_2'), live: w('S1_2', 'live'), rent: w('S1_2', 'rent'), free: w('S1_2', 'free'),
    s3: tl.start('S1_3'), kit: w('S1_3', 'kitchen'), bath: w('S1_3', 'bathroom'), bed: w('S1_3', 'bedrooms'), door: w('S1_3', 'door'), s4: tl.start('S1_4'), daily: w('S1_4', 'daily'),
    s5: tl.start('S1_5'), gnd: w('S1_5', 'ground'), elders: w('S1_5', 'elders'), top: w('S1_5', 'top'), terr: w('S1_5', 'terrace'), s6: tl.start('S1_6'), first: w('S1_6', 'first'),
    s7: tl.start('S1_7'), allow: w('S1_7', 'allow'), auth: w('S1_7', 'authority'), s8: tl.start('S1_8'), size: w('S1_8', 'size') };
  const C = R.cams;
  const keys = [HOLD(from + 0.8, Object.assign({}, C.wide, { s: 11.5, yaw: -0.4, fz: 14 })), HOLD(B.s2 + 0.4, Object.assign({}, C.wide, { s: 11.8, yaw: -0.46, fz: 14 })),
    HOLD(B.s3 + 0.8, Object.assign({}, C.floors, { s: 9.2 })), HOLD(B.s5 - 0.3, Object.assign({}, C.floors, { s: 9.4, yaw: -0.58 })),
    HOLD(B.s5 + 1.0, Object.assign({}, C.hero, { s: 11.5, yaw: -0.75, tx: 1200 })), HOLD(B.s7 - 0.3, Object.assign({}, C.hero, { s: 11.8, yaw: -0.68, tx: 1200 })),
    HOLD(B.s7 + 1.0, Object.assign({}, C.wide, { s: 10.5, yaw: -0.3, pitch: 1.0, tx: 1250, fz: 12 })), HOLD(to + 0.6, Object.assign({}, C.wide, { s: 10.8, yaw: -0.36, pitch: 1.0, tx: 1250, fz: 12 }))];
  const inWin = (t) => t >= from && t < to;
  const sepOf = (t) => 5.5 * U.easeInOut(P(t, B.s3 - 0.2, B.s3 + 1.0) * (1 - P(t, B.s5 - 0.6, B.s5 + 0.5)));
  // which floor is the owner's: ground → (top on "top") → back to ground at S1_6
  const ownerTop = (t) => P(t, B.top - 0.2, B.top + 0.3) * (1 - P(t, B.s6 + 0.2, B.s6 + 0.8));
  function update(t) {
    if (!inWin(t)) return; const sep = sepOf(t); R.stack(1, sep);
    const tA = P(t, B.live - 0.2, B.live + 0.3), rA = P(t, B.rent - 0.2, B.rent + 0.3), ot = ownerTop(t);
    R.floors[0].tint(R.FLOOR_COL[0], tA * (1 - ot)); R.floors[1].tint(R.FLOOR_COL[1], rA);
    if (ot < 0.5) R.floors[2].tint(R.FLOOR_COL[2], rA * (1 - 2 * ot)); else R.floors[2].tint(R.FLOOR_COL[0], 2 * ot - 1);
    const da = P(t, B.door - 0.2, B.door + 0.3) * (1 - P(t, B.s5 - 0.5, B.s5)); [0, 1, 2].forEach((k) => R.floors[k].doorGlow(TEAL, da));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to); const sep = sepOf(t);
    env.chapterCard(t, 1, 'Why rental floors', from + 0.4);
    // S1_1: G · +1 · +2
    const ga = P(t, B.g - 0.2, B.g + 0.2) * (1 - P(t, B.s2 + 0.6, B.s2 + 1.0)) * f;
    [['G', B.g], ['+1', B.two], ['+2', B.two + 0.25]].forEach(([s, t0], k) => floorTag(env, k, s, '#1B4373', ga * P(t, t0 - 0.1, t0 + 0.2), 0, 4.5, 30));
    // S1_2: your home / rent / rent · keep one free
    const ra = P(t, B.live - 0.1, B.live + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)) * f;
    floorTag(env, 0, 'live here', BRAND.orange, ra, 0); floorTag(env, 1, 'rent', '#2F5F92', ra * P(t, B.rent - 0.1, B.rent + 0.3), 0); floorTag(env, 2, 'rent', '#2F5F92', ra * P(t, B.rent, B.rent + 0.4) * (1 - P(t, B.free - 0.2, B.free)), 0);
    floorTag(env, 2, 'or keep free for family', '#4A5F7A', ra * P(t, B.free - 0.2, B.free + 0.2), 0);
    // S1_3 + S1_4: each floor its own home
    const ha = P(t, B.s3 + 0.2, B.s3 + 0.6) * (1 - P(t, B.s5 - 0.6, B.s5 - 0.2)) * f;
    if (ha > 0.01) note(env, ha, 'EACH FLOOR, ITS OWN HOME', [{ s: 'own kitchen', tick: P(t, B.kit, B.kit + 0.3), a: P(t, B.kit - 0.3, B.kit) }, { s: 'own bathroom', tick: P(t, B.bath, B.bath + 0.3), a: P(t, B.bath - 0.3, B.bath) },
      { s: 'own bedrooms', tick: P(t, B.bed, B.bed + 0.3), a: P(t, B.bed - 0.3, B.bed) }, { s: 'own front door', tick: P(t, B.door, B.door + 0.3), a: P(t, B.door - 0.3, B.door), c: BRAND.orange },
      { s: 'shared building \u00B7 separate daily life', size: 30, c: '#E9DED3', a: P(t, B.daily - 0.4, B.daily) }], { w: 600 });
    [0, 1, 2].forEach((k) => { const a = P(t, B.door, B.door + 0.3) * ha; if (a > 0) { const p = env.scr(24.2, 9.4, R.zb(k) + sep + 7.8); O.tag('own door', p[0], p[1], 20, '#fff', '#1E9C8C', a, U.backOut(a)); } });
    // S1_5: which floor?
    const wa = P(t, B.s5 + 0.3, B.s5 + 0.7) * (1 - P(t, B.s7 - 0.4, B.s7)) * f;
    if (wa > 0.01) note(env, wa, 'WHICH FLOOR IS YOURS?', [{ s: 'ground: near the gate', size: 36, a: P(t, B.gnd - 0.3, B.gnd), c: P(t, B.top - 0.2, B.top) > 0.5 ? INK : BRAND.orange }, { s: 'easy for elders', size: 30, c: '#E9DED3', a: P(t, B.elders - 0.3, B.elders) },
      { s: 'top: privacy + terrace', size: 36, a: P(t, B.top - 0.3, B.top), c: P(t, B.top - 0.2, B.top) > 0.5 ? BRAND.orange : INK }, { s: 'decide this first', size: 36, c: TEAL, a: P(t, B.first - 0.4, B.first), tick: P(t, B.first, B.first + 0.3) }], { w: 560 });
    const ot = ownerTop(t); const mk = P(t, B.gnd - 0.2, B.gnd + 0.2) * (1 - P(t, B.s7 - 0.4, B.s7)) * f;
    if (mk > 0.01) { const z = U.lerp(R.zb(0), R.zb(2), U.easeInOut(ot)) + 5.2 + 3 * Math.sin(Math.PI * ot); const p = env.scr(4.5, 7.2, z); O.tag('your home', p[0], p[1], 26, '#fff', BRAND.orange, mk, U.backOut(mk)); env.ring(p, t, B.top, BRAND.orange, 14, 120); }
    // S1_7 / S1_8
    const aa = P(t, B.s7 - 0.1, B.s7 + 0.3) * (1 - P(t, B.s8 - 0.3, B.s8)) * f;
    if (aa > 0.01) note(env, aa, 'BEFORE YOU PLAN ANYTHING', [{ s: 'do your plot and road', size: 38 }, { s: 'allow three floors?', size: 38, c: BRAND.orange }, { s: '[check with your local authority]', size: 22, f: 'Inter', c: GREY, a: P(t, B.auth - 0.4, B.auth) }], { w: 560 });
    const ka = P(t, B.s8 - 0.1, B.s8 + 0.3) * f;
    if (ka > 0.01) note(env, ka, 'ASK AROUND YOUR AREA', [{ s: 'what size of home', size: 38 }, { s: 'do tenants look for?', size: 38, c: BRAND.orange }], { w: 520 });
  }
  return { from, to, keys, update, draw, words: ['ground', 'rent', 'free', 'kitchen', 'door', 'top', 'first', 'allow'] };
};
