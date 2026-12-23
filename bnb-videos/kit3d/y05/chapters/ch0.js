// Y05 part 0 — OPENING (0 – ~29 s). The kolam draws itself at the gate (close-up); pull out to the whole plot as the compass ring grows and turns once;
// "too late" card; on L3 the kitchen, the main door and the pipes flash red in turn ("everything moves"); "Vaastu Basics" title + agenda chips.
export default function (env) {
  const { THREE, U, tl, BRAND, HOLD, smooth, house, O, ctx, INK, DEEP, WL } = env;
  const w = (id, word, n = 0) => tl.word(id, word, n);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4');
  const tLate = w('L2', 'late'), tKit = w('L3', 'kitchen'), tDoor = w('L3', 'door'), tPipe = w('L3', 'pipes'), tWorse = w('L3', 'worse');
  const TITLE = L4 + 0.2, TOUT = to - 0.5;
  const RED = '#D93A2B';

  // ---- camera: frame a plan point at a chosen screen spot by solving the rig's view offset (the rig always looks at the plot centre)
  const cam = new THREE.PerspectiveCamera(16, 1920 / 1080, 20, 4000);
  function frameOn(k, pt, X0 = 960, Y0 = 540) {
    const el = Math.PI / 2 - k.pitch, d = 1080 / (k.s * 2 * Math.tan(THREE.MathUtils.degToRad(8)));
    cam.position.set(d * Math.cos(el) * -Math.sin(k.yaw), d * Math.sin(el), d * Math.cos(el) * Math.cos(k.yaw)); cam.lookAt(0, 0, 0); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    const p = WL(...pt).project(cam), px = (p.x + 1) * 960, py = (1 - p.y) * 540;
    return Object.assign({}, k, { tx: 960 + (X0 - px), ty: 540 + (Y0 - py) });
  }
  const GATE = [16.5, 1.95, 0];
  const A = frameOn({ s: 52, yaw: -0.52, pitch: 0.9 }, GATE, 1060, 470), A2 = frameOn({ s: 56, yaw: -0.58, pitch: 0.9 }, GATE, 1060, 470);
  const B = { s: 13.2, yaw: -0.74, pitch: 0.84, tx: 1000, ty: 560 }, B2 = { s: 13.8, yaw: -0.8, pitch: 0.84, tx: 1020, ty: 560 };
  const C = { s: 14.6, yaw: -0.86, pitch: 0.8, tx: 1130, ty: 570 }, C2 = { s: 15.2, yaw: -0.9, pitch: 0.8, tx: 1130, ty: 570 };
  const D = { s: 12.4, yaw: -0.96, pitch: 0.86, tx: 960, ty: 400 }, D2 = { s: 12.8, yaw: -0.76, pitch: 0.86, tx: 960, ty: 400 };
  const keys = [HOLD(0, A), HOLD(3.3, A2), HOLD(5.2, B), HOLD(L3 - 0.4, B2), HOLD(L3 + 0.9, C), HOLD(L4 - 0.5, C2), HOLD(L4 + 0.9, D), HOLD(to + 0.2, D2)];

  // ---- red "everything moves" pieces: a door patch and a pipe run (the kitchen uses the SE zone cell, which is known to read above the floors)
  const door = env.ov.zone(14.6, 3.3, 18.4, 5.0, RED, 0.66);
  const pipe = env.ov.pipe([[4, 12, 1.1], [9, 16, 1.1], [16, 20, 1.1], [25, 20, 1.1]], RED, 0.32);

  function update(t) {
    if (t < from || t >= to + 0.3) { door.set(0); pipe.set(0); return; }
    // kolam draws itself on L1, close on the gate
    env.K.set(smooth(U.prog(t, 0.45, 3.4)));
    // compass ring grows in as we pull out, then turns once and settles (north back to +x)
    const g = U.prog(t, 3.6, 5.4); env.rose.set(U.easeOut(g)); env.rose.setAlpha(Math.min(1, g * 1.5));
    env.rose.rotate(2 * Math.PI * smooth(U.prog(t, 4.6, 9.6)));
    // the street sinks as the camera pulls out, so the compass letters read
    env.setCity(1 - 0.95 * smooth(U.prog(t, 3.4, 5.6)));
    // L3: kitchen → door → pipes flash red in turn, then the walls flush red on "worse"
    const kA = U.prog(t, tKit - 0.1, tKit + 0.25) * (1 - U.prog(t, L4 - 0.6, L4 - 0.1));
    env.Z.glow('SE', 0.9 * kA, RED);
    door.set(U.prog(t, tDoor - 0.1, tDoor + 0.25) * (1 - U.prog(t, L4 - 0.6, L4 - 0.1)), 0.85);
    const pp = U.prog(t, tPipe - 0.1, tPipe + 0.7) * (1 - U.prog(t, L4 - 0.6, L4 - 0.1)); pipe.set(pp, 0.6 * pp);
    house.glowWalls(1.8 * U.bump(t, tWorse + 0.2, 0.7));
  }

  function draw(t) {
    // L2: "too late" card, left
    const ca = U.prog(t, L2 + 0.2, L2 + 0.6) * (1 - U.prog(t, L3 + 0.2, L3 + 0.6));
    if (ca > 0) { const e = U.easeOut(U.prog(t, L2 + 0.2, L2 + 0.7)); ctx.save(); ctx.globalAlpha *= ca; ctx.translate(-30 * (1 - e), 0); env.card(70, 300, 560, 160, 1);
      O.text('AFTER THE DRAWING', 110, 345, 26, '#FFB37E', 800, 'left', 1, 'Inter', 6); O.text('is too late', 110, 410, 60, INK, 700, 'left', 1, 'Cormorant'); ctx.restore();
      env.ring([1090, 560], t, tLate, BRAND.orange, 20, 180); }
    // L3: "everything moves" card + red tags at each moving part
    const cb = U.prog(t, L3 + 0.3, L3 + 0.7) * (1 - U.prog(t, L4 - 0.6, L4 - 0.1));
    if (cb > 0) { env.card(70, 300, 560, 160, cb); ctx.save(); ctx.globalAlpha *= cb; O.text('CHANGE ONE THING', 110, 345, 26, '#FFB37E', 800, 'left', 1, 'Inter', 6);
      O.text('and everything moves', 110, 410, 50, INK, 700, 'left', 1, 'Cormorant'); ctx.restore(); }
    const fade = 1 - U.prog(t, L4 - 0.6, L4 - 0.1);
    [['kitchen moves', [6, 9, 2.5], tKit], ['door moves', [16.5, 4, 2.5], tDoor], ['pipes move', [16, 20, 2.5], tPipe]].forEach(([s, pt, t0]) => {
      const a = U.prog(t, t0 - 0.05, t0 + 0.25) * fade; if (a <= 0) return; const p = env.scr(...pt);
      O.tag(s, p[0], p[1] - 40, 32, '#fff', RED, a, U.backOut(U.prog(t, t0 - 0.05, t0 + 0.3))); env.ring(p, t, t0, RED, 14, 120); });
    // title + agenda chips (card above the caption band)
    const ta = U.prog(t, TITLE, TITLE + 0.3) * (1 - U.prog(t, TOUT, to + 0.2));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(510, 640, 900, 170, 1); env.slam('Vaastu Basics', 960, 722, 132, t, TITLE + 0.05);
      const e = U.easeOut(U.prog(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 260 * e, 778, 520 * e, 7); ctx.restore();
      const chips = [['entrance', w('L4', 'basics')], ['kitchen', w('L4', 'families')], ['bedrooms', w('L4', 'practically')], ['water', w('L4', 'plan')], ['balance', w('L4', 'light')]];
      chips.forEach(([s, t0], i) => { const c = U.prog(t, t0 - 0.1, t0 + 0.15) * ta; O.tag(s, 600 + i * 180, 862, 32, '#fff', i === 4 ? BRAND.orange : DEEP, c, U.backOut(U.prog(t, t0 - 0.1, t0 + 0.15))); }); }
  }
  return { from, to, keys, update, draw, words: ['vaastu', 'late', 'kitchen', 'door', 'pipes', 'worse', 'basics', 'first', 'light', 'air', 'strong'] };
}
