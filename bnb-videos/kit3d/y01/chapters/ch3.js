// Y01 chapter 3 — Kitchen and bathrooms (S3_1 … S3_9, ~130–172 s).
// Wet wall with pipes behind kitchen + toilet, one drain line to the road; air leaves through windows, the side gap and a shaft;
// a toilet door that opens towards the kitchen (red), then turns to open into the toilet (orange).
export default function (env) {
  const { THREE, U, W, house, ov, tl, BRAND, smooth } = env;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const w = (id, word) => tl.word(id, word), st = (id) => tl.start(id), en = (id) => tl.wordEnd(id, '');
  const RED = '#D93A2B', ORANGE = BRAND.orange;
  const P = {
    pipes1: w('S3_1', 'pipes'), next: st('S3_2'), share: st('S3_3'), wall: w('S3_3', 'wall'), pipes3: w('S3_3', 'pipes'), drain: w('S3_3', 'drain'),
    less: st('S3_4'), vent: st('S3_5'), window: w('S3_5', 'window'), smoke: st('S3_6'), side: w('S3_7', 'side'), shaft: w('S3_7', 'shaft'),
    rule: st('S3_8'), toilet: w('S3_8', 'toilet'), open: w('S3_8', 'open'), kitchen: w('S3_8', 'kitchen'), turn: st('S3_9'), passage: w('S3_9', 'passage'),
  };
  const inWin = (t) => t >= from && t < to;

  // ---- 3D pieces (hidden until used; all sit in house.root so they ride on the lifted hero tile)
  const zK = ov.zone(1.2, 13.2, 9.8, 19.8, ORANGE, 0.45), zT = ov.zone(13.2, 13.2, 18.8, 19.8, ORANGE, 0.45);
  // supply pipes along the shared back wall (y ≈ 19.6) from the kitchen counter to the WC and basin
  const supply = ov.pipe([[2.2, 15.5, 2.4], [2.2, 19.5, 2.4], [6, 19.55, 2.4], [10, 19.6, 2.4], [11.5, 19.6, 2.4], [13, 19.6, 2.4], [18.5, 19.6, 2.4], [18.6, 18.7, 2.4], [18.6, 16, 2.4], [18.6, 14.4, 2.4]], ORANGE, 0.32);
  // one drain line along the floor, down the passage and out to the road
  const drain = ov.pipe([[11.5, 19.6, 0.35], [11.5, 16, 0.35], [11.4, 13, 0.35], [11.3, 8, 0.35], [11.3, 3.2, 0.35], [11.3, -2.6, 0.35]], '#7A3418', 0.34);
  // glowing "wet wall" band on the back wall
  const wetMat = new THREE.MeshStandardMaterial({ color: ORANGE, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.6, transparent: true, opacity: 0, roughness: 0.5, depthWrite: false });
  const wet = new THREE.Mesh(new THREE.BoxGeometry(17.6, 5.2, 0.12), wetMat); wet.position.copy(W(10, 19.72, 2.9)); wet.visible = false; house.root.add(wet);
  // air: out of the kitchen window (west), the toilet window (east), and up a small open shaft over the toilet
  const airK = ov.arrow([2.6, 16.5, 3.4], [-3.6, 16.5, 5.0], ORANGE, 0.32), airT = ov.arrow([17.2, 16.5, 3.4], [23.4, 16.5, 5.0], ORANGE, 0.32), airS = ov.arrow([16.5, 18.2, 4.5], [16.5, 18.2, 15.5], ORANGE, 0.32);
  const gapL = ov.zone(0.05, 13, 0.95, 20, ORANGE, 0.1), gapR = ov.zone(19.05, 13, 19.95, 20, ORANGE, 0.1);
  const shaftMat = new THREE.MeshStandardMaterial({ color: '#FFE1C2', transparent: true, opacity: 0, roughness: 0.3, depthWrite: false });
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(2.6, 9, 2.6), shaftMat); shaft.position.copy(W(16.5, 18.2, 4.5)); shaft.visible = false; house.root.add(shaft);
  // toilet door (plan door 3: hinge (13,15), leaf along +y, positive opening swings into the passage towards the kitchen)
  const door = house.ground.doors[3], leaf = door.pv.children[0], baseMat = leaf.material;
  const doorMat = baseMat.clone(); doorMat.emissive = new THREE.Color(ORANGE);
  
  const fadeOut = (t) => 1 - U.prog(t, to - 0.6, to);
  // one text card at a time (dark glass, upper left, clear of the chapter card which leaves first)
  const CARDS = [[P.next, P.share, 'together', 'KITCHEN + BATHROOM', '#FFFFFF'], [P.share, P.less, 'wet wall', 'ONE WALL · ONE DRAIN', '#FFD9C2'], [P.less, P.vent, 'less pipework', 'LESS TO GO WRONG LATER', '#FFB37E'],
    [P.vent, P.side - 0.2, 'vent', 'EVERY KITCHEN AND BATHROOM', '#FFFFFF'], [P.side - 0.2, P.rule - 0.3, 'air out', 'SIDE GAP OR SMALL SHAFT', '#FFFFFF'],
    [P.kitchen - 0.2, P.turn + 0.2, '✗  door to kitchen', 'TOILET DOOR OPENS INTO IT', '#FF8A7A'], [P.turn + 0.2, to, '✓  turn the door', 'OR ADD A SMALL PASSAGE', '#FFB37E']];
  function textCard(t) { const c = CARDS.find(([a, b]) => t >= a && t < b); if (!c) return; const [a, b, big, small, col] = c; const al = U.prog(t, a, a + 0.3) * (1 - U.prog(t, b - 0.25, b)) * fadeOut(t); if (al <= 0) return;
    const e = U.easeOut(U.prog(t, a, a + 0.4)); env.ctx.save(); env.ctx.translate(-30 * (1 - e), 0); env.card(70, 300, 720, 190, al); env.O.text(big, 110, 372, 72, col, 700, 'left', al, 'Cormorant'); env.O.text(small, 112, 448, 26, '#FFB37E', 800, 'left', al, 'Inter', 5); env.ctx.restore(); }
  return {
    from, to,
    keys: [
      env.HOLD(from + 1.0, { s: 26, yaw: -0.95, pitch: 0.86, tx: 1180, ty: 600 }),      // the house: kitchen + toilet zones light up
      env.HOLD(P.next + 0.4, { s: 26.6, yaw: -0.98, pitch: 0.86, tx: 1200, ty: 600 }),
      env.HOLD(P.next + 1.6, { s: 33, yaw: -1.04, pitch: 0.80, tx: 1290, ty: 640 }),     // close: the wet wall and pipes
      env.HOLD(P.vent - 0.6, { s: 33.6, yaw: -1.07, pitch: 0.80, tx: 1290, ty: 640 }),
      env.HOLD(P.vent + 0.6, { s: 25, yaw: -0.92, pitch: 0.84, tx: 1260, ty: 620 }),     // a little wider: air leaves on both sides and up
      env.HOLD(P.rule - 0.3, { s: 25.5, yaw: -0.95, pitch: 0.84, tx: 1260, ty: 620 }),
      env.HOLD(P.rule + 1.0, { s: 48, yaw: -1.15, pitch: 0.62, tx: 1180, ty: 600 }),     // close and steeper on the toilet door
      env.HOLD(to - 0.2, { s: 49, yaw: -1.19, pitch: 0.62, tx: 1180, ty: 600 }),
    ],
    update(t) {
      const on = inWin(t), fo = fadeOut(t);
      if (on) env.setCity(1 - 0.7 * smooth(U.prog(t, from, from + 1.2)) + 0.7 * smooth(U.prog(t, to - 0.7, to)));   // near neighbour stays low so the house reads
      // rooms that have pipes
      const z = on ? U.prog(t, P.pipes1 - 0.2, P.pipes1 + 0.4) * (1 - U.prog(t, P.share - 0.3, P.share + 0.3)) : 0; zK.set(z, 0.45); zT.set(z, 0.45);
      // pipes and the wet wall
      const sp = on ? U.easeOut(U.prog(t, P.share + 0.1, P.pipes3 + 0.3)) * fo : 0, glow = U.bump(t, P.pipes3 + 0.1, 0.8) * 1.6 + (t < P.vent ? 0.6 : 0.15);
      supply.set(sp, glow);
      drain.set(on ? U.easeOut(U.prog(t, P.drain - 0.1, P.drain + 1.0)) * fo : 0, U.bump(t, P.drain + 0.5, 0.6) * 1.2);
      const wv = on ? U.prog(t, P.wall - 0.15, P.wall + 0.3) * (1 - U.prog(t, P.vent - 0.4, P.vent + 0.2)) : 0; wet.visible = wv > 0.01; wetMat.opacity = 0.62 * wv; wetMat.emissiveIntensity = 0.5 + 0.9 * U.bump(t, P.wall + 0.25, 0.5);
      // air out
      const aK = on ? U.prog(t, P.window - 0.1, P.window + 0.8) * (1 - U.prog(t, P.rule - 0.4, P.rule)) : 0;
      const aT = on ? U.prog(t, P.window + 0.4, P.window + 1.2) * (1 - U.prog(t, P.rule - 0.4, P.rule)) : 0;
      const aS = on ? U.prog(t, P.shaft - 0.1, P.shaft + 0.9) * (1 - U.prog(t, P.rule - 0.4, P.rule)) : 0;
      const pulse = (k) => k * (0.85 + 0.15 * Math.sin(t * 5));
      airK.set(pulse(aK)); airT.set(pulse(aT)); airS.set(pulse(aS));
      const g = on ? U.prog(t, P.side - 0.1, P.side + 0.4) * (1 - U.prog(t, P.rule - 0.4, P.rule)) : 0; gapL.set(g, 0.5); gapR.set(g, 0.5);
      const sv = on ? U.prog(t, P.shaft - 0.2, P.shaft + 0.4) * (1 - U.prog(t, P.rule - 0.4, P.rule)) : 0; shaft.visible = sv > 0.01; shaftMat.opacity = 0.35 * sv;
      // the toilet door beat (only inside our window; outside it the framework controls the door)
      if (on && t >= P.rule - 0.5) {
        leaf.material = doorMat;
        const close = U.prog(t, P.rule - 0.3, P.rule + 0.4), swing = U.easeOut(U.prog(t, P.open - 0.1, P.open + 0.6)), turn = smooth(U.prog(t, P.turn + 0.2, P.turn + 1.3));
        const openAmt = U.lerp(U.lerp(0.06, 0, close), 1.0, swing);                       // closed, then flung open towards the kitchen
        const final = U.lerp(openAmt, -0.8, turn);                                        // then turned to open into the toilet
        door.pv.rotation.y = door.a0 + Math.PI / 2 * final;
        const red = swing * (1 - turn);
        doorMat.color.set(red > 0.3 ? RED : ORANGE); doorMat.emissive.set(red > 0.3 ? RED : ORANGE);
        doorMat.emissiveIntensity = red > 0.3 ? 0.5 + 0.6 * Math.abs(Math.sin(t * 7)) : 0.25 + 1.4 * U.bump(t, P.turn + 1.0, 0.6);
      } else { leaf.material = baseMat; }
    },
    draw(t) {
      env.chapterCard(t, 3, 'Kitchen and bathrooms', from + 0.4); textCard(t);
      // room tags while the zones glow
      const a = U.prog(t, P.pipes1, P.pipes1 + 0.3) * (1 - U.prog(t, P.share - 0.3, P.share));
      if (a > 0) { const k = env.scr(5.5, 16.5, 9), b = env.scr(16, 16.5, 9); env.O.tag('KITCHEN', k[0], k[1], 34, '#fff', env.DEEP, a, U.backOut(a)); env.O.tag('BATHROOM', b[0], b[1], 34, '#fff', env.DEEP, a, U.backOut(a)); }
      env.flash(t, P.pipes3, 0.06); env.flash(t, P.kitchen, 0.06);
      if (t > P.kitchen - 0.2 && t < P.turn + 0.6) { const p = env.scr(11.5, 16.3, 2.2); env.ring(p, t, P.kitchen, '#D93A2B', 14, 140); }
      if (t > P.turn) { const p = env.scr(14.5, 16.3, 2.2); env.ring(p, t, P.turn + 1.0, BRAND.orange, 14, 140); }
    },
    words: ['pipes', 'wall', 'drain', 'window', 'vent', 'shaft', 'toilet', 'door', 'turn'],
  };
}
