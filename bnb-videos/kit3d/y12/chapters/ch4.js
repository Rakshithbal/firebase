// Y12 chapter 4 — Delivery promises (S4_1–S4_5). Route framed: the truck leaves the yard and STALLS halfway (cab tints red), the house greys,
// "masons idle" in red. S4_2: a clock card shows a window (an orange arc, no numbers) — "a time window, not just a day". S4_3: a teal phone card
// "call first". S4_4: a clean run to the house, unloading checks (quantity ✓ condition ✓) and a ticked "DELIVERY NOTE · SAMPLE". S4_5 key line.
import { tick, cross, pill, TEAL, SOFT, GREY, RED, W } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { late: w('S4_1', 'late'), idle: w('S4_1', 'idle'), s2: tl.start('S4_2'), promise: w('S4_2', 'promise'), win: w('S4_2', 'window'), s3: tl.start('S4_3'), call: w('S4_3', 'call'),
    s4: tl.start('S4_4'), qty: w('S4_4', 'quantity'), cond: w('S4_4', 'condition'), note: w('S4_4', 'note'), signed: w('S4_4', 'signed'), s5: tl.start('S4_5'), broken: w('S4_5', 'broken') };
  const C = S.cams;
  const keys = [HOLD(from + 1.0, Object.assign({}, C.route, { tx: 1220 })), HOLD(B.s2 - 0.2, Object.assign({}, C.route, { tx: 1220, s: 23 })), HOLD(B.s4 + 0.6, Object.assign({}, C.route, { s: 24, fx: 21, fy: 24, tx: 1250 })), HOLD(to + 0.6, Object.assign({}, C.route, { s: 25, fx: 21, fy: 24, tx: 1250, yaw: -0.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const bad = t < B.s2;
    if (bad) { const p = 0.48 * P(t, B.late - 1.2, B.late + 0.3); S.truck.set(p, P(t, B.late + 0.1, B.late + 0.5)); S.house.set(4, P(t, B.idle - 0.6, B.idle) * 0.8); }
    else if (t < B.s4 - 0.3) { S.truck.set(0, 0, 0); }
    else { S.truck.set(P(t, B.s4 - 0.3, B.qty - 0.1)); }
  }
  function clock(t, a) { if (a <= 0.01) return; const cx = 1560, cy = 330, r = 110; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(74,32,12,0.9)'; ctx.beginPath(); ctx.arc(cx, cy, r + 26, 0, 7); ctx.fill();
    ctx.fillStyle = '#FBF6EE'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; ctx.fillStyle = '#9C8C7C'; ctx.fillRect(cx + Math.cos(an) * (r - 16) - 3, cy + Math.sin(an) * (r - 16) - 3, 6, 6); }
    const k = U.easeOut(P(t, B.win - 0.1, B.win + 0.5)); ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, r - 38, -Math.PI / 2 + 0.6, -Math.PI / 2 + 0.6 + 1.6 * k); ctx.stroke();
    ctx.strokeStyle = '#3A2A20'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 40, cy - 50); ctx.stroke(); O.text('TIME WINDOW', cx, cy + r + 56, 22, '#5A2A12', 800, 'center', 1, 'Inter', 4); ctx.restore(); }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Delivery promises', from + 0.4);
    const a1 = P(t, B.late - 0.4, B.late) * (1 - P(t, B.s2 - 0.3, B.s2)) * f;
    if (a1 > 0.01) { env.card(70, 300, 600, 170, a1); O.text('ON SITE', 110, 345, 22, '#FF8A7A', 800, 'left', a1, 'Inter', 5); O.text('a late truck = masons idle', 110, 408, 44, INK, 700, 'left', a1, 'Cormorant');
      const k = P(t, B.idle - 0.2, B.idle + 0.2) * a1; if (k > 0) { const p = env.scr(...S.house.roof); O.tag('masons sitting idle', p[0], p[1] - 30, 26, '#fff', RED, k, U.backOut(k)); }
      const s2 = P(t, B.late + 0.3, B.late + 0.6) * a1; if (s2 > 0) { const p = env.scr(...S.truck.at(0.48)); O.tag('late', p[0], p[1] - 70, 24, '#fff', RED, s2, U.backOut(s2)); } }
    const a2 = P(t, B.promise - 0.3, B.promise + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)) * f;
    if (a2 > 0.01) { env.card(70, 300, 620, 280, a2); O.text('PROMISE ONLY WHAT YOU CAN DELIVER', 110, 345, 20, SOFT, 800, 'left', a2, 'Inter', 4);
      O.text('a time window, not just a day', 112, 405, 40, BRAND.orange, 700, 'left', a2 * P(t, B.win - 0.3, B.win + 0.2), 'Cormorant');
      O.text('Problem? Call before they call you', 112, 470, 36, INK, 700, 'left', a2 * P(t, B.call - 0.3, B.call + 0.2), 'Cormorant');
      clock(t, a2 * P(t, B.win - 0.5, B.win - 0.1));
      pill(env, '\u260E  calling ahead', 1560, 600, a2 * P(t, B.call - 0.1, B.call + 0.3), TEAL, 32); }
    const a3 = P(t, B.qty - 0.4, B.qty) * f;
    if (a3 > 0.01) { env.card(70, 300, 620, 300, a3); O.text('AT UNLOADING, WITH THE BUYER', 110, 345, 20, '#9FE3D6', 800, 'left', a3, 'Inter', 4);
      [['quantity checked', B.qty], ['condition checked', B.cond]].forEach(([s, t0], i) => { tick(ctx, 116, 402 + i * 54, P(t, t0, t0 + 0.35) * a3, TEAL); O.text(s, 170, 408 + i * 54, 40, INK, 700, 'left', P(t, t0 - 0.2, t0 + 0.2) * a3, 'Cormorant'); });
      const nk = P(t, B.note - 0.2, B.note + 0.3) * a3; if (nk > 0) { ctx.save(); ctx.globalAlpha *= nk; ctx.fillStyle = '#FBF6EE'; ctx.beginPath(); ctx.roundRect(110, 500, 520, 76, 12); ctx.fill();
        O.text('DELIVERY NOTE \u00B7 SAMPLE', 140, 538, 24, '#5A2A12', 800, 'left', 1, 'Inter', 2); ctx.restore(); tick(ctx, 570, 532, P(t, B.signed, B.signed + 0.4) * a3, TEAL); }
      const ka = P(t, B.broken - 0.4, B.broken) * f; if (ka > 0) { env.card(460, 110, 1000, 110, ka); O.text('A broken promise costs more trust than a higher price', 960, 166, 42, INK, 700, 'center', ka, 'Cormorant'); } }
  }
  return { from, to, keys, update, draw, words: ['late', 'idle', 'window', 'call', 'signed', 'broken'] };
};
