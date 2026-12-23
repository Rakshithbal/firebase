// Y02 chapter 4 — STAIRCASE PLACEMENT (S4_1…S4_8).
// A red stepped stair block lands in the middle of the living room (✕), slides to the side-wall stair room and turns orange (✓);
// an "own entry upstairs" arrow climbs the stair side while the first floor floats a little; a warm light shaft through a stair window;
// an orange handrail; two closing cards. The first floor floats up whenever we need to see the ground floor.
export default function (env) {
  const { THREE, U, tl, FT, BRAND, HOLD, smooth, house, upper, upperY0, stage, W, WL, O, ctx, INK, DEEP } = env;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const s1 = tl.start('S4_1'), s2 = tl.start('S4_2'), s3 = tl.start('S4_3'), s4 = tl.start('S4_4'), s5 = tl.start('S4_5'), s6 = tl.start('S4_6'), s7 = tl.start('S4_7'), s8 = tl.start('S4_8');
  const tMiddle = tl.word('S4_2', 'middle'), tSplit = tl.word('S4_2', 'splits'), tSide = tl.word('S4_3', 'side'), tEntr = tl.word('S4_3', 'entrance');
  const tReach = tl.word('S4_4', 'reach'), tWin = tl.word('S4_5', 'window'), tRail = tl.word('S4_6', 'handrail'), tSteps = tl.word('S4_6', 'steps'), tEarly = tl.word('S4_8', 'early');
  const RED = '#D93A2B';

  // ---- camera: aim a framing so a plan point lands on a chosen screen spot (view offset is a pure screen shift, so one correction is exact)
  function aim(k, pt, sx, sy) { stage.setCam(k); stage.camera.updateMatrixWorld(true); const p = stage.project(WL(...pt)); return Object.assign({}, k, { tx: k.tx - (p[0] - sx), ty: k.ty - (p[1] - sy) }); }
  const A = aim({ s: 14.5, yaw: -0.95, pitch: 0.9, tx: 960, ty: 560 }, [15, 20, 4], 1180, 600);           // whole house, house right of centre
  const A2 = aim({ s: 15, yaw: -0.99, pitch: 0.9, tx: 960, ty: 560 }, [15, 20, 4], 1180, 600);
  const B = aim({ s: 21, yaw: -1.0, pitch: 0.55, tx: 960, ty: 560 }, [15, 10, 0], 1180, 620);            // top-down-ish on living + stair room
  const B2 = aim({ s: 21.6, yaw: -1.03, pitch: 0.55, tx: 960, ty: 560 }, [15, 10, 0], 1180, 620);
  const C = aim({ s: 16, yaw: -1.2, pitch: 0.82, tx: 960, ty: 560 }, [21, 8, 8], 1180, 600);             // entry arrow + floated first floor
  const C2 = aim({ s: 16.5, yaw: -1.24, pitch: 0.82, tx: 960, ty: 560 }, [21, 8, 8], 1180, 600);
  const D = aim({ s: 40, yaw: -1.32, pitch: 0.78, tx: 960, ty: 560 }, [23, 10, 5], 1200, 600);           // close on the stair: window + handrail
  const D2 = aim({ s: 41.5, yaw: -1.36, pitch: 0.78, tx: 960, ty: 560 }, [23, 10, 5], 1200, 600);
  const E = aim({ s: 15, yaw: -1.05, pitch: 0.9, tx: 960, ty: 560 }, [15, 20, 6], 1200, 590);            // back to the whole house for "decide early"
  const E2 = aim({ s: 15.4, yaw: -1.1, pitch: 0.9, tx: 960, ty: 560 }, [15, 20, 6], 1200, 590);
  const keys = [HOLD(from + 1.0, A), HOLD(s2 - 0.1, A2), HOLD(s2 + 1.0, B), HOLD(s4 - 0.3, B2), HOLD(s4 + 0.9, C), HOLD(s5 - 0.3, C2),
    HOLD(s5 + 1.0, D), HOLD(s8 - 0.2, D2), HOLD(s8 + 1.1, E), HOLD(to + 0.4, E2)];

  // ---- objects (children of the house root, so they sit on the lifted hero tile)
  const G = new THREE.Group(); G.visible = false; house.root.add(G);
  // stepped stair block: run 9 ft along +x, 3.6 ft wide, rising to 9.4 ft (one storey); pivot at its centre on the floor
  const RUN = 9, WID = 3.6, RISE = 9.4, N = 9;
  const stairMat = new THREE.MeshStandardMaterial({ color: RED, roughness: 0.5, transparent: true, opacity: 0.82, emissive: new THREE.Color(RED), emissiveIntensity: 0.25 });
  const stair = new THREE.Group(); G.add(stair);
  const ex = W(1, 0, 0).sub(W(0, 0, 0)), ey = W(0, 1, 0).sub(W(0, 0, 0)), ez = W(0, 0, 1).sub(W(0, 0, 0));   // plan axes in house-root space
  for (let i = 0; i < N; i++) { const h = (i + 1) * RISE / N, b = new THREE.Mesh(new THREE.BoxGeometry(RUN / N * FT, h * FT, WID * FT), stairMat);
    b.position.copy(ex.clone().multiplyScalar(-RUN / 2 + (i + 0.5) * RUN / N)).add(ez.clone().multiplyScalar(h / 2)); b.castShadow = true; stair.add(b); }
  const P_MID = [9.5, 11.5], P_SIDE = [22.5, 10.6];   // living-room centre → along the side wall in the stair room [17,5,28,13]
  // handrail: thin orange tube along the open side of the stair, 3 ft above the nosings
  const railMat = new THREE.MeshStandardMaterial({ color: BRAND.orange, roughness: 0.35, emissive: new THREE.Color(BRAND.orange), emissiveIntensity: 0.6 });
  const rail = new THREE.Group(); G.add(rail);
  const railPt = (u) => [P_SIDE[0] - RUN / 2 + 0.4 + u * (RUN - 0.6), P_SIDE[1] - WID / 2 - 0.15, 3 + 0.3 + u * (RISE - 0.6)];
  { const a = W(...railPt(0)), b = W(...railPt(1)); const len = a.distanceTo(b);
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.13 * FT, 0.13 * FT, len, 10), railMat); tube.position.copy(a).add(b).multiplyScalar(0.5);
    tube.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); rail.add(tube);
    [0, 0.33, 0.66, 1].forEach((u) => { const top = W(...railPt(u)), foot = W(railPt(u)[0], railPt(u)[1], railPt(u)[2] - 3);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * FT, 0.08 * FT, top.distanceTo(foot), 8), railMat); post.position.copy(top).add(foot).multiplyScalar(0.5); rail.add(post); }); }
  // stair window on the side wall x = 28 + a warm light shaft falling into the stair room
  const winMat = new THREE.MeshStandardMaterial({ color: '#FFE2A8', emissive: new THREE.Color('#FFC46B'), emissiveIntensity: 1.4, roughness: 0.3 });
  const win = new THREE.Mesh(new THREE.BoxGeometry(0.35 * FT, 3 * FT, 3.2 * FT), winMat); win.position.copy(W(28, 10.6, 5.2)); G.add(win);
  const beamMat = new THREE.MeshBasicMaterial({ color: '#FFD9A0', transparent: true, opacity: 0.0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const beam = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), beamMat); G.add(beam);
  { const a = W(28, 10.6, 5.2), b = W(20.5, 10.6, 0.2); const len = a.distanceTo(b); beam.scale.set(3.4 * FT, len, 3.0 * FT); beam.position.copy(a).add(b).multiplyScalar(0.5);
    beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); }
  // own entry: from the front setback up the stair side to the first floor
  const entry = env.ov.arrow([22.5, -3.5, 0.6], [24.5, 9, 12.5], BRAND.orange, 0.26);

  const inWin = (t) => t >= from && t < to;
  function update(t) {
    const on = inWin(t); G.visible = on; if (!on) { entry.set(0); upper.group.position.z = 0; return; }
    env.setCity(1 - 0.7 * smooth(U.prog(t, from, from + 1.2)) * (1 - smooth(U.prog(t, to - 0.8, to + 0.4))));
    // first floor: floats high while we look at the ground floor (centre-vs-side, stair close-up), floats a little for the entry path
    const high = Math.max(smooth(U.prog(t, s2 - 0.4, s2 + 0.6)) * (1 - smooth(U.prog(t, s4 - 0.2, s4 + 0.7))), smooth(U.prog(t, s5 - 0.3, s5 + 0.7)) * (1 - smooth(U.prog(t, s8 + 0.2, s8 + 1.2))));
    const low = smooth(U.prog(t, s4 - 0.2, s4 + 0.7)) * (1 - smooth(U.prog(t, s5 - 0.3, s5 + 0.7)));
    upper.group.position.y = upperY0 + (14 * high + 6 * low) * FT; upper.group.position.z = -34 * high * FT;   // floats up and slides back over the garden so the ground floor is clear
    // stair block: pops in the middle of the living room, slides to the side wall on "side", turns orange
    const pin = U.prog(t, tMiddle - 0.15, tMiddle + 0.35), slide = smooth(U.prog(t, tSide - 0.2, tSide + 1.1)), gone = U.prog(t, s8 + 0.4, s8 + 1.2);
    const sv = Math.max(0.001, U.backOut(pin)) * (1 - U.easeOut(gone) * 0.999); stair.visible = pin > 0.001 && gone < 1;
    const px = U.lerp(P_MID[0], P_SIDE[0], slide), py = U.lerp(P_MID[1], P_SIDE[1], slide);
    stair.position.copy(W(px, py, 0)); stair.scale.set(1, sv, 1);
    const hot = smooth(U.prog(t, tSide + 0.6, tSide + 1.2)); stairMat.color.set(RED).lerp(new THREE.Color(BRAND.orange), hot); stairMat.emissive.set(RED).lerp(new THREE.Color(BRAND.orange), hot);
    stairMat.emissiveIntensity = 0.25 + 0.5 * U.bump(t, tSplit + 0.2, 0.5) + 0.6 * U.bump(t, tSide + 1.0, 0.5);
    // entry arrow climbs on "reach"
    entry.set(U.prog(t, tReach - 0.1, tReach + 1.1) * (1 - U.prog(t, s5 - 0.2, s5 + 0.3)));
    // window + light shaft on "window"; handrail on "steps"/"handrail"
    const wv = U.prog(t, tWin - 0.2, tWin + 0.4) * (1 - U.prog(t, s8 + 0.4, s8 + 1.0)); win.visible = wv > 0.01; win.scale.setScalar(Math.max(0.001, wv));
    winMat.emissiveIntensity = 1.2 + 1.2 * U.bump(t, tWin + 0.3, 0.6);
    beamMat.opacity = 0.3 * smooth(U.prog(t, tWin, tWin + 1.0)) * (1 - U.prog(t, s6 + 0.5, s6 + 1.4));
    beam.visible = beamMat.opacity > 0.005;
    const rv = U.prog(t, tSteps - 0.2, tRail + 0.4) * (1 - U.prog(t, s8 + 0.4, s8 + 1.0)); rail.visible = rv > 0.01; rail.scale.set(1, Math.max(0.001, U.easeOut(rv)), 1);
    railMat.emissiveIntensity = 0.5 + 1.4 * U.bump(t, tRail + 0.3, 0.6) + 0.8 * U.bump(t, s7 + 0.4, 0.8);
    // walls of the stair room glow briefly on "decide its place early"
    house.glowWalls(1.6 * U.bump(t, tEarly + 0.2, 0.6));
  }

  // ---- 2D
  const scr = env.scr;
  function tag(s, p, a, bg = DEEP, fg = '#fff', size = 34) { if (a > 0) O.tag(s, p[0], p[1], size, fg, bg, a, U.backOut(Math.min(1, a))); }
  function sideCard(t, t0, t1, title, sub) { const a = U.prog(t, t0, t0 + 0.4) * (1 - U.prog(t, t1 - 0.4, t1)); if (a <= 0) return; const e = U.easeOut(U.prog(t, t0, t0 + 0.5));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(-30 * (1 - e), 0); env.card(70, 300, 660, 170, 1);
    O.text(title, 110, 368, 64, INK, 700, 'left', 1, 'Cormorant'); ctx.fillStyle = BRAND.orange; ctx.fillRect(112, 400, 150 * e, 4); O.text(sub, 112, 436, 24, '#FFB37E', 800, 'left', 1, 'Inter', 4); ctx.restore(); }
  function draw(t) {
    env.chapterCard(t, 4, 'Staircase placement', from + 0.4);
    // ✕ on the middle-of-the-room stair, with its reason tag
    const xa = U.prog(t, tSplit - 0.2, tSplit + 0.2) * (1 - U.prog(t, tSide - 0.3, tSide));
    if (xa > 0) { const c = scr(P_MID[0], P_MID[1], RISE + 1.5); ctx.save(); ctx.globalAlpha *= xa; ctx.strokeStyle = RED; ctx.lineWidth = 12; ctx.lineCap = 'round'; const r = 34 * U.backOut(Math.min(1, xa));
      ctx.beginPath(); ctx.moveTo(c[0] - r, c[1] - r); ctx.lineTo(c[0] + r, c[1] + r); ctx.moveTo(c[0] + r, c[1] - r); ctx.lineTo(c[0] - r, c[1] + r); ctx.stroke(); ctx.restore();
      tag('✗ splits the room · blocks light', [c[0], c[1] - 70], xa, RED); }
    env.ring(scr(P_MID[0], P_MID[1], 0), t, tMiddle, RED, 20, 140);
    // ✓ at the side wall
    const ca = U.prog(t, tSide + 0.9, tSide + 1.3) * (1 - U.prog(t, s4 + 0.3, s4 + 0.8));
    if (ca > 0) { const c = scr(P_SIDE[0], P_SIDE[1], RISE + 1.5); tag('✓ near the entrance · along one side wall', [c[0], c[1] - 60], ca, BRAND.orange); }
    env.ring(scr(P_SIDE[0], P_SIDE[1], 0), t, tSide + 1.0, BRAND.orange, 20, 140);
    // entry tag at the foot of the arrow
    const ea = U.prog(t, tReach + 0.6, tReach + 1.0) * (1 - U.prog(t, s5 - 0.4, s5));
    if (ea > 0) { const c = scr(23.5, 2, 6); tag('own entry upstairs', c, ea, BRAND.orange); }
    // window tag
    const wa = U.prog(t, tWin + 0.4, tWin + 0.8) * (1 - U.prog(t, s6 - 0.2, s6 + 0.2));
    if (wa > 0) { const c = scr(28, 10.6, 9.5); tag('window = light + air', c, wa); }
    sideCard(t, s6, s8 - 0.1, 'Comfortable steps', 'AND A PROPER HANDRAIL');
    sideCard(t, s8 + 0.2, to + 0.2, 'Decide it early', 'BEFORE THE ROOMS ARE FIXED');
  }
  return { from, to, keys, update, draw, words: ['staircase', 'middle', 'side', 'entry', 'window', 'handrail', 'early'] };
}
