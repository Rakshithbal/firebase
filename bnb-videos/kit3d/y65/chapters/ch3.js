// Y65 chapter 3 — Emulsion (S3_1–S3_5). The emulsion tin rises to the children's room and pours a smooth film down its wall ("water-based ·
// a tougher film", teal "handles wiping better"); S3_2 smudge marks appear near the switch plate and a cloth wipes them clean (teal); S3_3 a
// finish dial turns from MATT to SOFT SHEEN, then a sample board with two patches: bumps hide on the matt one and catch the light on the sheen
// one; S3_4 the bathroom wall gets its own paint + teal "made for damp rooms"; S3_5 the wipe test on two patches (distemper smudges red,
// emulsion holds teal). [VERIFY: emulsion water-based, tougher and more washable; matt vs sheen; damp-room interior paints; wipe test after full drying — painter]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), A = C.at;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { water: w('S3_1', 'waterbased'), tough: w('S3_1', 'tougher'), more: w('S3_1', 'more'), better: w('S3_1', 'better'), s2: tl.start('S3_2'), kids: w('S3_2', "children's"), dining: w('S3_2', 'dining'), switches: w('S3_2', 'switches'),
    s3: tl.start('S3_3'), matt: w('S3_3', 'matt'), sheen: w('S3_3', 'sheen'), hides: w('S3_3', 'hides'), wipe: w('S3_3', 'wipe'), bumps: w('S3_3', 'bumps'),
    s4: tl.start('S3_4'), damp: w('S3_4', 'damp'), ask: w('S3_4', 'ask'), s5: tl.start('S3_5'), dry: w('S3_5', 'dry'), wipe2: w('S3_5', 'wipe'), happens: w('S3_5', 'happens') };
  const em = C.tins[1];
  const keys = [HOLD(from + 0.6, cam(K.house, { s: 34, yaw: -0.2, fx: 13, fy: 24 })), HOLD(B.tough - 0.3, cam(K.child, { s: 58 })), HOLD(B.s2 + 0.1, cam(K.child, { s: 74, fx: 14, fz: 3.6 })),
    HOLD(B.s3 + 0.1, cam(K.dial, {})), HOLD(B.hides - 0.2, cam(K.test, { s: 72, yaw: -0.22 })), HOLD(B.s4 + 0.1, cam(K.bath, {})),
    HOLD(B.s5 + 0.1, cam(K.test, { s: 70, yaw: -0.06 })), HOLD(to + 0.4, cam(K.test, { s: 72, yaw: 0.02 }))];
  const inWin = (t) => t >= from && t < to;
  const win = (t, a, b) => P(t, a - 0.2, a + 0.3) * (1 - P(t, b - 0.3, b + 0.1));
  const HOME = [em.home[0], em.home[1], A.ZT + 0.004], KID = [13, 29.4, A.ZF + A.H + 1.2];
  const lerp3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  function update(t) {
    if (!inWin(t)) return;
    const paint = P(t, B.water, B.more), marks = P(t, B.kids, B.kids + 0.6) * (1 - P(t, B.s3 - 0.3, B.s3)), clean = P(t, B.switches - 0.3, B.switches + 0.6);
    C.walls.set({ store: { kind: 'dist', paint: 1 }, child: { kind: 'emul', paint, marks, clean, teal: win(t, B.better, B.s2) },
      bath: { kind: 'bath', paint: P(t, B.s4 + 0.2, B.damp + 0.3), tiles: 1, teal: win(t, B.damp + 0.2, B.s5) } });
    C.roof.set({ lift: P(t, from, from + 0.8) * (1 - P(t, B.s3 - 0.5, B.s3)) + win(t, B.s4 - 0.2, B.s5) });
    const up = P(t, from + 0.4, from + 1.4), back = P(t, B.more + 0.2, B.s2);
    let pos = lerp3(HOME, KID, ease(up)); pos = lerp3(pos, HOME, ease(back)); const tip = P(t, B.water - 0.3, B.water + 0.2) * (1 - P(t, B.more, B.more + 0.5));
    em.set({ show: 1, x: pos[0], y: pos[1], z: pos[2], tip, pour: tip, pourLen: 2.4, ring: win(t, from + 0.4, B.s2), t }); C.tins[0].set({ show: 1, t }); C.tins[2].set({ show: 1, t });
    C.cloth.set({ a: win(t, B.switches - 0.4, B.s3), x: 14.7 - 0.8 * Math.sin(t * 5), y: A.HY1 - A.WT - 0.35, z: A.ZF + 3.6 + 0.4 * Math.cos(t * 4), smudge: 0.5, t });
    C.dial.set({ show: win(t, B.s3, B.s4), turn: P(t, B.sheen - 0.4, B.sheen + 0.4) * (1 - P(t, B.hides - 0.2, B.hides + 0.3)) + P(t, B.wipe - 0.2, B.wipe + 0.3) });
    const test = t > B.s5 - 0.3;
    C.sb.set({ show: win(t, B.s3 + 0.2, B.s4) + P(t, B.s5 - 0.3, B.s5 + 0.3), kind: test ? 'test' : 'fin', bumps: P(t, B.hides - 0.2, B.hides + 0.4), smudge: P(t, B.wipe2 + 0.2, B.wipe2 + 0.8), hold: P(t, B.happens - 0.2, B.happens + 0.3) });
    const sw = P(t, B.wipe2 - 0.2, B.wipe2 + 1.4); const sp = C.sb.patchAt(0);
    if (t > B.s5 - 0.3) C.cloth.set({ a: P(t, B.wipe2 - 0.4, B.wipe2) * (1 - P(t, B.happens + 0.6, B.happens + 1.1)), x: sp[0] - 0.6 + 4.6 * sw, y: sp[1] - 0.2, z: sp[2] + 0.2 * Math.sin(t * 6), smudge: P(t, B.wipe2 + 0.2, B.wipe2 + 0.6), t });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Emulsion', from + 0.4);
    note(env, win(t, B.water - 0.2, B.s2), 'EMULSION', [['water-based · a tougher film', INK], ['handles wiping + cleaning better', TEAL, P(t, B.better - 0.4, B.better)]], { w: 660 });
    const kc = C.walls.at('child');
    chip(env, "children's rooms · dining · passages", [kc[0], kc[1], A.ZF + A.H + 0.6], win(t, B.kids, B.s3), '#2F5F92', 20, 24);
    chip(env, 'wipes clean', [14.7, kc[1], A.ZF + 4.6], win(t, B.switches + 0.3, B.s3), TEAL, 50, 26);
    note(env, win(t, B.hides - 0.3, B.s4), 'MATT OR SHEEN', [['matt hides small flaws', INK], ['sheen wipes easier, shows bumps', '#FFB37E', P(t, B.wipe - 0.3, B.wipe)]], { w: 660 });
    chip(env, 'bumps show more', C.sb.patchAt(1), win(t, B.bumps, B.s4), BRAND.orange, 170, 24);
    const bc = C.walls.at('bath');
    chip(env, 'made for damp rooms', [bc[0], bc[1], A.ZF + A.H - 1.5], win(t, B.damp + 0.2, B.s5), TEAL, 20, 26);
    note(env, win(t, B.s5, to + 1), 'A SIMPLE TEST', [['once the patch is fully dry', INK], ['wipe it with a damp cloth', TEAL, P(t, B.wipe2 - 0.4, B.wipe2)]], { w: 620 });
    chip(env, 'colour comes off', C.sb.patchAt(0), P(t, B.wipe2 + 0.6, B.wipe2 + 1.0) * f, RED, 170, 24);
    chip(env, 'holds', C.sb.patchAt(1), P(t, B.happens - 0.1, B.happens + 0.3) * f, TEAL, 170, 26);
  }
  return { from, to, keys, update, draw, words: ['emulsion', 'waterbased', 'tougher', 'better', "children's", 'dining', 'switches', 'matt', 'sheen', 'hides', 'wipe', 'bumps', 'damp', 'test', 'dry', 'happens'] };
};
const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
