// Y04 chapter 6 — Questions to ask before you finalise. A numbered question list grows on the left (5 questions, on S6_2..S6_6);
// the house is framed right and the camera turns between held framings, each question lighting up one part of the front:
//   1 hard afternoon sun → low western sun on its arc, the fins glow orange
//   2 rainwater          → a short shower, teal drops thrown clear off the entrance canopy's drip edge
//   3 fixing + upkeep    → close-up of the stone bay with a small exploded fixing diagram (2D)
//   4 night look         → quick dusk, wall wash + fin uplights + entrance light
//   5 can the mason build it → close-up of a window sunshade with a trowel + spirit level icon
// S6_7 pulls back to the full front in daylight with the footer "Good answers = a front that lasts".
export default function (env) {
  const { THREE, U, BRAND, tl, H, O, ctx, HOLD } = env;
  const s = (i) => tl.start('S6_' + i);
  const from = s(1) - 0.4, to = tl.start('S7_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const TEAL = '#2FB8A6';
  const Q = [
    ['Which side gets the hard afternoon sun?', 'AND HOW IS IT SHADED', s(2)],
    ['Where does the rainwater go?', 'ROOF AND SUNSHADES', s(3)],
    ['How is each finish fixed?', "AND WHAT'S THE UPKEEP", s(4)],
    ['Does it look right at night?', 'WHERE DO THE LIGHTS GO', s(5)],
    ['Can our mason build it neatly?', 'OR DOES IT NEED A SPECIALIST', s(6)],
  ];
  const END = s(7);

  // fins glow: the fins share one material — find it once
  let finMat = null; H.fins.g.traverse((o) => { if (o.isMesh && !finMat) finMat = o.material; });
  const finEm0 = finMat ? finMat.emissive.clone() : null, finEi0 = finMat ? finMat.emissiveIntensity : 0, ORANGE = new THREE.Color(BRAND.orange);

  const keys = [
    HOLD(from, { s: 24, yaw: -0.42, pitch: 1.1, tx: 1180, ty: 620 }),
    HOLD(s(2) - 0.6, { s: 24.5, yaw: -0.36, pitch: 1.1, tx: 1180, ty: 620 }),
    // 1 sun side: turn to face the front square-on, sun arc over the roof
    HOLD(s(2) + 0.5, { s: 23, yaw: -0.12, pitch: 1.08, tx: 1200, ty: 660 }),
    HOLD(s(3) - 0.5, { s: 23.8, yaw: -0.08, pitch: 1.08, tx: 1200, ty: 660 }),
    // 2 rain: close on the entrance canopy
    HOLD(s(3) + 0.6, { s: 40, yaw: -0.38, pitch: 1.08, tx: 1240, ty: 560, fx: 12.5, fz: 8.5 }),
    HOLD(s(4) - 0.5, { s: 42, yaw: -0.42, pitch: 1.08, tx: 1240, ty: 560, fx: 12.5, fz: 8.5 }),
    // 3 fixing: turn to the stone bay on the left
    HOLD(s(4) + 0.7, { s: 40, yaw: -0.82, pitch: 1.06, tx: 1420, ty: 560, fx: 4, fz: 9 }),
    HOLD(s(5) - 0.5, { s: 42, yaw: -0.86, pitch: 1.06, tx: 1420, ty: 560, fx: 4, fz: 9 }),
    // 4 night: pull back, a little from the left
    HOLD(s(5) + 0.6, { s: 25, yaw: -0.6, pitch: 1.1, tx: 1180, ty: 630 }),
    HOLD(s(6) - 0.5, { s: 26, yaw: -0.56, pitch: 1.1, tx: 1180, ty: 630 }),
    // 5 mason: close on the ground-floor sunshade of column A
    HOLD(s(6) + 0.6, { s: 48, yaw: -0.32, pitch: 1.06, tx: 1520, ty: 600, fx: 18.3, fz: 9.5 }),
    HOLD(END - 0.5, { s: 51, yaw: -0.3, pitch: 1.06, tx: 1520, ty: 600, fx: 18.3, fz: 9.5 }),
    // close: the full front in daylight
    HOLD(END + 0.7, { s: 23, yaw: -0.48, pitch: 1.1, tx: 1180, ty: 630 }),
    HOLD(to, { s: 24, yaw: -0.44, pitch: 1.1, tx: 1180, ty: 630 }),
  ];

  const night = (t) => U.prog(t, s(5) + 0.1, s(5) + 1.0) * (1 - U.prog(t, s(6) - 0.2, s(6) + 0.6));

  return {
    from, to, keys,
    update(t) {
      if (finMat && t > from - 1 && t < to + 1) { const g = inWin(t) ? U.prog(t, s(2) + 0.6, s(2) + 1.2) * (1 - U.prog(t, s(3) - 0.4, s(3))) : 0;
        finMat.emissive.copy(finEm0).lerp(ORANGE, g); finMat.emissiveIntensity = finEi0 + 0.7 * g; }
      if (!inWin(t)) return;
      // 1 sun: low western sun, arc visible
      const q1 = U.prog(t, s(2), s(2) + 1.2) * (1 - U.prog(t, s(3) - 0.4, s(3) + 0.4));
      env.sun(0.8 + 0.12 * q1); env.arc.sun.setAlpha(q1);
      // 2 rain + drip edge throwing water clear
      const r = U.prog(t, s(3) + 0.1, s(3) + 0.7) * (1 - U.prog(t, s(4) - 0.4, s(4) + 0.2));
      env.rain(r * 0.85); env.roDrip.drip.set(t, r);
      // 4 night lights
      const n = night(t); env.night(0.8 * n); const L = U.prog(t, s(5) + 0.6, s(5) + 1.3) * (1 - U.prog(t, s(6) - 0.3, s(6) + 0.4));
      H.lights.wallWash.set(L); H.lights.finUplights.set(L); H.lights.entrance.set(L);
    },
    draw(t) {
      if (!inWin(t)) return;
      env.chapterCard(t, 6, 'Questions to ask', from + 0.4);
      const fade = 1 - U.prog(t, to - 0.6, to - 0.1);
      // the growing question list
      const shown = Q.filter(([, , t0]) => t > t0 - 0.25).length;
      const ca = U.prog(t, s(2) - 0.4, s(2)) * fade;
      if (ca > 0 && shown) {
        const foot = U.prog(t, END + 0.3, END + 0.8);
        const hgt = 96 + 76 * shown + 80 * foot;
        env.card(70, 300, 640, hgt, ca);
        O.text('ASK BEFORE YOU FINALISE', 110, 345, 22, '#FFB37E', 800, 'left', ca, 'Inter', 6);
        Q.forEach(([q, sub, t0], i) => { const a = ca * U.prog(t, t0 - 0.25, t0 + 0.2); if (a <= 0) return;
          const y = 405 + i * 76, cur = t >= t0 - 0.25 && (i === Q.length - 1 ? t < END : t < Q[i + 1][2] - 0.25);
          const e = U.easeOut(U.prog(t, t0 - 0.25, t0 + 0.3));
          ctx.save(); ctx.globalAlpha *= a; ctx.translate(-24 * (1 - e), 0);
          ctx.fillStyle = cur ? BRAND.orange : 'rgba(255,222,190,0.22)'; ctx.beginPath(); ctx.arc(128, y + 4, 19, 0, 7); ctx.fill();
          ctx.restore();
          O.text(String(i + 1), 128 - 24 * (1 - e), y + 5, 22, cur ? '#fff' : '#FFD9BC', 800, 'center', a, 'Inter');
          O.text(q, 166 - 24 * (1 - e), y - 4, 32, cur ? env.INK : 'rgba(255,240,228,0.72)', 700, 'left', a, 'Cormorant');
          O.text(sub, 168 - 24 * (1 - e), y + 26, 15, cur ? '#FFB37E' : 'rgba(255,179,126,0.5)', 800, 'left', a, 'Inter', 3);
          if (t >= t0 && t < t0 + 0.6) env.ring([128, y + 4], t, t0, BRAND.orange, 10, 60); });
        if (foot > 0) { const y = 405 + shown * 76 + 14; ctx.save(); ctx.globalAlpha *= ca * foot; ctx.fillStyle = 'rgba(255,222,190,0.25)'; ctx.fillRect(110, y - 26, 560, 2); ctx.restore();
          O.text('Good answers = a front that lasts', 110, y + 14, 34, env.INK, 700, 'left', ca * foot, 'Cormorant'); }
      }
      // 1: tag on the fins
      const a1 = U.prog(t, s(2) + 0.8, s(2) + 1.2) * (1 - U.prog(t, s(3) - 0.5, s(3) - 0.1));
      if (a1 > 0) { const p = env.scr(24.5, 3.3, 17); O.tag('fins take the low sun', p[0], p[1] - 40, 28, '#fff', BRAND.orange, a1, U.backOut(a1)); }
      // 2: tag on the drip edge
      const a2 = U.prog(t, s(3) + 0.8, s(3) + 1.2) * (1 - U.prog(t, s(4) - 0.5, s(4) - 0.1));
      if (a2 > 0) { const p = env.scr(12.3, 1.6, 10.4); O.tag('drip edge throws it clear', p[0], p[1] - 70, 28, '#fff', TEAL, a2, U.backOut(a2)); }
      // 3: exploded fixing diagram next to the stone bay
      const a3 = U.prog(t, s(4) + 0.9, s(4) + 1.4) * (1 - U.prog(t, s(5) - 0.5, s(5) - 0.1));
      if (a3 > 0) drawFixing(env.scr(2.2, 5, 9), t, a3);
      // 4: tag at the entrance light
      const a4 = U.prog(t, s(5) + 1.2, s(5) + 1.6) * (1 - U.prog(t, s(6) - 0.5, s(6) - 0.1));
      if (a4 > 0) { const p = env.scr(12.3, 3, 11.5); O.tag('a few warm lights, placed well', p[0], p[1] - 60, 28, '#fff', BRAND.orange, a4, U.backOut(a4)); }
      // 5: trowel + level beside the sunshade
      const a5 = U.prog(t, s(6) + 0.9, s(6) + 1.4) * (1 - U.prog(t, END - 0.4, END));
      if (a5 > 0) drawTools(env.scr(16.2, 3, 9.6), t, a5);
    },
    words: ['afternoon', 'rainwater', 'fixed', 'maintenance', 'night', 'lights', 'mason', 'specialist', 'ten'],
  };

  // a small exploded view: stone panel ← dashed lines ← anchors + bracket ← wall
  function drawFixing(p, t, a) {
    const x = 790, y = 400, e = U.easeOut(a);
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(1.4, 1.4); ctx.translate(-x, -y);
    env.card(x - 20, y - 60, 300, 300, 1);
    O.text('HOW IS IT FIXED?', x + 130, y - 22, 18, '#FFB37E', 800, 'center', 1, 'Inter', 4);
    const gap = 26 * e;
    // wall
    ctx.fillStyle = '#EADBC6'; ctx.fillRect(x + 190 + gap, y + 10, 40, 180);
    // bracket + anchors
    ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 6; ctx.lineCap = 'round';
    [50, 140].forEach((dy) => { ctx.beginPath(); ctx.moveTo(x + 185, y + dy); ctx.lineTo(x + 140, y + dy); ctx.lineTo(x + 140, y + dy + 22); ctx.stroke();
      ctx.fillStyle = '#FFD9BC'; ctx.beginPath(); ctx.arc(x + 196 + gap * 0.5, y + dy, 6, 0, 7); ctx.fill(); });
    // stone panel
    ctx.fillStyle = '#C9AE8E'; ctx.fillRect(x + 30 - gap, y, 90, 200); ctx.strokeStyle = 'rgba(80,40,15,0.5)'; ctx.lineWidth = 2;
    for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x + 30 - gap, y + k * 50); ctx.lineTo(x + 120 - gap, y + k * 50); ctx.stroke(); }
    // dashed assembly lines
    ctx.setLineDash([6, 6]); ctx.strokeStyle = 'rgba(255,222,190,0.8)'; ctx.lineWidth = 2;
    [50, 140].forEach((dy) => { ctx.beginPath(); ctx.moveTo(x + 120 - gap, y + dy); ctx.lineTo(x + 140, y + dy); ctx.moveTo(x + 185, y + dy); ctx.lineTo(x + 190 + gap, y + dy); ctx.stroke(); });
    ctx.setLineDash([]);
    O.text('panel · fixing · wall', x + 130, y + 222, 20, 'rgba(255,240,228,0.85)', 700, 'center', 1, 'Inter'); ctx.restore();
  }
  // trowel + spirit level icons on a small card
  function drawTools(p, t, a) {
    const x = 790, y = 400, e = U.backOut(a);
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(1.4, 1.4); ctx.translate(-x, -y); env.card(x - 15, y, 280, 190, 1); ctx.save();
    ctx.translate(x + 125, y + 80); ctx.scale(e, e);
    // spirit level
    ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.roundRect(-95, -45, 190, 30, 8); ctx.fill();
    ctx.fillStyle = '#BFF2E6'; ctx.beginPath(); ctx.roundRect(-18, -38, 36, 16, 8); ctx.fill(); ctx.fillStyle = '#4A2410'; ctx.beginPath(); ctx.arc(2 * Math.sin(t * 3), -30, 4, 0, 7); ctx.fill();
    // trowel
    ctx.fillStyle = '#EADBC6'; ctx.beginPath(); ctx.moveTo(-70, 40); ctx.lineTo(10, 40); ctx.lineTo(-30, 5); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#EADBC6'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-30, 10); ctx.lineTo(-10, -5); ctx.lineTo(30, -5); ctx.stroke();
    ctx.fillStyle = '#8A5A3A'; ctx.beginPath(); ctx.roundRect(28, -12, 50, 14, 6); ctx.fill();
    ctx.restore();
    O.text('simple enough to build neatly', x + 125, y + 160, 17, 'rgba(255,240,228,0.9)', 700, 'center', 1, 'Inter'); ctx.restore();
  }
}
