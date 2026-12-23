// Y03 chapter 1 — What a 2BHK needs (S1_1 … S1_13, ~28.4–72.2 s).
// Layout B (middle plot) is cleared to its slab; coloured room blocks drop onto it as a checklist ticks on the left
// (2 bedrooms, living, kitchen + dining, toilet, storage, light + air). Then three family cards (couple / children / elders),
// each lighting the blocks it cares about. On "the best layout" the real rooms rise back in and the blocks melt away.
export default function (env) {
  const { THREE, U, tl, BRAND, smooth, O, ctx, INK, HOLD, houses, ov } = env;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const st = (id) => tl.start(id), w = (id, word) => tl.word(id, word);
  const ORANGE = BRAND.orange;
  const B = houses[1], OV = ov[1];
  const P = {
    list: st('S1_1'), beds: st('S1_2'), living: st('S1_3'), kitchen: st('S1_4'), toilet: st('S1_5'), two: w('S1_5', 'two'), storage: st('S1_6'), light: st('S1_7'),
    who: st('S1_8'), couple: st('S1_9'), study: w('S1_9', 'study'), kids: st('S1_10'), close: w('S1_10', 'close'), elders: st('S1_11'), near: w('S1_11', 'near'),
    write: st('S1_12'), best: st('S1_13'),
  };
  const inWin = (t) => t >= from && t < to;
  const REBUILD = P.best + 0.4;   // real rooms of layout B rise back in from here

  // ---- room blocks on layout B (plan B coords): bedroom ×2, living, kitchen + dining, toilet (+ optional 2nd), storage
  const mkBlock = (x0, y0, x1, y1, h, color) => { const b = OV.block(x0 + 0.25, y0 + 0.25, x1 - 0.25, y1 - 0.25, h, color);
    b.m.material = b.m.material.clone(); b.m.material.emissive = new THREE.Color(ORANGE); b.m.material.emissiveIntensity = 0; b.m.material.transparent = false; b.m.material.opacity = 1; b.m.renderOrder = 2; return b; };   // opaque: transparent overlays can vanish behind other transparent meshes
  const blocks = [
    { b: mkBlock(1, 24, 19, 29, 5, '#D9824E'), t0: P.beds, role: 'bedB' },            // back bedroom (child / study)
    { b: mkBlock(1, 17.5, 11, 24, 5, '#D9824E'), t0: P.beds + 0.3, role: 'bedA' },    // first bedroom (elders, next to the toilet)
    { b: mkBlock(1, 3, 19, 11, 4.4, '#EBA35E'), t0: P.living, role: 'living' },
    { b: mkBlock(1, 11, 16, 17.5, 4.4, '#C46A3A'), t0: w('S1_4', 'kitchen'), role: 'kitchen' },
    { b: mkBlock(11, 17.5, 16, 24, 5.4, '#8FB0BC'), t0: P.toilet + 0.2, role: 'toilet' },
    { b: mkBlock(16.3, 20, 19, 24, 4, '#8FB0BC'), t0: P.two, role: 'toilet2', ghost: true },   // the optional second toilet
    { b: mkBlock(16.3, 11.3, 19, 13.4, 7, '#7A4E30'), t0: P.storage, role: 'store' },          // tall storage unit
    { b: mkBlock(5, 28.2, 15, 29, 6.5, '#7A4E30'), t0: P.storage + 0.25, role: 'store2' },       // wardrobe wall at the back
  ];
  // light + air: three arrows from outside into the rooms (front, side, back)
  const arrows = [OV.arrow([10, -6, 3.2], [10, 6, 3.2], ORANGE, 0.22), OV.arrow([-6, 14, 3.2], [6, 14, 3.2], ORANGE, 0.22), OV.arrow([10, 36, 3.2], [10, 26.5, 3.2], ORANGE, 0.22)];
  arrows.forEach((a) => { a.g.traverse((m) => { if (m.isMesh) m.material = m.material.clone(); }); });

  // which blocks each family card lights up
  const LIGHT = { couple: ['bedB'], kids: ['bedA', 'bedB'], elders: ['bedA', 'toilet'] };

  // ---- camera: layout B framed right of centre, cards on the left; slow pushes only
  const F = { fx: 37, fy: 16 };
  const A = Object.assign({ s: 14.5, yaw: -0.78, pitch: 0.66, tx: 1220, ty: 560 }, F), A2 = Object.assign({ s: 15.2, yaw: -0.82, pitch: 0.64, tx: 1220, ty: 560 }, F);
  const Bk = Object.assign({ s: 16.5, yaw: -0.86, pitch: 0.6, tx: 1230, ty: 570 }, F), Bk2 = Object.assign({ s: 17, yaw: -0.9, pitch: 0.6, tx: 1230, ty: 570 }, F);
  const Fm = Object.assign({ s: 17.5, yaw: -0.92, pitch: 0.58, tx: 1250, ty: 560 }, F), Fm2 = Object.assign({ s: 18, yaw: -0.96, pitch: 0.58, tx: 1250, ty: 560 }, F);
  const R = Object.assign({ s: 15.5, yaw: -0.96, pitch: 0.7, tx: 1220, ty: 580 }, F), R2 = Object.assign({ s: 15.8, yaw: -1.0, pitch: 0.72, tx: 1220, ty: 580 }, F);
  const keys = [HOLD(from + 1.0, A), HOLD(P.beds - 0.2, A2), HOLD(P.beds + 0.9, Bk), HOLD(P.who - 0.3, Bk2), HOLD(P.who + 1.0, Fm), HOLD(P.write - 0.3, Fm2),
    HOLD(P.write + 1.1, R), HOLD(to + 0.6, R2)];

  function update(t) {
    const on = inWin(t);
    blocks.forEach(({ b }) => (b.m.visible = false)); arrows.forEach((a) => (a.g.visible = false));
    if (!on) return;
    // layout B: cleared to its slab, then the real rooms rise back in at the end of the chapter
    const clear = smooth(U.prog(t, from, from + 0.9));
    const rb = (k) => REBUILD + k * 0.22;
    B.buildIn(t, { slab: [0, 0.1], shell: [REBUILD - 0.3, REBUILD + 0.4], rooms: [0, 1, 2, 3, 4, 5, 6, 7].map((k) => (t < from + 0.9 ? from - 5 : rb(k))),
      door: [REBUILD + 1.6, REBUILD + 2.0], window: [REBUILD + 1.8, REBUILD + 2.3], landscape: [0, 0.1] });
    if (t < from + 0.9) { // walls sink away during the first second
      B.storeys[0].walls.forEach((wl) => wl.set(1 - clear)); B.storeys[0].rooms.forEach((r) => r.set(1 - clear)); B.storeys[0].furniture.forEach((f) => f.set(1 - clear));
      B.storeys[0].doors.forEach((d) => d.set(1 - clear)); B.storeys[0].windows.forEach((wd) => wd.set(1 - clear)); }
    // blocks drop in on their words; melt away as the real rooms rise
    const melt = smooth(U.prog(t, REBUILD - 0.2, REBUILD + 1.6));
    blocks.forEach(({ b, t0, role, ghost }) => {
      const p = U.prog(t, t0 - 0.05, t0 + 0.45) * (1 - melt); b.set(p);
      if (ghost) { b.m.material.transparent = true; b.m.material.opacity = 0.55; }
      // family highlights: orange glow on the blocks each card cares about
      let g = 0;
      for (const [k, t1, t2] of [['couple', P.couple, P.kids], ['kids', P.kids, P.elders], ['elders', P.elders, P.write]]) if (LIGHT[k].includes(role)) g = Math.max(g, U.prog(t, t1 + 0.3, t1 + 0.7) * (1 - U.prog(t, t2 - 0.2, t2 + 0.2)));
      b.m.material.emissiveIntensity = 0.85 * g * (0.8 + 0.2 * Math.sin(t * 6));
    });
    // light + air arrows
    arrows.forEach((a, i) => { const p = U.prog(t, P.light + 0.15 + i * 0.25, P.light + 0.75 + i * 0.25) * (1 - smooth(U.prog(t, P.who - 0.2, P.who + 0.4))); a.set(p);
      a.g.traverse((m) => { if (m.isMesh) m.material.emissiveIntensity = 0.3 + 0.5 * (0.5 + 0.5 * Math.sin(t * 5 + i)); }); });
  }

  // ---- 2D: checklist card (grows as items tick), then family cards, then the closing card
  const ITEMS = [['Two bedrooms', P.beds], ['A living room', P.living], ['Kitchen + dining corner', P.kitchen], ['Toilet · one or two', P.toilet], ['Some storage', P.storage], ['Light + air in every room', P.light]];
  const FAM = [['Young couple, working from home', 'ONE BEDROOM DOUBLES AS A STUDY', P.couple, 2], ['Small children', 'BEDROOMS CLOSE TOGETHER', P.kids, 3], ['Elders', 'BEDROOM NEAR A TOILET · NO STEPS', P.elders, 4]];
  function tick(x, y, a, hot) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = hot ? ORANGE : 'rgba(255,214,180,0.9)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x - 13, y - 13, 26, 26, 6); ctx.stroke();
    ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 7, y); ctx.lineTo(x - 2, y + 6); ctx.lineTo(x + 8, y - 7); ctx.stroke(); ctx.restore(); }
  // abstract people icon (no faces): n figures as circle + rounded body, sizes give adult / child
  function people(x, y, sizes, a) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(255,214,180,0.95)'; let px = x;
    sizes.forEach((s) => { ctx.beginPath(); ctx.arc(px, y - 18 * s, 8 * s, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(px - 10 * s, y - 8 * s, 20 * s, 22 * s, 8 * s); ctx.fill(); px += 26 * s + 6; }); ctx.restore(); }
  function draw(t) {
    env.chapterCard(t, 1, 'What a 2BHK needs', from + 0.4);
    // "start with a list" kicker card: grows with the ticked items
    const listA = U.prog(t, P.beds - 0.5, P.beds) * (1 - U.prog(t, P.who - 0.3, P.who + 0.2));
    if (listA > 0) {
      const n = ITEMS.filter(([, t0]) => t >= t0 - 0.1).length, h = 96 + n * 62;
      env.card(70, 300, 600, h, listA);
      O.text('START WITH A LIST', 110, 344, 24, '#FFB37E', 800, 'left', listA, 'Inter', 6);
      ITEMS.forEach(([s, t0], i) => { const a = U.prog(t, t0 - 0.1, t0 + 0.25) * listA; if (a <= 0) return; const y = 400 + i * 62, hot = U.bump(t, t0 + 0.2, 0.5) > 0.3;
        tick(128, y, a, hot); O.text(s, 160, y + 2, 40, hot ? '#FFD2B4' : INK, 700, 'left', a, 'Cormorant'); env.ring([128, y], t, t0, ORANGE, 6, 40); });
    }
    // family cards: slide in one by one, current one highlighted
    const famA = U.prog(t, P.who - 0.1, P.who + 0.4) * (1 - U.prog(t, P.write - 0.3, P.write + 0.2));
    if (famA > 0) {
      O.tag('WHO WILL LIVE THERE?', 230, 330, 22, '#FFD2B4', 'rgba(74,32,12,0.88)', famA);
      FAM.forEach(([title, sub, t0, k], i) => { const a = U.prog(t, t0 - 0.2, t0 + 0.3) * famA; if (a <= 0) return; const e = U.easeOut(U.prog(t, t0 - 0.2, t0 + 0.4)), y = 370 + i * 150;
        const cur = t >= t0 && (i === FAM.length - 1 ? t < P.write : t < FAM[i + 1][2]);
        ctx.save(); ctx.translate(-50 * (1 - e), 0); env.card(70, y, 640, 128, a * (cur ? 1 : 0.8));
        people(118, y + 72, k === 2 ? [1, 1] : k === 3 ? [1, 1, 0.65] : [1, 0.9], a);
        O.text(title, 210, y + 50, 36, cur ? '#FFD2B4' : INK, 700, 'left', a, 'Cormorant'); O.text(sub, 210, y + 92, 20, cur ? ORANGE : 'rgba(255,214,180,0.85)', 800, 'left', a, 'Inter', 3);
        if (cur) { ctx.fillStyle = ORANGE; ctx.globalAlpha *= a; ctx.fillRect(70, y + 18, 5, 92); } ctx.restore(); });
    }
    // closing card
    const wA = U.prog(t, P.write - 0.1, P.write + 0.4) * (1 - U.prog(t, to - 0.6, to - 0.1));
    if (wA > 0) { env.card(70, 300, 660, 170, wA); O.text('Write it down first', 110, 360, 54, INK, 700, 'left', wA, 'Cormorant');
      ctx.save(); ctx.globalAlpha *= wA; ctx.fillStyle = ORANGE; ctx.fillRect(110, 392, 140 * U.easeOut(U.prog(t, P.write, P.write + 0.6)), 4); ctx.restore();
      O.text('FIT HOW YOU LIVE · NOT HOW IT LOOKS', 110, 430, 22, '#FFB37E', 800, 'left', U.prog(t, P.best - 0.1, P.best + 0.4) * wA, 'Inter', 4); }
  }
  return { from, to, keys, update, draw, words: ['list', 'bedrooms', 'living', 'kitchen', 'toilet', 'storage', 'light', 'study', 'children', 'elders', 'toilet,', 'write'] };
}
