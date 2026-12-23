// Y05 Chapter 7 — Working with a consultant (S7_1 … S7_6).
// A numbered habits card grows on the left. S7_2: the compass ring drifts off, then settles exactly on the plot (road side glows).
// S7_3: near top-down; a "first draft" paper overlay with dashed room lines. S7_4: orange suggestion marks on the drawing.
// S7_5/S7_6: "Consultant" and "Engineer" cards slide in from both sides, meet above the plan, and turn teal together.
export default function (env) {
  const { THREE, U, tl, O, BRAND, smooth } = env;
  const from = tl.start('S7_1') - 0.4, to = tl.start('S8_1') - 0.4;
  const w = (id, word) => tl.word(id, word), st = (id) => tl.start(id);
  const TEAL = '#1FA59A';

  const B = {
    habits: st('S7_1') + 2.2,
    s2: st('S7_2'), exact: w('S7_2', 'exact'), orient: w('S7_2', 'orientation'), road: w('S7_2', 'road'), guess: w('S7_2', 'guess'),
    s3: st('S7_3'), draft: w('S7_3', 'draft'), early: w('S7_3', 'early'),
    s4: st('S7_4'), mark: w('S7_4', 'mark'), drawing: w('S7_4', 'drawing'), architect: w('S7_4', 'architect'),
    s5: st('S7_5'), consultant: w('S7_5', 'consultant'), engineer: w('S7_5', 'engineer'), conversation: w('S7_5', 'conversation'),
    s6: st('S7_6'), both: w('S7_6', 'both'),
  };

  // ---- 3D: the road side of the plot glows (front boundary, y = 0)
  const edgeMat = new THREE.MeshStandardMaterial({ color: BRAND.orange, emissive: new THREE.Color(BRAND.orange), emissiveIntensity: 0.8, roughness: 0.5 });
  const edge = new THREE.Mesh(new THREE.BoxGeometry(30, 0.18, 0.7), edgeMat); edge.position.copy(env.W(15, -0.2, 0.25)); edge.visible = false; env.house.root.add(edge);

  // ---- camera
  const aim = (x, y, z, s, yaw, pitch, sx = 1180, sy = 560) => { env.stage.setCam({ s, yaw, pitch, tx: 960, ty: 540 }); env.stage.camera.updateMatrixWorld(true); const p = env.stage.project(env.WL(x, y, z)); return { s, yaw, pitch, tx: 960 + (sx - p[0]), ty: 540 + (sy - p[1]) }; };
  const WHOLE = aim(15, 20, 1, 13.5, -0.78, 0.66, 1180, 560), WHOLE2 = aim(15, 20, 1, 14, -0.8, 0.66, 1180, 560);
  const RING = aim(15, 18, 1, 11.5, -0.82, 0.6, 1200, 540), RING2 = aim(15, 18, 1, 12, -0.86, 0.6, 1200, 540);
  const TOP = aim(15, 20.5, 0.5, 15.5, -0.78, 0.45, 1210, 560), TOP2 = aim(15, 20.5, 0.5, 16.3, -0.8, 0.45, 1210, 560);
  const MEET = aim(15, 20.5, 0.5, 13.6, -0.78, 0.5, 1200, 640), MEET2 = aim(15, 20.5, 0.5, 14.2, -0.8, 0.5, 1200, 640);
  const keys = [
    env.HOLD(from + 1.0, WHOLE), env.HOLD(B.s2 - 0.7, WHOLE2),        // whole plot, habits card opens
    env.HOLD(B.s2 + 0.5, RING), env.HOLD(B.s3 - 0.7, RING2),          // compass ring settles on the plot
    env.HOLD(B.s3 + 0.5, TOP), env.HOLD(B.s5 - 0.7, TOP2),            // near top-down: the first draft + marks
    env.HOLD(B.s5 + 0.5, MEET), env.HOLD(to + 0.6, MEET2),            // plan lower in frame, cards meet above it
  ];

  const inWin = (t) => t >= from && t < to;
  const HABITS = [['Exact orientation + road side', 'NOT A GUESS', B.s2 + 0.2], ['Share the first draft', 'EARLY · NOT THE FINAL ONE', B.s3 + 0.2],
    ['Marks on the drawing', 'SO YOUR ARCHITECT SEES THEM', B.mark], ['Consultant + engineer, together', 'WHEN IT CONFLICTS', B.s5 + 0.3]];
  const MARKS = [[16.5, 4.6, 'door here?'], [6, 9, 'kitchen corner'], [26.5, 6.5, 'pooja corner'], [8, 32, 'main bedroom']];

  function cardIcon(ctx, kind, x, y, col) {   // simple line icons, no faces
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round';
    if (kind === 'compass') { ctx.beginPath(); ctx.arc(x, y, 24, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y - 18); ctx.lineTo(x + 7, y); ctx.lineTo(x, y + 18); ctx.lineTo(x - 7, y); ctx.closePath(); ctx.fill(); }
    else { ctx.beginPath(); ctx.moveTo(x - 26, y + 10); ctx.lineTo(x + 26, y + 10); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y + 8, 20, Math.PI, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y - 12); ctx.lineTo(x, y - 4); ctx.stroke(); }
    ctx.restore();
  }

  return {
    from, to, keys,
    words: ['orientation', 'guess', 'draft', 'early', 'mark', 'drawing', 'structure', 'light', 'ventilation', 'consultant', 'engineer', 'both'],
    update(t) {
      if (!inWin(t)) { edge.visible = false; return; }
      // compass: drifts off (a guess), then settles exactly with a small overshoot
      const drift = smooth(U.prog(t, from + 0.6, B.s2 + 0.2)) * 0.55;
      const settle = U.prog(t, B.exact - 0.2, B.orient + 0.8); const e = settle <= 0 ? 0 : 1 - Math.pow(1 - settle, 3) * Math.cos(settle * 7);
      env.rose.rotate(drift * (1 - Math.min(1.08, e)));
      // road side glows while orientation is discussed
      const ea = U.prog(t, B.road - 0.1, B.road + 0.4) * (1 - U.prog(t, B.s3 + 0.4, B.s3 + 1.0));
      edge.visible = ea > 0.01; edge.scale.set(Math.max(0.001, ea), 1, 1); edgeMat.emissiveIntensity = 0.5 + 0.5 * Math.sin(t * 5);
    },
    draw(t) {
      const { ctx } = env; if (!inWin(t)) return;
      env.chapterCard(t, 7, 'With a consultant', from + 0.4);
      const fade = 1 - U.prog(t, to - 0.6, to);
      // habits card (left), grows with each habit
      const ha = U.prog(t, B.habits, B.habits + 0.4) * fade;
      if (ha > 0) {
        const n = HABITS.filter(([, , t0]) => t > t0 - 0.2).length;
        env.card(70, 300, 600, 76 + 74 * Math.max(1, n), ha); O.text('A FEW GOOD HABITS', 110, 340, 22, '#FFB37E', 800, 'left', ha, 'Inter', 6);
        HABITS.forEach(([s, sub, t0], i) => { const a = ha * U.prog(t, t0 - 0.2, t0 + 0.25); if (a <= 0) return; const y = 392 + i * 74; const cur = i === n - 1 && t < to - 1;
          ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = cur ? BRAND.orange : 'rgba(255,222,190,0.35)'; ctx.beginPath(); ctx.arc(126, y, 17, 0, 7); ctx.fill(); ctx.restore();
          O.text(String(i + 1), 126, y + 1, 22, '#fff', 800, 'center', a, 'Inter'); O.text(s, 160, y - 6, 34, env.INK, 700, 'left', a * (cur ? 1 : 0.8), 'Cormorant');
          O.text(sub, 161, y + 22, 16, '#FFB37E', 800, 'left', a * (cur ? 1 : 0.7), 'Inter', 3); env.ring([126, y], t, t0, BRAND.orange, 8, 50); });
      }
      // orientation tag on the road side
      const oa = U.prog(t, B.orient, B.orient + 0.35) * (1 - U.prog(t, B.s3 - 0.2, B.s3 + 0.3));
      if (oa > 0) { const p = env.scr(15, -0.5, 1); O.tag('exact orientation · road side', p[0], p[1] + 54, 30, '#fff', BRAND.orange, oa, U.backOut(oa)); }
      // first draft: paper tint + dashed room lines over the plan
      const da = U.prog(t, B.draft - 0.2, B.draft + 0.5) * (1 - U.prog(t, B.s5 - 0.2, B.s5 + 0.5));
      if (da > 0) {
        const f = env.plan.foot, poly = [[f[0], f[1]], [f[2], f[1]], [f[2], f[3]], [f[0], f[3]]].map(([x, y]) => env.scr(x, y, 0.6));
        ctx.save(); ctx.globalAlpha *= da; ctx.fillStyle = 'rgba(255,246,228,0.42)'; ctx.beginPath(); poly.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(90,42,18,0.75)'; ctx.lineWidth = 2.5; ctx.setLineDash([10, 7]);
        const prog = U.prog(t, B.draft, B.early + 0.6);
        env.plan.rooms.forEach((r, i) => { if (i / env.plan.rooms.length > prog) return; const [x0, y0, x1, y1] = r.r; const q = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => env.scr(x, y, 0.65));
          ctx.beginPath(); q.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.stroke(); });
        ctx.restore();
        const sp = env.scr(f[2], f[1], 0.6); const sa = da * U.prog(t, B.draft, B.draft + 0.3);
        if (sa > 0) { ctx.save(); ctx.translate(sp[0] + 150, sp[1] + 40); ctx.rotate(-0.12); ctx.globalAlpha *= sa; ctx.fillStyle = 'rgba(255,246,228,0.85)'; ctx.fillRect(-125, -32, 250, 64);
          ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 4; ctx.strokeRect(-125, -32, 250, 64); ctx.restore();
          ctx.save(); ctx.translate(sp[0] + 150, sp[1] + 40); ctx.rotate(-0.12); O.text('FIRST DRAFT', 0, 2, 30, BRAND.orange, 800, 'center', sa, 'Inter', 6); ctx.restore(); }
      }
      // suggestion marks on the drawing
      MARKS.forEach(([x, y, s], i) => { const t0 = B.mark + i * 0.55; const a = U.prog(t, t0, t0 + 0.3) * (1 - U.prog(t, B.s5 - 0.2, B.s5 + 0.5)); if (a <= 0) return;
        const p = env.scr(x, y, 0.8); const dr = U.prog(t, t0, t0 + 0.5);
        ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 46, 30, -0.15, -1.2, -1.2 + 6.6 * dr); ctx.stroke(); ctx.restore();
        O.tag(s, p[0] + 10, p[1] - 58, 28, '#fff', BRAND.orange, a, U.backOut(a)); env.ring(p, t, t0, BRAND.orange, 12, 90); });
      // a suggestion meets structure · light · air (before the two cards arrive)
      const xa = U.prog(t, B.s5 + 0.4, B.s5 + 0.8) * (1 - U.prog(t, B.conversation - 0.2, B.conversation + 0.3));
      if (xa > 0) { const p = env.scr(6, 9, 1); O.tag('suggestion  vs  structure · light · air', p[0] + 120, p[1] - 70, 30, '#fff', '#B5612A', xa, U.backOut(xa)); env.ring(p, t, B.s5 + 0.4, '#E89A4A', 12, 110); }
      // consultant + engineer cards slide in, meet above the plan, turn teal together
      const ca = U.prog(t, B.consultant - 0.3, B.consultant + 0.2) * fade, ea = U.prog(t, B.engineer - 0.3, B.engineer + 0.2) * fade;
      const meet = smooth(U.prog(t, B.conversation - 0.4, B.conversation + 0.6)), ok = U.prog(t, B.s6 + 0.2, B.s6 + 0.7);
      const tone = (c) => { const a = new THREE.Color('#4A2410'), b = new THREE.Color('#14786F'); return '#' + a.lerp(b, c).getHexString(); };
      [['Consultant', 'TRADITIONAL GUIDANCE', 'compass', ca, -1], ['Engineer', 'STRUCTURE · LIGHT · AIR', 'eng', ea, 1]].forEach(([s, sub, ic, a, side]) => { if (a <= 0) return;
        const xMeet = side < 0 ? 836 : 1224, xOut = side < 0 ? -420 : 1940; const x0 = U.lerp(xOut, U.lerp(side < 0 ? 700 : 1360, xMeet, meet), U.easeOut(a)), y = 120;
        ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = tone(ok); ctx.globalAlpha *= 0.94; ctx.strokeStyle = ok > 0.5 ? 'rgba(160,255,240,0.7)' : 'rgba(255,222,190,0.5)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(x0 - (side < 0 ? 360 : 0), y, 360, 130, 26); ctx.fill(); ctx.stroke(); ctx.restore();
        const bx = side < 0 ? x0 - 360 : x0; cardIcon(ctx, ic, bx + 56, y + 62, ok > 0.5 ? '#BFFFF3' : BRAND.orange);
        O.text(s, bx + 104, y + 58, 46, env.INK, 700, 'left', a, 'Cormorant'); O.text(sub, bx + 106, y + 96, 15, ok > 0.5 ? '#BFFFF3' : '#FFB37E', 800, 'left', a, 'Inter', 3); });
      if (ok > 0) {
        const c = [1030, 185]; ctx.save(); ctx.globalAlpha *= ok * fade; ctx.fillStyle = TEAL; ctx.beginPath(); ctx.arc(c[0], c[1], 34 * U.backOut(ok), 0, 7); ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(c[0] - 14, c[1]); ctx.lineTo(c[0] - 3, c[1] + 11); ctx.lineTo(c[0] + 16, c[1] - 12); ctx.stroke(); ctx.restore();
        env.ring(c, t, B.s6 + 0.2, TEAL, 20, 120);
        const la = U.prog(t, B.both - 0.2, B.both + 0.3) * fade; if (la > 0) O.tag('a way that satisfies both', 1030, 300, 32, '#fff', TEAL, la, U.backOut(la));
      }
    },
  };
}
