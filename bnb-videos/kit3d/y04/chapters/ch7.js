// Y04 chapter 7 — Colour and light. Main walls cycle through light shades with one dark accent; a big test patch on the side wall seen in
// morning / noon / evening light; then dusk → night and three warm lights come on one by one (wall wash, fin uplights, entrance + number).
export default (env) => {
  const { THREE, U, tl, O, BRAND, H, HOLD, ctx, INK } = env;
  const from = tl.start('S7_1') - 0.4, to = tl.start('S8_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const S = (id) => tl.start(id), E = (id) => tl.end(id);
  const wordT = (id, w) => { const l = env.T.lines.find((x) => x.id === id); const k = l.words.find((x) => x.w.toLowerCase().replace(/[^a-z]/g, '').startsWith(w)); return k ? k.s : l.start; };
  const P = U.prog;

  // ---- colours: light main shades (one at a time), one darker accent
  const SHADES = [['#F4EBDD', 'warm white'], ['#E6CFAE', 'sand'], ['#CFD9C8', 'pale sage'], ['#EDCDBB', 'soft blush']];
  const ACC0 = '#3E2C22', ACC1 = '#2B1C15';
  const tShade = [S('S7_2') + 0.6, S('S7_2') + 2.6, S('S7_3') + 0.8, S('S7_3') + 3.0];   // each shade arrives here (crossfade 0.7 s)
  const cA = new THREE.Color(), cB = new THREE.Color();
  const shadeAt = (t) => { let i = 0; for (let k = 1; k < SHADES.length; k++) if (t >= tShade[k]) i = k;
    const nxt = Math.min(SHADES.length - 1, i + 1); const f = i === nxt ? 0 : P(t, tShade[nxt] - 0.7, tShade[nxt]);
    // after the cycle the wall settles back on warm white for the rest of the chapter
    const settle = P(t, S('S7_4') - 0.2, S('S7_4') + 0.8);
    cA.set(SHADES[i][0]).lerp(cB.set(SHADES[nxt][0]), f); cA.lerp(cB.set(SHADES[0][0]), settle);
    return { c: '#' + cA.getHexString(), idx: settle > 0.5 ? 0 : (f > 0.5 ? nxt : i) }; };

  // ---- big test patch on the plain right side wall (plan x = 28, y 10..18, z 4..12)
  const patchM = new THREE.MeshStandardMaterial({ color: '#E8C9A6', roughness: 0.9 });
  const patch = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), patchM); patch.rotation.y = Math.PI / 2; patch.position.set(28.04, 8, -14); patch.receiveShadow = true; patch.visible = false;
  const edgeM = new THREE.LineBasicMaterial({ color: BRAND.orange, transparent: true }); const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(8, 8)), edgeM); patch.add(edge); edge.position.z = 0.02;
  H.root.add(patch);
  const tPatch = wordT('S7_5', 'patch'), tMorn = wordT('S7_5', 'morning'), tNoon = tMorn + 2.0, tEve = tMorn + 4.0;   // the light cycle runs on past the line so each light reads
  const sunCol0 = env.stage.sun.color.clone(), WARMSUN = new THREE.Color('#FFB27A'), sunTmp = new THREE.Color();

  // ---- night + lights
  const tNight = S('S7_7') + 0.1, tWash = wordT('S7_8', 'washing'), tFin = wordT('S7_9', 'uplights'), tEnt = wordT('S7_10', 'entrance'), tDay = to - 1.6;

  const keys = [
    HOLD(from + 0.1, { s: 23, yaw: -0.42, pitch: 1.12, tx: 1180, ty: 630 }),
    HOLD(S('S7_2'), { s: 23.6, yaw: -0.46, pitch: 1.12, tx: 1180, ty: 630 }),
    HOLD(S('S7_3') + 0.2, { s: 24.6, yaw: -0.5, pitch: 1.12, tx: 1180, ty: 630 }),
    HOLD(S('S7_5') - 0.4, { s: 25.6, yaw: -0.54, pitch: 1.12, tx: 1180, ty: 630 }),
    // glide to the side wall for the test patch
    HOLD(S('S7_5') + 0.9, { s: 36, yaw: -1.05, pitch: 1.12, tx: 1200, ty: 560, fx: 27, fy: 14, fz: 9 }),
    HOLD(E('S7_6') - 0.3, { s: 39, yaw: -1.1, pitch: 1.12, tx: 1200, ty: 560, fx: 27, fy: 14, fz: 9 }),
    // back to the front for the lights
    HOLD(S('S7_7') + 1.1, { s: 26, yaw: -0.36, pitch: 1.12, tx: 1150, ty: 640 }),
    HOLD(S('S7_10') - 0.2, { s: 28, yaw: -0.4, pitch: 1.12, tx: 1150, ty: 650 }),
    HOLD(S('S7_11') + 0.6, { s: 21.5, yaw: -0.58, pitch: 1.12, tx: 1010, ty: 630 }),
    HOLD(to - 0.05, { s: 22, yaw: -0.5, pitch: 1.12, tx: 1010, ty: 630 }),
  ];

  return {
    from, to, keys,
    words: ['colour', 'light', 'lighter', 'cooler', 'shadows', 'accent', 'patch', 'morning', 'noon', 'evening', 'warm', 'washing', 'uplights', 'entrance', 'number', 'designed'],
    update(t) {
      const on = inWin(t);
      patch.visible = false;
      if (!on) { env.stage.sun.color.copy(sunCol0); return; }
      // colour
      const sh = shadeAt(t); const acc = P(t, wordT('S7_4', 'darker'), wordT('S7_4', 'darker') + 0.6) * (1 - P(t, tNight - 0.5, tNight));
      H.paint(sh.c, '#' + cA.set(ACC0).lerp(cB.set(ACC1), acc).getHexString());
      // strong side-on sun makes the sunshade and fin shadows stand out on "shadows"
      let u = 0.8 + 0.08 * P(t, S('S7_3') + 1.5, S('S7_3') + 3.0);
      // test patch: morning → noon → evening
      const pa = P(t, tPatch - 0.2, tPatch + 0.4) * (1 - P(t, E('S7_6') - 0.2, E('S7_6') + 0.4));
      if (pa > 0) { patch.visible = true; patch.scale.setScalar(Math.max(0.001, U.easeOut(pa))); edgeM.opacity = pa * (0.4 + 0.6 * U.bump(t, tPatch + 0.3, 0.5)); }
      const ph = P(t, tMorn - 0.6, tMorn) * (1 - P(t, S('S7_7') - 0.2, S('S7_7') + 0.4));
      if (ph > 0) { const k1 = P(t, tNoon - 0.4, tNoon + 0.4), k2 = P(t, tEve - 0.4, tEve + 0.4);
        const uu = 0.15 + 0.35 * k1 + 0.4 * k2; u = U.lerp(u, uu, ph);
        const warm = (1 - k1) * 0.5 + k2 * 0.85; env.stage.sun.color.copy(sunCol0).lerp(sunTmp.copy(WARMSUN), warm * ph);
      } else env.stage.sun.color.copy(sunCol0);
      env.sun(u);
      // night and the three warm lights
      const n = P(t, tNight, tNight + 2.0) * (1 - P(t, tDay, to - 0.1)); env.night(n);
      const off = 1 - P(t, tDay - 0.2, tDay + 0.8);
      H.lights.wallWash.set(P(t, tWash - 0.1, tWash + 0.7) * off);
      H.lights.finUplights.set(P(t, tFin - 0.1, tFin + 0.7) * off);
      H.lights.entrance.set(P(t, tEnt - 0.1, tEnt + 0.7) * off);
    },
    draw(t) {
      if (!inWin(t)) return;
      // night: deepen the frame (multiply, lighter around the house) so the warm lights read as night
      const nn = P(t, tNight, tNight + 2.0) * (1 - P(t, tDay, to - 0.1));
      if (nn > 0.01) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; const g = ctx.createRadialGradient(1150, 560, 150, 1150, 560, 1100);
        g.addColorStop(0, `rgba(150,130,150,${0.45 * nn})`); g.addColorStop(1, `rgba(70,55,80,${0.75 * nn})`); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); ctx.restore(); }
      env.chapterCard(t, 7, 'Colour and light', from + 0.4);
      // colour card: main · light (four chips, current one ringed) + accent · one
      const ca = P(t, S('S7_2') - 0.1, S('S7_2') + 0.4) * (1 - P(t, tPatch - 0.8, tPatch - 0.3));
      if (ca > 0) { const sh = shadeAt(t); const showAcc = P(t, wordT('S7_4', 'accent') - 0.2, wordT('S7_4', 'accent') + 0.3);
        env.card(70, 300, 560, 150 + 120 * showAcc, ca);
        O.text('MAIN WALLS · LIGHT', 110, 345, 24, '#FFB37E', 800, 'left', ca, 'Inter', 6);
        SHADES.forEach(([c, name], i) => { const x = 110 + i * 120, y = 375; const a = ca * P(t, tShade[i] - 0.5, tShade[i]);
          if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(x, y, 96, 44, 10); ctx.fill();
          if (i === sh.idx) { ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x - 5, y - 5, 106, 54, 13); ctx.stroke(); } ctx.restore();
          O.text(name, x + 48, y + 64, 17, '#F3DCC6', 700, 'center', a, 'Inter'); });
        if (showAcc > 0) { const a = ca * showAcc; O.text('ACCENT · ONE', 110, 480, 24, '#FFB37E', 800, 'left', a, 'Inter', 6);
          ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = ACC1; ctx.beginPath(); ctx.roundRect(110, 498, 96, 34, 10); ctx.fill(); ctx.strokeStyle = 'rgba(255,222,190,0.6)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
          O.text('frames · feature wall', 226, 516, 26, INK, 700, 'left', a, 'Cormorant'); } }
      // "shadows stand out" tag on the fins
      const sa = P(t, wordT('S7_3', 'shadows'), wordT('S7_3', 'shadows') + 0.3) * (1 - P(t, S('S7_4') - 0.3, S('S7_4')));
      if (sa > 0) { const p = env.scr(24.8, 3.6, 16); O.tag('shadows stand out', p[0] - 230, p[1] - 30, 30, '#fff', BRAND.orange, sa, U.backOut(sa)); }
      // test patch: morning / noon / evening chips
      const pa = P(t, tPatch, tPatch + 0.4) * (1 - P(t, E('S7_6') - 0.3, E('S7_6') + 0.2));
      if (pa > 0) { env.card(70, 300, 560, 220, pa); O.text('TEST PATCH ON THE WALL', 110, 345, 24, '#FFB37E', 800, 'left', pa, 'Inter', 6);
        const cur = t >= tEve - 0.2 ? 2 : t >= tNoon - 0.2 ? 1 : t >= tMorn - 0.2 ? 0 : -1;
        ['morning', 'noon', 'evening'].forEach((s, i) => { const x = 110 + i * 170; const a = pa * (i <= cur ? 1 : 0.35);
          ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = i === cur ? BRAND.orange : 'rgba(255,222,190,0.18)'; ctx.beginPath(); ctx.roundRect(x, 375, 150, 50, 25); ctx.fill(); ctx.restore();
          O.text(s, x + 75, 401, 24, '#fff', 800, 'center', a, 'Inter'); });
        const sc = P(t, S('S7_6') + 0.2, S('S7_6') + 0.6); if (sc > 0) O.text('not on a small card', 110, 475, 40, INK, 700, 'left', pa * sc, 'Cormorant');
        const p = env.scr(28, 14, 12.6); env.ring(p, t, tPatch + 0.1, BRAND.orange, 20, 150); }
      // lights card + tags
      const la = P(t, S('S7_7') + 0.3, S('S7_7') + 0.8) * (1 - P(t, tDay - 0.6, tDay));
      if (la > 0) { const items = [['A few warm lights', S('S7_7') + 0.3], ['wash on the feature wall', tWash], ['uplights under the fins', tFin], ['entrance + house number', tEnt]];
        const nShown = items.filter(([, t0]) => t > t0 - 0.2).length; env.card(70, 300, 560, 70 + 58 * nShown, la);
        items.forEach(([s, t0], i) => { const a = la * P(t, t0 - 0.2, t0 + 0.3); if (a <= 0) return;
          if (i === 0) { O.text(s.toUpperCase(), 110, 345, 24, '#FFB37E', 800, 'left', a, 'Inter', 6); return; }
          ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#FFB262'; ctx.shadowColor = '#FFB262'; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(122, 345 + i * 58, 9, 0, 7); ctx.fill(); ctx.restore();
          O.text(s, 146, 347 + i * 58, 36, INK, 700, 'left', a, 'Cormorant'); }); }
      const tag = (s, t0, xyz, dx, dy) => { const a = P(t, t0, t0 + 0.3) * (1 - P(t, S('S7_11') - 0.3, S('S7_11'))); if (a <= 0) return; const p = env.scr(...xyz);
        O.tag(s, p[0] + dx, p[1] + dy, 28, '#3A1E10', '#FFC27A', a, U.backOut(a)); env.ring(p, t, t0, '#FFB262', 16, 110); };
      tag('wall wash', tWash, [5.5, 3.6, 17], -150, -10);
      tag('fin uplights', tFin, [24.8, 3.6, 3], 90, 20);
      tag('entrance + number', tEnt, [13, 3.6, 7.2], 30, -70);
    },
  };
};
