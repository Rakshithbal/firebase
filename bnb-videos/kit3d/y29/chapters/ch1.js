// Y29 chapter 1 — Why plan rentals (S1_1–S1_6). S1_1 the unit's roof lifts, "kitchen · bath · own door" chips snap on; S1_2 the plot cycles
// side unit → rear unit → ground-floor unit (family above) with orange tags; S1_3 width bar (side), length bar + path (rear), stair glow (gf);
// S1_4 back to the side unit: doors glow, pipes draw, footings under the ghosted homes; S1_5 "tenant today → parents tomorrow" flips;
// S1_6 "which option fits? [your engineer]". [VERIFY: which layout suits a plot after setbacks — engineer].
import { W, GREY } from './_ui.js';
import { note, chip, layoutAt, TEAL } from './_r.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, R, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { s1: tl.start('S1_1'), kit: w('S1_1', 'kitchen'), bath: w('S1_1', 'bathroom'), door: w('S1_1', 'door'),
    s2: tl.start('S1_2'), side: w('S1_2', 'side'), rear: w('S1_2', 'rear'), gfl: w('S1_2', 'groundfloor'), above: w('S1_2', 'above'),
    s3: tl.start('S1_3'), width: w('S1_3', 'width'), rear3: w('S1_3', 'rear'), length: w('S1_3', 'length'), gf3: w('S1_3', 'groundfloor'), stairs: w('S1_3', 'stairs'),
    s4: tl.start('S1_4'), doors: w('S1_4', 'doors'), pipes: w('S1_4', 'pipes'), found: w('S1_4', 'foundation'),
    s5: tl.start('S1_5'), roles: w('S1_5', 'roles'), ten: w('S1_5', 'tenant'), child: w('S1_5', "child's"), par: w('S1_5', 'parents'),
    s6: tl.start('S1_6'), size: w('S1_6', 'size'), eng: w('S1_6', 'engineer') };
  const { famS, rentS, rentR, famG, rentG } = R.homes;
  const SEQ = [[from, 'side'], [B.rear - 0.3, 'rear'], [B.gfl - 0.3, 'gf'], [B.s3 - 0.2, 'side'], [B.rear3 - 0.4, 'rear'], [B.gf3 - 0.4, 'gf'], [B.s4 - 0.1, 'side']];
  const C = R.cams;
  const keys = [HOLD(from + 0.8, Object.assign({}, C.side, { s: 17, pitch: 1.05, fz: 2 })), HOLD(B.s2 - 0.3, Object.assign({}, C.side, { s: 17.5, yaw: -0.78, pitch: 1.05, fz: 2 })),
    HOLD(B.s2 + 0.9, Object.assign({}, C.wide, { s: 14.5, fz: 6 })), HOLD(B.s4 - 0.3, Object.assign({}, C.wide, { s: 14.8, yaw: -0.5, fz: 6 })),
    HOLD(B.s4 + 0.9, Object.assign({}, C.hero, { s: 15, yaw: -0.8, tx: 1150 })), HOLD(B.s6 - 0.3, Object.assign({}, C.hero, { s: 15.3, yaw: -0.72, tx: 1150 })),
    HOLD(B.s6 + 0.9, Object.assign({}, C.wide, { s: 13.8, yaw: -0.35, pitch: 1.0, tx: 1250 })), HOLD(to + 0.6, Object.assign({}, C.wide, { s: 14, yaw: -0.4, pitch: 1.0, tx: 1250 }))];
  const inWin = (t) => t >= from && t < to;
  let cur = 'side';
  function update(t) {
    if (!inWin(t)) return; cur = layoutAt(env, t, SEQ, 0.9);
    // S1_1: the unit's roof lifts
    rentS.open(P(t, B.s1 - 0.2, B.s1 + 0.8) * (1 - P(t, B.s2 - 0.5, B.s2 + 0.2))); rentS.tint(R.RENT, P(t, B.s1, B.s1 + 0.6));
    [rentS, rentR, rentG].forEach((h) => h.tint(R.RENT, 0.8)); [famS, R.homes.famR, famG].forEach((h) => h.tint(R.FAM, 0.5 * P(t, B.s2, B.s2 + 0.5) * (1 - P(t, B.s4 - 0.3, B.s4))));
    rentS.doorGlow(TEAL, P(t, B.door - 0.2, B.door + 0.2) * (1 - P(t, B.s2 - 0.4, B.s2)));
    // S1_3 props
    R.dims.width.set(P(t, B.width - 0.3, B.width + 0.3) * (1 - P(t, B.rear3 - 0.5, B.rear3 - 0.3)));
    R.dims.length.set(P(t, B.length - 0.3, B.length + 0.3) * (1 - P(t, B.gf3 - 0.5, B.gf3 - 0.3)));
    if (cur === 'rear') R.path.set('rear', P(t, B.length, B.length + 0.6));
    if (cur === 'gf') R.stair.tint(BRAND.orange, P(t, B.stairs - 0.3, B.stairs + 0.2));
    // S1_4 doors · pipes · foundation
    if (t > B.s4 - 0.2) { const d = P(t, B.doors - 0.2, B.doors + 0.3) * (1 - P(t, B.s5 - 0.5, B.s5)); famS.doorGlow(BRAND.orange, d); rentS.doorGlow(BRAND.orange, d);
      R.water.set(P(t, B.pipes - 0.2, B.pipes + 0.8) * (1 - P(t, B.s5 - 0.5, B.s5))); const fa = P(t, B.found - 0.4, B.found + 0.4) * (1 - P(t, B.s5 - 0.4, B.s5 + 0.3));
      R.ghost.set(0.6 * fa); R.struct.side(fa); }
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Why plan one', from + 0.4);
    // S1_1
    const ka = P(t, B.s1 + 0.6, B.s1 + 1.0) * (1 - P(t, B.s2 - 0.3, B.s2)) * f;
    if (ka > 0.01) note(env, ka, 'A RENTAL PORTION', [{ s: 'a small, complete home', size: 40, c: BRAND.orange }, { s: 'its own kitchen', size: 36, a: P(t, B.kit - 0.3, B.kit), tick: P(t, B.kit, B.kit + 0.3) },
      { s: 'its own bathroom', size: 36, a: P(t, B.bath - 0.3, B.bath), tick: P(t, B.bath, B.bath + 0.3) }, { s: 'its own door', size: 36, a: P(t, B.door - 0.3, B.door), tick: P(t, B.door, B.door + 0.3) }], { w: 540, y: 300 });
    const ta = (1 - P(t, B.s2 - 0.3, B.s2)) * f;
    chip(env, 'kitchen', [21, 29.5, 4.5], '#2F5F92', P(t, B.kit, B.kit + 0.3) * ta, 22);
    chip(env, 'bath', [21.2, 34, 3.5], '#2F5F92', P(t, B.bath, B.bath + 0.3) * ta, 22);
    chip(env, 'own door', [24.4, 19.5, 8.6], '#1E9C8C', P(t, B.door, B.door + 0.3) * ta, 22);
    // S1_2 three ways
    const wa = P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)) * f;
    if (wa > 0.01) note(env, wa, 'THREE COMMON WAYS', [{ s: 'side unit', size: 40, c: cur === 'side' && t < B.s4 ? BRAND.orange : INK, a: P(t, B.side - 0.3, B.side) },
      { s: 'rear unit', size: 40, c: cur === 'rear' ? BRAND.orange : INK, a: P(t, B.rear - 0.3, B.rear) }, { s: 'ground-floor unit', size: 40, c: cur === 'gf' ? BRAND.orange : INK, a: P(t, B.gfl - 0.3, B.gfl) },
      { s: 'needs: width \u00B7 length + path \u00B7 stairs', size: 26, f: 'Inter', c: '#E9DED3', a: P(t, B.s3, B.s3 + 0.4) }], { w: 560, y: 300 });
    const ua = (t < B.s3 ? 1 : 0) * f;
    chip(env, 'side unit', [23.6, 28, 11], BRAND.orange, P(t, B.side, B.side + 0.3) * (1 - P(t, B.rear - 0.4, B.rear - 0.2)) * ua, 26);
    chip(env, 'rear unit', [15, 34.7, 11], BRAND.orange, P(t, B.rear + 0.4, B.rear + 0.7) * (1 - P(t, B.gfl - 0.4, B.gfl - 0.2)) * ua, 26);
    chip(env, 'ground-floor unit', [12, 8, 4], BRAND.orange, P(t, B.gfl + 0.5, B.gfl + 0.8) * ua, 24);
    chip(env, 'family above', [12, 21, 2 * R.H + 4], '#2F5F92', P(t, B.above, B.above + 0.3) * ua, 24);
    // S1_3 needs
    const na = (1 - P(t, B.s4 - 0.3, B.s4)) * f;
    chip(env, 'width', [23.6, 18.6, 2.6], BRAND.orange, P(t, B.width, B.width + 0.3) * (1 - P(t, B.rear3 - 0.5, B.rear3 - 0.3)) * na, 24);
    chip(env, 'length + a clear path', [29, 34.7, 3.5], BRAND.orange, P(t, B.length, B.length + 0.3) * (1 - P(t, B.gf3 - 0.5, B.gf3 - 0.3)) * na, 24);
    chip(env, 'stairs', R.stair.mid, BRAND.orange, P(t, B.stairs, B.stairs + 0.3) * na, 24);
    // S1_4
    const da = P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)) * f;
    if (da > 0.01) note(env, da, 'WHY DECIDE NOW?', [{ s: 'it changes where', size: 34, c: '#E9DED3' }, { s: 'your doors go', size: 40, a: P(t, B.doors - 0.3, B.doors), tick: P(t, B.doors, B.doors + 0.3) },
      { s: 'the pipes run', size: 40, a: P(t, B.pipes - 0.3, B.pipes), tick: P(t, B.pipes, B.pipes + 0.3) }, { s: 'the foundation', size: 40, c: BRAND.orange, a: P(t, B.found - 0.3, B.found), tick: P(t, B.found, B.found + 0.3) }], { w: 520, y: 300 });
    // S1_5 roles
    const ra = P(t, B.s5 - 0.1, B.s5 + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)) * f;
    if (ra > 0.01) note(env, ra, 'SAME UNIT, NEW ROLE', [{ s: 'a tenant today', size: 40, a: P(t, B.ten - 0.3, B.ten) }, { s: 'a grown child\u2019s family', size: 36, a: P(t, B.child - 0.3, B.child), c: '#E9DED3' },
      { s: 'or your parents, tomorrow', size: 40, c: BRAND.orange, a: P(t, B.par - 0.3, B.par) }], { w: 560, y: 300 });
    const flip = P(t, B.par - 0.2, B.par + 0.2); const rtop = [rentS.top[0], rentS.top[1], 11.5];
    chip(env, 'tenant', rtop, '#2F5F92', ra * P(t, B.ten - 0.1, B.ten + 0.2) * (1 - flip), 26); chip(env, 'parents', rtop, BRAND.orange, ra * flip, 26);
    // S1_6
    const oa = P(t, B.s6 - 0.1, B.s6 + 0.3) * f;
    if (oa > 0.01) note(env, oa, 'BEFORE YOU CHOOSE', [{ s: 'what do tenants nearby look for?', size: 34, a: P(t, B.size - 0.4, B.size) }, { s: 'which option fits your plot?', size: 38, c: BRAND.orange, a: P(t, B.eng - 1.2, B.eng - 0.8) },
      { s: '[ask your engineer]', size: 22, f: 'Inter', c: GREY, a: P(t, B.eng - 0.3, B.eng) }], { w: 600, y: 300 });
  }
  return { from, to, keys, update, draw, words: ['kitchen', 'bathroom', 'door', 'side', 'rear', 'groundfloor', 'width', 'length', 'stairs', 'doors', 'pipes', 'foundation', 'parents', 'engineer'] };
};
