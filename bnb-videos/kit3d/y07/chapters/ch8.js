// Y07 chapter 8 — How to spot them early (S8_1 … S8_13, ~278.7–326.0 s).
// The site replays its stages in sync with the ten quick checks: before you start (pit + soil + drawings) → foundation (footings, plinth, DPC)
// → structure (steel grid, then the slab with curing) → services (pipes + conduits, stacked bathrooms) → finishing (plaster, tiled mock-up)
// → payments (finished house). The counter replays 1 → 10; each question lands as a small dark-glass card next to the part of the site it is
// about, with a teal tick when it is spoken. At most two cards on screen; older ones fade. S8_13: "Ten questions · a minute each".
export default function (env) {
  const { U, tl, O, ctx, BRAND, INK, HOLD, smooth, S } = env;
  const from = tl.start('S8_1') - 0.4, to = tl.start('S9_1') - 0.4;
  const st = (id) => tl.start(id), en = (id) => tl.end(id), w = (id, word) => tl.word(id, word);
  const TEAL = '#1FA99A';

  // the ten questions (S8_10 + S8_11 are both mistake 9 — finishing); n = counter value, at = plan anchor (x, y, z), side = card side of the anchor
  const Q = [
    { id: 'S8_2', n: 1, q: 'Soil test report?', sub: 'IF THE ENGINEER ASKED FOR ONE', at: [6.5, 2.6, 1.5], tick: w('S8_2', 'report') },
    { id: 'S8_3', n: 2, q: 'Drawings on site?', sub: 'APPROVED + STRUCTURAL', at: [25.2, 3.6, 3.6], tick: w('S8_3', 'drawings') },
    { id: 'S8_4', n: 3, q: 'Footings match the drawing?', sub: 'SIZE AND DEPTH', at: [15, 20, 1.2], tick: w('S8_4', 'depth') },
    { id: 'S8_5', n: 4, q: 'Plinth damp protection?', sub: 'DONE BEFORE THE WALLS', at: [9, 6.1, 2.4], tick: w('S8_5', 'walls') },
    { id: 'S8_6', n: 5, q: 'Steel checked before the pour?', sub: 'BY YOUR ENGINEER', at: [15, 20, 12.8], tick: w('S8_6', 'pour') },
    { id: 'S8_7', n: 6, q: 'Curing every day?', sub: 'SLAB AND COLUMNS', at: [15, 20, 13.2], tick: w('S8_7', 'day') },
    { id: 'S8_8', n: 7, q: 'Routes marked before plaster?', sub: 'PIPES + WIRES', at: [20, 6.1, 7], tick: w('S8_8', 'plastering') },
    { id: 'S8_9', n: 8, q: 'Bathrooms stacked?', sub: 'PIPES DROP STRAIGHT DOWN', at: [23.75, 30.75, 14], tick: w('S8_9', 'stacked') },
    { id: 'S8_10', n: 9, q: 'Walls dry before paint?', sub: 'GIVE EACH STAGE ITS TIME', at: [10.25, 4.6, 2.2], tick: w('S8_10', 'paint') },
    { id: 'S8_11', n: 9, q: 'Floor slopes to the drain?', sub: 'BATHROOMS', at: [11.95, 4.05, 0.4], tick: w('S8_11', 'drain') },
    { id: 'S8_12', n: 10, q: 'Payment linked to a checked stage?', sub: 'EVERY PAYMENT', at: [15, 6, 14], tick: w('S8_12', 'stage') },
  ];
  Q.forEach((q) => { q.t0 = st(q.id); q.t1 = en(q.id); });
  const tTen = st('S8_13'), tMin = w('S8_13', 'minute');

  // site stage per beat (timelapse u), eased over ~1.2 s before each beat
  const STAGE = [[from, 0.11], [st('S8_4') - 0.3, 0.31], [st('S8_6') - 0.3, 0.5], [st('S8_7') - 0.2, 0.57], [st('S8_8') - 0.3, 0.71], [st('S8_10') - 0.3, 0.84], [st('S8_12') - 0.3, 1.0]];
  function stageU(t) { let u = STAGE[0][1]; for (let i = 1; i < STAGE.length; i++) { const [ti, ui] = STAGE[i]; u += (ui - STAGE[i - 1][1]) * smooth(U.prog(t, ti - 1.2, ti)); } return u; }

  // camera: whole site with a gentle orbit, pushes toward each stage area
  const WHOLE = { s: 30, yaw: -0.7, pitch: 0.9, tx: 1150, ty: 600, fx: 15, fy: 18, fz: 6 };
  const keys = [
    HOLD(from + 0.6, WHOLE), HOLD(st('S8_2') - 0.9, Object.assign({}, WHOLE, { yaw: -0.62 })),
    HOLD(st('S8_2') + 0.4, { s: 44, yaw: -0.5, pitch: 0.95, tx: 1100, ty: 640, fx: 16, fy: 4, fz: 2 }),            // front strip: pit, soil, drawings table
    HOLD(st('S8_4') - 0.9, { s: 46, yaw: -0.44, pitch: 0.95, tx: 1100, ty: 640, fx: 16, fy: 4, fz: 2 }),
    HOLD(st('S8_4') + 0.3, { s: 36, yaw: -0.6, pitch: 0.86, tx: 1150, ty: 620, fx: 15, fy: 16, fz: 1.5 }),         // foundation
    HOLD(st('S8_6') - 0.9, { s: 38, yaw: -0.54, pitch: 0.86, tx: 1150, ty: 620, fx: 15, fy: 16, fz: 1.5 }),
    HOLD(st('S8_6') + 0.3, { s: 33, yaw: -0.66, pitch: 0.92, tx: 1150, ty: 640, fx: 15, fy: 19, fz: 11 }),         // structure: steel grid, slab
    HOLD(st('S8_8') - 0.9, { s: 35, yaw: -0.6, pitch: 0.92, tx: 1150, ty: 640, fx: 15, fy: 19, fz: 11 }),
    HOLD(st('S8_8') + 0.3, { s: 32, yaw: -0.82, pitch: 1.0, tx: 1150, ty: 620, fx: 18, fy: 18, fz: 9 }),           // services + stacked baths
    HOLD(st('S8_10') - 0.9, { s: 33, yaw: -0.9, pitch: 1.0, tx: 1150, ty: 620, fx: 18, fy: 18, fz: 9 }),
    HOLD(st('S8_10') + 0.3, { s: 58, yaw: -0.42, pitch: 0.88, tx: 1150, ty: 660, fx: 10.6, fy: 3.2, fz: 1.4 }),    // finishing mock-up
    HOLD(st('S8_12') - 0.9, { s: 62, yaw: -0.38, pitch: 0.88, tx: 1150, ty: 660, fx: 10.6, fy: 3.2, fz: 1.4 }),
    HOLD(st('S8_12') + 0.4, { s: 29, yaw: -0.72, pitch: 0.92, tx: 1150, ty: 620, fx: 15, fy: 18, fz: 9 }),         // finished house
    HOLD(to + 0.6, { s: 30, yaw: -0.5, pitch: 0.92, tx: 1150, ty: 620, fx: 15, fy: 18, fz: 9 }),
  ];

  const inWin = (t) => t >= from && t < to;
  const fadeOut = (t) => 1 - U.prog(t, to - 0.6, to);
  // a question card's alpha: in on its line, out when the next-but-one question starts (so at most two show)
  const cardA = (i, t) => { const q = Q[i]; const nx = Q[i + 2]; const out = nx ? nx.t0 - 0.2 : tTen - 0.2;
    return U.prog(t, q.t0 - 0.15, q.t0 + 0.25) * (1 - U.prog(t, out - 0.3, out)) * fadeOut(t); };

  function qCard(q, i, t, a) {
    if (a <= 0.01) return;
    const p = env.scr(...q.at); const W2 = 600, H2 = 104;
    // place the card above-left of the anchor, kept on screen and clear of the captions/left column
    let x = Math.min(1880 - W2, Math.max(420, p[0] - W2 - 50)), y = Math.min(840 - H2, Math.max(150, p[1] - H2 - 70));
    if (i % 2 === 1) y = Math.min(840 - H2, y + 120);
    const e = U.easeOut(U.prog(t, q.t0 - 0.15, q.t0 + 0.35));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, 18 * (1 - e));
    // leader line to the anchor
    ctx.strokeStyle = 'rgba(255,200,160,0.75)'; ctx.lineWidth = 2.5; ctx.setLineDash([7, 6]); ctx.beginPath(); ctx.moveTo(x + W2 / 2, y + H2); ctx.lineTo(p[0], p[1]); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.arc(p[0], p[1], 7, 0, 7); ctx.fill();
    env.card(x, y, W2, H2, 1);
    // number badge
    ctx.fillStyle = 'rgba(239,75,6,0.95)'; ctx.beginPath(); ctx.arc(x + 46, y + H2 / 2, 24, 0, 7); ctx.fill();
    O.text(String(q.n), x + 46, y + H2 / 2 + 1, 28, '#fff', 800, 'center', 1, 'Inter');
    O.text(q.q, x + 86, y + 42, 31, INK, 700, 'left', 1, 'Cormorant');
    O.text(q.sub, x + 87, y + 76, 16, '#FFB37E', 800, 'left', 1, 'Inter', 3);
    // teal tick on the spoken word
    const k = U.easeOut(U.prog(t, q.tick, q.tick + 0.35));
    if (k > 0) { const cx = x + W2 - 40, cy = y + H2 / 2; ctx.fillStyle = TEAL; ctx.beginPath(); ctx.arc(cx, cy, 20 * U.backOut(k), 0, 7); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 4.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(cx - 9, cy + 1); ctx.lineTo(cx - 3, cy + 7); ctx.lineTo(cx + 9, cy - 6); ctx.stroke();
      env.ring([cx, cy], t, q.tick, TEAL, 10, 70); }
    ctx.restore();
  }

  return {
    from, to, keys,
    words: ['checks', 'soil', 'drawings', 'footings', 'plinth', 'steel', 'curing', 'plastering', 'stacked', 'paint', 'drain', 'payment', 'ten', 'minute'],
    update(t) {
      if (!inWin(t)) return;
      const u = stageU(t); env.S.timelapse(u);
      // stage extras on their checks
      if (t > st('S8_7') - 0.5 && t < st('S8_8') - 0.2) S.curing.set(t, U.prog(t, st('S8_7') - 0.3, w('S8_7', 'curing')) * (1 - U.prog(t, st('S8_8') - 0.7, st('S8_8') - 0.2)));
      S.stackedBaths.set(U.prog(t, st('S8_9') - 0.6, w('S8_9', 'stacked')) * (1 - U.prog(t, st('S8_10') - 0.8, st('S8_10') - 0.2)));
      if (t > st('S8_8') - 0.5 && t < st('S8_10') - 0.2) S.services.set(1);
      // counter replays 1 → 10 on the questions
      let n = 0; Q.forEach((q) => { if (t >= q.t0 - 0.05) n = q.n; });
      env.counter(n, (n > 0 ? 1 : 0) * U.prog(t, st('S8_2') - 0.3, st('S8_2') + 0.2) * fadeOut(t));
    },
    draw(t) {
      if (!inWin(t)) return;
      env.chapterCard(t, 8, 'Spot them early', from + 0.4);
      // intro line under the chapter card on S8_1
      const ia = U.prog(t, w('S8_1', 'ten') - 0.2, w('S8_1', 'ten') + 0.2) * (1 - U.prog(t, st('S8_2') - 0.4, st('S8_2')));
      if (ia > 0) { env.card(70, 300, 520, 120, ia); O.text('TEN QUICK CHECKS', 110, 345, 22, '#FFB37E', 800, 'left', ia, 'Inter', 5); O.text('you can do yourself', 110, 390, 40, INK, 700, 'left', ia, 'Cormorant'); }
      Q.forEach((q, i) => qCard(q, i, t, cardA(i, t)));
      // closing card: ten questions · a minute each
      const ca = U.prog(t, tTen - 0.1, tTen + 0.35) * fadeOut(t);
      if (ca > 0) { const e = U.easeOut(U.prog(t, tTen, tTen + 0.5)); ctx.save(); ctx.globalAlpha *= ca; ctx.translate(-30 * (1 - e), 0);
        env.card(70, 300, 600, 170, 1); O.text('TEN QUESTIONS', 110, 350, 24, '#FFB37E', 800, 'left', 1, 'Inter', 6);
        O.text('a minute each', 110, 412, 58, INK, 700, 'left', 1, 'Cormorant');
        ctx.fillStyle = BRAND.orange; ctx.fillRect(110, 440, 200 * U.easeOut(U.prog(t, tMin - 0.2, tMin + 0.4)), 5); ctx.restore(); }
    },
  };
}
