// Y68 chapter 1 — Tiles, walls and paint (S1_1–S1_6). A coin hops across a row of living-room tiles: solid taps give small teal rings, the hollow
// tile sends out big red ripples, gets a red pin and an orange sticker. Low skim along the floor: a chipped edge and an empty joint flash red. Front
// face: a hairline crack glows red at the living-window corner ("ask your engineer"). Bedroom back wall (below the bath): a damp patch spreads.
// Paint drips on the living wall and a splash on the window glass flash red. "Photograph every snag" → the board by the gate, five rows with camera icons.
// [VERIFY: a hollow sound can mean a gap under the tile; which cracks need attention; where damp usually shows — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
import { pins, scene } from './_snag.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { s1: tl.start('S1_1'), tap: w('S1_1', 'tap'), corners: w('S1_1', 'corners'), middle: w('S1_1', 'middle'),
    s2: tl.start('S1_2'), solid: w('S1_2', 'solid'), hollow: w('S1_2', 'hollow'), gap: w('S1_2', 'gap'), crack: w('S1_2', 'crack'), mark: w('S1_2', 'mark'), sticker: w('S1_2', 'sticker'),
    s3: tl.start('S1_3'), crouch: w('S1_3', 'crouch'), uneven: w('S1_3', 'uneven'), chipped: w('S1_3', 'chipped'), joints: w('S1_3', 'joints'),
    s4: tl.start('S1_4'), cracks: w('S1_4', 'cracks'), windows: w('S1_4', 'windows'), beams: w('S1_4', 'beams'), engineer: w('S1_4', 'engineer'),
    s5: tl.start('S1_5'), damp: w('S1_5', 'damp'), bathrooms: w('S1_5', 'bathrooms'), ceiling: w('S1_5', 'ceiling'),
    s6: tl.start('S1_6'), paint: w('S1_6', 'paint'), drips: w('S1_6', 'drips'), splashed: w('S1_6', 'splashed'), glass: w('S1_6', 'glass'), photo: w('S1_6', 'photograph'), room: w('S1_6', 'room') };
  // the coin taps along tile row j = 4: solid tiles i = 0..2 (teal), then the hollow tile i = 3 (red), then i = 4, 5 (teal)
  const TAPS = [B.tap + 0.3, B.corners, B.middle, B.solid, B.hollow, B.gap + 0.4, B.crack + 0.3].map((t0, k) => ({ t0, i: [0, 1, 2, 2, 3, 4, 5][k] }));
  const TONE = (i) => (i === 3 ? 'red' : 'teal');
  const keys = [HOLD(from + 0.6, cam(K.living, { s: 28, yaw: -0.4 })), HOLD(B.corners - 0.2, cam(K.floor, { s: 46, yaw: -0.3, fx: S.fl.hollow[0] - 1.5 })),
    HOLD(B.hollow - 0.3, cam(K.floor, { s: 56, yaw: -0.15 })),
    HOLD(B.crouch - 0.2, cam(K.floor, { s: 50, pitch: 0.36, yaw: -0.5, fx: S.fl.chip[0] - 1.8, fy: S.fl.chip[1] - 1.5 })), HOLD(B.joints - 0.2, cam(K.floor, { s: 50, pitch: 0.36, yaw: -0.2, fx: S.fl.joint[0] - 1, fy: S.fl.joint[1] - 1 })),
    HOLD(B.s4 + 0.3, cam(K.facade, { s: 34, yaw: -0.35, fx: 9, fz: 6 })), HOLD(B.beams - 0.2, cam(K.facade, { s: 42, yaw: -0.1, fx: 8.6, fz: 7.2 })),
    HOLD(B.s5 - 0.3, cam(K.bedwall, { s: 40, yaw: -0.3 })), HOLD(B.ceiling - 0.3, cam(K.bedwall, { s: 44, yaw: -0.1 })),
    HOLD(B.s6 - 0.3, cam(K.living, { s: 34, pitch: 0.5, yaw: -0.2, fx: 7, fy: 20.5, fz: 3 })), HOLD(B.splashed - 0.3, cam(K.facade, { s: 54, yaw: -0.3, fx: 5.6, fz: 5 })),
    HOLD(B.photo - 0.2, cam(K.board, { s: 40, yaw: -0.3, tx: 1250 })), HOLD(to + 0.5, cam(K.board, { s: 42, yaw: -0.1, tx: 1250 }))];
  const inWin = (t) => t >= from && t < to;
  const ROW = [B.sticker, B.chipped, B.cracks + 0.4, B.damp + 0.4, B.splashed + 0.4];
  function update(t) {
    if (!inWin(t)) return;
    // coin: hop from tap to tap along the row
    let coin = null; const tc = S.fl.tile; const c0 = P(t, B.tap - 0.2, B.tap + 0.3) * (1 - P(t, B.sticker + 0.4, B.sticker + 0.8));
    if (c0 > 0.01) { let k = 0; while (k < TAPS.length - 1 && t >= TAPS[k + 1].t0 - 0.45) k++; const A = tc(TAPS[k].i, 4), Bn = k < TAPS.length - 1 ? tc(TAPS[k + 1].i, 4) : A;
      const u = k < TAPS.length - 1 ? P(t, TAPS[k + 1].t0 - 0.45, TAPS[k + 1].t0) : 0; coin = [A[0] + (Bn[0] - A[0]) * u - 0.4, A[1] + (Bn[1] - A[1]) * u - 0.4, u]; }
    const rs = TAPS.map(({ t0, i }) => { const p = tc(i, 4); return [p[0], p[1], P(t, t0, t0 + (i === 3 ? 1.0 : 0.6)), TONE(i)]; }).filter((r) => r[2] > 0 && r[2] < 1).slice(-5);
    const hk = P(t, B.hollow + 0.1, B.hollow + 0.5); if (t > B.hollow && t < B.mark + 1.5) rs.push([S.fl.hollow[0], S.fl.hollow[1], (t - B.hollow) % 0.9 / 0.9, 'red']);
    S.fl.set(c0 > 0.01 ? coin : null, rs, P(t, B.sticker - 0.2, B.sticker + 0.3), U.bump(t, B.chipped + 0.3, 0.7) * 0.6 + 0.4 * P(t, B.chipped, B.chipped + 0.3), U.bump(t, B.joints + 0.3, 0.7) * 0.6 + 0.4 * P(t, B.joints, B.joints + 0.3));
    const cr = P(t, B.cracks - 0.2, B.cracks + 0.8), dm = P(t, B.damp - 0.2, B.ceiling + 0.5), dr = P(t, B.drips - 0.2, B.drips + 0.8), sp = P(t, B.splashed - 0.1, B.splashed + 0.4);
    S.wall.set(cr, 0.35 + 0.65 * U.bump(t, B.cracks + 0.6, 0.9), dm, 0.4 + 0.6 * U.bump(t, B.damp + 0.6, 0.9), dr, 0.3 + 0.7 * U.bump(t, B.drips + 0.5, 0.8), sp, 0.3 + 0.7 * U.bump(t, B.glass, 0.8));
    const n = ROW.reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.3), 0);
    pins(env, n); scene(env, n);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Tiles, walls and paint', from + 0.4);
    note(env, P(t, B.tap - 0.3, B.tap + 0.1) * (1 - P(t, B.s2 - 0.3, B.s2)), 'TAP EACH TILE', [['with a coin or a key', INK], ['corners and the middle', TEAL, P(t, B.corners - 0.4, B.corners)]], { w: 560 });
    note(env, P(t, B.s2 - 0.2, B.s2 + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), 'LISTEN', [['solid: well fixed', TEAL], ['hollow: may mean a gap underneath', '#FFD2CA', P(t, B.hollow - 0.4, B.hollow)]], { w: 660, sub: P(t, B.mark - 0.3, B.mark) > 0 ? 'mark each hollow one with a sticker' : '' });
    chip(env, 'hollow', S.fl.hollow, P(t, B.hollow + 0.2, B.hollow + 0.5) * (1 - P(t, B.s3 - 0.3, B.s3)), RED, 60, 24);
    note(env, P(t, B.crouch - 0.3, B.crouch + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), 'LOOK ALONG THE FLOOR', [['uneven tiles · chipped edges', INK], ['joints not filled', '#FFD2CA', P(t, B.joints - 0.4, B.joints)]], { w: 600 });
    chip(env, 'chipped edge', S.fl.chip, P(t, B.chipped, B.chipped + 0.3) * (1 - P(t, B.joints - 0.3, B.joints)), RED, 50, 22);
    chip(env, 'empty joint', S.fl.joint, P(t, B.joints, B.joints + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), RED, 50, 22);
    note(env, P(t, B.s4 - 0.2, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), 'WALLS: LOOK FOR CRACKS', [['corners of doors and windows', INK], ['where walls meet beams', INK, P(t, B.beams - 0.4, B.beams)]], { w: 600 });
    chip(env, '[ask your engineer]', S.wall.crack, P(t, B.engineer - 0.3, B.engineer + 0.1) * (1 - P(t, B.s5 - 0.3, B.s5)), BRAND.orange, 70, 24);
    note(env, P(t, B.s5 - 0.2, B.s5 + 0.2) * (1 - P(t, B.s6 - 0.3, B.s6)), 'DAMP PATCHES', [['below bathrooms · under windows', INK], ['on the top-floor ceiling', INK, P(t, B.ceiling - 0.4, B.ceiling)]], { w: 600 });
    chip(env, 'below the bath', S.wall.damp, P(t, B.bathrooms - 0.1, B.bathrooms + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), RED, 70, 22);
    note(env, P(t, B.s6 - 0.2, B.s6 + 0.2) * (1 - P(t, B.photo - 0.3, B.photo)), 'PAINT, IN DAYLIGHT', [['patches · drips · uneven colour', INK], ['paint on tiles, glass, fittings', '#FFD2CA', P(t, B.splashed - 0.4, B.splashed)]], { w: 620 });
    chip(env, 'drips', S.wall.drips, P(t, B.drips, B.drips + 0.3) * (1 - P(t, B.splashed - 0.5, B.splashed - 0.2)), RED, 60, 22);
    chip(env, 'paint on glass', S.wall.splash, P(t, B.glass - 0.1, B.glass + 0.3) * (1 - P(t, B.photo - 0.3, B.photo)), RED, 60, 22);
    note(env, P(t, B.photo - 0.2, B.photo + 0.2) * f, 'EVERY SNAG', [['photograph it', TEAL], ['write it down with the room name', INK, P(t, B.room - 0.5, B.room - 0.1)]], { w: 620 });
  }
  return { from, to, keys, update, draw, words: ['floors', 'tap', 'corners', 'middle', 'solid', 'hollow', 'sticker', 'chipped', 'joints', 'cracks', 'engineer', 'damp', 'daylight', 'drips', 'splashed', 'photograph'] };
};
