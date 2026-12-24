// Y08 chapter 1 — What it estimates. House framed right (default massing), calculator cards on the left.
// S1_1: calculator card with an ESTIMATE RANGE bar (soft gradient band, low/high caps, no numbers, "demo" tag).
// S1_2: stamp card "PLANNING TOOL · NOT A QUOTE". S1_3: two-step timeline — 1 at the start: set a budget range (massing ghosted, range bar);
// 2 later: sense-check contractor quotes (three small quote cards line up against the range bar). S1_4: "A real quote needs" drawing + specification icons.
// No numbers, no rates anywhere.
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK } = env;
  const TEAL = '#1FA39A', SOFT = '#FFB37E';
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const P = U.prog;
  const w = (id, word) => { const L = (env.T.lines || []).find((l) => l.id === id); if (!L) return from; const k = (L.words || []).find((x) => x.w.toLowerCase().replace(/[^a-z']/g, '') === word); return k ? k.s : L.start; };
  const B = {
    s1: tl.start('S1_1'), estimate: w('S1_1', 'estimate'), inputs: w('S1_1', 'inputs'),
    s2: tl.start('S1_2'), planning: w('S1_2', 'planning'), quote: w('S1_2', 'quote'),
    s3: tl.start('S1_3'), start: w('S1_3', 'start'), budget: w('S1_3', 'budget'), later: w('S1_3', 'later'), sense: w('S1_3', 'sensecheck'), contractors: w('S1_3', 'contractors'),
    s4: tl.start('S1_4'), drawing: w('S1_4', 'drawing'), spec: w('S1_4', 'specification'),
  };
  const inWin = (t) => t >= from && t < to;
  const fo = (t) => 1 - P(t, to - 0.6, to);
  const H = env.HOLD;
  const A = { s: 17, yaw: -0.55, pitch: 0.86, tx: 1220, ty: 600, fx: 15, fy: 18, fz: 9 }, A2 = Object.assign({}, A, { s: 17.8, yaw: -0.62 });
  const C = { s: 17.6, yaw: -0.66, pitch: 0.84, tx: 1240, ty: 600, fx: 15, fy: 18, fz: 9 }, C2 = Object.assign({}, C, { s: 18.6, yaw: -0.74 });
  const keys = [H(from + 1.0, A), H(B.s3 - 0.6, A2), H(B.s3 + 0.6, C), H(to + 0.6, C2)];

  function update(t) {
    if (!inWin(t)) return;
    // step 1 of the timeline: the massing goes ghost while the budget range is set, then comes back solid
    env.M.ghost.set(0.85 * P(t, B.start - 0.2, B.start + 0.5) * (1 - P(t, B.later - 0.4, B.later + 0.2)));
  }

  // the range bar: a soft gradient band between two caps, no numbers
  function rangeBar(x, y, wdt, a, grow) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = 'rgba(255,230,205,0.12)'; ctx.beginPath(); ctx.roundRect(x, y, wdt, 22, 11); ctx.fill();
    const lo = x + wdt * 0.28, hi = x + wdt * (0.28 + 0.44 * U.easeOut(grow));
    if (hi > lo + 2) { const g = ctx.createLinearGradient(lo, 0, hi, 0); g.addColorStop(0, 'rgba(239,75,6,0.55)'); g.addColorStop(0.5, 'rgba(255,150,80,0.95)'); g.addColorStop(1, 'rgba(239,75,6,0.55)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(lo, y + 2, hi - lo, 18, 9); ctx.fill(); }
    ctx.fillStyle = '#FFF3E6'; [lo, hi].forEach((cx) => { ctx.beginPath(); ctx.roundRect(cx - 3, y - 6, 6, 34, 3); ctx.fill(); });
    O.text('LOW', lo, y + 48, 14, SOFT, 800, 'center', 0.9, 'Inter', 3); if (grow > 0.6) O.text('HIGH', hi, y + 48, 14, SOFT, 800, 'center', P(grow, 0.6, 1) * 0.9, 'Inter', 3);
    ctx.restore(); return { lo, hi };
  }
  function demoTag(x, y, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.beginPath(); ctx.roundRect(x, y - 13, 92, 26, 13); ctx.fill();
    O.text('demo', x + 46, y + 1, 15, '#FFE4CC', 800, 'center', 1, 'Inter', 3); ctx.restore(); }
  function drawingIcon(x, y, a) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#F4EBDD'; ctx.beginPath(); ctx.roundRect(x, y, 92, 70, 6); ctx.fill();
    ctx.strokeStyle = '#5A2A12'; ctx.lineWidth = 2.5; ctx.strokeRect(x + 12, y + 12, 68, 46); ctx.beginPath(); ctx.moveTo(x + 46, y + 12); ctx.lineTo(x + 46, y + 40); ctx.moveTo(x + 12, y + 34); ctx.lineTo(x + 46, y + 34);
    ctx.moveTo(x + 46, y + 26); ctx.lineTo(x + 80, y + 26); ctx.stroke(); ctx.restore(); }
  function specIcon(x, y, a) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#F4EBDD'; ctx.beginPath(); ctx.roundRect(x + 10, y - 6, 72, 82, 6); ctx.fill();
    for (let i = 0; i < 5; i++) { ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.arc(x + 24, y + 9 + i * 14, 3.5, 0, 7); ctx.fill(); ctx.fillStyle = '#9C7A62'; ctx.fillRect(x + 32, y + 6 + i * 14, 38 - (i % 2) * 10, 5); }
    ctx.restore(); }

  function draw(t) {
    if (!inWin(t)) return;
    const f = fo(t);
    env.chapterCard(t, 1, 'What it estimates', from + 0.4);

    // ---- S1_1: the calculator card with the estimate range (until S1_3 takes over)
    const ca = P(t, B.s1 + 0.6, B.s1 + 1.1) * (1 - P(t, B.s3 - 0.4, B.s3)) * f;
    if (ca > 0) {
      const y0 = t < from + 3.6 ? 300 : 300; env.card(70, y0, 660, 250, ca); ctx.save(); ctx.globalAlpha *= ca;
      O.text('COST CALCULATOR', 110, y0 + 45, 22, SOFT, 800, 'left', 1, 'Inter', 5);
      O.text('A rough construction estimate', 110, y0 + 95, 44, INK, 700, 'left', 1, 'Cormorant');
      O.text('ESTIMATE RANGE', 110, y0 + 145, 16, SOFT, 800, 'left', 1, 'Inter', 4); ctx.restore();
      rangeBar(110, y0 + 165, 580, ca, P(t, B.estimate - 0.1, B.estimate + 1.0));
      demoTag(598, y0 + 145, ca * P(t, B.estimate + 0.4, B.estimate + 0.8));
      if (t > B.estimate - 0.1) env.ring([400, y0 + 176], t, B.estimate, BRAND.orange, 14, 120);
    }
    // ---- S1_2: stamp card "PLANNING TOOL · NOT A QUOTE"
    const sa = P(t, B.planning - 0.15, B.planning + 0.1) * (1 - P(t, B.s3 - 0.4, B.s3)) * f;
    if (sa > 0) {
      const e = P(t, B.planning - 0.15, B.planning + 0.35), sc = U.lerp(1.3, 1, U.easeOut(e));
      ctx.save(); ctx.globalAlpha *= sa; ctx.translate(400, 660); ctx.rotate(-0.06); ctx.scale(sc, sc);
      ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 5; ctx.fillStyle = 'rgba(74,32,12,0.9)'; ctx.beginPath(); ctx.roundRect(-300, -52, 600, 104, 16); ctx.fill(); ctx.stroke();
      O.text('PLANNING TOOL', 0, -12, 40, INK, 800, 'center', 1, 'Inter', 4);
      O.text('· NOT A QUOTE ·', 0, 30, 26, BRAND.orange, 800, 'center', P(t, B.quote - 0.15, B.quote + 0.2), 'Inter', 6);
      ctx.restore();
    }
    // ---- S1_3: two moments as a 2-step timeline
    const ta = P(t, B.s3 - 0.2, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)) * f;
    if (ta > 0) {
      const s1a = P(t, B.start - 0.3, B.start + 0.2), s2a = P(t, B.later - 0.3, B.later + 0.2);
      const hh = 250 + 240 * U.easeOut(s2a);
      env.card(70, 300, 660, hh, ta); ctx.save(); ctx.globalAlpha *= ta;
      O.text('USEFUL IN TWO MOMENTS', 110, 345, 22, SOFT, 800, 'left', 1, 'Inter', 5);
      // vertical timeline spine
      ctx.strokeStyle = 'rgba(255,222,190,0.45)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(128, 390); ctx.lineTo(128, 390 + (hh - 120) * Math.max(s1a, 0.2)); ctx.stroke();
      // step 1
      if (s1a > 0) { ctx.save(); ctx.globalAlpha *= s1a; ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.arc(128, 400, 16, 0, 7); ctx.fill(); O.text('1', 128, 401, 18, '#fff', 800, 'center', 1, 'Inter');
        O.text('At the start', 162, 398, 38, INK, 700, 'left', 1, 'Cormorant'); O.text('SET A REALISTIC BUDGET RANGE', 164, 432, 15, SOFT, 800, 'left', 1, 'Inter', 3); ctx.restore();
        rangeBar(164, 456, 520, ta * s1a, P(t, B.budget - 0.3, B.range ? B.range : B.budget + 0.9));
        demoTag(592, 432, ta * s1a * P(t, B.budget, B.budget + 0.4)); }
      // step 2: three quote cards line up against the range bar
      if (s2a > 0) { ctx.save(); ctx.globalAlpha *= s2a; ctx.fillStyle = TEAL; ctx.beginPath(); ctx.arc(128, 550, 16, 0, 7); ctx.fill(); O.text('2', 128, 551, 18, '#fff', 800, 'center', 1, 'Inter');
        O.text('Later', 162, 548, 38, INK, 700, 'left', 1, 'Cormorant'); O.text('SENSE-CHECK CONTRACTOR QUOTES', 164, 582, 15, SOFT, 800, 'left', 1, 'Inter', 3); ctx.restore();
        const rb = rangeBar(164, 606, 520, ta * s2a, 1);
        const lo = 164 + 520 * 0.28, hi = 164 + 520 * 0.72;
        [['A', lo + (hi - lo) * 0.12], ['B', lo + (hi - lo) * 0.88], ['C', 164 + 520 * 0.08]].forEach(([q, qx], i) => {
          const qa = P(t, B.contractors - 0.6 + i * 0.35, B.contractors - 0.2 + i * 0.35) * ta; if (qa <= 0) return;
          const inside = qx >= lo && qx <= hi, col = inside ? TEAL : BRAND.orange, yy = 680 - 18 * (1 - U.easeOut(qa));
          ctx.save(); ctx.globalAlpha *= qa; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(qx, 632); ctx.lineTo(qx, yy - 4); ctx.stroke();
          ctx.fillStyle = 'rgba(255,240,225,0.95)'; ctx.beginPath(); ctx.roundRect(qx - 40, yy, 80, 42, 10); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
          O.text('QUOTE ' + q, qx, yy + 22, 14, '#4A2410', 800, 'center', 1, 'Inter', 2); ctx.restore();
          if (!inside) { const ka = P(t, B.contractors + 0.6, B.contractors + 1.0) * ta; if (ka > 0) O.tag('ask why', qx + 20, yy + 66, 22, '#fff', BRAND.orange, ka, U.backOut(ka)); }
        });
      }
      ctx.restore();
    }
    // ---- S1_4: a real quote still needs a drawing + a clear specification
    const qa = P(t, B.s4 - 0.2, B.s4 + 0.3) * f;
    if (qa > 0) {
      env.card(70, 300, 660, 300, qa); ctx.save(); ctx.globalAlpha *= qa;
      O.text('A REAL QUOTE STILL NEEDS', 110, 345, 22, SOFT, 800, 'left', 1, 'Inter', 5); ctx.restore();
      const da = P(t, B.drawing - 0.2, B.drawing + 0.3) * qa, pa = P(t, B.spec - 0.2, B.spec + 0.3) * qa;
      if (da > 0) { drawingIcon(120, 400 - 14 * (1 - U.easeOut(da)), da); O.text('a drawing', 166, 510, 36, INK, 700, 'center', da, 'Cormorant'); env.ring([166, 435], t, B.drawing, BRAND.orange, 12, 90); }
      if (da > 0 && pa > 0) O.text('+', 365, 440, 60, BRAND.orange, 700, 'center', pa, 'Cormorant');
      if (pa > 0) { specIcon(470, 400 - 14 * (1 - U.easeOut(pa)), pa); O.text('a clear specification', 516, 510, 36, INK, 700, 'center', pa, 'Cormorant'); env.ring([516, 435], t, B.spec, BRAND.orange, 12, 90); }
      if (pa > 0) O.text('SAME SCOPE · SAME FINISHES', 110, 565, 15, SOFT, 800, 'left', pa * P(t, B.spec + 0.5, B.spec + 0.9), 'Inter', 3);
    }
  }

  return { from, to, keys, update, draw, words: ['calculator', 'estimate', 'planning', 'quote', 'two', 'start', 'budget', 'range', 'later', 'sense-check', 'contractors', 'drawing', 'specification'] };
};
