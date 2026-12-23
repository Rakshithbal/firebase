// Y02 chapter 6 — Questions to ask your architect. A dark-glass card on the left grows as the five questions are asked
// (current one highlighted, earlier ones ticked); each question lights its part of the duplex framed on the right.
// Camera: one held whole-house framing (house right, card left) with small slow pushes per question, then back.
export default function (env) {
  const { THREE, U, BRAND, tl, house, ov, O, ctx, HOLD, smooth, W } = env;
  const s = (i) => tl.start('S6_' + i);
  const from = s(1) - 0.4, to = tl.start('S7_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const foot = env.plan.foot || [2, 5, 28, 37], [fx0, fy0, fx1, fy1] = foot;
  const ORANGE = new THREE.Color(BRAND.orange), BLUE = '#3B7FC4';
  const glowMat = (color, op = 1) => new THREE.MeshStandardMaterial({ color, roughness: 0.5, emissive: new THREE.Color(color), emissiveIntensity: 0.6, transparent: op < 1, opacity: op, depthWrite: op >= 1 });
  const add = (m) => { m.visible = false; house.root.add(m); return m; };
  const boxAt = (w, h, d, mat, x, y, z) => { const m = add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); m.position.copy(W(x, y, z)); return m; };

  // Q1 foundation: orange plinth frame around the footprint + columns through both floors
  const plinthMat = glowMat(BRAND.orange);
  const plinth = [[(fx0 + fx1) / 2, fy0 - 0.35, fx1 - fx0 + 1.4, 0.7], [(fx0 + fx1) / 2, fy1 + 0.35, fx1 - fx0 + 1.4, 0.7], [fx0 - 0.35, (fy0 + fy1) / 2, 0.7, fy1 - fy0], [fx1 + 0.35, (fy0 + fy1) / 2, 0.7, fy1 - fy0]]
    .map(([x, y, w, d]) => boxAt(w, 0.5, d, plinthMat, x, y, 0.25));
  const cols = ov.columns([[fx0, fy0], [17, fy0], [fx1, fy0], [fx0, 18], [fx1, 18], [fx0, 27], [fx1, 27], [fx0, fy1], [16, fy1], [fx1, fy1]], 15.2, 0.45, BRAND.orange);
  // Q2 stacked pipe: one straight blue line down through both toilets, then out to the drain
  const pipe = ov.pipe([[27.2, 35.8, 15.4], [27.2, 35.8, 0.3], [27.2, 38.6, 0.3], [27.2, 41.5, 0.3]], BLUE, 0.42);
  // Q3 side stair: the stair core glows through both floors; an arrow climbs it from the front, bypassing the living room
  const stairMat = glowMat(BRAND.orange, 0.32); stairMat.emissiveIntensity = 0.55; stairMat.opacity = 0.45;
  const stairCore = boxAt(28 - 17 - 0.6, 15, 13 - 5 - 0.6, stairMat, 22.5, 9, 7.5);
  const climb = ov.arrow([22.5, -2.5, 1.2], [22.5, 10.5, 12.5], BRAND.orange, 0.26);
  // Q4 cross-windows: the back-right room has windows on two walls (back y = 37, side x = 28) — glow both, on both floors
  const winMat = glowMat('#FFB85C');
  const wins = [];
  [0, 10].forEach((z0) => { wins.push(boxAt(5.2, 2.6, 0.35, winMat, 22.5, fy1 + 0.25, z0 + 3.0)); wins.push(boxAt(0.35, 2.6, 4.2, winMat, fx1 + 0.25, 32, z0 + 3.0)); });
  const breeze = ov.arrow([22.5, 39.5, 13.6], [31, 30.5, 13.6], BRAND.orange, 0.2);
  // Q5 roof ghost: dashed ghost storey on the roof
  const ghost = ov.ghostStorey(foot, 15.6);

  const T = { q1: s(2), q2: s(3), q3: s(4), q4: s(5), q5: s(6), g1: s(7), g2: s(8) };
  const QS = [['How many floors is the foundation for?', T.q1, T.q2], ['Are the upstairs pipes stacked?', T.q2, T.q3], ['Upstairs without crossing the living?', T.q3, T.q4],
    ['Which rooms get windows on two sides?', T.q4, T.q5], ['What changes with a roof room?', T.q5, T.g1]];

  // camera: house right, card left; slow small pushes per question, then back
  const M = { s: 14.6, yaw: -1.05, pitch: 0.88, tx: 1290, ty: 600 }, Mb = { s: 14.9, yaw: -1.08, pitch: 0.88, tx: 1290, ty: 600 };
  const P1 = { s: 15.6, yaw: -1.02, pitch: 0.94, tx: 1290, ty: 560 }, P1b = { s: 15.9, yaw: -1.04, pitch: 0.94, tx: 1290, ty: 560 };   // foundation: a little higher view of the base
  const P2 = { s: 14.5, yaw: -1.3, pitch: 0.68, tx: 1300, ty: 700 }, P2b = { s: 14.9, yaw: -1.32, pitch: 0.68, tx: 1300, ty: 700 };    // pipe: higher view, first floor lifted so the pipe shows in the gap    // pipe: back-right corner
  const P3 = { s: 16.5, yaw: -0.92, pitch: 0.86, tx: 1330, ty: 640 }, P3b = { s: 16.9, yaw: -0.94, pitch: 0.86, tx: 1330, ty: 640 };   // side stair, front-right
  const P4 = { s: 16.5, yaw: -1.3, pitch: 0.76, tx: 1340, ty: 560 }, P4b = { s: 16.9, yaw: -1.32, pitch: 0.76, tx: 1340, ty: 560 };  // back-right room, both window walls
  const P5 = { s: 13.4, yaw: -1.08, pitch: 0.9, tx: 1290, ty: 680 }, P5b = { s: 13.7, yaw: -1.1, pitch: 0.9, tx: 1290, ty: 680 };     // pull out for the roof ghost
  const keys = [HOLD(from + 1.0, M), HOLD(T.q1, Mb), HOLD(T.q1 + 1.0, P1), HOLD(T.q2 - 0.1, P1b), HOLD(T.q2 + 0.9, P2), HOLD(T.q3 - 0.1, P2b), HOLD(T.q3 + 0.9, P3), HOLD(T.q4 - 0.1, P3b),
    HOLD(T.q4 + 0.9, P4), HOLD(T.q5 - 0.1, P4b), HOLD(T.q5 + 0.9, P5), HOLD(T.g1, P5b), HOLD(T.g1 + 1.2, M), HOLD(to, Mb)];

  // each highlight is on from its question until the next one starts (short fade), and all fade at the end
  const win = (t, a, b) => (inWin(t) ? U.prog(t, a + 0.15, a + 0.7) * (1 - U.prog(t, b - 0.2, b + 0.3)) : 0);
  return {
    from, to, keys, words: ['foundation', 'pipes', 'stacked', 'living', 'windows', 'roof', 'answers'],
    update(t) {
      if (!inWin(t)) { plinth.forEach((m) => (m.visible = false)); stairCore.visible = false; wins.forEach((m) => (m.visible = false)); cols.set(0); pipe.set(0); climb.set(0); breeze.set(0); ghost.set(0); return; }
      env.setCity(0.3);   // street stays low: the near neighbour would cover the house from this side
      const q1 = win(t, T.q1, T.q2), q2 = win(t, T.q2, T.q3), q3 = win(t, T.q3, T.q4), q4 = win(t, T.q4, T.q5), q5 = win(t, T.q5, T.g1 + 0.6);
      plinth.forEach((m) => { m.visible = q1 > 0.01; m.scale.set(1, Math.max(0.001, q1), 1); }); plinthMat.emissiveIntensity = 0.4 + 0.5 * U.bump(t, T.q1 + 0.9, 0.5);
      cols.set(q1 > 0 ? smooth(U.prog(t, T.q1 + 0.6, T.q1 + 1.8)) * (1 - U.prog(t, T.q2 - 0.2, T.q2 + 0.3)) : 0);
      if (q2 > 0) env.upper.group.position.y = env.upperY0 + 10 * env.FT * smooth(U.prog(t, T.q2, T.q2 + 1.0)) * (1 - smooth(U.prog(t, T.q3 - 0.6, T.q3 + 0.4)));   // lift the first floor so the pipe reads through both
      pipe.set(q2 > 0 ? smooth(U.prog(t, T.q2 + 0.4, T.q2 + 2.2)) * (q2 > 0.02 ? 1 : 0) : 0, 0.35 + 0.4 * U.bump(t, T.q2 + 2.6, 0.6));
      stairCore.visible = q3 > 0.01; stairCore.scale.set(1, Math.max(0.001, q3), 1); stairCore.position.y = W(0, 0, 0).y + 7.5 * env.FT * Math.max(0.001, q3);
      climb.set(q3 > 0 ? smooth(U.prog(t, T.q3 + 0.9, T.q3 + 2.2)) * (q3 > 0.02 ? 1 : 0) : 0);
      wins.forEach((m, i) => { const p = q4 * U.prog(t, T.q4 + 0.25 + i * 0.12, T.q4 + 0.6 + i * 0.12); m.visible = p > 0.01; m.scale.setScalar(Math.max(0.001, p)); });
      winMat.emissiveIntensity = 0.7 + 0.5 * U.bump(t, T.q4 + 1.4, 0.5);
      breeze.set(q4 > 0 ? smooth(U.prog(t, T.q4 + 1.0, T.q4 + 2.0)) * (q4 > 0.02 ? 1 : 0) : 0);
      ghost.set(q5);
    },
    draw(t) {
      env.chapterCard(t, 6, 'Ask your architect', from + 0.4);
      const a = U.prog(t, T.q1 - 0.5, T.q1) * (1 - U.prog(t, to - 0.5, to)); if (a <= 0) return;
      const shown = QS.reduce((n, [, t0]) => n + U.easeOut(U.prog(t, t0 - 0.1, t0 + 0.3)), 0), foot2 = U.easeOut(U.prog(t, T.g1 - 0.1, T.g1 + 0.4));
      const ch = 128 + Math.max(1, shown) * 84 - 24 + foot2 * 104;   // card grows with the list (and the footer)
      ctx.save(); ctx.globalAlpha = a; env.card(70, 290, 720, ch, 1);
      O.text('5 QUESTIONS FOR YOUR ARCHITECT', 125, 340, 24, '#FFB37E', 800, 'left', 1, 'Inter', 5);
      QS.forEach(([label, t0, t1], i) => { const ia = U.prog(t, t0 - 0.1, t0 + 0.3); if (ia <= 0) return; const y = 412 + i * 84, cur = t >= t0 && t < t1, done = t >= t1;
        ctx.save(); ctx.globalAlpha = a * ia * (cur ? 1 : 0.75); ctx.fillStyle = cur ? BRAND.orange : done ? 'rgba(255,179,126,0.55)' : 'rgba(255,255,255,0.25)';
        ctx.beginPath(); ctx.arc(150, y, 24, 0, 7); ctx.fill(); ctx.restore();
        O.text(done ? '✓' : String(i + 1), 150, y + 1, 28, '#FFFFFF', 800, 'center', a * ia, 'Inter');
        O.text(label, 192, y, cur ? 35 : 33, '#FFFFFF', 700, 'left', a * ia * (cur ? 1 : 0.78), 'Cormorant');
        if (cur) env.ring([150, y], t, t0, BRAND.orange, 10, 56); });
      if (foot2 > 0) { const y = 412 + 5 * 84 - 14; ctx.save(); ctx.globalAlpha = a * foot2; ctx.fillStyle = 'rgba(255,222,190,0.25)'; ctx.fillRect(125, y - 34, 610, 2); ctx.restore();
        O.text('Good answers = thought through', 125, y + 6, 32, '#FFFFFF', 700, 'left', a * foot2, 'Cormorant');
        O.text('Vague answers = needs another look', 125, y + 50, 32, '#FFB37E', 700, 'left', a * U.easeOut(U.prog(t, T.g2 - 0.1, T.g2 + 0.4)), 'Cormorant'); }
      ctx.restore();
    },
  };
}
