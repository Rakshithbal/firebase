// Y16 chapter 2 — Separate entries (S2_1–S2_7). S2_1 the stair sits in the middle (red) with red arrows cutting through the owner's living room;
// S2_2 it slides to the side wall and turns teal, teal arrows climb past each landing, each flat door glows; S2_3 owner floor orange "private";
// S2_4 landing windows light up; S2_5 the small pedestrian gate opens, the car gate stays shut; S2_6 bike strip; S2_7 "[engineer + architect size it]".
// [VERIFY: stair width and safety requirements for G+2 — engineer / building bye-laws]. No widths shown.
import { W, pill, GREY } from './_ui.js';
import { note, floorTag, TEAL, RED } from './_r.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, R, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { makes: w('S2_1', 'makes'), own: w('S2_1', 'own'), pass: w('S2_1', 'passing'), s2: tl.start('S2_2'), side: w('S2_2', 'side'), gate: w('S2_2', 'gate'), land: w('S2_2', 'landing'), door: w('S2_2', 'door'),
    s3: tl.start('S2_3'), up: w('S2_3', 'up'), priv: w('S2_3', 'private'), s4: tl.start('S2_4'), mid: w('S2_4', 'middle'), light: w('S2_4', 'light'), win: w('S2_4', 'window'),
    s5: tl.start('S2_5'), small: w('S2_5', 'small'), car: w('S2_5', 'car'), closed: w('S2_5', 'closed'), s6: tl.start('S2_6'), bikes: w('S2_6', 'bikes'), jam: w('S2_6', 'jam'),
    s7: tl.start('S2_7'), rules: w('S2_7', 'rules'), size: w('S2_7', 'size') };
  const C = R.cams;
  const keys = [HOLD(from + 0.8, Object.assign({}, C.struct, { s: 13.5, yaw: -0.3, fx: 15, fy: 15, fz: 9, tx: 1150 })), HOLD(B.s2 - 0.2, Object.assign({}, C.struct, { s: 14, yaw: -0.36, fx: 15, fy: 15, fz: 9, tx: 1150 })),
    HOLD(B.s2 + 1.4, C.stair), HOLD(B.s4 - 0.2, Object.assign({}, C.stair, { s: 12.4, yaw: -0.72 })), HOLD(B.s4 + 1.0, Object.assign({}, C.stair, { s: 13.5, yaw: -0.45, pitch: 0.74, fy: 17, fz: 14 })),
    HOLD(B.s5 - 0.2, Object.assign({}, C.stair, { s: 13.8, yaw: -0.5, pitch: 0.74, fy: 17, fz: 14 })), HOLD(B.s5 + 1.1, C.front), HOLD(B.s7 - 0.2, Object.assign({}, C.front, { s: 14, yaw: -0.3 })),
    HOLD(B.s7 + 1.0, Object.assign({}, C.hero, { s: 12, yaw: -0.7, tx: 1220 })), HOLD(to + 0.6, Object.assign({}, C.hero, { s: 12.2, yaw: -0.62, tx: 1220 }))];
  const inWin = (t) => t >= from && t < to;
  const slide = (t) => P(t, B.s2 - 0.1, B.s2 + 1.4);
  function update(t) {
    if (!inWin(t)) return; const m = slide(t);
    R.stair.mid(m); R.stair.tint(m < 0.5 ? RED : TEAL, m < 0.5 ? P(t, from + 0.6, from + 1.2) * (1 - 2 * m) : 2 * m - 1);
    R.walkMid.set(P(t, B.own - 0.2, B.own + 0.3) * (1 - P(t, B.s2 - 0.4, B.s2)), t * 0.12, RED, P(t, B.own - 0.2, B.pass + 0.5));
    const wa = P(t, B.side + 0.4, B.side + 0.9) * (1 - P(t, B.s5 - 0.4, B.s5)); R.walkSide.set(wa, t * 0.045, '#F4F8FF', P(t, B.side + 0.4, B.door + 0.6));
    [0, 1, 2].forEach((k) => R.floors[k].doorGlow(TEAL, P(t, B.door - 0.3 + k * 0.25, B.door + k * 0.25) * (1 - P(t, B.s5 - 0.4, B.s5))));
    R.floors[0].tint(BRAND.orange, P(t, B.priv - 0.4, B.priv) * (1 - P(t, B.s5 - 0.4, B.s5)));
    R.stair.windows(P(t, B.win - 0.4, B.win + 0.2));
    R.gate.open(P(t, B.small - 0.2, B.small + 0.8)); R.bikes.set(P(t, B.bikes - 0.5, B.bikes + 1.0));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Separate entries', from + 0.4);
    const a1 = P(t, B.makes - 0.4, B.makes) * (1 - P(t, B.s2 + 0.8, B.s2 + 1.2)) * f;
    if (a1 > 0.01) note(env, a1, 'MAKES OR BREAKS A RENTAL', [{ s: 'every floor needs', size: 38 }, { s: 'its own way in', size: 38, c: BRAND.orange, a: P(t, B.own - 0.3, B.own) },
      { s: 'not through anyone\u2019s home', size: 32, c: '#FFD2CA', cross: P(t, B.pass, B.pass + 0.35), a: P(t, B.pass - 0.3, B.pass) }], { w: 580 });
    const ra = P(t, B.own, B.own + 0.3) * (1 - P(t, B.s2 - 0.2, B.s2 + 0.2)) * f; if (ra > 0) { const p = env.scr(15.5, 13.8, R.PL + 4); O.tag('through the owner\u2019s living room', p[0], p[1], 24, '#fff', RED, ra, U.backOut(ra)); }
    const a2 = P(t, B.side - 0.2, B.side + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)) * f;
    if (a2 > 0.01) note(env, a2, 'THE USUAL ANSWER', [{ s: 'a stair along one side', size: 38, tick: P(t, B.side, B.side + 0.3) }, { s: 'starting near the gate', size: 34, a: P(t, B.gate - 0.3, B.gate), tick: P(t, B.gate, B.gate + 0.3) },
      { s: 'a landing + door each floor', size: 34, a: P(t, B.land - 0.3, B.land), tick: P(t, B.door, B.door + 0.3) }, { s: 'owner\u2019s home stays private', size: 34, c: BRAND.orange, a: P(t, B.priv - 0.4, B.priv) }], { w: 600 });
    [0, 1, 2].forEach((k) => { const a = P(t, B.door + k * 0.25, B.door + 0.3 + k * 0.25) * (1 - P(t, B.s4 - 0.3, B.s4)) * f; if (a > 0) { const p = env.scr(24.3, 9.4, R.zb(k) + 8.2); O.tag(k === 0 ? 'owner' : 'flat ' + (k + 1), p[0], p[1], 20, '#fff', k === 0 ? BRAND.orange : '#1E9C8C', a, U.backOut(a)); } });
    const a3 = P(t, B.mid - 0.4, B.mid) * (1 - P(t, B.s5 - 0.3, B.s5)) * f;
    if (a3 > 0.01) note(env, a3, 'THE STAIRCASE', [{ s: 'out of the middle', size: 38, cross: P(t, B.mid, B.mid + 0.3), c: '#FFD2CA' }, { s: 'light and air', size: 38, tick: P(t, B.light, B.light + 0.3), a: P(t, B.light - 0.3, B.light) },
      { s: 'a window at each landing', size: 38, tick: P(t, B.win, B.win + 0.3), a: P(t, B.win - 0.3, B.win), c: BRAND.orange }], { w: 560 });
    R.stair.winPt.forEach((pt, i) => { const a = P(t, B.win + i * 0.15, B.win + 0.3 + i * 0.15) * (1 - P(t, B.s5 - 0.3, B.s5)) * f; if (a > 0) { const p = env.scr(...pt); env.ring(p, t, B.win + i * 0.15, '#FFE2B0', 12, 90); } });
    // gate + bikes
    const ga = P(t, B.small - 0.3, B.small + 0.1) * (1 - P(t, B.s7 - 0.3, B.s7)) * f;
    if (ga > 0) { const p = env.scr(...R.gate.ped); O.tag('small gate for the stairs', p[0], p[1] - 30, 22, '#fff', '#1E9C8C', ga, U.backOut(ga));
      const c = env.scr(...R.gate.car); const ca = ga * P(t, B.car - 0.2, B.car + 0.2); O.tag('car gate stays closed', c[0], c[1] - 30, 22, '#fff', '#2F5F92', ca, U.backOut(ca)); }
    const bka = P(t, B.bikes, B.bikes + 0.3) * (1 - P(t, B.s7 - 0.3, B.s7)) * f; if (bka > 0) { const p = env.scr(...R.bikes.pos); O.tag('bike strip', p[0], p[1] - 40, 22, '#fff', BRAND.orange, bka, U.backOut(bka)); }
    const a4 = P(t, B.s5 - 0.1, B.s5 + 0.3) * (1 - P(t, B.s7 - 0.3, B.s7)) * f;
    if (a4 > 0.01) note(env, a4, 'THINK ABOUT THE GATE TOO', [{ s: 'a small gate for the stairs', size: 36, tick: P(t, B.small, B.small + 0.3) }, { s: 'a place for tenants\u2019 bikes', size: 36, a: P(t, B.bikes - 0.3, B.bikes), tick: P(t, B.bikes, B.bikes + 0.3) },
      { s: 'so the front doesn\u2019t jam', size: 30, c: '#E9DED3', a: P(t, B.jam - 0.4, B.jam) }], { w: 560 });
    const a5 = P(t, B.s7 - 0.1, B.s7 + 0.3) * f;
    if (a5 > 0.01) note(env, a5, 'STAIR WIDTH AND DESIGN', [{ s: 'must meet the rules', size: 40, c: BRAND.orange }, { s: '[your engineer and architect size it]', size: 22, f: 'Inter', c: GREY, a: P(t, B.size - 0.5, B.size) }], { w: 560 });
  }
  return { from, to, keys, update, draw, words: ['own', 'side', 'door', 'private', 'window', 'gate', 'bikes', 'rules'] };
};
