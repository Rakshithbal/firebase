// Y06 chapter 5 — Ponding test. Layers are on (the fix is done). S5_2: the outlets are plugged (orange caps, tag "outlets plugged"),
// water fills the whole terrace evenly while the cut-away opens so we see the room and ceiling below; a 2D clock "held for a set time"
// (no number). S5_3: card "Your applicator or engineer will say how long". S5_4: the ceiling glows teal + big teal tick "No damp below".
export default function (env) {
  const { THREE, U, tl, O, BRAND, TR, W } = env;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const P = U.prog, TEAL = '#1FA39A';
  const w = (id, s, n) => tl.word(id, s, n);
  const B = {
    test: w('S5_1', 'test'), ponding: w('S5_2', 'ponding'), blocked: w('S5_2', 'blocked'), water: w('S5_2', 'water'), time: w('S5_2', 'time'),
    ceiling: w('S5_2', 'ceiling'), how: w('S5_3', 'how'), damp: w('S5_4', 'damp'), worked: w('S5_4', 'worked'),
  };
  // plugs: small orange caps over each outlet grate
  const plugMat = new THREE.MeshStandardMaterial({ color: BRAND.orange, roughness: 0.5, emissive: new THREE.Color(BRAND.orange), emissiveIntensity: 0.35 });
  const plugs = TR.outlets.pos.map(([x, y]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.85, 0.5, 24), plugMat);
    const yy = y > 30 ? y - 0.9 : y, xx = x > 26 ? x - 0.9 : x; m.position.copy(W(xx, yy, 11.15)); m.castShadow = true; m.visible = false; env.tileRoot.add(m); return m; });

  const TERR = { s: 34, yaw: -0.5, pitch: 0.95, tx: 1160, ty: 560, fx: 15, fy: 23, fz: 10.9 };
  const CUT = { s: 36, yaw: -0.62, pitch: 1.2, tx: 1180, ty: 560, fx: 14, fy: 20, fz: 7 };
  const keys = [
    env.HOLD(from, TERR), env.HOLD(B.blocked - 0.6, { ...TERR, s: 35.5 }),
    env.HOLD(B.water + 0.6, CUT), env.HOLD(B.damp - 0.4, { ...CUT, s: 37.5 }),
    env.HOLD(to - 0.05, { ...CUT, s: 38.5 }),
  ];
  const fill = (t) => U.easeInOut(P(t, B.water - 0.2, B.water + 3.2));
  const fadeOut = (t) => 1 - P(t, to - 0.6, to);

  return {
    from, to, keys,
    words: ['test', 'ponding', 'blocked', 'water', 'time', 'ceiling', 'long', 'damp', 'worked'],
    update(t) {
      plugs.forEach((m) => (m.visible = false));
      if (!inWin(t)) return;
      TR.layers.set(1);
      // plugs drop onto the outlets on "blocked"
      plugs.forEach((m, i) => { const k = U.backOut(P(t, B.blocked + i * 0.18, B.blocked + i * 0.18 + 0.4)); m.visible = k > 0.01; m.scale.setScalar(Math.max(0.01, k)); });
      // cut-away opens as the water rises so the ceiling below is in view (set first: the water sheet trims itself to the cut)
      TR.cutaway.set(U.easeInOut(P(t, B.water - 0.1, B.water + 1.6)));
      // the terrace fills evenly, then holds
      TR.ponding.set(0.9 * fill(t), 'full');
      // dry ceiling: teal check on "damp"
      TR.ceilingCheck.set(P(t, B.damp - 0.2, B.damp + 0.5), true);
    },
    draw(t) {
      if (!inWin(t)) return;
      const ctx = env.ctx; const f = fadeOut(t);
      env.chapterCard(t, 5, 'Ponding test', from + 0.4);
      // "outlets plugged" tag at the first outlet
      const ta = P(t, B.blocked + 0.1, B.blocked + 0.4) * (1 - P(t, B.water + 1.2, B.water + 1.6));
      if (ta > 0) { const p = env.scr(...TR.outlets.pos[0], 12); O.tag('outlets plugged', p[0], p[1] - 46, 30, '#fff', BRAND.orange, ta, U.backOut(ta)); }
      TR.outlets.pos.forEach((q, i) => env.ring(env.scr(q[0], q[1], 11.2), t, B.blocked + i * 0.18, BRAND.orange, 10, 70));
      // card: held for a set time + a clock icon (no number)
      const ca = P(t, B.blocked - 0.3, B.blocked + 0.1) * f;
      if (ca > 0) {
        env.card(70, 300, 600, 220, ca);
        O.text('PONDING TEST', 110, 345, 24, '#FFB37E', 800, 'left', ca, 'Inter', 6);
        O.text('Outlets blocked', 110, 400, 40, env.INK, 700, 'left', ca * P(t, B.blocked, B.blocked + 0.3), 'Cormorant');
        O.text('Water held for a set time', 110, 450, 40, env.INK, 700, 'left', ca * P(t, B.time - 0.3, B.time), 'Cormorant');
        // clock icon: face + a sweeping hand, no numbers
        const ka = ca * P(t, B.time - 0.3, B.time + 0.1);
        if (ka > 0) { const cx = 600, cy = 440, r = 42, ang = -Math.PI / 2 + (t - B.time) * 1.6;
          ctx.save(); ctx.globalAlpha *= ka; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
          for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * (r - 8), cy + Math.sin(a) * (r - 8)); ctx.lineTo(cx + Math.cos(a) * (r - 3), cy + Math.sin(a) * (r - 3)); ctx.lineWidth = 2.5; ctx.stroke(); }
          ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * (r - 12), cy + Math.sin(ang) * (r - 12)); ctx.stroke();
          ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 7); ctx.fill(); ctx.restore(); }
      }
      // S5_3: who says how long
      const ha = P(t, tl.start('S5_3') - 0.1, tl.start('S5_3') + 0.3) * f;
      if (ha > 0) { env.card(70, 540, 600, 120, ha);
        O.text('How long?', 110, 585, 24, '#FFB37E', 800, 'left', ha, 'Inter', 6);
        O.text('Your applicator or engineer will say', 110, 632, 34, env.INK, 700, 'left', ha, 'Cormorant'); }
      // ceiling tag while the room is in view
      const ce = P(t, B.ceiling - 0.1, B.ceiling + 0.3) * (1 - P(t, B.damp - 0.3, B.damp));
      if (ce > 0) { const p = env.scr(9, 24, 9.9); O.tag('watch the ceiling below', p[0], p[1] + 50, 30, '#fff', env.DEEP, ce, U.backOut(ce)); }
      // S5_4: big teal tick + line
      const ka = P(t, B.damp, B.damp + 0.35) * f;
      if (ka > 0) { const p = env.scr(12, 26, 6); const s = U.backOut(ka);
        ctx.save(); ctx.globalAlpha *= ka; ctx.translate(p[0], p[1]); ctx.scale(s, s); ctx.fillStyle = TEAL; ctx.beginPath(); ctx.arc(0, 0, 56, 0, 7); ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-24, 2); ctx.lineTo(-6, 20); ctx.lineTo(26, -18); ctx.stroke(); ctx.restore();
        O.tag('No damp below = it worked', p[0], p[1] + 96, 34, '#fff', TEAL, ka, U.backOut(P(t, B.damp + 0.15, B.damp + 0.5))); }
    },
  };
}
