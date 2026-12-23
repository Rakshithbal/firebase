// Y05 Chapter 5 — Water storage (S5_1 … S5_6).
// Sump sinks in at the NE front (NE zone glows), overhead tank rises on the SW roof (SW zone glows), with "often …" cards
// marked as traditional guidance → "remember two things" list → tank load arrows + engineer card (side view so the stilts read)
// → a drainage line to a septic tank first runs right up to the sump (red, "too close"), then the septic pulls back and a teal
// dashed "safe distance · engineer" measure appears → foundation / plumbing / roof tags pulse: plan both early.
export default function (env) {
  const { THREE, U, tl, O, BRAND, smooth } = env;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const w = (id, word, n = 0) => tl.word(id, word, n), st = (id) => tl.start(id);
  const RED = '#D93A2B', TEAL = '#2BA59B', GREY = '#8E8680';

  const B = {
    sump: w('S5_1', 'sump'), tank: w('S5_1', 'tank'),
    sump2: w('S5_2', 'sump'), ne: w('S5_2', 'northeast'), tank2: w('S5_2', 'tank'), sw: w('S5_2', 'southwest'),
    two: w('S5_3', 'two'),
    full: st('S5_4'), heavy: w('S5_4', 'heavy'), engineer: w('S5_4', 'engineer'), site: w('S5_4', 'site'),
    s5: st('S5_5'), sump5: w('S5_5', 'sump'), away: w('S5_5', 'away'), septic: w('S5_5', 'septic'), drainage: w('S5_5', 'drainage'),
    plan: st('S5_6'), early: w('S5_6', 'early'), foundation: w('S5_6', 'foundation'), plumbing: w('S5_6', 'plumbing'), roof: w('S5_6', 'roof'),
  };
  const inWin = (t) => t >= from && t < to;

  // ---- 3D props (on the lifted hero tile, in the house root)
  // drainage line along the front setback, from the kitchen side (SE) towards the sump; drawn to its full length it runs right up to the sump (too close)
  const PX0 = 1.6, PX1 = 21.6, PY = 2.85, SAFE_X = 9.2;
  const pipe = env.ov.pipe([[PX0, PY, 0.35], [PX0 + 5, PY, 0.35], [PX0 + 12, PY, 0.35], [PX1, PY, 0.35]], GREY, 0.32);
  // septic tank: low box with an outline that slides from "too close" to "safe"
  const septic = new THREE.Group(); const sepMat = new THREE.MeshStandardMaterial({ color: '#CFC3B4', roughness: 0.75 });
  const sepBox = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.8, 2.2), sepMat); sepBox.position.y = 0.4; sepBox.castShadow = true; septic.add(sepBox);
  const sepEdgeMat = new THREE.LineBasicMaterial({ color: RED, toneMapped: false });
  const sepEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.62, 0.82, 2.22)), sepEdgeMat); sepEdge.position.y = 0.4; septic.add(sepEdge);
  septic.visible = false; env.house.root.add(septic);
  const sepAt = (x) => septic.position.copy(env.W(x + 1.4, 1.9, 0));

  // camera framings: solve tx/ty so a plan point lands at a chosen screen spot (as in the Y02 chapters)
  const aim = (x, y, z, s, yaw, pitch, sx = 1180, sy = 560) => { env.stage.setCam({ s, yaw, pitch, tx: 960, ty: 540 }); env.stage.camera.updateMatrixWorld(true); const p = env.stage.project(env.WL(x, y, z)); return { s, yaw, pitch, tx: 960 + (sx - p[0]), ty: 540 + (sy - p[1]) }; };
  const WHOLE = aim(15, 20, 1, 14.5, -0.78, 0.66, 1100, 560), WHOLE2 = aim(15, 20, 1, 15.2, -0.82, 0.66, 1100, 560);
  const SUMPV = aim(26.5, 2.2, 0.3, 25, -0.74, 0.68, 1220, 640), SUMPV2 = aim(26.5, 2.2, 0.3, 26.5, -0.76, 0.68, 1220, 640);
  const TANKV = aim(5, 34, 6, 22, -0.84, 0.72, 1240, 520), TANKV2 = aim(5, 34, 6, 23, -0.86, 0.72, 1240, 520);
  const TANKS = aim(5, 34, 6.5, 25, -1.35, 1.02, 1260, 520), TANKS2 = aim(5, 34, 6.5, 26.5, -1.42, 1.02, 1260, 520);
  const FRONT = aim(17, 2.2, 0.4, 22, -0.66, 0.66, 1180, 640), FRONT2 = aim(17, 2.2, 0.4, 23, -0.7, 0.66, 1180, 640);
  const keys = [
    env.HOLD(from + 0.6, WHOLE), env.HOLD(B.sump2 - 0.9, WHOLE2),            // whole plot: sump + tank appear
    env.HOLD(B.sump2 + 0.2, SUMPV), env.HOLD(B.tank2 - 0.9, SUMPV2),         // push to the sump (NE front)
    env.HOLD(B.tank2 + 0.3, TANKV), env.HOLD(B.full - 0.5, TANKV2),          // glide to the tank (SW roof)
    env.HOLD(B.full + 0.8, TANKS), env.HOLD(B.s5 - 0.9, TANKS2),             // side view: stilts + load arrows
    env.HOLD(B.s5 + 0.4, FRONT), env.HOLD(B.plan - 0.7, FRONT2),             // front setback: sump, drainage, septic
    env.HOLD(B.plan + 0.6, WHOLE), env.HOLD(to + 0.6, WHOLE2),               // back to the whole plot
  ];

  // septic slide: 0 = too close (next to the sump), 1 = safe distance
  const safeP = (t) => smooth(U.prog(t, B.away - 0.1, B.away + 1.1));

  return {
    from, to, keys,
    words: ['water', 'sump', 'tank', 'northeast', 'southwest', 'heavy', 'engineer', 'safely', 'septic', 'drainage', 'early', 'foundation', 'plumbing', 'roof'],
    update(t) {
      if (!inWin(t)) { pipe.set(0); septic.visible = false; return; }
      const out = 1 - U.prog(t, to - 0.6, to);
      // sump + tank
      env.SUMP.set(U.prog(t, B.sump - 0.15, B.sump + 1.2) * out);
      env.TANK.set(U.prog(t, B.tank - 0.15, B.tank + 1.2) * out);
      env.TANK.load(U.prog(t, B.heavy - 0.1, B.heavy + 0.9) * (1 - U.prog(t, B.s5 - 0.6, B.s5)) + U.bump(t, B.roof + 0.2, 0.45) * 0.8);
      // direction zones (traditional guidance)
      const zfade = 1 - U.prog(t, B.full - 0.4, B.full + 0.4);
      env.Z.glow('NE', (U.prog(t, B.sump - 0.1, B.sump + 0.5) * 0.55 + U.prog(t, B.ne - 0.1, B.ne + 0.4) * 0.45) * zfade);
      env.Z.glow('SW', (U.prog(t, B.tank - 0.1, B.tank + 0.5) * 0.55 + U.prog(t, B.sw - 0.1, B.sw + 0.4) * 0.45) * zfade);
      // drainage line + septic: drawn too close (red), then the septic pulls back and the line shortens (grey)
      const pin = U.prog(t, B.sump5 - 0.3, B.sump5 + 0.6), sp = safeP(t);
      const full = 1, safe = (SAFE_X - PX0) / (PX1 - PX0);
      pipe.set(pin * U.lerp(full, safe, sp) * out, 0);
      pipe.m.material.color.set(sp < 0.5 ? RED : GREY); pipe.m.material.emissive.set(sp < 0.5 ? RED : '#000000'); pipe.m.material.emissiveIntensity = sp < 0.5 ? 0.55 : 0;
      const sv = U.prog(t, B.sump5 - 0.1, B.sump5 + 0.4) * out; septic.visible = sv > 0.01; septic.scale.setScalar(Math.max(0.001, U.backOut(sv)));
      sepAt(U.lerp(PX1, SAFE_X, sp)); sepEdgeMat.color.set(sp < 0.5 ? RED : TEAL); sepMat.color.set(sp < 0.5 ? '#E58A7C' : '#CFC3B4');
      // the kolam at the gate steps back while the drainage line crosses the front setback
      env.K.setAlpha(1 - 0.8 * U.prog(t, B.sump5 - 0.4, B.sump5 + 0.2) * (1 - U.prog(t, B.plan + 0.2, B.plan + 1.0)));
      env.setCity(0.05);
    },
    draw(t) {
      const { ctx } = env; if (!inWin(t)) return;
      const out = 1 - U.prog(t, to - 0.6, to);
      env.chapterCard(t, 5, 'Water storage', from + 0.4);
      // two direction cards (traditional guidance)
      const dirA = U.prog(t, B.sump2 - 0.1, B.sump2 + 0.3) * (1 - U.prog(t, B.two - 0.6, B.two - 0.2));
      if (dirA > 0) {
        const h = 232 + 88 * U.prog(t, B.tank2 - 0.1, B.tank2 + 0.3);
        env.card(70, 300, 640, h, dirA);
        O.text('Sump', 110, 360, 58, env.INK, 700, 'left', dirA, 'Cormorant'); O.text('OFTEN NORTH-EAST', 112, 402, 22, '#FFB37E', 800, 'left', dirA * U.prog(t, B.ne - 0.1, B.ne + 0.3), 'Inter', 4);
        const ta = dirA * U.prog(t, B.tank2 - 0.1, B.tank2 + 0.3);
        O.text('Overhead tank', 110, 452, 58, env.INK, 700, 'left', ta, 'Cormorant'); O.text('OFTEN SOUTH-WEST', 112, 494, 22, '#FFB37E', 800, 'left', ta * U.prog(t, B.sw - 0.1, B.sw + 0.3), 'Inter', 4);
        O.text('traditional guidance · confirm with your consultant', 112, 300 + h - 34, 20, 'rgba(255,240,225,0.75)', 600, 'left', dirA, 'Inter', 1);
      }
      // zone labels on the plan
      const zfade = 1 - U.prog(t, B.full - 0.4, B.full + 0.4);
      const neA = U.prog(t, B.sump - 0.1, B.sump + 0.4) * zfade, swA = U.prog(t, B.tank - 0.1, B.tank + 0.4) * zfade;
      if (neA > 0) { const p = env.scr(26.5, 2.2, 1.2); O.tag('sump · NE', p[0], p[1] - 46, 30, '#fff', BRAND.orange, neA, U.backOut(neA)); env.ring(p, t, B.sump + 0.1, BRAND.orange, 14, 120); }
      if (swA > 0) { const p = env.scr(5, 34, 11.5); O.tag('overhead tank · SW', p[0], p[1] - 40, 30, '#fff', BRAND.orange, swA, U.backOut(swA)); env.ring(env.scr(5, 34, 8), t, B.tank + 0.1, BRAND.orange, 14, 120); }
      // remember two things: a list card that holds through S5_4 and S5_5
      const la = U.prog(t, B.two - 0.1, B.two + 0.3) * (1 - U.prog(t, B.plan - 0.5, B.plan - 0.1));
      if (la > 0) {
        const eng = U.prog(t, B.engineer - 0.1, B.engineer + 0.3);
        env.card(70, 300, 660, 250, la); O.text('REMEMBER TWO THINGS', 110, 345, 22, '#FFB37E', 800, 'left', la, 'Inter', 6);
        const cur1 = t < B.s5 - 0.3, cur2 = t >= B.s5 - 0.3;
        [['Tank load', 'DESIGNED BY YOUR ENGINEER', cur1, B.full], ['Sump distance', 'AWAY FROM SEPTIC + DRAINAGE', cur2, B.s5]].forEach(([s, sub, cur, t0], i) => {
          const a = la * U.prog(t, B.two + 0.15 * i, B.two + 0.35 + 0.15 * i); if (a <= 0) return; const y = 400 + i * 84;
          ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = cur ? BRAND.orange : 'rgba(255,240,225,0.35)'; ctx.beginPath(); ctx.arc(128, y - 4, 17, 0, 7); ctx.fill(); ctx.restore();
          O.text(String(i + 1), 128, y - 3, 22, '#fff', 800, 'center', a, 'Inter'); O.text(s, 160, y, 46, env.INK, 700, 'left', a * (cur ? 1 : 0.55), 'Cormorant'); O.text(sub, 162, y + 34, 18, '#FFB37E', 800, 'left', a * (cur ? 1 : 0.55), 'Inter', 3);
          if (cur) env.ring([128, y - 4], t, t0, BRAND.orange, 8, 50);
        });
        // engineer card under the list
        const ea = la * eng * (1 - U.prog(t, B.s5 - 0.5, B.s5 - 0.1));
        if (ea > 0) { const e = U.easeOut(eng); ctx.save(); ctx.globalAlpha *= ea; ctx.translate(-30 * (1 - e), 0); env.card(70, 580, 660, 120, 1); ctx.fillStyle = TEAL; ctx.fillRect(70, 600, 6, 80);
          O.text("Tank load = engineer's design", 110, 630, 44, env.INK, 700, 'left', 1, 'Cormorant'); O.text('NOT A SITE DECISION', 112, 672, 20, '#7FE3D7', 800, 'left', 1, 'Inter', 4); ctx.restore(); }
      }
      // load tag at the tank
      const lt = U.prog(t, B.heavy, B.heavy + 0.4) * (1 - U.prog(t, B.s5 - 0.6, B.s5 - 0.2));
      if (lt > 0) { const p = env.scr(5, 34, 2.5); O.tag('heavy when full', p[0] + 140, p[1] + 30, 30, '#fff', BRAND.orange, lt, U.backOut(lt)); }
      // drainage: too close (red) → safe distance (teal dashed measure)
      const sp = safeP(t);
      const close = U.prog(t, B.sump5 + 0.1, B.sump5 + 0.4) * (1 - U.prog(t, B.away - 0.1, B.away + 0.3));
      if (close > 0) { const p = env.scr(23.7, 2.2, 1.2); O.tag('✗ too close to the sump', p[0], p[1] - 70, 30, '#fff', RED, close, U.backOut(close)); }
      const ma = U.prog(t, B.away + 0.6, B.away + 1.1) * (1 - U.prog(t, B.plan + 1.2, B.plan + 1.8)) * out;
      if (ma > 0) {
        const a = env.scr(SAFE_X + 2.8, 1.9, 0.7), b = env.scr(24.4, 1.9, 0.7), e = U.easeOut(U.prog(t, B.away + 0.6, B.away + 1.3));
        const bx = U.lerp(a[0], b[0], e), by = U.lerp(a[1], b[1], e);
        ctx.save(); ctx.globalAlpha *= ma; ctx.strokeStyle = TEAL; ctx.lineWidth = 5; ctx.setLineDash([14, 10]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(bx, by); ctx.stroke(); ctx.setLineDash([]);
        [a, [bx, by]].forEach((q) => { ctx.beginPath(); ctx.moveTo(q[0], q[1] - 16); ctx.lineTo(q[0], q[1] + 16); ctx.stroke(); }); ctx.restore();
        O.tag('safe distance · engineer', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 56, 30, '#fff', TEAL, ma, U.backOut(U.prog(t, B.away + 0.9, B.away + 1.3)));
      }
      const sa = U.prog(t, B.septic - 0.05, B.septic + 0.3) * (1 - U.prog(t, B.plan - 0.2, B.plan + 0.3));
      if (sa > 0) { const p = env.scr(SAFE_X + 1.4, 1.9, 0.6); O.tag('septic tank', p[0] - 20, p[1] - 56, 28, '#fff', env.DEEP, sa, U.backOut(sa)); }
      const da = U.prog(t, B.drainage - 0.05, B.drainage + 0.3) * (1 - U.prog(t, B.plan - 0.2, B.plan + 0.3));
      if (da > 0) { const p = env.scr(4.5, PY, 0.6); O.tag('drainage line', p[0], p[1] - 52, 28, '#fff', env.DEEP, da, U.backOut(da)); }
      // plan both early: one card + three tags that pulse on their words
      const pa = U.prog(t, B.plan - 0.1, B.plan + 0.3) * out;
      if (pa > 0) { env.card(70, 300, 600, 150, pa); O.text('Plan both early', 110, 362, 60, env.INK, 700, 'left', pa, 'Cormorant'); O.text('BEFORE THE FIRST DRAWING IS FINAL', 112, 410, 20, '#FFB37E', 800, 'left', pa, 'Inter', 3); }
      [['foundation', B.foundation, [26.5, 2.2, 0.8], -60], ['plumbing', B.plumbing, [7, 9, 4], -50], ['roof', B.roof, [5, 34, 11.5], -40]].forEach(([s, t0, q, dy]) => {
        const a = U.prog(t, t0 - 0.05, t0 + 0.3) * out; if (a <= 0) return; const p = env.scr(...q);
        O.tag(s, p[0], p[1] + dy, 32, '#fff', BRAND.orange, a, U.backOut(a) * (1 + 0.12 * U.bump(t, t0 + 0.15, 0.2))); env.ring(p, t, t0, BRAND.orange, 12, 110);
      });
    },
  };
}
