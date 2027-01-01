// Y40 part 0 — OPENING (0 – S1_1). A street row of identical G+1 boxes rises on sunk tiles either side of the hero tile; the hero is the same plain box.
// On "busy" the hero fills with clashing panels, tiles and a stuck-on arch (red); on L3 it clears and settles into the composed front (teal),
// the row sinks again; agenda list on L3; title "30×40 · Elevation designs" with "30×40" in orange.
import { say, chip, win, mix, ORANGE, RED, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B, O, ctx, INK, BRAND } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3');
  const tCommon = w('L1', 'common'), tStreet = w('L1', 'street'), tSame = w('L2', 'same'), tBusy = w('L2', 'busy'), tStuck = w('L2', 'stuck');
  const tVideo = w('L3', 'video'), tExact = w('L3', 'exact'), TITLE = tl.end('L3') - 1.1;
  const AG = [['proportions', w('L3', 'proportions')], ['balconies', w('L3', 'balconies')], ['materials', w('L3', 'materials')], ['colour', w('L3', 'colour')], ['budget', w('L3', 'budget')]];
  const C = B.cams; const far = Object.assign({}, C.wide, { s: 10.5, pitch: 1.04, fz: 10, fy: 14, tx: 1060, ty: 560 });
  const keys = [HOLD(0, Object.assign({}, far, { s: 9.5, yaw: -0.2 })), HOLD(tStreet, Object.assign({}, far, { yaw: -0.3 })), HOLD(tSame + 0.2, Object.assign({}, far, { s: 11, yaw: -0.36 })),
    HOLD(tBusy + 1.2, Object.assign({}, C.front, { s: 22, fz: 14 })), HOLD(L3 - 0.2, Object.assign({}, C.front, { s: 22.5, yaw: -0.24, fz: 14 })),
    HOLD(L3 + 1.2, Object.assign({}, C.wide, { s: 19, yaw: -0.4 })), HOLD(to + 0.4, Object.assign({}, C.wide, { s: 19.5, yaw: -0.46 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    const clr = P(t, L3 - 0.2, L3 + 3.2);
    const st = mix(B.BOX, B.CALM, (i) => clr * 1.6 - (i % 7) * 0.09);
    const busy = P(t, tBusy - 0.4, tStuck + 0.6) * (1 - P(t, L3 - 0.3, L3 + 0.9));
    env.fs(Object.assign(st, { row: P(t, 0.2, 2.6) * (1 - P(t, L3 + 0.4, L3 + 2.4)), grow: P(t, 0.6, 2.4), busy, arch: busy, busyRed: busy * P(t, tBusy, tBusy + 0.5) }));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const f = 1 - P(t, to - 0.4, to);
    say(env, win(env, t, tCommon - 0.2, L2 - 0.1) * f, '30\u00D740 \u00B7 GROUND PLUS ONE', 'one of the most common', 'houses on a new street');
    say(env, win(env, t, tSame, tBusy + 0.6) * f, 'THE PROBLEM', 'they end up looking the same', null, { kc: '#FF8A7A' });
    say(env, win(env, t, tBusy + 0.6, L3 - 0.1) * f, 'OR BUSY', 'every idea from every photo', 'stuck on one front', { kc: '#FF8A7A' });
    chip(env, 'busy', [12, 4.6, 22.8], win(env, t, tBusy + 0.3, L3 - 0.1) * f, RED, -16, 24);
    chip(env, 'composed', [12, 2.4, 27.5], win(env, t, L3 + 1.6, TITLE - 0.2) * f, TEAL, -16, 24);
    const aa = win(env, t, tVideo, TITLE) * f;
    if (aa > 0.01) { env.card(70, 280, 430, 90 + AG.length * 62, aa); O.text('IN THIS VIDEO', 110, 324, 22, '#FFB37E', 800, 'left', aa, 'Inter', 5);
      AG.forEach(([s, t0], i) => { const k = P(t, t0 - 0.2, t0 + 0.2) * aa; const cur = i === AG.length - 1 || t < AG[i + 1][1]; O.text((i + 1) + '  ' + s, 110, 384 + i * 62, 40, cur && t < tExact ? BRAND.orange : INK, 700, 'left', k, 'Cormorant'); }); }
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(440, 660, 1040, 190, 1);
      const e = U.easeOut(P(t, TITLE + 0.05, TITLE + 0.5)); ctx.font = '700 80px "Cormorant"'; const w1 = ctx.measureText('30\u00D740 ').width, w2 = ctx.measureText('\u00B7 Elevation designs').width, x0 = 960 - (w1 + w2) / 2;
      O.text('30\u00D740 ', x0, 742 + 14 * (1 - e), 80, BRAND.orange, 700, 'left', e, 'Cormorant'); O.text('\u00B7 Elevation designs', x0 + w1, 742 + 14 * (1 - e), 80, INK, 700, 'left', e, 'Cormorant');
      ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 240 * e, 792, 480 * e, 6); ctx.restore();
      O.text('THE STANDARD G+1 FRONT \u00B7 COMPOSED, NOT COLLECTED', 960, 822, 20, '#FFE3CC', 800, 'center', ta * P(t, TITLE + 0.4, TITLE + 0.7), 'Inter', 5); }
  }
  return { from, to, keys, update, draw, words: ['common', 'same', 'busy', 'proportions', 'balconies', 'materials', 'colour', 'budget'] };
}
