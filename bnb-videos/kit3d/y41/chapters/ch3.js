// Y41 chapter 3 — Road position (S3_1–S3_8). A road strip snaps to the front of the row (one side, plot 1 glows); a second strip joins at the left
// to make plot 0 a corner plot; a stem road runs straight at plot 1's front (T-junction). Tradition: direction matters, a road straight at the plot is
// commonly avoided, corner plots depend on the two sides; a 3D sign "Let your consultant see the actual site". Practically: night, a car on the stem
// road, two headlight cones sweep across plot 1's gate (red); the corner plot gets teal light / air arrows and dust puffs; a SAMPLE layout board where the
// dashed road turns solid with a teal tick beside a faint path that stays dashed.
import { card, chip, wordOf, SOFT, TEAL, RED } from './_y41.js';
export default (env) => {
  const { U, tl, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const C = K.cams;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { road: w('S3_1', 'road'), s2: tl.start('S3_2'), one: w('S3_2', 'one'), two: w('S3_2', 'two'), corner: w('S3_2', 'corner'), straight: w('S3_2', 'straight'), tj: w('S3_2', 'tjunction'),
    s3: tl.start('S3_3'), direction: w('S3_3', 'direction'), carefully: w('S3_3', 'carefully'), s4: tl.start('S3_4'), avoided: w('S3_4', 'avoided'), corners: w('S3_4', 'corner'), sides: w('S3_4', 'sides'),
    s5: tl.start('S3_5'), consultant: w('S3_5', 'consultant'), site: w('S3_5', 'site'), s6: tl.start('S3_6'), daily: w('S3_6', 'daily'), headlights: w('S3_6', 'headlights'), night: w('S3_6', 'night'), gate: w('S3_6', 'gate'),
    s7: tl.start('S3_7'), light: w('S3_7', 'light'), air: w('S3_7', 'air'), noise: w('S3_7', 'noise'), dust: w('S3_7', 'dust'), rules: w('S3_7', 'rules'), both: w('S3_7', 'both'),
    s8: tl.start('S3_8'), public: w('S3_8', 'public'), paper: w('S3_8', 'paper'), path: w('S3_8', 'path') };
  const VF = Object.assign({}, C.row, { s: 17, fx: 22, fy: 14, yaw: -0.3, pitch: 0.88 }), VC = Object.assign({}, C.plot1, { s: 41.6, fx: 7, fy: 16, yaw: -0.5, pitch: 0.85 });
  const VT = Object.assign({}, C.plot1, { s: 40, fx: 18, fy: 9, yaw: -0.25, pitch: 0.82 }), VCO = Object.assign({}, C.compass, { s: 19, fx: 2, fy: 18, yaw: -0.3 });
  const VSG = Object.assign({}, C.front, { s: 35.2, fx: 31, fy: 4, fz: 4.5, yaw: -0.2 }), VN = Object.assign({}, C.plot1, { s: 51.2, fx: 18, fy: 8, fz: 1, yaw: -0.55, pitch: 0.72 });
  const VCP = Object.assign({}, C.plot1, { s: 48, fx: 5, fy: 18, yaw: -0.62, pitch: 0.8 }), VL = Object.assign({}, C.front, { s: 46, fx: 33.5, fy: 3.5, fz: 6.5, yaw: -0.18, pitch: 0.82 });
  const keys = [HOLD(from + 1.0, VF), HOLD(B.two - 0.3, Object.assign({}, VF, { yaw: -0.36 })), HOLD(B.corner + 0.6, VC), HOLD(B.straight - 0.2, Object.assign({}, VC, { yaw: -0.42 })), HOLD(B.tj + 0.4, VT),
    HOLD(B.s3 + 0.4, Object.assign({}, VT, { yaw: -0.32 })), HOLD(B.direction + 0.6, VCO), HOLD(B.s4 - 0.2, Object.assign({}, VCO, { yaw: -0.38 })), HOLD(B.s4 + 1.0, VT), HOLD(B.corners - 0.2, Object.assign({}, VT, { yaw: -0.3 })),
    HOLD(B.corners + 1.0, VC), HOLD(B.s5 - 0.1, Object.assign({}, VC, { yaw: -0.55 })), HOLD(B.s5 + 1.2, VSG), HOLD(B.s6 - 0.1, Object.assign({}, VSG, { yaw: -0.26 })), HOLD(B.s6 + 1.2, VN),
    HOLD(B.s7 - 0.2, Object.assign({}, VN, { yaw: -0.48 })), HOLD(B.s7 + 1.2, VCP), HOLD(B.s8 - 0.1, Object.assign({}, VCP, { yaw: -0.52 })), HOLD(B.s8 + 1.2, VL), HOLD(to + 0.4, Object.assign({}, VL, { yaw: -0.28 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    K.roads.front.set(P(t, B.one - 0.4, B.one + 0.4) * f, -0.06, [0, -7]);
    K.roads.side.set(P(t, B.two - 0.3, B.two + 0.5) * f, -0.06, [-7, 0]);
    K.roads.stem.set(P(t, B.straight - 0.3, B.straight + 0.5) * f, -0.06, [0, -7]);
    const pl = K.plots;
    pl[1].glow(0.6 * P(t, B.one - 0.1, B.one + 0.3) * (1 - P(t, B.two - 0.3, B.two)));
    const c0 = 0.6 * P(t, B.corner - 0.2, B.corner + 0.3) * (1 - P(t, B.straight - 0.3, B.straight)) + 0.5 * U.win(t, B.corners, B.s5, 0.3); if (c0 > 0.01) pl[0].glow(c0, '#F79A5E');
    const tA = 0.6 * P(t, B.tj - 0.3, B.tj + 0.2) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.3)) + 0.5 * U.win(t, B.avoided - 0.4, B.corners - 0.2, 0.3); if (tA > 0.01) pl[1].glow(tA, '#F79A5E');
    K.compass.north(0.6 * Math.sin(Math.PI * P(t, B.direction - 0.3, B.direction + 1.6)));
    K.sign.set(P(t, B.consultant - 0.4, B.consultant + 0.4) * (1 - P(t, B.s6 - 0.1, B.s6 + 0.5)), 'consultant', 31, 3.2, 0.03, 1.5);
    // night + headlights across plot 1's gate
    const nt = P(t, B.headlights - 0.6, B.headlights + 0.2) * (1 - P(t, B.s7 - 0.4, B.s7 + 0.2)); env.night(0.85 * nt); K.gate.set(P(t, B.s6 - 0.2, B.s6 + 0.6) * f);
    K.headlights.set(nt, U.lerp(-6, -1.5, env.smooth(P(t, B.headlights - 0.4, B.headlights + 1.2))), Math.sin(2 * Math.PI * (t - B.headlights) / 2.6), nt * P(t, B.headlights - 0.2, B.headlights + 0.3));
    const rg = 0.55 * P(t, B.headlights + 0.2, B.headlights + 0.6) * (1 - P(t, B.s7 - 0.4, B.s7)); if (rg > 0.01) pl[1].glow(rg, RED);
    // corner plot: light + air (teal), noise + dust
    K.arrows.hide(); const la = P(t, B.light - 0.2, B.light + 0.4) * (1 - P(t, B.s8 - 0.3, B.s8 + 0.2)), aa = P(t, B.air - 0.2, B.air + 0.4) * (1 - P(t, B.s8 - 0.3, B.s8 + 0.2));
    if (la > 0.01) { K.arrows.put(0, [-1, 20, 6], [3.5, 18, 2.2], TEAL, la, 0.18); K.arrows.put(1, [6, 8.6, 6], [6, 13.5, 2.2], TEAL, la, 0.18); }
    if (aa > 0.01) { K.arrows.put(2, [-1.2, 15.5, 2.6], [4.2, 15.5, 1.6], '#7FD6CF', aa, 0.14); K.arrows.put(3, [-1.2, 19.5, 2.6], [4.2, 19.5, 1.6], '#7FD6CF', aa, 0.14); K.arrows.put(4, [3, 8.8, 2.6], [3, 14.2, 1.6], '#7FD6CF', aa, 0.14); }
    K.puffs.set(P(t, B.dust - 0.3, B.dust + 0.4) * (1 - P(t, B.s8 - 0.3, B.s8 + 0.3)), t);
    const c7 = 0.45 * U.win(t, B.s7, B.s8, 0.4); if (c7 > 0.01) pl[0].glow(c7, TEAL);
    K.layout.set(P(t, B.s8 - 0.1, B.s8 + 0.7) * f, P(t, B.public - 0.1, B.public + 0.1), 33.5, 3.0, 0.02, 1.8); }
  function draw(t) { if (!inWin(t)) return;
    env.chapterCard(t, 3, 'Road position', from + 0.4);
    chip(env, 'one side', [8.5, 8.6, 0.4], P(t, B.one + 0.2, B.one + 0.6) * (1 - P(t, B.two, B.two + 0.35)), BRAND.orange, -70, 24);
    chip(env, 'corner plot · two sides', [6, 16, 1.0], P(t, B.corner + 0.1, B.corner + 0.5) * (1 - P(t, B.straight, B.straight + 0.35)), '#C8662E', -80, 24);
    chip(env, 'straight at the plot', [18, 2.0, 0.4], P(t, B.tj, B.tj + 0.4) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.2)), '#C8662E', -80, 24);
    const a1 = P(t, B.s3, B.s3 + 0.35) * (1 - P(t, B.s5 - 0.4, B.s5));
    card(env, 'IN TRADITION', ['The road\u2019s direction matters'].concat(t > B.avoided - 0.4 ? [['straight at the plot: commonly avoided', '#F7A06A']] : []).concat(t > B.corners - 0.3 ? ['corner plots: depends on the two sides'] : []), a1, { size: 42 });
    const a2 = P(t, B.s6, B.s6 + 0.35) * (1 - P(t, B.s7 - 0.4, B.s7));
    card(env, 'PRACTICALLY · T-JUNCTION', ['Headlights at night,', ['traffic heading at the gate', RED]], a2, { size: 44 });
    chip(env, 'headlights at the gate', K.gate.pos, P(t, B.gate - 0.2, B.gate + 0.2) * (1 - P(t, B.s7 - 0.4, B.s7)), RED, -90, 24);
    const a3 = P(t, B.s7, B.s7 + 0.35) * (1 - P(t, B.s8 - 0.4, B.s8));
    card(env, 'PRACTICALLY · CORNER PLOT', [['More light and air', TEAL]].concat(t > B.noise - 0.3 ? ['more noise and dust'] : []).concat(t > B.rules - 0.4 ? [['open-space rules: maybe on both roads', '#9CC4F0']] : []), a3, { size: 42 });
    chip(env, 'light · air', [3.2, 17.5, 3.4], P(t, B.light + 0.2, B.light + 0.6) * (1 - P(t, B.noise - 0.3, B.noise)), TEAL, -70, 24);
    chip(env, 'noise · dust', [-1, 24, 2.4], P(t, B.dust, B.dust + 0.35) * (1 - P(t, B.rules - 0.3, B.rules)), '#6F7F92', -70, 24);
    chip(env, 'confirm with your local authority', [5, 13.5, 1.2], P(t, B.rules, B.rules + 0.35) * (1 - P(t, B.s8 - 0.4, B.s8)), '#1B4373', -80, 22);
    const a4 = P(t, B.s8, B.s8 + 0.35) * (1 - P(t, to - 0.6, to - 0.2));
    card(env, 'ON PAPER', [['A real, public road', TEAL], 'not just a path people use'], a4, { size: 44 }); }
  return { from, to, keys, update, draw, words: ['road', 'one', 'two', 'corner', 'straight', 'tjunction', 'direction', 'avoided', 'consultant', 'site', 'headlights', 'night', 'gate', 'light', 'air', 'noise', 'dust', 'public', 'paper', 'path'] };
};
