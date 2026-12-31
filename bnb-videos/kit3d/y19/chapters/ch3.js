// Y19 chapter 3 — The door itself (S3_1–S3_7). The marker becomes a 3D door; it widens ("largest door"); it swings inward with a teal swing arc;
// a pole and a big tree rise across the road in front of it, then fade; the lamp over the threshold turns on; a checklist builds. Then the practical
// side: inward door keeps the steps clear · wider door for furniture · bright entrance safer at night (a short dusk beat with the lamp on).
import { checklist, card, chip, SOFT, TEAL, RED } from './_y19.js';
export default (env) => {
  const { U, tl, O, E, HOLD, BRAND, INK, ctx } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { door: w('S3_1', 'door'), again: w('S3_1', 'again'), s2: tl.start('S3_2'), largest: w('S3_2', 'largest'), s3: tl.start('S3_3'), open: w('S3_3', 'open'), inwards: w('S3_3', 'inwards'),
    s4: tl.start('S3_4'), across: w('S3_4', 'across'), pole: w('S3_4', 'pole'), tree: w('S3_4', 'tree'), corner: w('S3_4', 'corner'), s5: tl.start('S3_5'), clean: w('S3_5', 'clean'), lit: w('S3_5', 'welllit'),
    s6: tl.start('S3_6'), practical: w('S3_6', 'practical'), block: w('S3_6', 'block'), steps: w('S3_6', 'steps'), s7: tl.start('S3_7'), wider: w('S3_7', 'wider'), furniture: w('S3_7', 'furniture'), safer: w('S3_7', 'safer'), night: w('S3_7', 'night') };
  const C = E.cams; const X0 = E.segments.centre(3);
  const DOOR = Object.assign({}, C.door, { fx: X0 }), ROADV = Object.assign({}, C.road, { fx: X0 + 1 });
  const keys = [HOLD(from + 0.9, Object.assign({}, DOOR, { s: 38 })), HOLD(B.s3 - 0.3, Object.assign({}, DOOR, { s: 42 })),
    HOLD(B.s3 + 0.8, Object.assign({}, C.doorIn, { fx: X0 + 1, s: 32, yaw: -0.4 })), HOLD(B.s4 - 0.1, Object.assign({}, C.doorIn, { fx: X0 + 1, s: 33, yaw: -0.36 })),
    HOLD(B.s4 + 1.0, Object.assign({}, ROADV, { s: 18 })), HOLD(B.s5 - 0.3, Object.assign({}, ROADV, { s: 18.5, yaw: -0.26 })),
    HOLD(B.s5 + 0.8, Object.assign({}, DOOR, { s: 36, yaw: -0.42 })), HOLD(B.s7 + 0.2, Object.assign({}, DOOR, { s: 37, yaw: -0.36 })),
    HOLD(B.wider + 0.8, Object.assign({}, C.front, { fx: X0 + 2, s: 26, yaw: -0.3 })), HOLD(to + 0.4, Object.assign({}, C.front, { fx: X0 + 2, s: 27, yaw: -0.26 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; E.compass.set(1 - P(t, from, from + 1.2) * (1 - P(t, B.wider + 0.2, B.wider + 1.4)));
    const wid = U.lerp(3.5, 4.3, env.smooth(P(t, B.largest - 0.2, B.largest + 0.6))); E.door.set(X0, wid, 1);
    const close = P(t, from + 0.2, B.door + 0.2), inw = P(t, B.open - 0.1, B.inwards + 0.5) * (1 - P(t, B.s4 + 0.2, B.s4 + 1.0)), inw2 = P(t, B.block - 0.4, B.block + 0.4) * (1 - P(t, B.s7, B.s7 + 0.6));
    E.door.open(U.lerp(1.38, 0.06, close) + 0.95 * Math.max(inw, inw2)); E.door.marker(1 - P(t, from + 0.1, B.door + 0.2));
    E.door.glow(0.6 * U.bump(t, B.door + 0.4, 0.5) + 0.5 * U.bump(t, B.largest + 0.3, 0.5));
    E.swing.set(Math.max(inw, inw2), TEAL); E.steps.glow(U.win(t, B.steps - 0.3, B.s7 + 0.2, 0.3));
    E.obstacles.set(P(t, B.pole - 0.4, B.pole + 0.2) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.5)), P(t, B.tree - 0.4, B.tree + 0.2) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.5)), X0);
    const lamp = P(t, B.lit - 0.4, B.lit + 0.2); E.door.lamp(lamp); E.glowPool.set(0.55 * lamp, '#FFD58A', X0, 8);
    env.night(0.85 * U.win(t, B.safer - 0.4, to - 0.3, 0.6)); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 3, 'The door itself', from + 0.4);
    const rows = [['Often the largest door', B.largest], ['Usually opens inwards', B.inwards], ['Clear in front of it', B.across], ['A clean, well-lit threshold', B.clean]];
    const a1 = P(t, B.largest - 0.4, B.largest) * (1 - P(t, B.s6 - 0.4, B.s6)); checklist(env, 'COMMON IN TRADITIONAL GUIDANCE', rows, t, a1);
    const oa = P(t, B.pole - 0.2, B.pole + 0.2) * (1 - P(t, B.s5 - 0.4, B.s5)); chip(env, 'a pole', [X0 - 2.2, -11.6, 9], oa, RED, -60); chip(env, 'a big tree', [X0 + 3.2, -10.8, 9], P(t, B.tree - 0.2, B.tree + 0.2) * (1 - P(t, B.s5 - 0.4, B.s5)), RED, -60);
    chip(env, 'another door across', [X0 - 6, -12.5, 2], P(t, B.across - 0.2, B.across + 0.2) * (1 - P(t, B.pole - 0.2, B.pole + 0.2)), '#4A5F7A', -60, 22);
    chip(env, 'opens inwards', [X0, 7.4, 1.4], P(t, B.inwards - 0.2, B.inwards + 0.2) * (1 - P(t, B.s4, B.s4 + 0.4)), TEAL, -60);
    const rows2 = [['Inward door: steps stay clear', B.block], ['Wider door: furniture moves easily', B.furniture], ['Bright entrance: safer at night', B.safer]];
    const a2 = P(t, B.practical - 0.3, B.practical + 0.1) * f; checklist(env, 'IT ALSO MAKES PRACTICAL SENSE', rows2, t, a2, { w: 700 }); }
  return { from, to, keys, update, draw, words: ['door', 'largest', 'inwards', 'pole', 'tree', 'corner', 'welllit', 'threshold', 'practical', 'steps', 'wider', 'furniture', 'safer', 'night'] };
};
