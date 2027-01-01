// Y40 chapter 1 — Proportions (S1_1–S1_7). The plain near-square G+1 face gets a red "box" outline; three translucent bands slide over it
// (base / body / top, each lit orange as it is named); the bands read and the box looks designed (sunshades + coping arrive); the stair tower
// projects and rises above the parapet with an orange outline (the one strong vertical, "the spine"); then the centred, mirrored balcony slides to
// one side and the front relaxes, with a teal guide grid that fades in and out.
import { say, chip, win, mix, ORANGE, RED, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B, ctx } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const S = (id) => tl.start(id); const s2 = S('S1_2'), s3 = S('S1_3'), s4 = S('S1_4'), s5 = S('S1_5'), s6 = S('S1_6'), s7 = S('S1_7');
  const tTall = w('S1_1', 'tall'), tBox = w('S1_1', 'box'), tBands = w('S1_2', 'bands'), tBase = w('S1_3', 'base'), tBody = w('S1_3', 'body'), tTop = w('S1_3', 'top'), tSky = w('S1_3', 'sky');
  const tDes = w('S1_4', 'designed'), tVert = w('S1_5', 'vertical'), tStair = w('S1_5', 'staircase'), tRise = w('S1_6', 'rise'), tFinish = w('S1_6', 'finish'), tSpine = w('S1_6', 'spine');
  const tLeads = w('S1_7', 'leads'), tSide = w('S1_7', 'side'), tMid = w('S1_7', 'middle'), tRelax = w('S1_7', 'relaxed'), tMirr = w('S1_7', 'mirrored');
  const C = B.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, C.front, { s: 21, yaw: -0.1, pitch: 1.24 })), HOLD(s2 - 0.3, Object.assign({}, C.front, { s: 21.5, yaw: -0.16, pitch: 1.24 })),
    HOLD(s2 + 1.0, Object.assign({}, C.front, { s: 21, yaw: -0.22, pitch: 1.2, fz: 13.5 })), HOLD(s4 - 0.3, Object.assign({}, C.front, { s: 21.5, yaw: -0.28, pitch: 1.2, fz: 13.5 })),
    HOLD(s5 + 0.2, Object.assign({}, C.tower, { s: 24, fz: 18 })), HOLD(s7 - 0.3, Object.assign({}, C.tower, { s: 24.5, yaw: -0.58, fz: 18 })),
    HOLD(s7 + 1.0, Object.assign({}, C.front, { s: 22, yaw: -0.12, pitch: 1.24, fz: 14 })), HOLD(to + 0.4, Object.assign({}, C.front, { s: 22.5, yaw: -0.2, pitch: 1.24, fz: 14 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const bandA = P(t, tBands - 0.3, tBands + 1.2) * (1 - P(t, tDes + 0.6, tDes + 1.6));
    const hi = t > tTop - 0.1 ? 2 : t > tBody - 0.1 ? 1 : t > tBase - 0.1 ? 0 : -1;
    env.fs(Object.assign({}, B.BOX, { boxRed: P(t, tBox - 0.3, tBox + 0.2) * (1 - P(t, tDes - 0.2, tDes + 0.5)), bands: bandA, bandHi: t < tDes ? hi : -1,
      shades: P(t, tDes - 0.2, tDes + 0.8), lip: 0,
      proj: P(t, tVert - 0.2, tVert + 0.9), rise: P(t, tRise - 0.2, tRise + 1.0), towerGlow: U.win(t, tVert - 0.2, s7 - 0.2, 0.4),
      side: P(t, tSide - 0.3, tSide + 1.8) }));
  }
  function guide(a, b, k) { if (k <= 0.01) return; const A = env.scr(...a), Bp = env.scr(...b); ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = '#2BB3A8'; ctx.lineWidth = 3; ctx.setLineDash([14, 12]);
    ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(A[0] + (Bp[0] - A[0]) * Math.min(1, k * 1.4), A[1] + (Bp[1] - A[1]) * Math.min(1, k * 1.4)); ctx.stroke(); ctx.restore(); }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 1, 'Proportions', from + 0.4);
    say(env, win(env, t, tTall - 0.2, s2 - 0.1) * f, 'TWO FLOORS ON 30\u00D740', 'almost as tall as it is wide', 'can look heavy, like a box', { kc: '#FF8A7A' });
    chip(env, 'a box', [15, 2.4, 26.6], win(env, t, tBox + 0.2, tDes) * f, RED, -16, 24);
    say(env, win(env, t, s2 + 0.1, s4 - 0.1) * f, 'THREE BANDS', 'base \u00B7 body \u00B7 top');
    const lab = [['base: plinth, gate, ground floor', 6.2, tBase], ['body: the first floor', 16.9, tBody], ['top: the parapet', 23.4, tTop]];
    lab.forEach(([s0, z, t0], i) => chip(env, s0, [3.2, 2, z], win(env, t, t0, tDes + 0.6) * f, (t > t0 - 0.1 && (i === 2 || t < lab[i + 1][2] - 0.1)) ? ORANGE : '#4A5F7A', 0, 22));
    say(env, win(env, t, s4 + 0.1, s5 - 0.1) * f, 'EACH BAND READS CLEARLY', 'and the box starts', 'to look designed', { kc: '#9FE3D6' });
    say(env, win(env, t, s5 + 0.1, s7 - 0.1) * f, 'ONE STRONG VERTICAL', 'often the staircase', 'rise above the parapet, or a different finish');
    chip(env, 'the spine of the front', [24, 4.2, 31.2], win(env, t, tSpine - 0.4, s7 - 0.2) * f, ORANGE, -16, 22);
    say(env, win(env, t, s7 + 0.1, to) * f, 'DECIDE WHICH SIDE LEADS', 'one side, not the middle', 'often looks more relaxed');
    chip(env, 'mirrored', [15, 2.0, 22.4], win(env, t, tLeads, tSide + 0.4) * f, '#4A5F7A', -16, 22);
    chip(env, 'relaxed', [10, 1.4, 22.4], win(env, t, tRelax - 0.2, to - 0.2) * f, TEAL, -16, 22);
    const g = P(t, s7 + 0.4, s7 + 1.4) * (1 - P(t, tRelax + 0.6, tRelax + 1.6)) * f;
    [[0.05, 6.0], [ZS(), 6.0], [21.5, 6.0], [25.4, 6.0]].forEach(([z]) => guide([1.5, 5.6, z], [28.5, 5.2, z], g));
    [3, 12.4, 21, 27].forEach((x) => guide([x, 5.4, 0.2], [x, 5.4, 30], g));
  }
  const ZS = () => B.ZS;
  return { from, to, keys, update, draw, words: ['box', 'bands', 'base', 'body', 'top', 'vertical', 'staircase', 'spine', 'side', 'relaxed'] };
}
