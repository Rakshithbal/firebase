// Y65 chapter 2 — Distemper (S2_1–S2_5). The distemper tin gets an orange ring ("inside walls · flat, chalky finish · costs less to start");
// S2_2 the roof lifts, the tin rises to the store room and tips, a flat chalky film settles down the store-room wall (chips: store room ·
// ceiling · repaint soon); S2_3 a damp cloth wipes it and lifts a smudge (red), a time-lapse dulls the wall; S2_4 the tin hovers at the bathroom
// and then at the outer face, a red ✕ each time; S2_5 teal "low-touch spaces". [VERIFY: distemper lower cost, poor washability, not for outside or damp rooms, may need repainting sooner — painter]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), A = C.at;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { inside: w('S2_1', 'inside'), chalky: w('S2_1', 'chalky'), less: w('S2_1', 'less'), s2: tl.start('S2_2'), store: w('S2_2', 'store'), ceiling: w('S2_2', 'ceiling'), soon: w('S2_2', 'soon'),
    s3: tl.start('S2_3'), rub: w('S2_3', 'rub'), colour: w('S2_3', 'colour'), over: w('S2_3', 'over'), dull: w('S2_3', 'dull'), sooner: w('S2_3', 'sooner'),
    s4: tl.start('S2_4'), outside: w('S2_4', 'outside'), damp: w('S2_4', 'damp'), s5: tl.start('S2_5'), low: w('S2_5', 'lowtouch') };
  const dist = C.tins[0];
  const keys = [HOLD(from + 0.6, cam(K.tins, { s: 66, yaw: -0.22, fx: 20.5 })), HOLD(B.s2 - 0.3, cam(K.house, { s: 34, yaw: -0.3, fx: 9, fy: 24 })), HOLD(B.store - 0.2, cam(K.store, { s: 60 })),
    HOLD(B.rub - 0.3, cam(K.store, { s: 72, fz: 3.8 })), HOLD(B.over - 0.2, cam(K.store, { s: 60, yaw: -0.06 })),
    HOLD(B.s4 + 0.1, cam(K.house, { s: 36, yaw: -0.62, fx: 21, fy: 25, fz: 5.5 })), HOLD(B.s5 + 0.2, cam(K.store, { s: 56, yaw: 0.04 })), HOLD(to + 0.4, cam(K.store, { s: 58, yaw: -0.02 }))];
  const inWin = (t) => t >= from && t < to;
  const win = (t, a, b) => P(t, a - 0.2, a + 0.3) * (1 - P(t, b - 0.3, b + 0.1));
  // tin path: home → above the store room (pour) → home-ish → near the bathroom → near the outer face
  const HOME = [dist.home[0], dist.home[1], A.ZT + 0.004], STORE = [6.8, 29.4, A.ZF + A.H + 1.2], BATH = [19.7, 27.2, A.ZF + A.H + 1.0], EXT = [25.6, 22.6, A.ZF + 4.4];
  const lerp3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  function update(t) {
    if (!inWin(t)) return;
    const paint = P(t, B.store, B.soon + 0.3), dull = P(t, B.over, B.sooner);
    C.walls.set({ store: { kind: 'dist', paint, smudge: P(t, B.rub, B.colour + 0.3), red: P(t, B.colour - 0.1, B.colour + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.3)), dull, teal: P(t, B.low - 0.2, B.low + 0.4) },
      child: { kind: 'emul', paint: 1 }, bath: { kind: 'bath', paint: 1, tiles: 1 } });
    C.roof.set({ lift: P(t, B.s2 - 0.5, B.s2 + 0.5) });
    const up = P(t, B.s2 - 0.2, B.s2 + 0.8), back = P(t, B.s3 - 0.4, B.s3 + 0.2), toBath = P(t, B.s4 - 0.3, B.s4 + 0.6), toExt = P(t, B.outside + 0.2, B.outside + 1.1), home2 = P(t, B.s5 - 0.2, B.s5 + 0.6);
    let pos = lerp3(HOME, STORE, ease(up)); pos = lerp3(pos, HOME, ease(back)); pos = lerp3(pos, BATH, ease(toBath)); pos = lerp3(pos, EXT, ease(toExt)); pos = lerp3(pos, HOME, ease(home2));
    const tip = P(t, B.store - 0.3, B.store + 0.3) * (1 - P(t, B.soon, B.soon + 0.5));
    dist.set({ show: 1, x: pos[0], y: pos[1], z: pos[2], tip, pour: tip, pourLen: 2.4, ring: win(t, from + 0.6, B.s2) + win(t, B.low, to), cross: win(t, B.s4 + 0.3, B.outside) + win(t, B.damp - 0.3, B.s5), scale: 1, t });
    C.tins[1].set({ show: 1, t }); C.tins[2].set({ show: 1, t });
    C.cloth.set({ a: win(t, B.rub - 0.3, B.over), x: 4.9 + 3.4 * P(t, B.rub, B.colour + 0.3), y: A.HY1 - A.WT - 0.35, z: A.ZF + 4.3, smudge: P(t, B.colour - 0.2, B.colour + 0.3), t });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Distemper', from + 0.4);
    note(env, win(t, B.inside - 0.3, B.s2), 'DISTEMPER · INSIDE WALLS', [['a flat, chalky finish', INK], ['costs less to start with', BRAND.orange, P(t, B.less - 0.4, B.less)]], { w: 640 });
    const sc = C.walls.at('store');
    chip(env, 'store room', [sc[0], sc[1], A.ZF + A.H + 0.6], win(t, B.store, B.s3), '#2F5F92', 20, 26);
    chip(env, 'ceilings', [sc[0] - 0.5, sc[1], A.ZF + A.H - 1.2], win(t, B.ceiling, B.s3), '#2F5F92', 20, 24, 150);
    chip(env, 'repaint soon anyway', [sc[0], sc[1], A.ZF + 1.2], win(t, B.soon - 0.2, B.s3), '#2F5F92', 0, 24);
    chip(env, 'colour comes off on the cloth', [sc[0], sc[1], A.ZF + 4.9], win(t, B.colour, B.over), RED, 60, 24);
    note(env, win(t, B.over - 0.3, B.s4), 'OVER TIME', [['can look dull and patchy', INK], ['may need repainting sooner', '#FFB37E', P(t, B.sooner - 0.4, B.sooner)]], { w: 640 });
    chip(env, 'not for damp rooms', [19.7, 27.2, A.ZF + A.H + 4.6], win(t, B.s4 + 0.3, B.outside + 0.4), RED, 0, 24);
    chip(env, 'not for outside walls', [25.6, 22.6, A.ZF + 7.8], win(t, B.outside + 0.8, B.s5), RED, 0, 24);
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.3) * f, 'DISTEMPER ISN\'T WRONG', [['a choice for low-touch spaces', TEAL], ['knowing you may repaint sooner', INK, P(t, B.low + 0.3, B.low + 0.7)]], { w: 660 });
  }
  return { from, to, keys, update, draw, words: ['budget', 'inside', 'chalky', 'less', 'store', 'ceiling', 'repaint', 'rub', 'cloth', 'colour', 'dull', 'patchy', 'sooner', 'outside', 'damp', 'lowtouch'] };
};
const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
