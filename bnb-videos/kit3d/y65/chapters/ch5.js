// Y65 chapter 5 — Wall checks (S5_1–S5_3). The roof lifts; a damp patch spreads on the store-room wall, gets painted over, then 3D bubbles rise
// and go red ("paint covers the stain, not the water"); S5_2 the wall turns translucent, four water arrows trace back to their sources (pipe ·
// terrace · ledge · ground), teal seal rings close each source, the patch dries pale and a fresh coat rolls down cleanly; S5_3 the children's
// room wall goes back to raw new plaster and a NEW PLASTER board rises: "ask before the final coat" (no times). [VERIFY: paint does not stop
// damp; common damp sources; let the wall dry; new plaster drying before the final coat, no times — engineer / painter]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), A = C.at, D = C.damp;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { fix: w('S5_1', 'fix'), patch: w('S5_1', 'patch'), covers: w('S5_1', 'covers'), water: w('S5_1', 'water'), back: w('S5_1', 'back'), bubbles: w('S5_1', 'bubbles'), peel: w('S5_1', 'peeling'),
    s2: tl.start('S5_2'), source: w('S5_2', 'source'), pipe: w('S5_2', 'pipe'), terrace: w('S5_2', 'terrace'), ledge: w('S5_2', 'ledge'), ground: w('S5_2', 'ground'), fix2: w('S5_2', 'fix'), dry: w('S5_2', 'dry'), paint: w('S5_2', 'paint'),
    s3: tl.start('S5_3'), new: w('S5_3', 'new'), engineer: w('S5_3', 'engineer'), final: w('S5_3', 'final'), early: w('S5_3', 'early'), trap: w('S5_3', 'trap') };
  const keys = [HOLD(from + 0.6, cam(K.store, { s: 56, yaw: 0.04 })), HOLD(B.covers - 0.3, cam(K.store, { s: 70, fz: 3.6 })),
    HOLD(B.s2 + 0.1, cam(K.store, { s: 46, yaw: 0.06, pitch: 1.02, fy: 30.5, fz: 5.2, tx: 1100 })), HOLD(B.fix2 - 0.2, cam(K.store, { s: 52, yaw: 0.02, pitch: 1.08, fy: 30.5, fz: 4.8, tx: 1100 })),
    HOLD(B.s3 + 0.1, cam(K.child, { s: 42, yaw: -0.15, fy: 22, fz: 3.6, pitch: 1.18 })), HOLD(to + 0.4, cam(K.child, { s: 44, yaw: -0.08, fy: 22, fz: 3.6, pitch: 1.18 }))];
  const inWin = (t) => t >= from && t < to;
  const win = (t, a, b) => P(t, a - 0.2, a + 0.3) * (1 - P(t, b - 0.3, b + 0.1));
  function update(t) {
    if (!inWin(t)) return;
    const sealed = P(t, B.fix2 - 0.2, B.fix2 + 0.5);
    C.walls.set({ store: { kind: 'dist', paint: 1, damp: P(t, B.patch - 0.6, B.patch + 0.4), over: P(t, B.covers - 0.3, B.covers + 0.4) * (1 - P(t, B.back, B.bubbles)), dry: P(t, B.dry - 0.3, B.dry + 0.6),
        fresh: P(t, B.paint - 0.2, B.paint + 0.8), see: P(t, B.s2 - 0.3, B.s2 + 0.5) * (1 - P(t, B.dry - 0.2, B.dry + 0.4)), teal: P(t, B.paint + 0.4, B.paint + 0.8) * (1 - P(t, B.s3 - 0.3, B.s3)) },
      child: { kind: t > B.s3 - 0.3 ? 'raw' : 'emul', paint: t > B.s3 - 0.3 ? 0 : 1, hi: win(t, B.new + 0.2, to) * 0.8 }, bath: { kind: 'bath', paint: 1, tiles: 1 } });
    C.roof.set({ lift: P(t, from, from + 0.8) });
    C.bubbles.set({ a: P(t, B.back - 0.2, B.bubbles + 0.3) * (1 - P(t, B.s2 - 0.3, B.s2 + 0.2)), red: P(t, B.bubbles - 0.2, B.peel) });
    const ar = (t0) => P(t, t0 - 0.3, t0 + 0.5) * (1 - sealed * 0.0) * (1 - P(t, B.dry - 0.2, B.dry + 0.3));
    D.set({ arrows: { pipe: ar(B.pipe), terrace: ar(B.terrace), ledge: ar(B.ledge), ground: ar(B.ground) }, sealed, seal: Object.fromEntries(['pipe', 'terrace', 'ledge', 'ground'].map((k, i) => [k, P(t, B.fix2 - 0.2 + i * 0.12, B.fix2 + 0.3 + i * 0.12) * (1 - P(t, B.s3 - 0.4, B.s3))])) });
    C.plasterCard.set(P(t, B.final - 0.6, B.final + 0.2));
    C.tins.forEach((tn) => tn.set({ show: 1, t }));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Wall checks', from + 0.4);
    note(env, win(t, B.fix - 0.4, B.s2), 'PAINT CAN\'T FIX A DAMP WALL', [['it covers the stain', INK], ['not the water behind it', RED, P(t, B.water - 0.4, B.water)]], { w: 660 });
    const Pt = D.patch;
    chip(env, 'damp patch', [Pt[0], Pt[1] - 0.3, Pt[2]], win(t, B.patch, B.covers), '#4A5F7A', 110, 24);
    chip(env, 'bubbles · peeling', [Pt[0], Pt[1] - 0.3, Pt[2]], win(t, B.bubbles - 0.2, B.s2), RED, 120, 26);
    const S = D.src;
    chip(env, 'leaking pipe', S.pipe, win(t, B.pipe, B.dry), '#3E8EDB', 40, 24);
    chip(env, 'terrace', S.terrace, win(t, B.terrace, B.dry), '#3E8EDB', 40, 24);
    chip(env, 'ledge', S.ledge, win(t, B.ledge, B.dry), '#3E8EDB', 40, 24, -40);
    chip(env, 'rising from the ground', S.ground, win(t, B.ground, B.dry), '#3E8EDB', -40, 24);
    note(env, win(t, B.source - 0.3, B.s3), 'FIND THE SOURCE FIRST', [['pipe · terrace · ledge · ground', INK], ['fix it · let it dry · then paint', TEAL, P(t, B.fix2 - 0.3, B.fix2)]], { w: 620 });
    note(env, P(t, B.new - 0.2, B.new + 0.2) * f, 'A NEW HOUSE?', [['ask how long the plaster should dry', INK], ['too early can trap moisture', BRAND.orange, P(t, B.early - 0.3, B.early)]], { w: 700, y: 280 });
  }
  return { from, to, keys, update, draw, words: ['fix', 'damp', 'covers', 'stain', 'water', 'bubbles', 'peeling', 'source', 'pipe', 'terrace', 'ledge', 'ground', 'dry', 'engineer', 'painter', 'final', 'early', 'moisture'] };
};
