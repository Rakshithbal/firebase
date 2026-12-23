// Y06 chapter 3 — Cracks and joints. Close on the slab crack: it opens and closes with the day/night cycle (2D sun/moon icon).
// S3_2: a rigid grey filler goes in, then the crack tears through it again (red). S3_3: flexible orange sealant fills it and flexes
// with the movement (teal tag), then quick glides to the slab-to-parapet joint and the pipe collar ("where movement concentrates").
export default function (env) {
  const { THREE, U, tl, O, BRAND, TR } = env;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const P = U.prog, TEAL = '#1FA39A', RED = '#D93A2B';
  const w = (id, s, n) => tl.word(id, s, n);
  const B = {
    open: w('S3_1', 'open'), heats: w('S3_1', 'heats'), day: w('S3_1', 'day'), cools: w('S3_1', 'cools'), night: w('S3_1', 'night'),
    filled: w('S3_2', 'filled'), rigid: w('S3_2', 'rigid'), crack: w('S3_2', 'crack'),
    flexible: w('S3_3', 'flexible'), sealant: w('S3_3', 'sealant'), joint: w('S3_3', 'joint'), slab: w('S3_3', 'slabtoparapet'),
    pipe: w('S3_3', 'pipe'), movement: w('S3_3', 'movement'), conc: w('S3_3', 'concentrates'),
  };
  if (B.slab === tl.start('S3_3')) B.slab = B.joint - 0.8;   // the hyphenated word may not normalise; fall back to just before "joint"
  // movement cycle: the crack breathes (day = wide, night = narrow), period ~2.4 s
  const breathe = (t) => 0.5 + 0.5 * Math.sin((t - from) * Math.PI * 2 / 2.4);

  // ---- rigid grey filler along the crack (3D strips just above the slab top); tints red when it cracks again
  const CR = TR.crack.pts, ZT = TR.levels.slabTop;
  const fillM = new THREE.MeshStandardMaterial({ color: '#9C958C', roughness: 0.85, emissive: new THREE.Color(RED), emissiveIntensity: 0 });
  const filler = new THREE.Group(); TR.root.add(filler);
  for (let i = 0; i < CR.length - 1; i++) {
    const a = CR[i], b = CR[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.07, L + 0.15), fillM);
    m.position.set((a[0] + b[0]) / 2, ZT + 0.05, -(a[1] + b[1]) / 2); m.rotation.y = Math.atan2(dx, dy); filler.add(m);   // terrace.js root-local convention: (x, z, -y)
  }
  filler.visible = false;

  // ---- camera: close on the crack, then the back parapet joint, then the pipe collar, then settle
  const CRACK = { s: 58, yaw: -0.55, pitch: 0.9, tx: 1180, ty: 600, fx: 18.4, fy: 21, fz: 10.9 };
  const CRACK2 = { ...CRACK, s: 62, yaw: -0.5 };
  const JOINT = { s: 46, yaw: -0.35, pitch: 0.92, tx: 1160, ty: 600, fx: 17, fy: 31.5, fz: 11.4 };
  const PIPE = { s: 64, yaw: -0.55, pitch: 0.9, tx: 1180, ty: 600, fx: 12, fy: 27, fz: 11.2 };
  const WIDE = { s: 38, yaw: -0.5, pitch: 0.95, tx: 1140, ty: 580, fx: 15, fy: 23, fz: 10.9 };
  const H = env.HOLD;
  const keys = [
    H(from, { ...WIDE }), H(from + 1.3, CRACK), H(B.sealant + 0.3, CRACK2),
    H(B.joint - 0.2, JOINT), H(B.pipe - 0.6, { ...JOINT, s: 48 }),
    H(B.pipe + 0.4, PIPE), H(B.movement + 0.2, { ...PIPE, s: 66 }),
    H(to - 0.3, WIDE),
  ];

  // phases
  const fillIn = (t) => P(t, B.rigid - 0.2, B.rigid + 0.5);                    // grey filler goes in
  const reCrack = (t) => P(t, B.crack - 0.1, B.crack + 0.25);                  // and tears again
  const fillOut = (t) => P(t, B.flexible - 0.6, B.flexible - 0.1);             // filler cleared for the sealant
  const sealIn = (t) => P(t, B.flexible, B.sealant + 0.6);

  return {
    from, to, keys,
    words: ['cracks', 'open', 'close', 'heats', 'cools', 'rigid', 'crack', 'flexible', 'sealant', 'joint', 'pipe', 'movement', 'concentrates'],
    update(t) {
      filler.visible = false;
      if (!inWin(t)) return;
      const f = 1 - P(t, to - 0.6, to);
      TR.crack.set(1);
      // movement: the crack breathes all chapter; while the rigid filler is in, it stays shut until it tears
      const br = breathe(t);
      const fi = fillIn(t) * (1 - fillOut(t)), rc = reCrack(t);
      TR.crack.open(fi > 0.5 && rc < 0.5 ? 0.15 : 0.2 + 0.8 * br);
      filler.visible = fi > 0.01; filler.children.forEach((m) => m.scale.set(1, 1, Math.max(0.01, U.easeOut(fillIn(t)))));
      fillM.emissiveIntensity = 0.6 * rc; fillM.color.set(rc > 0.5 ? '#B87A70' : '#9C958C');
      // flexible sealant: fills, and its width keeps following the movement (open() drives both)
      TR.crack.seal(sealIn(t) * f);
      // joint + pipe collar on their words
      TR.parapetJoint.set(P(t, B.joint - 0.3, B.joint + 0.9) * f);
      TR.pipe.collar(P(t, B.pipe - 0.1, B.pipe + 0.5) * f);
    },
    draw(t) {
      if (!inWin(t)) return; const { ctx } = env;
      env.chapterCard(t, 3, 'Cracks and joints', from + 0.4);
      const f = 1 - P(t, to - 0.6, to);
      // ---- card: movement → rigid ✗ → flexible ✓
      const ca = P(t, B.open - 0.2, B.open + 0.3) * f;
      if (ca > 0) {
        const x0 = 70, y0 = 300, cw = 640; const rows = 1 + (t > B.rigid - 0.2 ? 1 : 0) + (t > B.flexible - 0.2 ? 1 : 0);
        const ch = 150 + rows * 62; env.card(x0, y0, cw, ch, ca);
        O.text('THE SLAB MOVES', x0 + 40, y0 + 50, 24, '#FFB37E', 800, 'left', ca, 'Inter', 6);
        // sun / moon icon cycling with the breathing
        const br = breathe(t), ix = x0 + cw - 70, iy = y0 + 46;
        ctx.save(); ctx.globalAlpha *= ca;
        ctx.globalAlpha *= 1; ctx.fillStyle = `rgba(255,190,80,${0.25 + 0.75 * br})`; ctx.beginPath(); ctx.arc(ix - 30, iy, 15, 0, 7); ctx.fill();
        for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; ctx.strokeStyle = `rgba(255,190,80,${0.25 + 0.75 * br})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ix - 30 + Math.cos(a) * 20, iy + Math.sin(a) * 20); ctx.lineTo(ix - 30 + Math.cos(a) * 26, iy + Math.sin(a) * 26); ctx.stroke(); }
        ctx.fillStyle = `rgba(210,220,255,${0.25 + 0.75 * (1 - br)})`; ctx.beginPath(); ctx.arc(ix + 28, iy, 14, 0, 7); ctx.fill();
        ctx.fillStyle = 'rgba(74,32,12,0.95)'; ctx.beginPath(); ctx.arc(ix + 35, iy - 5, 12, 0, 7); ctx.fill(); ctx.restore();
        O.text('Heats by day · cools at night', x0 + 40, y0 + 102, 40, env.INK, 700, 'left', ca, 'Cormorant');
        const row = (i, mark, col, s1, s2, t0) => { const a = ca * P(t, t0 - 0.2, t0 + 0.3); if (a <= 0) return; const y = y0 + 168 + i * 62;
          O.text(mark, x0 + 56, y, 40, col, 800, 'center', a, 'Inter'); O.text(s1, x0 + 92, y - 6, 34, env.INK, 700, 'left', a, 'Cormorant'); O.text(s2, x0 + 92, y + 22, 18, col, 800, 'left', a, 'Inter', 3); };
        row(0, '✗', '#FF8B7E', 'Rigid filler', 'CRACKS AGAIN', B.rigid);
        row(1, '✓', '#7FE0D6', 'Flexible sealant', 'MOVES WITH THE SLAB', B.flexible);
        O.text('[confirm with a waterproofing specialist]', x0 + 40, y0 + ch - 24, 18, 'rgba(255,222,190,0.75)', 600, 'left', ca * P(t, B.flexible, B.flexible + 0.4), 'Inter');
      }
      // ---- tags at the crack
      const cp = env.scr(18.4, 21.4, 10.95);
      const ra = P(t, B.crack, B.crack + 0.3) * (1 - P(t, B.flexible - 0.6, B.flexible - 0.2));
      if (ra > 0) {
        // red tear drawn over the filler, along the crack
        ctx.save(); ctx.globalAlpha *= ra; ctx.strokeStyle = RED; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.beginPath();
        CR.forEach((q, i) => { const s = env.scr(q[0], q[1], ZT + 0.12); if (i) ctx.lineTo(s[0], s[1]); else ctx.moveTo(s[0], s[1]); }); ctx.stroke(); ctx.restore();
        O.tag('✗ rigid filler cracks again', cp[0] + 40, cp[1] - 170, 32, '#fff', RED, ra, U.backOut(ra)); env.ring(cp, t, B.crack, RED, 20, 160);
      }
      const ga = P(t, B.sealant, B.sealant + 0.3) * (1 - P(t, B.joint - 0.6, B.joint - 0.3));
      if (ga > 0) { O.tag('✓ flexible sealant · moves with it', cp[0] + 40, cp[1] - 170, 32, '#fff', TEAL, ga, U.backOut(ga)); env.ring(cp, t, B.sealant, TEAL, 20, 160); }
      // ---- joint + pipe: "where movement concentrates"
      const ja = P(t, B.joint + 0.4, B.joint + 0.7) * (1 - P(t, B.pipe - 0.4, B.pipe));
      if (ja > 0) { const p = env.scr(17, 32.4, 11.0); O.tag('slab-to-parapet joint', p[0], p[1] - 120, 32, '#fff', BRAND.orange, ja, U.backOut(ja)); env.ring(p, t, B.joint + 0.4, BRAND.orange, 20, 160); }
      const pa = P(t, B.pipe + 0.2, B.pipe + 0.5) * f;
      if (pa > 0) { const p = env.scr(12, 27, 11.0); O.tag('pipe opening · sealed collar', p[0] + 20, p[1] - 150, 32, '#fff', BRAND.orange, pa * (1 - P(t, B.movement - 0.3, B.movement)), U.backOut(pa)); env.ring(p, t, B.pipe + 0.2, BRAND.orange, 20, 150);
        const ma = P(t, B.movement - 0.1, B.movement + 0.3) * f; if (ma > 0) O.tag('where movement concentrates', p[0] + 20, p[1] - 150, 34, '#fff', BRAND.orange, ma, U.backOut(ma)); }
    },
  };
}
