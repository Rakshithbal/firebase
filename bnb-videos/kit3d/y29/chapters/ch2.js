// Y29 chapter 2 — Entry (S2_1–S2_6). S2_2 a red walking arrow crosses the family verandah + parking (both flash red), then reroutes in teal along
// the boundary path to the unit's door; S2_3 the small orange gate swings open, the car gate stays closed; S2_4 ground-floor version: the outside
// side stair glows teal, "own way up"; S2_5 rear version: two windows face each other (red), one is raised and a slatted screen slides in (teal);
// S2_6 side version with roofs lifted: the connecting door gets a lock, swings open on "open" ("parents later"), shuts again on "shut".
// [VERIFY: path / stair widths + safety — engineer / local building rules; connecting door and approval — local authority].
import { W, GREY } from './_ui.js';
import { note, chip, layoutAt, TEAL, RED } from './_r.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, R, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { s1: tl.start('S2_1'), side: w('S2_1', 'side'), s2: tl.start('S2_2'), ver: w('S2_2', 'verandah'), yard: w('S2_2', 'yard'), park: w('S2_2', 'parking'), path: w('S2_2', 'path'), bnd: w('S2_2', 'boundary'), door2: w('S2_2', 'door', 1),
    s3: tl.start('S2_3'), gate: w('S2_3', 'gate'), main: w('S2_3', 'main'), closed: w('S2_3', 'closed'),
    s4: tl.start('S2_4'), flips: w('S2_4', 'flips'), stair: w('S2_4', 'stair'), never: w('S2_4', 'never'),
    s5: tl.start('S2_5'), priv: w('S2_5', 'privacy'), face: w('S2_5', 'face'), gap: w('S2_5', 'gap'), turn: w('S2_5', 'turn'), raise: w('S2_5', 'raise'), screen: w('S2_5', 'screen'),
    s6: tl.start('S2_6'), conn: w('S2_6', 'connecting'), locked: w('S2_6', 'locked'), par: w('S2_6', 'parents'), open: w('S2_6', 'open'), ten: w('S2_6', 'tenant'), shut: w('S2_6', 'shut') };
  const { famS, rentS, famR, rentR, famG, rentG } = R.homes;
  const SEQ = [[from, 'side'], [B.s4 - 0.3, 'gf'], [B.s5 - 0.3, 'rear'], [B.s6 + 0.8, 'side']];
  const C = R.cams;
  const keys = [HOLD(from + 0.8, Object.assign({}, C.wide, { s: 14.5, yaw: -0.45 })), HOLD(B.s2 - 0.2, Object.assign({}, C.wide, { s: 14.8, yaw: -0.5 })),
    HOLD(B.s2 + 1.0, Object.assign({}, C.front, { s: 17, fx: 17, fy: 9, pitch: 0.98 })), HOLD(B.s3 - 0.2, Object.assign({}, C.front, { s: 17.3, yaw: -0.5, fx: 17, fy: 9, pitch: 0.98 })),
    HOLD(B.s3 + 0.9, C.gate), HOLD(B.s4 - 0.4, Object.assign({}, C.gate, { yaw: -0.38 })),
    HOLD(B.s4 + 0.8, Object.assign({}, C.side, { s: 15, yaw: -0.95, fy: 18, fz: 6 })), HOLD(B.s5 - 0.4, Object.assign({}, C.side, { s: 15.3, yaw: -0.88, fy: 18, fz: 6 })),
    HOLD(B.s5 + 0.9, C.gap), HOLD(B.s6 + 0.6, Object.assign({}, C.gap, { yaw: 2.78 })),
    HOLD(B.s6 + 1.9, Object.assign({}, C.side, { s: 22, yaw: -1.1, pitch: 0.66, fx: 20.4, fy: 29.5, fz: 2.5, tx: 1200 })), HOLD(to + 0.6, Object.assign({}, C.side, { s: 22.5, yaw: -1.0, pitch: 0.66, fx: 20.4, fy: 29.5, fz: 2.5, tx: 1200 }))];
  const inWin = (t) => t >= from && t < to;
  let cur = 'side';
  function update(t) {
    if (!inWin(t)) return; cur = layoutAt(env, t, SEQ, 1.0);
    [rentS, rentR, rentG].forEach((h) => h.tint(R.RENT, 0.7)); [famS, famR, famG].forEach((h) => h.tint(R.FAM, 0.35));
    // S2_2 bad → good
    const bad = P(t, B.s2 + 0.2, B.s2 + 0.6) * (1 - P(t, B.path - 0.4, B.path)); if (bad > 0) { R.walks.bad.set(bad, t * 0.12, RED, P(t, B.s2 + 0.2, B.ver + 0.6)); R.yard.warn(bad * P(t, B.ver - 0.3, B.ver + 0.2)); }
    if (cur === 'side' && t < B.s4) { const g = P(t, B.path - 0.3, B.path + 0.4); R.path.set('side', g); R.path.glow(g * (1 - P(t, B.s4 - 0.6, B.s4)));
      R.walks.side.set(g * (1 - P(t, B.s4 - 0.6, B.s4 - 0.3)), t * 0.12, TEAL, P(t, B.path, B.door2 + 0.4)); rentS.doorGlow(TEAL, P(t, B.door2 - 0.2, B.door2 + 0.2));
      R.gate.open(P(t, B.gate - 0.2, B.gate + 0.4) * (1 - P(t, B.s4 - 0.8, B.s4 - 0.3))); R.gate.glow(P(t, B.gate - 0.2, B.gate + 0.2)); }
    // S2_4 gf: own stair
    if (cur === 'gf') { const s = P(t, B.stair - 0.3, B.stair + 0.3); R.stair.tint(TEAL, s); R.path.set('gf', s); R.walks.gf.set(s * (1 - P(t, B.s5 - 0.6, B.s5 - 0.3)), t * 0.1, TEAL, P(t, B.stair, B.never + 0.6)); famG.doorGlow(TEAL, P(t, B.never - 0.2, B.never + 0.3)); }
    // S2_5 rear: facing windows → raise + screen
    if (cur === 'rear') { const fa = P(t, B.face - 0.3, B.face + 0.2) * (1 - P(t, B.screen, B.screen + 0.6)); famR.winGlow('face', RED, fa); rentR.winGlow('face', RED, fa);
      rentR.winRaise('face', P(t, B.raise - 0.3, B.raise + 0.4)); R.screen.set(P(t, B.screen - 0.2, B.screen + 0.8)); R.screen.glow(P(t, B.screen + 0.3, B.screen + 0.8)); R.path.set('rear', 1); R.ghost.set(0.45 * P(t, B.s5 + 0.6, B.s5 + 1.4) * (1 - P(t, B.s6 + 0.3, B.s6 + 0.7))); }
    // S2_6 side: connecting door
    if (t > B.s6 + 0.8) { const o = P(t, B.s6 + 1.4, B.s6 + 2.2); famS.open(o); rentS.open(o); R.link.lock(P(t, B.locked - 0.2, B.locked + 0.3) * (1 - P(t, B.open - 0.4, B.open - 0.1)) + P(t, B.shut - 0.3, B.shut + 0.1));
      R.link.open(P(t, B.open - 0.1, B.open + 0.6) * (1 - P(t, B.shut - 0.5, B.shut + 0.1))); R.path.set('side', 1); }
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'The entry', from + 0.4);
    const a1 = P(t, B.side - 0.6, B.side - 0.2) * (1 - P(t, B.s2 - 0.3, B.s2)) * f;
    if (a1 > 0.01) note(env, a1, 'THE ENTRY DECIDES', [{ s: 'whether two homes', size: 38 }, { s: 'live well side by side', size: 40, c: BRAND.orange }], { w: 520 });
    const a2 = P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)) * f;
    if (a2 > 0.01) note(env, a2, 'THE TENANT\u2019S WAY IN', [{ s: 'across your verandah', size: 36, c: '#FFD2CA', cross: P(t, B.ver, B.ver + 0.3) }, { s: 'your yard, your parking', size: 36, c: '#FFD2CA', a: P(t, B.yard - 0.3, B.yard), cross: P(t, B.park, B.park + 0.3) },
      { s: 'a path along one boundary', size: 38, c: TEAL, a: P(t, B.path - 0.3, B.path), tick: P(t, B.bnd, B.bnd + 0.3) }], { w: 580 });
    chip(env, 'verandah \u2715', R.yard.ver, RED, P(t, B.ver, B.ver + 0.3) * (1 - P(t, B.path - 0.4, B.path)) * f, 22, -40);
    chip(env, 'parking \u2715', R.yard.park, RED, P(t, B.park, B.park + 0.3) * (1 - P(t, B.path - 0.4, B.path)) * f, 22, -30);
    chip(env, 'boundary path', [25.2, 10, 1.5], '#1E9C8C', P(t, B.bnd, B.bnd + 0.3) * (1 - P(t, B.s3 + 0.5, B.s3 + 0.9)) * f, 22);
    const a3 = P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)) * f;
    if (a3 > 0.01) note(env, a3, 'ITS OWN SMALL GATE', [{ s: 'the tenant uses the side gate', size: 34, tick: P(t, B.gate, B.gate + 0.3) }, { s: 'the main gate stays closed', size: 38, c: BRAND.orange, a: P(t, B.closed - 0.4, B.closed) }], { w: 560 });
    chip(env, 'own gate', [25.2, 0.3, 5.6], BRAND.orange, P(t, B.gate, B.gate + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)) * f, 22);
    chip(env, 'main gate: closed', [6.5, 0.3, 5.6], '#2F5F92', P(t, B.closed - 0.2, B.closed + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)) * f, 22);
    const a4 = P(t, B.s4 + 0.3, B.s4 + 0.7) * (1 - P(t, B.s5 - 0.3, B.s5)) * f;
    if (a4 > 0.01) note(env, a4, 'GROUND-FLOOR UNIT: IT FLIPS', [{ s: 'your family needs', size: 36 }, { s: 'its own stair at the side', size: 40, c: TEAL, a: P(t, B.stair - 0.3, B.stair), tick: P(t, B.stair, B.stair + 0.3) },
      { s: 'never through the tenant\u2019s home', size: 30, c: '#E9DED3', a: P(t, B.never - 0.3, B.never) }], { w: 580 });
    chip(env, 'own way up', R.stair.top, '#1E9C8C', P(t, B.stair + 0.3, B.stair + 0.6) * (1 - P(t, B.s5 - 0.3, B.s5)) * f, 24, -30);
    const a5 = P(t, B.s5 + 0.3, B.s5 + 0.7) * (1 - P(t, B.s6 + 0.3, B.s6 + 0.6)) * f;
    if (a5 > 0.01) note(env, a5, 'PRIVACY', [{ s: 'windows facing across a gap', size: 34, c: '#FFD2CA', cross: P(t, B.gap, B.gap + 0.3), a: P(t, B.face - 0.3, B.face) },
      { s: 'turn one \u00B7 raise it', size: 38, a: P(t, B.turn - 0.3, B.turn), tick: P(t, B.raise, B.raise + 0.3) }, { s: 'or add a screen', size: 38, c: TEAL, a: P(t, B.screen - 0.3, B.screen), tick: P(t, B.screen, B.screen + 0.3) }], { w: 560 });
    chip(env, 'facing windows \u2715', [10.1, 27.8, 7.8], RED, P(t, B.face, B.face + 0.3) * (1 - P(t, B.screen - 0.3, B.screen)) * f, 22);
    chip(env, 'privacy screen', R.screen.pt, '#1E9C8C', P(t, B.screen + 0.4, B.screen + 0.7) * (1 - P(t, B.s6 + 0.5, B.s6 + 0.8)) * f, 22);
    const a6 = P(t, B.s6 + 0.7, B.s6 + 1.1) * f;
    if (a6 > 0.01) note(env, a6, 'ONE SMART EXTRA', [{ s: 'a connecting door', size: 40, c: BRAND.orange, a: P(t, B.conn - 0.3, B.conn) }, { s: 'kept locked', size: 38, a: P(t, B.locked - 0.3, B.locked), tick: P(t, B.locked, B.locked + 0.3) },
      { s: 'parents later: open it', size: 34, c: '#E9DED3', a: P(t, B.par - 0.3, B.par) }, { s: 'a tenant: it stays shut', size: 34, c: '#E9DED3', a: P(t, B.ten - 0.3, B.ten) }], { w: 540 });
    chip(env, 'locked', R.link.pt, '#2F5F92', P(t, B.locked, B.locked + 0.3) * (1 - P(t, B.open - 0.4, B.open - 0.1)) * f, 22, -20);
    chip(env, 'parents later', R.link.pt, BRAND.orange, P(t, B.open, B.open + 0.3) * (1 - P(t, B.shut - 0.4, B.shut)) * f, 22, -20);
    chip(env, 'tenant: stays shut', R.link.pt, '#2F5F92', P(t, B.shut, B.shut + 0.3) * f, 22, -20);
    chip(env, '[confirm with your local authority]', [19.6, 29, 0], 'rgba(20,30,50,0.75)', P(t, B.shut + 0.6, B.shut + 1.0) * f, 18, 40, GREY);
  }
  return { from, to, keys, update, draw, words: ['verandah', 'parking', 'path', 'boundary', 'gate', 'closed', 'stair', 'privacy', 'face', 'screen', 'connecting', 'locked', 'open', 'shut'] };
};
