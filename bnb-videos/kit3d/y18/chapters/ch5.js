// Y18 chapter 5 — What to skip (S5_1–S5_7). A red "SKIP THIS n / 4" counter (top-right). Each item appears on the front in red and is removed:
// 1 a big glass front on the sunny side with sun arrows · 2 claddings everywhere, water entering at the joints · 3 a stuck-on arch + a loose panel ·
// 4 a wide bungalow front squeezed onto the narrow plot. Then teal: good windows, sunshades, and a waterproofing layer landing on the roof.
import { say, chip, win, ORANGE, RED, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B, H, O, ctx } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const S = (id) => tl.start(id); const s2 = S('S5_2'), s3 = S('S5_3'), s4 = S('S5_4'), s5 = S('S5_5'), s6 = S('S5_6'), s7 = S('S5_7');
  const tGlass = w('S5_2', 'glass'), tHeat = w('S5_2', 'heat'), tClad = w('S5_3', 'cladding'), tJoint = w('S5_3', 'joint'), tArch = w('S5_4', 'arches'), tPanel = w('S5_4', 'panels'), tRepair = w('S5_4', 'repair');
  const tBig = w('S5_5', 'bigger'), tCrowd = w('S5_5', 'crowded'), tWin = w('S5_6', 'windows'), tShade = w('S5_6', 'sunshades'), tWp = w('S5_6', 'waterproofing');
  const C = B.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 22 })), HOLD(s2 - 0.4, Object.assign({}, C.wide, { s: 23 })),
    HOLD(s2 + 0.9, { s: 26, yaw: -0.68, pitch: 1.1, tx: 1150, ty: 600, fx: 21, fy: 4, fz: 12 }), HOLD(s3 - 0.4, { s: 27, yaw: -0.72, pitch: 1.1, tx: 1150, ty: 600, fx: 21, fy: 4, fz: 12 }),
    HOLD(s3 + 0.9, Object.assign({}, C.front, { s: 27 })), HOLD(s4 - 0.4, Object.assign({}, C.front, { s: 28, yaw: -0.34 })),
    HOLD(s4 + 0.9, { s: 28, yaw: -0.4, pitch: 1.12, tx: 1180, ty: 600, fx: 11, fy: 3, fz: 8 }), HOLD(s5 - 0.4, { s: 29, yaw: -0.44, pitch: 1.12, tx: 1180, ty: 600, fx: 11, fy: 3, fz: 8 }),
    HOLD(s5 + 0.9, Object.assign({}, C.wide, { s: 15.5, fx: 15, fz: 9, tx: 1100, yaw: -0.3 })), HOLD(s6 - 0.4, Object.assign({}, C.wide, { s: 17, fx: 15, fz: 9, tx: 1100, yaw: -0.34 })),
    HOLD(s6 + 0.9, Object.assign({}, C.wide, { s: 23, yaw: -0.45 })), HOLD(tWp - 0.3, Object.assign({}, C.wide, { s: 23, yaw: -0.5 })), HOLD(tWp + 1.0, C.roof), HOLD(to + 0.4, Object.assign({}, C.roof, { yaw: -0.62 }))];
  const inWin = (t) => t >= from && t < to;
  const N = (t) => (t < s2 ? 0 : t < s3 ? 1 : t < s4 ? 2 : t < s5 ? 3 : 4);
  function update(t) {
    if (!inWin(t)) return;
    B.glassFront.set(P(t, tGlass - 0.4, tGlass + 0.6) * (1 - P(t, s3 - 0.4, s3 + 0.2)), t);
    H.clutter.set(P(t, tClad - 0.4, tClad + 1.2) * (1 - P(t, s4 - 0.4, s4 + 0.3))); B.jointLeaks.set(t, P(t, tJoint - 0.3, tJoint + 0.4) * (1 - P(t, s4 - 0.5, s4)));
    B.fakeArch.set(P(t, tArch - 0.4, tArch + 0.5) * (1 - P(t, s5 - 0.4, s5 + 0.3))); H.panelLift.set(P(t, tPanel - 0.2, tPanel + 0.8) * (1 - P(t, s5 - 0.4, s5)), true);
    B.bungalow.set(P(t, tBig - 0.6, tBig + 0.4) * (1 - P(t, s6 - 0.5, s6 + 0.2)), P(t, tCrowd - 1.4, tCrowd + 0.2));
    if (t > tBig - 0.6 && t < s6 + 0.2) H.balcony.set(0);
    const fo = 1 - P(t, to - 0.8, to);
    B.fixes.set(P(t, tWin - 0.2, tWin + 0.4) * fo * (0.8 + 0.2 * Math.sin(t * 4)), P(t, tShade - 0.2, tShade + 0.4) * fo, P(t, tWp - 0.2, tWp + 0.9) * fo);
  }
  function xmark(p, a) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = RED; ctx.lineWidth = 12; ctx.lineCap = 'round'; const r = 40;
    ctx.beginPath(); ctx.moveTo(p[0] - r, p[1] - r); ctx.lineTo(p[0] + r, p[1] + r); ctx.moveTo(p[0] + r, p[1] - r); ctx.lineTo(p[0] - r, p[1] + r); ctx.stroke(); ctx.restore(); }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 5, 'What to skip', from + 0.4);
    const n = N(t); env.counter(n, P(t, s2 - 0.3, s2) * (1 - P(t, s6 - 0.4, s6)) * f);
    say(env, win(env, t, from + 3.8, s2) * f, 'LOOKS GREAT IN A PHOTO', 'but quietly eats your budget', null, { kc: '#FF8A7A' });
    say(env, win(env, t, s2 + 0.2, s3) * f, 'SKIP 1', 'Big glass on the sunny side', 'heat + constant cleaning', { kc: '#FF8A7A' });
    chip(env, 'heats the house', [22, 2, 24], win(env, t, tHeat, s3 - 0.3) * f, RED, -10);
    say(env, win(env, t, s3 + 0.2, s4) * f, 'SKIP 2', 'Cladding everywhere', 'every joint lets water in', { kc: '#FF8A7A' });
    chip(env, 'water at the joints', [21, 3, 4], win(env, t, tJoint + 0.3, s4 - 0.3) * f, RED);
    say(env, win(env, t, s4 + 0.2, s5) * f, 'SKIP 3', 'Shapes that are only decoration', 'hard to build neatly, hard to repair', { kc: '#FF8A7A' });
    chip(env, 'stuck-on arch', [12.3, 2, 14], win(env, t, tArch + 0.4, s5 - 0.3) * f, RED, -10);
    chip(env, 'loose panel', [3, 2.4, 6], win(env, t, tPanel + 0.5, s5 - 0.3) * f, RED, -16, 22);
    say(env, win(env, t, s5 + 0.2, s6) * f, 'SKIP 4', 'Copying a much bigger house', 'grand when wide, crowded when narrow', { kc: '#FF8A7A' });
    chip(env, 'crowded on a narrow front', [15, 0, 24], win(env, t, tCrowd, s6 - 0.3) * f, RED, -10);
    [[s3, [22, 3, 12]], [s4, [21, 3, 12]], [s5, [12.3, 2, 8]], [s6, [15, 1, 10]]].forEach(([t1, p]) => xmark(env.scr(...p), U.bump(t, t1 - 0.45, 0.25) * f));
    say(env, win(env, t, s6 + 0.2, to) * f, 'SPEND IT ON', 'windows, sunshades, waterproofing', 'confirm details with your engineer', { kc: '#9FE3D6', c1: '#9FE3D6' });
    chip(env, 'good windows', [24.75, 4, 9.5], win(env, t, tWin + 0.2, tWp) * f, TEAL, 0, 22);
    chip(env, 'sunshades', [18.25, 2.5, 20.4], win(env, t, tShade + 0.2, tWp) * f, TEAL, -12, 22);
    chip(env, 'waterproofing', [18.5, 20, 26], win(env, t, tWp + 0.6, to) * f, TEAL, -16, 24);
  }
  return { from, to, keys, update, draw, words: ['skip', 'glass', 'cladding', 'decoration', 'bigger', 'waterproofing'] };
}
