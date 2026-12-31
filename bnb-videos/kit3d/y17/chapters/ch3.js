// Y17 chapter 3 — Bathrooms (S3_1–S3_6). C's toilets glow (upper floor lifted); a dark-glass counter asks "2 or 3?" (no recommendation);
// on C's outside wall a long grey pipe run draws, then the short orange stack replaces it (toilets stacked); on A a red toilet door swings open onto
// the dining table, then the teal fix: a small lobby / turn (the passage) with a teal path; exhaust vents glow. "Confirm with your engineer".
// [VERIFY: bathroom grouping, stacking and drainage; ventilation requirements — engineer / bye-laws]
import { glass, chip, pill, TEAL, GREY, RED, W, win } from './_y17.js';
export default (env) => {
  const { U, tl, O, BRAND, INK, K, HOLD, ctx } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const s = (k) => tl.start('S3_' + k);
  const B = { two: w('S3_2', 'two'), three: w('S3_2', 'three'), att: w('S3_2', 'attached'), plumb: w('S3_3', 'plumbing'), cost: w('S3_3', 'cost'), decide: w('S3_3', 'decide'),
    close: w('S3_4', 'close'), stacked: w('S3_4', 'stacked'), pipe: w('S3_4', 'pipe'), doors: w('S3_5', 'doors'), door: w('S3_5', 'door'), dining: w('S3_5', 'dining'), lobby: w('S3_5', 'lobby'), turn: w('S3_5', 'turn'),
    window: w('S3_6', 'window'), exhaust: w('S3_6', 'exhaust'), conf: w('S3_6', 'confirm') };
  const C = K.cams, side = { s: 25, yaw: -1.1, pitch: 0.7, tx: 1150, ty: 600, fx: 79, fy: 22, fz: 5.5 };
  const aDoor = { s: 34, yaw: -0.38, pitch: 1.05, tx: 1180, ty: 580, fx: 12, fy: 19, fz: 1.5 }, aVent = { s: 28, yaw: -1.05, pitch: 0.82, tx: 1150, ty: 600, fx: 15, fy: 25, fz: 3 };
  const keys = [HOLD(from + 0.8, Object.assign({}, C.Cup)), HOLD(s(2) + 0.2, Object.assign({}, C.Cup, { yaw: -0.8 })),
    HOLD(s(3) + 1.5, Object.assign({}, C.Cup, { yaw: -0.9 })), HOLD(s(4) + 1.0, side), HOLD(s(5) - 0.4, Object.assign({}, side, { yaw: -1.3, s: 20 })),
    HOLD(s(5) + 0.9, aDoor), HOLD(B.lobby - 0.2, Object.assign({}, aDoor, { yaw: -0.5 })), HOLD(s(6) + 0.6, aVent), HOLD(to + 0.4, Object.assign({}, aVent, { yaw: -0.9, s: 26 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const lift = P(t, from + 0.2, from + 1.4) * (1 - P(t, s(4) - 0.4, s(4) + 0.6)); K.house.lift(lift);
    const tz = P(t, from + 0.8, from + 1.4) * (1 - P(t, s(5) - 0.4, s(5))); K.zones.cToilet.set(tz, 0.55); K.zones.cUpToilet.set(tz, 0.55);
    K.pipes.long.set(Math.min(P(t, s(4) + 0.2, B.stacked - 0.2), 1 - P(t, B.stacked, B.stacked + 0.6)), 0);
    K.pipes.short.set(P(t, B.stacked, B.stacked + 0.9) * (1 - P(t, s(5) - 0.3, s(5))), 0.4);
    // A: bad door → lobby fix
    const fa = 1 - P(t, to - 0.6, to);
    K.badDoor.set(P(t, B.door - 0.2, B.door + 0.5), 1 - P(t, B.lobby - 0.2, B.lobby + 0.3)); K.zones.aDining.set(P(t, B.dining - 0.2, B.dining + 0.2) * (1 - P(t, B.lobby - 0.2, B.lobby + 0.3)), 0.4);
    K.zones.aLobby.set(P(t, B.lobby - 0.1, B.lobby + 0.4) * fa * (1 - P(t, s(6) + 0.4, s(6) + 0.8)), 0.55); K.paths.lobby.set(P(t, B.lobby, B.turn + 0.6), fa * (1 - P(t, s(6) + 0.4, s(6) + 0.8)));
    K.vent.set(P(t, B.exhaust - 0.5, B.exhaust), P(t, B.exhaust, B.exhaust + 0.4) * fa);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Bathrooms', from + 0.4);
    const ca = win(U, t, s(2), s(4) - 0.2);
    if (ca > 0.01) { env.card(70, 300, 520, 270, ca); O.text('HOW MANY BATHROOMS?', 110, 345, 22, '#FFB37E', 800, 'left', ca, 'Inter', 5);
      const k2 = P(t, B.two - 0.2, B.two + 0.2), k3 = P(t, B.three - 0.2, B.three + 0.2); O.text('2', 140, 440, 110, BRAND.orange, 700, 'center', ca * k2, 'Cormorant');
      O.text('or', 230, 452, 50, INK, 700, 'center', ca * k3, 'Cormorant'); O.text('3?', 330, 440, 110, BRAND.orange, 700, 'center', ca * k3, 'Cormorant');
      O.text('what does your family really need?', 112, 530, 30, '#E9DED3', 700, 'left', ca * P(t, B.decide - 0.3, B.decide), 'Cormorant'); }
    chip(env, 'one attached to the main bedroom', env.scr(...K.house.up(10, 33.5, 6)), win(U, t, B.att, s(3) + 0.3), GREY);
    chip(env, 'more plumbing \u00B7 more cost', env.scr(...K.house.up(16, 25.5, 6)), win(U, t, B.plumb, s(4) - 0.3), GREY);
    glass(env, 'WHERE?', 'close together, or stacked', 'one above the other', win(U, t, s(4) + 0.2, s(5) - 0.1), { y: 300, a2: P(t, B.stacked - 0.3, B.stacked) });
    chip(env, 'long pipe run', env.scrK(2, 19.75, 10, 4), win(U, t, s(4) + 1.2, B.stacked + 0.3), GREY);
    chip(env, 'stacked = short pipe runs', env.scr(...K.pipes.pos.slice(0, 2), 13.5), win(U, t, B.pipe - 0.2, s(5) - 0.1), BRAND.orange);
    chip(env, 'toilet door onto the dining table', env.scrK(0, 13.5, 15.5, 6.5), win(U, t, B.door + 0.2, B.lobby), RED);
    glass(env, 'THE FIX', 'a small lobby', 'or a turn in the wall', win(U, t, B.lobby - 0.2, s(6) + 0.2), { y: 300, kc: '#9FE3D6', a2: P(t, B.turn - 0.3, B.turn) });
    glass(env, 'EVERY BATHROOM', 'a window or an exhaust', 'so damp and smells can leave', P(t, B.window - 0.3, B.window + 0.1) * f, { y: 300 });
    chip(env, 'exhaust', env.scr(...K.vent.pos[0].slice(0, 2), 6.6), win(U, t, B.exhaust + 0.2, to - 0.2), TEAL);
    pill(env, '\u2713  Confirm plumbing + drainage with your engineer', P(t, B.conf - 0.4, B.conf) * f, TEAL, 850, 36);
  }
  return { from, to, keys, update, draw, words: ['two', 'three', 'plumbing', 'stacked', 'door', 'dining', 'lobby', 'exhaust', 'confirm', 'engineer'] };
};
