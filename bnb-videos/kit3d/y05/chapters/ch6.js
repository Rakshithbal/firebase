// Y05 chapter 6 — Practical balance (S6_1…S6_5).
// Limits appear as tags around the plot (plot shape, road direction — the road wobbles between sides — setbacks, budget), a "talk to your consultant" card,
// then a 2D balance scale (tradition vs structure · light · air · safe drainage) tips and settles level while the house shows strong walls, warm windows and air,
// and a checklist builds. House framed right, cards left.
export default function (env) {
  const { THREE, U, HOLD, tl, house, ov, O, ctx, BRAND, INK, RD } = env;
  const from = tl.start('S6_1') - 0.4, to = tl.start('S7_1') - 0.4;
  const L = (id) => tl.start(id), Lw = (id, w) => tl.word(id, w);
  const tShape = Lw('S6_2', 'shape'), tRoad = Lw('S6_2', 'road'), tSet = Lw('S6_2', 'setbacks'), tBud = Lw('S6_2', 'budget');
  const tCons = Lw('S6_3', 'consultant'), tNever = Lw('S6_4', 'never'), tStruct = Lw('S6_4', 'structure'), tDay = Lw('S6_4', 'daylight'), tAir = Lw('S6_4', 'air'), tDrain = Lw('S6_4', 'drainage');
  const tStrong = Lw('S6_5', 'strong'), tFound = Lw('S6_5', 'foundation');
  const prog = U.prog, on = (t) => t >= from && t < to;

  // ---- 3D: air arrows through the house (cross-ventilation), hidden outside the window
  const air = [ov.arrow([-2, 9, 2.6], [32, 9, 2.6], BRAND.orange, 0.16), ov.arrow([-2, 31, 2.6], [32, 31, 2.6], BRAND.orange, 0.16), ov.arrow([18, 1, 2.6], [18, 41, 2.6], BRAND.orange, 0.16)];

  // ---- camera: whole plot right of centre, slow pushes; a little closer for the balance part
  const A = { s: 13.2, yaw: -0.78, pitch: 0.80, tx: 1230, ty: 600 }, A2 = { s: 13.8, yaw: -0.84, pitch: 0.80, tx: 1230, ty: 600 };
  const B = { s: 14.2, yaw: -0.9, pitch: 0.78, tx: 1280, ty: 610 }, B2 = { s: 15, yaw: -0.96, pitch: 0.78, tx: 1280, ty: 610 };
  const keys = [HOLD(from + 0.8, A), HOLD(tCons - 0.5, A2), HOLD(tNever + 0.6, B), HOLD(to + 0.6, B2)];

  function update(t) {
    if (!on(t)) { air.forEach((a) => a.set(0)); return; }
    const fade = 1 - prog(t, to - 0.6, to);
        // structure · light · air
    house.glowWalls(0.9 * prog(t, tStruct - 0.1, tStruct + 0.5) * fade);
    house.glowWindows(0.7 * prog(t, tDay - 0.1, tDay + 0.5) * fade);
    air.forEach((a, i) => a.set(prog(t, tAir - 0.1 + i * 0.25, tAir + 0.8 + i * 0.25) * fade));
  }

  // ---- 2D helpers
  function tag(s, p, t, t0, t1, bg = env.DEEP) { const a = prog(t, t0, t0 + 0.25) * (1 - prog(t, t1 - 0.3, t1)); if (a <= 0) return; O.tag(s, p[0], p[1], 32, '#fff', bg, a, U.backOut(Math.min(1, a))); }
  const P = (x, y, z = 0) => env.scr(x, y, z);
  function dashedRect(pts, col, a, e) {   // pts = plan corners; draws a dashed outline progressively
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.setLineDash([14, 10]); ctx.lineDashOffset = 0;
    const sp = pts.map((p) => P(...p)); let total = 0; const seg = sp.map((p, i) => { const q = sp[(i + 1) % sp.length]; const d = Math.hypot(q[0] - p[0], q[1] - p[1]); total += d; return d; });
    let left = total * e; ctx.beginPath(); ctx.moveTo(sp[0][0], sp[0][1]);
    for (let i = 0; i < sp.length && left > 0; i++) { const q = sp[(i + 1) % sp.length], k = Math.min(1, left / seg[i]); ctx.lineTo(sp[i][0] + (q[0] - sp[i][0]) * k, sp[i][1] + (q[1] - sp[i][1]) * k); left -= seg[i]; }
    ctx.stroke(); ctx.restore(); }

  // balance scale in a dark-glass panel; tilt angle settles like a damped spring
  function scale(t, a) {
    const x = 70, y = 300, w = 640, h = 330; env.card(x, y, w, h, a); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    O.text('KEEP THE BALANCE', x + 40, y + 50, 24, '#FFB37E', 800, 'left', 1, 'Inter', 6);
    // tilt: tips left (tradition heavy) on "never", then the right pan fills item by item and it settles level with a soft wobble
    const t0 = tNever - 0.2; const fill = [tStruct, tDay, tAir, tDrain].reduce((s, tt) => s + prog(t, tt - 0.1, tt + 0.4), 0) / 4;
    const tip = -0.22 * prog(t, t0, t0 + 0.6) * (1 - fill);
    const settle = t > tDrain ? 0.05 * Math.exp(-2.6 * (t - tDrain - 0.4)) * Math.sin(7 * (t - tDrain - 0.4)) * prog(t, tDrain + 0.4, tDrain + 0.5) : 0;
    const ang = tip + settle;
    const cx = x + w / 2, cy = y + 120, arm = 170;
    // post + base
    ctx.fillStyle = '#E9C9A6'; ctx.fillRect(cx - 5, cy, 10, 150); ctx.beginPath(); ctx.roundRect(cx - 70, cy + 145, 140, 14, 7); ctx.fill();
    ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.arc(cx, cy, 11, 0, 7); ctx.fill();
    // beam
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); ctx.fillStyle = '#F6E2CB'; ctx.beginPath(); ctx.roundRect(-arm, -5, 2 * arm, 10, 5); ctx.fill(); ctx.restore();
    // pans hang straight down from the beam ends
    const ends = [-1, 1].map((sgn) => [cx + sgn * arm * Math.cos(ang), cy + sgn * arm * Math.sin(ang)]);
    const pan = ([px, py], label, sub, col, k) => {
      ctx.strokeStyle = 'rgba(246,226,203,0.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 55, py + 70); ctx.moveTo(px, py); ctx.lineTo(px + 55, py + 70); ctx.stroke();
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(px - 75, py + 70); ctx.lineTo(px + 75, py + 70); ctx.quadraticCurveTo(px, py + 112, px - 75, py + 70); ctx.fill();
      O.text(label, px, py + 136, 28, INK, 700, 'center', k, 'Cormorant'); if (sub) O.text(sub, px, py + 166, 17, '#FFB37E', 800, 'center', k, 'Inter', 2); };
    pan(ends[0], 'tradition', '', '#C9A27C', 1);
    pan(ends[1], 'structure · light · air', fill > 0.7 ? 'SAFE DRAINAGE' : '', BRAND.orange, prog(t, tStruct - 0.3, tStruct + 0.2));
    if (t > tDrain + 1.2) O.text('✓ LEVEL', x + w - 40, y + 50, 22, '#7FD1C3', 800, 'right', prog(t, tDrain + 1.2, tDrain + 1.6), 'Inter', 6);
    ctx.restore();
  }

  function draw(t) {
    if (!on(t)) return;
    const fade = 1 - prog(t, to - 0.5, to);
    ctx.save(); ctx.globalAlpha *= fade;
    env.chapterCard(t, 6, 'Practical balance', from + 0.4);
    // S6_1–S6_2: limits around the plot
    const lim0 = L('S6_1') + 0.2, limEnd = tCons - 0.3;
    if (t < limEnd + 0.3) {
      // plot shape: the plot boundary traces itself
      const ps = prog(t, tShape - 0.3, tShape + 0.8) * (1 - prog(t, limEnd - 0.3, limEnd));
      if (ps > 0) dashedRect([[0, 0], [30, 0], [30, 40], [0, 40]], BRAND.orange, ps, prog(t, tShape - 0.3, tShape + 0.8));
      // setbacks: the house footprint inside the plot, teal
      const sb = prog(t, tSet - 0.2, tSet + 0.6) * (1 - prog(t, limEnd - 0.3, limEnd));
      if (sb > 0) dashedRect([[1, 4], [29, 4], [29, 38], [1, 38]], '#7FD1C3', sb, prog(t, tSet - 0.2, tSet + 0.8));
      tag('plot shape', P(2, 40, 0.5), t, tShape - 0.2, limEnd, BRAND.orange);
      tag('road direction', P(27, -3, 0.5), t, tRoad, limEnd); env.ring(P(15, -4, 0.3), t, tRoad, BRAND.orange, 20, 140);
      tag('setbacks', P(30, 22, 0.5), t, tSet, limEnd, '#2E8B7E');
      tag('budget', P(15, 20, 7), t, tBud, limEnd);
      // a small "limits" card on the left
      const la = prog(t, lim0, lim0 + 0.4) * (1 - prog(t, limEnd - 0.3, limEnd));
      if (la > 0) { env.card(70, 300, 560, 150, la); O.text('EVERY PLOT HAS LIMITS', 110, 350, 24, '#FFB37E', 800, 'left', la, 'Inter', 6); O.text('Not every rule will fit', 110, 405, 48, INK, 700, 'left', la, 'Cormorant'); }
    }
    // S6_3: consultant card
    const ca = prog(t, L('S6_3') - 0.1, L('S6_3') + 0.3) * (1 - prog(t, tNever - 0.4, tNever));
    if (ca > 0) { env.card(70, 300, 600, 170, ca); O.text('WHEN SOMETHING CAN\'T FIT', 110, 350, 24, '#FFB37E', 800, 'left', ca, 'Inter', 6);
      O.text('Talk to your consultant', 110, 405, 50, INK, 700, 'left', ca, 'Cormorant'); O.text('ASK ABOUT ALTERNATIVES', 112, 445, 20, '#FFB37E', 800, 'left', ca * prog(t, tCons, tCons + 0.4), 'Inter', 4);
      env.ring([140, 405], t, tCons, BRAND.orange, 10, 120); }
    // S6_4–S6_5: balance scale, then the checklist under it
    const sa = prog(t, tNever - 0.2, tNever + 0.3);
    if (sa > 0) scale(t, sa);
    const items = [['Sound structure', tStruct], ['Daylight', tDay], ['Fresh air', tAir], ['Safe drainage', tDrain]];
    const ka = prog(t, tStruct - 0.3, tStruct + 0.1);
    if (ka > 0) { const y0 = 660; env.card(70, y0, 640, 170, ka);
      items.forEach(([s, t0], i) => { const k = ka * prog(t, t0 - 0.15, t0 + 0.25); if (k <= 0) return; const x = 110 + (i % 2) * 300, y = y0 + 55 + Math.floor(i / 2) * 62;
        ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.arc(x + 14, y, 15, 0, 7); ctx.fill(); O.text('✓', x + 14, y + 1, 22, '#fff', 800, 'center', 1, 'Inter');
        O.text(s, x + 42, y, 38, INK, 700, 'left', 1, 'Cormorant'); ctx.restore(); env.ring([x + 14, y], t, t0, BRAND.orange, 6, 40); }); }
    // house tags on the 3D cues
    tag('strong walls', P(15, 38.5, 6), t, tStruct, L('S6_5') + 0.2, BRAND.orange);
    tag('bright · airy', P(15, 20, 6.5), t, tStrong, to - 0.3, '#2E8B7E');
    ctx.restore();
  }
  return { from, to, keys, update, draw, words: ['limits', 'consultant', 'alternatives', 'never', 'structure', 'daylight', 'air', 'drainage', 'strong', 'bright', 'airy'] };
}
