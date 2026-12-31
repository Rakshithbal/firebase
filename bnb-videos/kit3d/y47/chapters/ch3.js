// Y47 chapter 3 — Layout tweaks (S3_1–S3_9). Bedroom: the unlabeled floor ring appears, an orange head-side arrow; the bed turns on "Turning",
// the beam above glows red on "under a beam" and the bed slides clear, a teal clearance glow for "room to walk around"; study: the desk turns
// from facing the window-backed wall to face north, the window shaft now falls from the side (teal); kitchen: the stove slides along the platform
// and the cooking arrow appears, a floating card "Trained gas fitter only"; plan from above: two floor labels swap rooms; the heavy cupboard glides
// to the west wall.
import { card, chip, wordOf, SOFT, TEAL, RED, after, mix, BED0, BED1, DESK0, DESK1, CUP0, CUP1, STOVE0, STOVE1 } from './_y47.js';
export default (env) => {
  const { U, tl, O, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const C = K.cams, k = K.kitchen;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { move: w('S3_1', 'move'), s2: tl.start('S3_2'), bed: w('S3_2', 'bed'), head: w('S3_2', 'head'), south: w('S3_2', 'south'), east: w('S3_2', 'east'), s3: tl.start('S3_3'),
    turning: w('S3_3', 'turning'), nothing: w('S3_3', 'nothing'), under: w('S3_3', 'under'), beam: w('S3_3', 'beam'), walk: w('S3_3', 'walk'), s4: tl.start('S3_4'), north: w('S3_4', 'north'),
    east2: w('S3_4', 'east'), s5: tl.start('S3_5'), turn: w('S3_5', 'turn'), side: w('S3_5', 'side'), behind: w('S3_5', 'behind'), screen: w('S3_5', 'screen'), s6: tl.start('S3_6'),
    corner: w('S3_6', 'corner'), smove: w('S3_6', 'move'), platform: w('S3_6', 'platform'), cooking: w('S3_6', 'cooking'), s7: tl.start('S3_7'), gas: w('S3_7', 'gas'), fitter: w('S3_7', 'fitter'),
    s8: tl.start('S3_8'), swap: w('S3_8', 'swap'), sw: w('S3_8', 'southwest'), main: w('S3_8', 'main'), lighter: w('S3_8', 'lighter'), study: w('S3_8', 'study'),
    s9: tl.start('S3_9'), cupboards: w('S3_9', 'cupboards'), south9: w('S3_9', 'south'), west: w('S3_9', 'west') };
  const BED = Object.assign({}, C.bedroom, { s: 46, yaw: -0.5, pitch: 0.8, fx: 19.8, fy: 30.0, fz: 2.4 }), STU = Object.assign({}, C.study, { s: 54, yaw: -0.62, pitch: 0.76, fx: 7.4, fy: 19.4, fz: 2.8 });
  const KIT = Object.assign({}, C.kitchen, { s: 52, yaw: -0.6, pitch: 0.78, fx: 6.5, fy: 30.0, fz: 3 }), TOP = Object.assign({}, C.top, { s: 29, yaw: -0.1, pitch: 0.3, fx: 15, fy: 21, tx: 1260, ty: 565 });
  const keys = [HOLD(from + 1.0, Object.assign({}, C.house, { s: 18, yaw: -0.45, fx: 15 })), HOLD(B.s2 - 0.3, Object.assign({}, C.house, { s: 19, yaw: -0.52, fx: 15 })),
    HOLD(B.s2 + 0.9, BED), HOLD(B.s3 + 0.2, Object.assign({}, BED, { yaw: -0.42 })), HOLD(B.under - 0.2, Object.assign({}, BED, { yaw: -0.32, pitch: 0.72, s: 44, fz: 4 })), HOLD(B.s4 - 0.2, Object.assign({}, BED, { yaw: -0.4, pitch: 0.72, s: 44, fz: 4 })),
    HOLD(B.s4 + 0.9, STU), HOLD(B.s6 - 0.2, Object.assign({}, STU, { yaw: -0.5 })), HOLD(B.s6 + 0.9, KIT), HOLD(B.s7 + 0.3, Object.assign({}, KIT, { yaw: -0.5 })),
    HOLD(B.s7 + 1.6, Object.assign({}, KIT, { s: 44, yaw: -0.5, fz: 6, fy: 29 })), HOLD(B.s8 - 0.2, Object.assign({}, KIT, { s: 44, yaw: -0.42, fz: 6, fy: 29 })),
    HOLD(B.s8 + 1.0, TOP), HOLD(B.s9 - 0.2, Object.assign({}, TOP, { yaw: -0.2 })), HOLD(B.s9 + 0.9, Object.assign({}, BED, { s: 42, yaw: -0.6, fx: 20.5, fy: 28.5 })), HOLD(to + 0.4, Object.assign({}, BED, { s: 42, yaw: -0.48, fx: 20.5, fy: 28.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; after(K, 2); K.compass.set(0); const f = 1 - P(t, to - 0.6, to);
    // bed: turn (head north → east) on "Turning", slide clear of the beam on "beam"
    const tu = env.smooth(P(t, B.turning - 0.1, B.nothing + 0.3)), sl = env.smooth(P(t, B.beam - 0.2, B.beam + 0.8));
    K.bed.place(BED0[0] + (BED1[0] - BED0[0]) * sl, BED0[1] + (BED1[1] - BED0[1]) * sl, U.lerp(BED0[2], BED1[2], tu));
    const bedOn = t < B.s4 + 0.5; K.ring.set(bedOn ? P(t, B.s2, B.s2 + 1.0) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.4)) : 0);
    K.ring.glow(K.ring.IDX.S, U.win(t, B.south - 0.2, B.east + 0.1, 0.25)); K.ring.glow(K.ring.IDX.E, P(t, B.east - 0.2, B.east + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.3)));
    K.bed.arrow(P(t, B.head - 0.2, B.head + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.2)), t > B.east - 0.2 ? BRAND.orange : '#FFFFFF');
    K.beam.set(P(t, B.s2, B.s2 + 0.8) * (1 - P(t, B.s8 - 0.5, B.s8)), U.win(t, B.under - 0.2, B.beam + 0.9, 0.3));
    // desk: faces west with the window behind → turns to face north, the light now comes from the side
    const dt = env.smooth(P(t, B.turn - 0.1, B.turn + 1.0)); K.desk.place(DESK0[0], DESK0[1], U.lerp(DESK0[2], DESK1[2], dt)); K.desk.lamp(0.6 * P(t, B.s4, B.s4 + 0.5));
    const stOn = U.win(t, B.s4 - 0.6, B.s6 + 0.3, 0.5); K.light.study(stOn, dt > 0.5 ? '#BDF2EA' : '#FFD9C2'); K.desk.screen(0.7 * (1 - dt) * stOn, '#FFF1DC');
    K.desk.arrow(P(t, B.north - 0.2, B.north + 0.3) * (1 - P(t, B.s6 - 0.4, B.s6)), dt > 0.9 ? BRAND.orange : '#FFFFFF');
    // stove: slides along the platform; the cooking arrow follows
    const su = env.smooth(P(t, B.smove - 0.2, B.platform + 0.6)); k.stove.set(U.lerp(STOVE0, STOVE1, su)); k.stove.flame(t > B.s6 && t < B.s8 ? 1 : 0, t);
    k.arrow.atStove(P(t, B.cooking - 0.2, B.cooking + 0.3) * (1 - P(t, B.s8 - 0.5, B.s8)));
    k.gas.line(1, 0.7 * U.win(t, B.gas - 0.2, B.s8 - 0.3, 0.3), U.win(t, B.gas - 0.2, B.s8 - 0.3, 0.3) > 0.01 ? BRAND.orange : '#C9A65A');
    K.card.set(0, P(t, B.gas - 0.2, B.gas + 0.5) * (1 - P(t, B.s8 - 0.5, B.s8)), 'gasfitter', 9.5, 33.5, K.ZF + 10.5, 0.4, 0.95, t);
    // room roles swap (plan from above)
    const la = P(t, B.swap - 0.3, B.swap + 0.3) * (1 - P(t, B.s9 + 0.2, B.s9 + 0.8)); const sw = env.smooth(P(t, B.main - 0.6, B.main + 0.7)); const G = K.roomsApi.centre('guest'), S = K.roomsApi.centre('bedroom');
    K.roomsApi.label(0, 'main bedroom', la, U.lerp(G[0], S[0], sw), U.lerp(G[1] + 0.6, S[1] + 2.2, sw), 3.6 + 3.2 * Math.sin(Math.PI * sw), sw > 0.5 ? '#FFB37E' : '#FFFFFF');
    K.roomsApi.label(1, 'guest room', la, U.lerp(S[0], G[0], sw), U.lerp(S[1] + 2.2, G[1] + 0.6, sw), 3.0 + 2.2 * Math.sin(Math.PI * sw), sw > 0.5 ? '#8FE3DA' : '#FFFFFF');
    if (t < B.s8) K.roomsApi.floor('bedroom', 0.6 * U.win(t, B.walk - 0.3, B.s4, 0.3), TEAL, 0.35); else K.roomsApi.floor('bedroom', 0.9 * U.win(t, B.sw - 0.2, B.s9, 0.3), BRAND.orange, 0.4); K.roomsApi.floor('guest', 0.9 * U.win(t, B.lighter - 0.2, B.s9, 0.3), TEAL, 0.35);
    // heavy cupboard: north along the east side, then across to the west wall (turning round)
    const c1 = env.smooth(P(t, B.cupboards - 0.2, B.cupboards + 0.8)), c2 = env.smooth(P(t, B.cupboards + 0.7, B.south9 + 0.4));
    K.heavy.place(U.lerp(CUP0[0], CUP1[0], c2), U.lerp(CUP0[1], CUP1[1], c1), U.lerp(CUP0[2], CUP1[2], c2)); K.heavy.glow(0.7 * U.win(t, B.cupboards - 0.2, to, 0.3)); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 3, 'Layout tweaks', from + 0.4);
    const a1 = P(t, B.move - 0.3, B.move + 0.1) * (1 - P(t, B.s2 - 0.3, B.s2)); card(env, 'LAYOUT TWEAKS', [['Move things, not walls', BRAND.orange]], a1);
    const a2 = P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.4, B.s3)); card(env, 'THE BED · OFTEN SUGGESTED', ['Head towards', ['the south or the east', BRAND.orange]], a2, { size: 44 });
    chip(env, 'illustration only', [K.ring.c[0] + 4.4, K.ring.c[1] + 3.0, K.ZF + 0.2], P(t, B.south, B.south + 0.4) * (1 - P(t, B.s3 + 0.5, B.s3 + 0.9)), '#4A5F7A', -46, 20);
    const a3 = P(t, B.s3 - 0.3, B.s3 + 0.1) * (1 - P(t, B.s4 - 0.4, B.s4)); card(env, 'TURNING A BED COSTS NOTHING', [t < B.walk - 0.3 ? ['Not under a beam', RED] : ['Room to walk around', TEAL]], a3, { size: 44 });
    chip(env, 'beam', [21.5, K.beam.y, K.ZF + 7.6], P(t, B.under - 0.1, B.under + 0.3) * (1 - P(t, B.walk - 0.3, B.walk)), RED, -56, 22);
    const a4 = P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s6 - 0.4, B.s6)); card(env, t < B.s5 - 0.2 ? 'THE DESK · MANY FAMILIES PREFER' : 'TURN THE DESK', t < B.s5 - 0.2 ? ['Facing north or east', 'while studying or working'] : [['Light from the side', TEAL], ['not from behind onto the screen', RED]], a4, { size: 42 });
    chip(env, t < B.turn + 0.6 ? 'light from behind' : 'light from the side', [6.0, 19.0, K.ZF + 4.2], P(t, B.s4 + 0.4, B.s4 + 0.8) * (1 - P(t, B.s6 - 0.4, B.s6)), t < B.turn + 0.6 ? RED : TEAL, -60, 22);
    const a5 = P(t, B.s6 - 0.1, B.s6 + 0.3) * (1 - P(t, B.s7 - 0.3, B.s7)); card(env, 'THE STOVE · SOMETIMES', ['It can move along the platform', ['the cook faces a preferred way', BRAND.orange]], a5, { size: 42 });
    chip(env, 'stove', k.toPlan(k.stove.lx, k.stove.ly, k.CT + 1.1), P(t, B.s6 + 0.1, B.s6 + 0.5) * (1 - P(t, B.smove - 0.3, B.smove)), BRAND.orange, -60, 22);
    const a6 = P(t, B.s7 - 0.2, B.s7 + 0.2) * (1 - P(t, B.s8 - 0.4, B.s8)); card(env, 'ANY CHANGE TO THE GAS LINE', [['A trained gas fitter', TEAL], ['never by yourself', RED]], a6, { size: 44 });
    const a7 = P(t, B.s8 - 0.2, B.s8 + 0.2) * (1 - P(t, B.s9 - 0.4, B.s9)); card(env, 'ROOMS CAN SWAP ROLES', ['South-west: main bedroom', ['a lighter room: study or guests', TEAL]], a7, { size: 42 });
    const a8 = P(t, B.s9 - 0.2, B.s9 + 0.2) * f; card(env, 'OFTEN SUGGESTED', ['Heavy cupboards and storage', ['the south or west side', BRAND.orange]], a8, { size: 42 });
    chip(env, 'heavy storage', [K.heavy.x, K.heavy.y, K.ZF + 6.6], P(t, B.west - 0.2, B.west + 0.2) * f, BRAND.orange, -56, 22); }
  return { from, to, keys, update, draw, words: ['move', 'things', 'walls', 'bed', 'head', 'south', 'east', 'turning', 'nothing', 'beam', 'walk', 'desk', 'north', 'side', 'behind', 'screen', 'stove', 'platform', 'cooking', 'gas', 'fitter', 'yourself', 'swap', 'roles', 'southwest', 'bedroom', 'lighter', 'study', 'heavy', 'cupboards', 'west'] };
};
