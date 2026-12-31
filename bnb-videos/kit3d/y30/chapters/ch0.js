// Y30 part 0 — OPENING (0 – S1_1). Two plain neighbour blocks rise, the narrow house grows between them; the gate, car and stair glow on L1;
// on L2 the roof tank, pipes across the face and a meter box pop on in red (with the mismatched windows); on L3 they clear away and the
// front settles into the calm version (teal); L4: the agenda, then the title "Small house · Front elevation" with "Small house" in orange.
import { say, chip, win, ORANGE, RED, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B, O, ctx, INK, BRAND } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4');
  const tGate = w('L1', 'gate'), tCar = w('L1', 'car'), tStair = w('L1', 'staircase'), tTank = w('L2', 'tank'), tPipes = w('L2', 'pipes'), tMeter = w('L2', 'meter');
  const tCalm = w('L3', 'calm'), tBigger = w('L3', 'bigger'), tCooler = w('L3', 'cooler');
  const tVideo = w('L4', 'video'), TITLE = tl.end('L4') - 0.9;
  const AG = [['principles', w('L4', 'principles')], ['ideas', w('L4', 'ideas')], ['shade', w('L4', 'shade')], ['finishes', w('L4', 'finishes')], ['budget', w('L4', 'budget')]];
  const C = B.cams;
  const keys = [HOLD(0, Object.assign({}, C.wide, { s: 17, pitch: 1.0, fz: 10 })), HOLD(2.6, Object.assign({}, C.wide, { s: 21 })), HOLD(tGate + 0.2, Object.assign({}, C.wide, { s: 22, yaw: -0.3 })),
    HOLD(L2 + 0.4, Object.assign({}, C.front, { s: 25, fz: 16 })), HOLD(L3 - 0.2, Object.assign({}, C.front, { s: 26, fz: 16, yaw: -0.24 })),
    HOLD(tCalm + 0.6, Object.assign({}, C.wide, { s: 23, yaw: -0.42 })), HOLD(L4 - 0.2, Object.assign({}, C.wide, { s: 23.5, yaw: -0.46 })), HOLD(L4 + 1.0, Object.assign({}, C.wide, { s: 20, pitch: 1.06, tx: 1180 })),
    HOLD(to + 0.4, Object.assign({}, C.wide, { s: 20.5, yaw: -0.5, pitch: 1.06, tx: 1180 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    const clr = P(t, tCalm - 0.3, tCooler + 0.4);   // the clearing beat (staggered below)
    const q = (i) => U.clamp((clr - i * 0.12) / 0.5);
    env.fs({ nb: P(t, 0.1, 1.5), grow: P(t, 0.9, 2.7), gate: P(t, tGate - 0.3, tGate + 0.4), gateStyle: q(5) > 0.5 ? 1 : 0, car: P(t, tCar - 0.4, tCar + 0.6),
      win: q(3), fewer: q(4), tank: P(t, tTank - 0.3, tTank + 0.3), parapet: q(0), pipes: P(t, tPipes - 0.3, tPipes + 0.4), pipesSide: q(1), duct: q(1.5), meterOn: P(t, tMeter - 0.3, tMeter + 0.3), meter: q(2),
      red: P(t, tTank - 0.2, tTank + 0.3) * (1 - P(t, tCalm - 0.4, tCalm + 0.2)), entry: q(2.5), frame: q(3.5), accent: q(4.5), band: q(4), shade: q(5), plinth: q(5.5),
      glowV: U.win(t, tStair - 0.2, L2 - 0.1, 0.3), glowVgrow: P(t, tStair - 0.2, tStair + 0.7), fixGlow: U.win(t, tBigger, L4, 0.4) });
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const f = 1 - P(t, to - 0.4, to);
    say(env, win(env, t, 1.6, L2 - 0.1) * f, 'A NARROW PLOT', 'gate, car and stairs', 'share the same few feet');
    chip(env, 'gate', [13.7, 0.6, 5.4], win(env, t, tGate + 0.1, L2) * f, ORANGE, -14, 22);
    chip(env, 'car', [13.4, 6, 6.8], win(env, t, tCar + 0.2, L2) * f, ORANGE, -14, 22);
    chip(env, 'staircase', [19.2, 4.4, 30.6], win(env, t, tStair + 0.1, L2) * f, ORANGE, -16, 22);
    chip(env, 'tank', [13.4, 8.7, 27.8], win(env, t, tTank + 0.2, tCalm - 0.2) * f, RED, -18, 22);
    chip(env, 'pipes', [12.8, 4.6, 17.5], win(env, t, tPipes + 0.2, tCalm - 0.2) * f, RED, 0, 22);
    chip(env, 'meter box', [15.6, 4.6, 7.5], win(env, t, tMeter + 0.2, tCalm - 0.2) * f, RED, -20, 22);
    say(env, win(env, t, tCalm, L4 - 0.1) * f, 'A SMALL FRONT', 'can still look calm', 'bigger \u00B7 cooler', { kc: '#9FE3D6' });
    const aa = win(env, t, tVideo, TITLE) * f;
    if (aa > 0.01) { env.card(70, 280, 430, 90 + AG.length * 62, aa); O.text('IN THIS VIDEO', 110, 324, 22, '#FFB37E', 800, 'left', aa, 'Inter', 5);
      AG.forEach(([s, t0], i) => { const k = P(t, t0 - 0.2, t0 + 0.2) * aa; const cur = i === AG.length - 1 || t < AG[i + 1][1]; O.text((i + 1) + '  ' + s, 110, 384 + i * 62, 40, cur ? BRAND.orange : INK, 700, 'left', k, 'Cormorant'); }); }
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(440, 660, 1040, 190, 1);
      const e = U.easeOut(P(t, TITLE + 0.05, TITLE + 0.5)); ctx.font = '700 80px "Cormorant"'; const w1 = ctx.measureText('Small house ').width, w2 = ctx.measureText('\u00B7 Front elevation').width, x0 = 960 - (w1 + w2) / 2;
      O.text('Small house ', x0, 742 + 14 * (1 - e), 80, BRAND.orange, 700, 'left', e, 'Cormorant'); O.text('\u00B7 Front elevation', x0 + w1, 742 + 14 * (1 - e), 80, INK, 700, 'left', e, 'Cormorant');
      ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 240 * e, 792, 480 * e, 6); ctx.restore();
      O.text('CALM \u00B7 SHADED \u00B7 NARROW-PLOT FRIENDLY', 960, 822, 20, '#FFE3CC', 800, 'center', ta * P(t, TITLE + 0.4, TITLE + 0.7), 'Inter', 5); }
  }
  return { from, to, keys, update, draw, words: ['gate', 'car', 'staircase', 'tank', 'pipes', 'meter', 'calm'] };
}
