// Y01 "20x30 house plan — best layout ideas" · isometric 3D cut-away · draft build.
// Opening = approved sample A. Chapters 1–6 reuse one isometric house with per-chapter overlays and UI cards.
(function () {
  const C = { bg: '#F3EDE2', bg2: '#E6DCCB', ink: '#2B2A28', soft: '#7A7064', grass: '#AFC38F', soil: '#B9A184', soilSide: '#9E8668', kerb: '#E3DCCF',
    wall: '#FBF8F2', wallL: '#E4DED3', wallD: '#CFC7B9', top: '#4A4540', glass: 'rgba(120,180,225,0.85)', acc: B.orange, red: '#D93A2B', green: '#3E8E5A',
    pipe: '#3B7FC4', road: '#8D8A86' };
  const H = 5.2, TH = 0.55;
  let Ls, S, lsT, wt, X;
  const ease = L.easeInOut, pg = L.prog;
  let grain, snap, snapX, dof, dofX;
  function ensure() { if (grain) return;
    grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d'), id = g.createImageData(512, 512); let r = 11;
    for (let i = 0; i < id.data.length; i += 4) { r = (r * 16807) % 2147483647; const v = r % 256; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 22; } g.putImageData(id, 0, 0);
    snap = document.createElement('canvas'); snap.width = 960; snap.height = 540; snapX = snap.getContext('2d');
    dof = document.createElement('canvas'); dof.width = 960; dof.height = 540; dofX = dof.getContext('2d'); }
  const TINT = ['#D7B38B', '#CFCAC2', '#E8E3D9', '#D3E0E1', '#D9BF9A', '#D2B792'];
  const MAT = ['wood', 'stone', 'tile', 'tile', 'wood', 'wood'];
  // furniture boxes [room, x0, y0, x1, y1, h, colour]
  const FURN = [[0, 1.4, 7.6, 3.2, 12.2, 1.5, '#8A969A'], [0, 1.4, 7.6, 2.0, 12.2, 2.6, '#7C888C'], [0, 4.6, 8.8, 7.2, 11.0, 1.0, '#8B6A4E'], [0, 11.0, 8.2, 11.6, 11.8, 1.7, '#5E4E42'],
    [2, 1.3, 13.6, 3.3, 19.6, 2.8, '#F5F2EC'], [2, 5.8, 16.4, 9.2, 18.8, 2.4, '#9A7556'], [3, 17.2, 13.6, 18.6, 15.2, 2.4, '#F5F2EC'], [3, 17.6, 18.0, 18.6, 19.4, 1.3, '#FFFFFF'],
    [4, 3.8, 23.2, 9.0, 28.4, 1.5, '#F1ECE3'], [4, 3.8, 28.0, 9.0, 28.6, 3.0, '#8B6A4E'], [4, 1.3, 20.6, 2.9, 25.5, 4.6, '#BBA78F'], [5, 12.8, 23.5, 17.8, 28.4, 1.5, '#F1ECE3'], [5, 12.8, 28.0, 17.8, 28.6, 3.0, '#8B6A4E']];
  function mix(hex, k) { const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, f = (c) => Math.round(Math.max(0, Math.min(255, c * k))); return `rgb(${f(r)},${f(g)},${f(b)})`; }

  window.sceneSetup = function (T, K) {
    Ls = {}; T.lines.forEach((l) => (Ls[l.id] = l)); S = {}; for (const k in T.secs) S[k] = T.secs[k];
    lsT = (id) => Ls[id].start; window.leT = (id) => Ls[id].end;
    wt = (id, w) => { const x = Ls[id].words.find((x) => L.norm(x.w) === w); return x ? x.s : Ls[id].start; };
    X = { e1: S[1] - 0.2 };
  };

  // ---------- camera keyframes ----------
  const CAM0 = { wx: 10, wy: 15, s: 18.5, yaw: -0.97, pitch: 1.0, tx: 960, ty: 470 };
  function openingCam(t, K) {
    const intro = L.easeOut(pg(t, 0, 1.2)), orbit = ease(pg(t, K.L4 - 0.3, K.L5 + 0.4)), out = ease(pg(t, K.L5, K.L5 + 1.4));
    return { wx: 10, wy: 15, s: L.lerp(16, 21, intro) + 2 * ease(pg(t, K.L3, K.L4)) - 4.5 * out, yaw: -0.62 - 0.35 * orbit + 0.15 * (1 - intro),
      pitch: L.lerp(0.78, 0.9, intro) + 0.12 * out, tx: 960, ty: L.lerp(560, 470, out) };
  }
  function keys() {
    const k = (t, o) => ({ t, c: Object.assign({}, CAM0, o) });
    return [
      k(S[1] - 0.6, {}),
      k(S[1] + 1.2, { s: 19, yaw: -0.45, pitch: 0.62, wy: 13.5, tx: 1150, ty: 560 }),
      k(lsT('S1_8'), { s: 19, yaw: -0.45, pitch: 0.62, wy: 13.5, tx: 1150, ty: 560 }),
      k(lsT('S1_8') + 1.2, { s: 30, yaw: -0.55, pitch: 0.75, wy: 4, wx: 10, tx: 1150, ty: 620 }),
      k(S[2] - 0.3, { s: 30, yaw: -0.55, pitch: 0.75, wy: 4, wx: 10, tx: 1150, ty: 620 }),
      k(S[2] + 1.0, { s: 19, yaw: -0.97, pitch: 0.9, tx: 1150, ty: 540 }),
      k(lsT('S2_13'), { s: 19, yaw: -0.97, pitch: 0.9, tx: 1150, ty: 540 }),
      k(lsT('S2_13') + 1.2, { s: 13.5, yaw: -0.97, pitch: 1.0, tx: 1150, ty: 560 }),
      k(lsT('S2_17'), { s: 13.5, yaw: -0.97, pitch: 1.0, tx: 1150, ty: 560 }),
      k(S[3] - 0.2, { s: 19, yaw: -0.97, pitch: 0.9, tx: 1150, ty: 540 }),
      k(S[3] + 1.2, { s: 29, yaw: -0.62, pitch: 0.82, wx: 10, wy: 17, tx: 1150, ty: 560 }),
      k(S[4] - 0.3, { s: 29, yaw: -0.62, pitch: 0.82, wx: 10, wy: 17, tx: 1150, ty: 560 }),
      k(S[4] + 1.0, { s: 22, yaw: -1.15, pitch: 0.8, wx: 10, wy: 7, tx: 1150, ty: 580 }),
      k(lsT('S4_8'), { s: 22, yaw: -1.15, pitch: 0.8, wx: 10, wy: 7, tx: 1150, ty: 580 }),
      k(lsT('S4_8') + 1.0, { s: 26, yaw: -1.25, pitch: 0.85, wx: 15, wy: 9, tx: 1150, ty: 600 }),
      k(lsT('S4_9') + 0.4, { s: 15, yaw: -1.05, pitch: 0.95, wx: 10, wy: 15, tx: 1150, ty: 640 }),
      k(S[5] - 0.3, { s: 15, yaw: -1.05, pitch: 0.95, wx: 10, wy: 15, tx: 1150, ty: 640 }),
      k(S[5] + 1.0, { s: 18, yaw: -0.8, pitch: 0.95, tx: 1150, ty: 540 }),
      k(S[6] - 0.3, { s: 18, yaw: -0.8, pitch: 0.95, tx: 1150, ty: 540 }),
      k(S[6] + 1.5, { s: 16, yaw: -1.1, pitch: 0.95, tx: 960, ty: 420 }),
    ];
  }
  let KF;
  function camAt(t, K) {
    if (t < S[1] - 0.6) return openingCam(t, K);
    KF = KF || keys();
    let a = KF[0], b = KF[KF.length - 1];
    for (let i = 0; i < KF.length - 1; i++) if (t >= KF[i].t && t <= KF[i + 1].t) { a = KF[i]; b = KF[i + 1]; break; }
    if (t > b.t) a = b; const u = a === b ? 1 : ease(pg(t, a.t, b.t)); const c = {};
    for (const key in CAM0) c[key] = L.lerp(a.c[key], b.c[key], u);
    if (t > S[6]) c.yaw += -0.35 * pg(t, S[6] + 1.5, T.endcard);   // slow turn in the close
    // when transitioning from the opening, blend from the opening's last pose
    if (t < S[1] + 1.2) { const o = openingCam(S[1] - 0.6, K), v = ease(pg(t, S[1] - 0.6, S[1] + 1.2)); for (const key in CAM0) c[key] = L.lerp(o[key], c[key], v); }
    return c;
  }

  // ---------- house state ----------
  function state(t, K) {
    const st = { room: [0, 0, 0, 0, 0, 0], wallH: {}, door: 0, win: [1, 1, 1, 1, 1, 1], wallHi: 0, setback: 0, build: 0, rot: 0, road: 0, roadRot: 0,
      pipes: 0, air: 0, badDoor: 0, goodDoor: 1, scooter: 0, car: 0, stairHi: 0, ghost: 0, ghostRed: 0, cols: 0, corridor: 0, corridorX: 0, corridorShort: 0,
      midStair: 0, dims: 0, slab: 1, labels: 0, entry: 0, clash: 0 };
    const own = (o) => (st.wallH[o] === undefined ? 0 : st.wallH[o]);
    if (t < S[1]) {           // opening (sample A)
      st.slab = L.backOut(pg(t, 0.05, 0.75));
      PLAN.rooms.forEach((r, i) => (st.room[i] = pg(t, K.rooms[i] - 0.05, K.rooms[i] + 0.25)));
      st.wallH[-1] = L.easeOut(pg(t, K.L3 - 0.05, K.L3 + 0.7)); for (let i = 1; i < 6; i++) st.wallH[i] = L.easeOut(pg(t, K.rooms[i], K.rooms[i] + 0.55));
      st.door = pg(t, K.door - 0.05, K.door + 0.6); st.winP = pg(t, K.window - 0.05, K.window + 0.5); st.wallHi = L.bump(t, K.wall + 0.15, 0.35);
      st.glassHi = L.bump(t, K.window + 0.3, 0.4); st.labels = pg(t, K.rooms[0], K.rooms[0] + 0.3) * (1 - pg(t, K.L4 + 0.2, K.L4 + 0.6));
      return st;
    }
    st.winP = 1;
    // chapter 1: house folds away, setbacks appear, front strip
    const c1 = ease(pg(t, lsT('S1_1'), lsT('S1_1') + 1.2)), back = ease(pg(t, S[2], S[2] + 0.8));
    const rb = (id, d = 0) => ease(pg(t, lsT(id) + d, lsT(id) + d + 0.6));
    if (t < S[2]) { st.room = st.room.map(() => 1 - c1); [-1, 1, 2, 3, 4, 5].forEach((o) => (st.wallH[o] = 1 - c1)); st.door = 1 - c1; st.win = st.win.map(() => 1 - c1); }
    else {
      st.wallH[-1] = rb('S2_1'); st.room[0] = rb('S2_3'); st.room[2] = rb('S2_5'); st.wallH[2] = rb('S2_5'); st.room[4] = st.room[5] = rb('S2_8'); st.wallH[4] = st.wallH[5] = rb('S2_8');
      st.room[1] = st.room[3] = rb('S2_9', 0.8); st.wallH[1] = st.wallH[3] = rb('S2_9', 0.8); st.door = st.win = 0;
      const dw = rb('S2_12', 0.6); st.door = dw; st.win = [dw, dw, dw, dw, dw, dw];
      st.labels = pg(t, lsT('S2_3'), lsT('S2_3') + 0.3) * (1 - pg(t, lsT('S2_13'), lsT('S2_13') + 0.4));
    }
    st.setback = ease(pg(t, wt('S1_2', 'open') - 0.2, wt('S1_2', 'open') + 0.8)) * (1 - pg(t, S[2] - 0.5, S[2] + 0.3));
    st.build = ease(pg(t, lsT('S1_5'), lsT('S1_5') + 0.8)) * (1 - pg(t, S[2] - 0.5, S[2] + 0.3));
    st.scooter = ease(pg(t, wt('S1_9', 'bike'), wt('S1_9', 'bike') + 0.5)) * (1 - pg(t, S[2] - 0.5, S[2])) + ease(pg(t, lsT('S4_3'), lsT('S4_3') + 0.5)) * (1 - pg(t, S[5] - 0.6, S[5]));
    st.car = ease(pg(t, wt('S1_9', 'car'), wt('S1_9', 'car') + 0.6)) * (1 - pg(t, S[2] - 0.5, S[2])) + ease(pg(t, lsT('S4_4'), lsT('S4_4') + 0.8)) * (1 - pg(t, lsT('S4_8'), lsT('S4_8') + 0.4));
    // chapter 2: corridor, rotation
    st.corridor = pg(t, lsT('S2_10'), lsT('S2_10') + 0.5) * (1 - pg(t, lsT('S2_12') + 0.6, lsT('S2_12') + 1.4));
    st.corridorX = pg(t, lsT('S2_11'), lsT('S2_11') + 0.4); st.corridorShort = ease(pg(t, lsT('S2_12'), lsT('S2_12') + 1.0));
    st.road = pg(t, lsT('S2_13'), lsT('S2_13') + 0.5) * (1 - pg(t, S[3] - 0.6, S[3]));
    const r1 = ease(pg(t, wt('S2_14', 'east'), wt('S2_14', 'east') + 0.9)), r2 = ease(pg(t, wt('S2_14', 'entrance'), wt('S2_14', 'entrance') + 1.0)), r0 = ease(pg(t, lsT('S2_17'), lsT('S2_17') + 1.4));
    st.roadRot = -Math.PI / 2 * r1 * (1 - r0); st.rot = -Math.PI / 2 * r2 * (1 - r0);
    // chapter 3: pipes, air, toilet door
    st.pipes = ease(pg(t, lsT('S3_1') + 0.5, lsT('S3_1') + 1.5)) * (1 - pg(t, S[4] - 0.5, S[4]));
    st.pipeHi = L.bump(t, wt('S3_3', 'drain') + 0.3, 0.6);
    st.air = pg(t, lsT('S3_5'), lsT('S3_5') + 0.5) * (1 - pg(t, lsT('S3_8') - 0.3, lsT('S3_8')));
    st.badDoor = pg(t, wt('S3_8', 'toilet'), wt('S3_8', 'toilet') + 0.4) * (1 - pg(t, lsT('S3_9') + 0.2, lsT('S3_9') + 0.7));
    st.goodDoor = t > lsT('S3_8') - 0.2 && t < S[4] ? pg(t, lsT('S3_9') + 0.4, lsT('S3_9') + 0.9) : 1;
    st.goodFix = L.bump(t, lsT('S3_9') + 1.0, 0.5);
    // chapter 4: stairs, ghost floor, columns
    st.stairHi = pg(t, lsT('S4_8'), lsT('S4_8') + 0.4) * (1 - pg(t, lsT('S4_14'), lsT('S4_14') + 0.4));
    st.ghost = ease(pg(t, lsT('S4_10'), lsT('S4_10') + 1.0)) * (1 - pg(t, S[5] - 0.4, S[5]));
    st.ghostRed = L.bump(t, wt('S4_11', 'breaking') + 0.3, 0.5);
    st.entry = ease(pg(t, wt('S4_13', 'entry') - 0.4, wt('S4_13', 'entry') + 0.4)) * (1 - pg(t, lsT('S4_14'), lsT('S4_14') + 0.4));
    st.cols = pg(t, lsT('S4_14') + 0.3, lsT('S4_14') + 0.8) * (1 - pg(t, S[5] - 0.4, S[5]));
    // chapter 5: mistakes
    const m = (id, a = 0, b = 2.2) => pg(t, lsT(id) + a, lsT(id) + a + 0.4) * (1 - pg(t, lsT(id) + b, lsT(id) + b + 0.5));
    st.corridor = Math.max(st.corridor, m('S5_2', 0.3, 1.6)); if (t > S[5]) { st.corridorX = pg(t, lsT('S5_2') + 1.0, lsT('S5_2') + 1.3); st.corridorShort = 0; }
    st.midStair = m('S5_3', 0.4, Math.max(2.4, leT('S5_3') - lsT('S5_3')));
    if (t > lsT('S5_4') && t < lsT('S5_6')) { const off = 1 - pg(t, lsT('S5_4') + 0.1, lsT('S5_4') + 0.5), on = pg(t, lsT('S5_5') + 1.2, lsT('S5_5') + 1.8);
      st.win = st.win.map((v, i) => (i === 0 ? 1 : Math.max(off, on))); st.air = on; st.winRed = (1 - on) * (1 - off); }
    if (t > S[5]) { st.ghost = Math.max(st.ghost, m('S5_6', 0.2, leT('S5_7') - lsT('S5_6'))); st.ghostRed = Math.max(st.ghostRed, m('S5_6', 0.6, leT('S5_7') - lsT('S5_6') - 0.3)); }
    st.clash = m('S5_8', 0.3, leT('S5_9') - lsT('S5_8')); st.clashFix = pg(t, leT('S5_9'), leT('S5_9') + 0.6) * (1 - pg(t, S[6] - 0.4, S[6]));
    return st;
  }

  function shade(nx, ny) { const l = -0.55 * nx - 0.8 * ny; return l > 0.3 ? ['#EDE6DA', '#FFFDF8'] : l > -0.3 ? ['#D8D0C3', '#EFE9DF'] : ['#BFB6A7', '#D8D0C3']; }

  // ---------- house renderer ----------
  function drawHouse(ctx, cam, st, t, K) {
    const rot = (x, y, a) => { const c = Math.cos(a), s = Math.sin(a), X = x - 10, Y = y - 15; return [10 + X * c - Y * s, 15 + X * s + Y * c]; };
    const pr = (x, y, z) => { const [a, b] = rot(x, y, st.rot); return L.proj(cam, a, b, z || 0); };
    const prR = (x, y, z) => { const [a, b] = rot(x, y, st.roadRot); return L.proj(cam, a, b, z || 0); };
    const P2 = (p) => [p[0], p[1]];
    const quad = (f, pts, col) => { L.poly(ctx, pts.map((p) => P2(f(...p)))); ctx.fillStyle = col; ctx.fill(); };
    // road
    if (st.road > 0) { ctx.save(); ctx.globalAlpha = st.road; quad(prR, [[-14, -9, -1.3], [34, -9, -1.3], [34, -2, -1.3], [-14, -2, -1.3]], C.road);
      ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3; ctx.setLineDash([22, 18]); const a = prR(-14, -5.5, -1.29), b = prR(34, -5.5, -1.29); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.setLineDash([]);
      const lp = prR(10, -5.5, -1.2); L.tag(ctx, 'ROAD', lp[0], lp[1], 30, '#fff', C.ink, 1, 1); ctx.restore(); }
    // slab
    const depth = 1.2 * st.slab, cs = [[0, 0], [20, 0], [20, 30], [0, 30]];
    ctx.save(); ctx.globalAlpha = L.clamp(st.slab * 2);
    ctx.filter = 'blur(18px)'; L.poly(ctx, cs.map(([x, y]) => P2(pr(x + 1.5, y - 1.5, -depth - 0.2)))); ctx.fillStyle = 'rgba(80,60,30,0.18)'; ctx.fill(); ctx.filter = 'none';
    const side = (a, b, col) => { L.poly(ctx, [P2(pr(...a, 0)), P2(pr(...b, 0)), P2(pr(...b, -depth)), P2(pr(...a, -depth))]); ctx.fillStyle = col; ctx.fill(); };
    side([0, 0], [20, 0], C.soil); side([20, 0], [20, 30], C.soilSide); side([0, 0], [0, 30], C.soilSide); side([0, 30], [20, 30], C.soil);
    { const gp0 = pr(0, 0), gp1 = pr(20, 30), gg = ctx.createLinearGradient(gp0[0], gp0[1], gp1[0], gp1[1]); gg.addColorStop(0, '#B8CB98'); gg.addColorStop(1, '#9FB57F');
      L.poly(ctx, cs.map(([x, y]) => P2(pr(x, y)))); ctx.fillStyle = gg; ctx.fill();
      ctx.fillStyle = 'rgba(70,95,45,0.10)'; for (let i = 0; i < 420; i++) { const p = pr((i * 7.31) % 20, (i * 13.73) % 30); ctx.fillRect(p[0], p[1], 2.2, 1.6); }
      ctx.lineJoin = 'miter'; L.poly(ctx, cs.map(([x, y]) => P2(pr(x, y, 0.01)))); ctx.strokeStyle = C.kerb; ctx.lineWidth = Math.max(3, cam.s * 0.45); ctx.stroke(); }
    ctx.restore();
    // setbacks + buildable area
    if (st.setback > 0) { ctx.save(); ctx.globalAlpha = st.setback * 0.85; const F = PLAN.foot;
      [[0, 0, 20, F[1]], [0, F[1], F[0], F[3]], [F[2], F[1], 20, F[3]], [0, F[3], 20, 30]].forEach(([x0, y0, x1, y1]) => quad(pr, [[x0, y0, 0.03], [x1, y0, 0.03], [x1, y1, 0.03], [x0, y1, 0.03]], 'rgba(239,75,6,0.55)'));
      ctx.restore(); const lp = pr(10, 1.5, 0.1); L.tag(ctx, 'setback', lp[0], lp[1], 26, '#fff', C.acc, st.setback, 1); }
    if (st.build > 0) { const F = PLAN.foot; ctx.save(); const pts = [[F[0], F[1]], [F[2], F[1]], [F[2], F[3]], [F[0], F[3]], [F[0], F[1]]].map(([x, y]) => P2(pr(x, y, 0.05)));
      L.poly(ctx, pts.slice(0, 4)); ctx.fillStyle = `rgba(255,255,255,${0.35 * st.build})`; ctx.fill(); L.drawOn(ctx, pts, st.build, C.ink, 4, [14, 10]); ctx.restore();
      const lp = pr(10, 16, 0.2); L.tag(ctx, 'what you can build on', lp[0], lp[1], 30, '#fff', C.ink, st.build, L.backOut(st.build)); }
    // car outline (ground) and corridor
    if (st.car > 0) { ctx.save(); ctx.globalAlpha = st.car; const off = (1 - st.car) * -8, pts = [[2.5, -11 + off], [8.5, -11 + off], [8.5, 2.6 + off], [2.5, 2.6 + off], [2.5, -11 + off]].map(([x, y]) => P2(pr(x, y, 0.1)));
      L.poly(ctx, pts.slice(0, 4)); ctx.fillStyle = 'rgba(43,42,40,0.10)'; ctx.fill(); L.drawOn(ctx, pts, 1, C.ink, 3, [12, 9]); const c = pr(5.5, -4 + off, 1.5); L.text(ctx, '?', c[0], c[1], 90, C.acc, 900); ctx.restore(); }
    if (st.corridor > 0) { const y1 = L.lerp(29, 20, st.corridorShort), y0 = L.lerp(3, 13, st.corridorShort); ctx.save(); ctx.globalAlpha = st.corridor;
      quad(pr, [[10.2, y0, 0.08], [12.8, y0, 0.08], [12.8, y1, 0.08], [10.2, y1, 0.08]], st.corridorShort > 0.5 ? 'rgba(62,142,90,0.55)' : 'rgba(217,58,43,0.6)'); ctx.restore();
      const lp = pr(11.5, (y0 + y1) / 2, 0.5); L.tag(ctx, st.corridorShort > 0.5 ? 'short passage' : 'long corridor', lp[0], lp[1], 26, '#fff', st.corridorShort > 0.5 ? C.green : C.red, st.corridor, 1);
      if (st.corridorX > 0 && st.corridorShort < 0.5) { const c = pr(11.5, 16, 1); L.text(ctx, '✕', c[0], c[1] - 60, 120 * L.backOut(st.corridorX), C.red, 900, 'center', st.corridor); } }
    // floors
    PLAN.rooms.forEach((r, i) => { const a = st.room[i]; if (a <= 0) return; const [x0, y0, x1, y1] = r.r, lift = (1 - L.backOut(L.clamp(a))) * 3;
      ctx.save(); ctx.globalAlpha = L.clamp(a * 2); const z0 = 0.05 + lift; quad(pr, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], TINT[i]);
      ctx.save(); L.poly(ctx, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => P2(pr(x, y, z0)))); ctx.clip();
      if (MAT[i] === 'wood') { for (let y = y0, k = 0; y < y1; y += 0.75, k++) { if (k % 3 === 1) quad(pr, [[x0, y, z0], [x1, y, z0], [x1, y + 0.75, z0], [x0, y + 0.75, z0]], 'rgba(120,80,40,0.07)');
          const A = pr(x0, y, z0), Bq = pr(x1, y, z0); ctx.strokeStyle = 'rgba(95,62,32,0.16)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(Bq[0], Bq[1]); ctx.stroke();
          for (let x = x0 + ((k * 2.3) % 4); x < x1; x += 4) { const C1 = pr(x, y, z0), C2 = pr(x, y + 0.75, z0); ctx.beginPath(); ctx.moveTo(C1[0], C1[1]); ctx.lineTo(C2[0], C2[1]); ctx.stroke(); } } }
      else if (MAT[i] === 'tile') { ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.4; for (let x = x0; x <= x1; x += 1.5) { const A = pr(x, y0, z0), Bq = pr(x, y1, z0); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(Bq[0], Bq[1]); ctx.stroke(); }
          for (let y = y0; y <= y1; y += 1.5) { const A = pr(x0, y, z0), Bq = pr(x1, y, z0); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(Bq[0], Bq[1]); ctx.stroke(); } }
      ctx.restore();
      if (r.stairs) { for (let k = 0; k < 8; k++) { const z = 0.4 * (k + 1), yy = y0 + 1 + k; quad(pr, [[x0 + 0.8, yy, z], [x1 - 0.8, yy, z], [x1 - 0.8, yy + 1, z], [x0 + 0.8, yy + 1, z]], st.stairHi > 0.05 ? `rgba(239,75,6,${0.35 + 0.5 * st.stairHi})` : k % 2 ? '#C9CCD4' : '#B8BCC6'); } }
      ctx.restore(); });
    // pipes under the shared wall
    if (st.pipes > 0) { const p = st.pipes, w = 4 + 6 * (st.pipeHi || 0); L.drawOn(ctx, [[2, 19.6], [18, 19.6]].map(([x, y]) => P2(pr(x, y, 0.4))), p, C.pipe, w);
      [[3, 19.6], [8, 19.6], [15, 19.6], [17, 19.6]].forEach(([x, y]) => L.drawOn(ctx, [P2(pr(x, y, 0.4)), P2(pr(x, y, 3.2))], L.prog(p, 0.5, 1), C.pipe, w * 0.7));
    }
    // sun shadows: walls and furniture cast angled shadows (light from the front-left, shadows fall back-right)
    const SX = 0.62, SY = 0.42;
    { ctx.save(); ctx.filter = `blur(${Math.max(2, cam.s * 0.18)}px)`; ctx.beginPath(); let any = false;
      const sh = (x0, y0, x1, y1, h) => { const P = [[x0, y0], [x1, y1], [x1 + SX * h, y1 + SY * h], [x0 + SX * h, y0 + SY * h]].map(([x, y]) => P2(pr(x, y, 0.07))); ctx.moveTo(...P[0]); P.slice(1).forEach((p) => ctx.lineTo(...p)); ctx.closePath(); any = true; };
      PLAN.walls.forEach(([x0, y0, x1, y1, own]) => { const a = st.wallH[own] || 0; if (a > 0.02) sh(x0, y0, x1, y1, H * a); });
      FURN.forEach(([ri, x0, y0, x1, y1, h]) => { const a = st.room[ri] || 0; if (a > 0.05 && (st.wallH[-1] > 0.3 || t < S[1])) { const hh = h * L.clamp(a); sh(x0, y0, x1, y0, hh); sh(x1, y0, x1, y1, hh); sh(x1, y1, x0, y1, hh); sh(x0, y1, x0, y0, hh); } });
      if (any) { ctx.fillStyle = 'rgba(70,45,20,0.30)'; ctx.fill('nonzero'); } ctx.restore(); }
    // warm window light pools on the floor (front and west windows face the sun)
    { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.filter = `blur(${Math.max(3, cam.s * 0.3)}px)`;
      PLAN.windows.forEach(([x0, y0, x1, y1], i) => { const p = L.easeOut(L.prog(st.winP, i * 0.08, i * 0.08 + 0.5)) * (st.win[i] ?? 1) * (st.wallH[-1] || 0); if (p <= 0.02) return;
        const sunny = (y0 === y1 && y0 < 10) || (x0 === x1 && x0 < 10); if (!sunny) return; const k0 = 1.8, k1 = 4.4;
        const P = [[x0 + SX * k0, y0 + SY * k0], [x1 + SX * k0, y1 + SY * k0], [x1 + SX * k1, y1 + SY * k1], [x0 + SX * k1, y0 + SY * k1]].map(([x, y]) => P2(pr(x, y, 0.08)));
        L.poly(ctx, P); ctx.fillStyle = `rgba(255,205,140,${0.42 * p})`; ctx.fill(); });
      ctx.restore(); }
    // ambient occlusion: soft dark band where walls meet floors
    { ctx.save(); ctx.filter = `blur(${Math.max(4, cam.s * 0.35)}px)`; ctx.strokeStyle = 'rgba(70,45,20,0.30)'; ctx.lineWidth = Math.max(8, cam.s * 0.9); ctx.lineCap = 'round'; ctx.beginPath(); let any = false;
      PLAN.walls.forEach(([x0, y0, x1, y1, own]) => { const a = st.wallH[own] || 0; if (a <= 0.05) return; any = true; const A = pr(x0, y0, 0.06), Bq = pr(x1, y1, 0.06); ctx.moveTo(A[0], A[1]); ctx.lineTo(Bq[0], Bq[1]); });
      if (any) ctx.stroke(); ctx.restore(); }
    // faces
    const faces = [];
    const box = (x0, y0, x1, y1, h, col, a) => { if (a <= 0.02) return; const hh = h * L.backOut(L.clamp(a)), q = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
      for (let k = 0; k < 4; k++) { const A = q[k], Bq = q[(k + 1) % 4]; const [nx, ny] = [Bq[1] - A[1], -(Bq[0] - A[0])]; const [rnx, rny] = rot(nx + 10, ny + 15, st.rot).map((v, j) => v - [10, 15][j]); const l = -0.55 * rnx - 0.8 * rny;
        faces.push({ d: pr((A[0] + Bq[0]) / 2, (A[1] + Bq[1]) / 2, hh / 2)[2] - 0.15, pts: [pr(A[0], A[1]), pr(Bq[0], Bq[1]), pr(Bq[0], Bq[1], hh), pr(A[0], A[1], hh)], grad: [mix(col, l > 0.3 ? 0.9 : l > -0.3 ? 0.8 : 0.68), mix(col, l > 0.3 ? 1.02 : l > -0.3 ? 0.9 : 0.78)], soft: true }); }
      faces.push({ d: pr((x0 + x1) / 2, (y0 + y1) / 2, hh)[2] - 0.3, pts: q.map(([x, y]) => pr(x, y, hh)), col: mix(col, 1.06), top: true }); };
    const tree = (x, y, r, hTrunk, a, col = '#6E8F4E') => { if (a <= 0.02) return; const s = L.backOut(L.clamp(a));
      faces.push({ d: pr(x, y, hTrunk)[2] - 0.6, draw: () => { const b = pr(x, y, 0), tp = pr(x, y, hTrunk * s), c = pr(x, y, (hTrunk + r * 0.7) * s), R = r * cam.s * s;
        ctx.save(); ctx.filter = `blur(${Math.max(2, cam.s * 0.3)}px)`; ctx.fillStyle = 'rgba(70,45,20,0.22)'; const sp = pr(x + SX * hTrunk * 0.8, y + SY * hTrunk * 0.8, 0.05); ctx.beginPath(); ctx.ellipse(sp[0], sp[1], R * 1.1, R * 0.55, 0, 0, 7); ctx.fill(); ctx.restore();
        ctx.strokeStyle = '#6B5340'; ctx.lineWidth = Math.max(2, cam.s * 0.35); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(tp[0], tp[1]); ctx.stroke();
        [[0, 0, 1], [-0.45, 0.25, 0.7], [0.5, 0.2, 0.72], [0.05, -0.45, 0.68]].forEach(([dx, dy, k]) => { const cx = c[0] + dx * R, cy = c[1] + dy * R, rr = R * k;
          const g2 = ctx.createRadialGradient(cx - rr * 0.35, cy - rr * 0.4, rr * 0.1, cx, cy, rr); g2.addColorStop(0, mix(col, 1.35)); g2.addColorStop(0.6, col); g2.addColorStop(1, mix(col, 0.7)); ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.fill(); }); } }); };
    const slabA = L.clamp(st.slab * 2);
    tree(23.5, 11, 2.4, 4.2, slabA * pg(t, 0.4, 1.2), '#6F9150'); tree(6, 33.5, 2.2, 3.8, slabA * pg(t, 0.6, 1.4), '#7A9A57'); tree(24, 27, 2.8, 5, slabA * pg(t, 0.5, 1.3), '#68894A');
    for (let k = 0; k < 6; k++) tree(13.6 + k * 0.9, 0.45, 0.45, 0.3, slabA * pg(t, 0.9 + k * 0.05, 1.5), '#7D9C5A');
    tree(10.9, 4.2, 0.55, 0.9, (st.room[0] || 0) * (st.wallH[-1] > 0.3 || t < S[1] ? 1 : 0), '#6E8F4E'); tree(10.6, 28.0, 0.5, 0.8, (st.room[4] || 0) * (st.wallH[-1] > 0.3 || t < S[1] ? 1 : 0), '#6E8F4E');
    FURN.forEach(([ri, x0, y0, x1, y1, h, col]) => box(x0, y0, x1, y1, h, col, (st.room[ri] || 0) * (st.wallH[-1] > 0.3 || t < S[1] ? 1 : 0)));
    PLAN.walls.forEach(([x0, y0, x1, y1, own]) => {
      const a = st.wallH[own] || 0; if (a <= 0.01) return; const h = H * a;
      const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, nx = -uy * TH / 2, ny = ux * TH / 2;
      const q = [[x0 + nx - ux * TH / 2, y0 + ny - uy * TH / 2], [x1 + nx + ux * TH / 2, y1 + ny + uy * TH / 2], [x1 - nx + ux * TH / 2, y1 - ny + uy * TH / 2], [x0 - nx - ux * TH / 2, y0 - ny - uy * TH / 2]];
      for (let k = 0; k < 4; k++) { const A = q[k], Bq = q[(k + 1) % 4], mx = (A[0] + Bq[0]) / 2, my = (A[1] + Bq[1]) / 2; let [fnx, fny] = [Bq[1] - A[1], -(Bq[0] - A[0])];
        const [rnx, rny] = rot(fnx + 10, fny + 15, st.rot).map((v, j) => v - [10, 15][j]);
        faces.push({ d: pr(mx, my, h / 2)[2], pts: [pr(A[0], A[1]), pr(Bq[0], Bq[1]), pr(Bq[0], Bq[1], h), pr(A[0], A[1], h)], grad: shade(rnx, rny) }); }
      faces.push({ d: pr((x0 + x1) / 2, (y0 + y1) / 2, h)[2] - 0.5, pts: q.map(([x, y]) => pr(x, y, h)), col: st.wallHi > 0.03 ? `rgba(239,75,6,${0.35 + 0.65 * st.wallHi})` : C.top, top: true });
    });
    PLAN.windows.forEach(([x0, y0, x1, y1], i) => { const p = L.easeOut(L.prog(st.winP, i * 0.08, i * 0.08 + 0.5)) * (st.win[i] ?? 1) * (st.wallH[-1] || 0); if (p <= 0.01) return;
      const off = (x0 === x1 ? (x0 < 10 ? -1 : 1) : (y0 < 10 ? -1 : 1)) * (TH / 2 + 0.03), ox = x0 === x1 ? off : 0, oy = x0 === x1 ? 0 : off, z1 = L.lerp(1.8, 4.4, p);
      for (const sd of [1, -1]) faces.push({ d: pr((x0 + x1) / 2 + ox * sd, (y0 + y1) / 2 + oy * sd, 3)[2] - 0.05, pts: [pr(x0 + ox * sd, y0 + oy * sd, 1.8), pr(x1 + ox * sd, y1 + oy * sd, 1.8), pr(x1 + ox * sd, y1 + oy * sd, z1), pr(x0 + ox * sd, y0 + oy * sd, z1)], col: C.glass, glass: st.glassHi || 0 }); });
    if (st.door > 0) PLAN.doors.forEach(([hx, hy, len, a0, sw], i) => { if (i === 3 && st.goodDoor < 1) { if (st.goodDoor <= 0) return; }
      const p = L.easeOut(L.prog(st.door, i * 0.1, i * 0.1 + 0.5)) * (i === 3 ? st.goodDoor : 1); if (p <= 0) return; const an = a0 + sw * 0.75 * p, ex = hx + Math.cos(an) * len, ey = hy + Math.sin(an) * len;
      faces.push({ d: pr((hx + ex) / 2, (hy + ey) / 2, 2.2)[2], pts: [pr(hx, hy), pr(ex, ey), pr(ex, ey, 4.6), pr(hx, hy, 4.6)], col: i === 3 && st.goodFix > 0.1 ? C.green : C.acc }); });
    if (st.badDoor > 0) { const an = Math.PI * 0.75 * st.badDoor + Math.PI / 2, hx = 10, hy = 15.5, ex = hx - Math.sin(an - Math.PI / 2) * 2.5, ey = hy + Math.cos(an - Math.PI / 2) * 2.5;
      faces.push({ d: pr(9, 16, 2.2)[2], pts: [pr(hx, hy), pr(ex, ey), pr(ex, ey, 4.6), pr(hx, hy, 4.6)], col: C.red }); }
    if (st.midStair > 0) { const z = 3.5 * L.backOut(st.midStair), [x0, y0, x1, y1] = [6, 12, 11, 18];
      [[x0, y0, x1, y0], [x1, y0, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, y0]].forEach(([a, b, c2, d]) => faces.push({ d: pr((a + c2) / 2, (b + d) / 2, z / 2)[2], pts: [pr(a, b), pr(c2, d), pr(c2, d, z), pr(a, b, z)], col: 'rgba(217,58,43,0.85)' }));
      faces.push({ d: pr(8.5, 15, z)[2] - 0.5, pts: [pr(x0, y0, z), pr(x1, y0, z), pr(x1, y1, z), pr(x0, y1, z)], col: '#E8705F', top: true }); }
    if (st.cols > 0) [[1, 3], [12, 3], [19, 3], [1, 13], [12, 13], [19, 13], [1, 20], [10, 20], [19, 20], [1, 29], [11.5, 29], [19, 29]].forEach(([x, y]) => { const h = (H + 1) * L.backOut(st.cols), r = 0.45;
      [[x - r, y - r, x + r, y - r], [x + r, y - r, x + r, y + r], [x + r, y + r, x - r, y + r], [x - r, y + r, x - r, y - r]].forEach(([a, b, c2, d]) => faces.push({ d: pr((a + c2) / 2, (b + d) / 2, h / 2)[2] - 0.2, pts: [pr(a, b), pr(c2, d), pr(c2, d, h), pr(a, b, h)], col: C.acc })); });
    if (st.scooter > 0) { const z = 1.6 * L.backOut(st.scooter), [x0, y0, x1, y1] = [14.5, 0.6, 15.5, 2.6];
      [[x0, y0, x1, y0], [x1, y0, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, y0]].forEach(([a, b, c2, d], k) => faces.push({ d: pr((a + c2) / 2, (b + d) / 2, z / 2)[2], pts: [pr(a, b), pr(c2, d), pr(c2, d, z), pr(a, b, z)], col: k % 2 ? '#3D6FA8' : '#4F86C2' }));
      faces.push({ d: pr(15, 1.6, z)[2] - 0.3, pts: [pr(x0, y0, z), pr(x1, y0, z), pr(x1, y1, z), pr(x0, y1, z)], col: '#2C2C2C', top: true }); }
    faces.sort((a, b) => b.d - a.d);
    for (const f of faces) { if (f.draw) { f.draw(); continue; } L.poly(ctx, f.pts.map(P2));
      if (f.grad) { const b0 = [(f.pts[0][0] + f.pts[1][0]) / 2, (f.pts[0][1] + f.pts[1][1]) / 2], t0 = [(f.pts[2][0] + f.pts[3][0]) / 2, (f.pts[2][1] + f.pts[3][1]) / 2]; const gr = ctx.createLinearGradient(b0[0], b0[1], t0[0], t0[1]); gr.addColorStop(0, f.grad[0]); gr.addColorStop(1, f.grad[1]); ctx.fillStyle = gr; }
      else if (f.col === C.glass) { const gr = ctx.createLinearGradient(f.pts[0][0], f.pts[0][1], f.pts[2][0], f.pts[2][1]); gr.addColorStop(0, 'rgba(96,150,196,0.92)'); gr.addColorStop(1, 'rgba(170,210,236,0.92)'); ctx.fillStyle = gr; }
      else ctx.fillStyle = f.col;
      ctx.fill();
      if (f.col === C.glass) { const p = f.pts, A = [L.lerp(p[0][0], p[1][0], 0.25), L.lerp(p[0][1], p[1][1], 0.25)], Bq = [L.lerp(p[3][0], p[2][0], 0.45), L.lerp(p[3][1], p[2][1], 0.45)]; ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(Bq[0], Bq[1]); ctx.stroke(); ctx.restore(); }
      if (f.glass > 0.05) { ctx.strokeStyle = `rgba(239,75,6,${f.glass})`; ctx.lineWidth = 4; ctx.stroke(); }
      else if (f.top) { ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1; ctx.stroke(); }
      else { ctx.strokeStyle = f.soft ? 'rgba(43,42,40,0.10)' : 'rgba(43,42,40,0.14)'; ctx.lineWidth = 1; ctx.stroke(); } }
    if (st.pipes > 0) { const lp = pr(10, 19.6, 7.5); L.tag(ctx, 'one drain line', lp[0], lp[1], 28, '#fff', C.pipe, L.prog(st.pipes, 0.6, 1), 1); }
    if (st.winRed > 0.05) PLAN.windows.slice(1).forEach(([x0, y0, x1, y1]) => { const c = pr((x0 + x1) / 2, (y0 + y1) / 2, 3); L.text(ctx, '✕', c[0], c[1], 44, C.red, 900, 'center', st.winRed); });
    // ghost first floor
    if (st.ghost > 0) { const z = H + 4, F = PLAN.foot; ctx.save(); ctx.globalAlpha = st.ghost * 0.75;
      const pts = [[F[0], F[1]], [F[2], F[1]], [F[2], F[3]], [F[0], F[3]]].map(([x, y]) => P2(pr(x, y, z))); L.poly(ctx, pts); ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fill();
      L.drawOn(ctx, [...pts, pts[0]], 1, st.ghostRed > 0.1 ? C.red : C.ink, 3, [12, 9]);
      [[F[0], F[1]], [F[2], F[1]], [F[2], F[3]], [F[0], F[3]]].forEach(([x, y]) => L.drawOn(ctx, [P2(pr(x, y, H)), P2(pr(x, y, z))], 1, 'rgba(43,42,40,0.35)', 2, [6, 6])); ctx.restore();
      const lp = pr(10, 16, z + 1.5); L.tag(ctx, st.ghostRed > 0.3 ? 'no stair space = breaking walls later' : 'the floor you add later', lp[0], lp[1], 28, '#fff', st.ghostRed > 0.3 ? C.red : C.ink, st.ghost, 1); }
    if (st.entry > 0) { const a = pr(15.5, 4, H + 1), b = pr(15.5, -2.5, 1); L.drawOn(ctx, [P2(a), P2(b)], st.entry, C.acc, 6); const lp = pr(15.5, -3.5, 2); L.tag(ctx, 'own entry upstairs', lp[0], lp[1], 26, '#fff', C.acc, st.entry, 1); }
    // air arrows (cross ventilation): front-to-back flow plus out through side windows
    if (st.air > 0) { const ph = (t * 0.6) % 1; ctx.save(); ctx.globalAlpha = st.air;
      [[4, 6], [16, 6], [5.5, 24], [15, 24]].forEach(([x, y], i) => { for (let k = 0; k < 3; k++) { const u = (ph + k / 3) % 1, yy = -2 + u * 34, a = pr(x, yy, 3), b = pr(x, yy + 2.2, 3);
        ctx.globalAlpha = st.air * Math.sin(u * Math.PI); L.drawOn(ctx, [P2(a), P2(b)], 1, '#4FA3D9', 5); } });
      [[1, 16.5, -1], [19, 16.5, 1]].forEach(([x, y, s]) => { for (let k = 0; k < 3; k++) { const u = (ph + k / 3) % 1, xx = x + s * u * 5, a = pr(xx, y, 3), b = pr(xx + s * 1.6, y, 3); ctx.globalAlpha = st.air * Math.sin(u * Math.PI); L.drawOn(ctx, [P2(a), P2(b)], 1, '#9AB7CF', 5); } });
      ctx.restore(); }
    // door clash (mistake 5): two red swing arcs overlapping in the living room, then fixed
    if (st.clash > 0) { const arcs = [[7, 3, 3, 0.0, Math.PI / 2], [9.6, 6.5, 2.8, Math.PI, Math.PI / 2]]; ctx.save(); ctx.globalAlpha = st.clash;
      arcs.forEach(([hx, hy, len, a0, sw], i) => { const pts = []; const s2 = i === 1 && st.clashFix > 0 ? -1 : 1; for (let k = 0; k <= 16; k++) { const an = a0 + s2 * sw * k / 16; pts.push(P2(pr(hx + Math.cos(an) * len, hy + Math.sin(an) * len, 0.1))); }
        L.drawOn(ctx, [P2(pr(hx, hy, 0.1)), pts[16]], 1, st.clashFix > 0.5 ? C.green : C.red, 5); L.drawOn(ctx, pts, 1, st.clashFix > 0.5 ? C.green : C.red, 4, [8, 7]); });
      ctx.restore(); }
    // labels
    if (st.labels > 0) PLAN.rooms.forEach((r, i) => { if (st.room[i] <= 0.3) return; const [x0, y0, x1, y1] = r.r, b = pr((x0 + x1) / 2, (y0 + y1) / 2, 0.3), p = pr((x0 + x1) / 2, (y0 + y1) / 2, H + 3.2), a = st.labels * L.clamp(st.room[i]);
      ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(43,42,40,0.55)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(p[0], p[1] + 14); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(b[0], b[1], 3.5, 0, 7); ctx.fill();
      ctx.shadowColor = 'rgba(255,250,240,0.95)'; ctx.shadowBlur = 12; const nm = r.n.charAt(0) + r.n.slice(1).toLowerCase(); L.text(ctx, nm, p[0], p[1], 34, C.ink, 700, 'center', 1, 'Cormorant'); ctx.restore(); });
    return pr;
  }

  // ---------- UI ----------
  function card(ctx, x, y, title, sub, a, col = C.acc, w = 560) {
    if (a <= 0) return; const e = L.easeOut(L.clamp(a)); ctx.save(); ctx.globalAlpha = L.clamp(a * 1.5); ctx.translate(x - (1 - e) * 40, y);
    const h = sub ? 128 : 88; ctx.shadowColor = 'rgba(60,40,20,0.14)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16; ctx.fillStyle = 'rgba(255,255,255,0.01)'; ctx.beginPath(); ctx.roundRect(0, 0, w, h, 22); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.save(); ctx.clip(); ctx.translate(-(x - (1 - e) * 40), -y); ctx.drawImage(snap, 0, 0, 1920, 1080); ctx.restore();
    ctx.fillStyle = 'rgba(255,252,246,0.62)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(28, sub ? 30 : 28, 4, sub ? 68 : 32, 2); ctx.fill(); ctx.restore();
    ctx.save(); ctx.globalAlpha = L.clamp(a * 1.5); ctx.translate(x - (1 - e) * 40, y);
    L.text(ctx, title, 50, sub ? 50 : 44, 42, C.ink, 700, 'left', 1, 'Cormorant'); if (sub) L.text(ctx, sub.toUpperCase(), 52, 94, 19, C.soft, 600, 'left', 1, 'Inter', 2.5); ctx.restore();
  }
  const win = (t, a, b, f = 0.3) => pg(t, a, a + f) * (1 - pg(t, b - f, b));
  function chapterTitle(ctx, t, n, title) { const s0 = S[n]; const a = win(t, s0 - 0.9, s0 + 1.5, 0.45); if (a <= 0) return; const e = L.easeOut(a);
    ctx.save(); ctx.globalAlpha = a; ctx.drawImage(snap, 0, 0, 1920, 1080); ctx.fillStyle = 'rgba(243,237,226,0.78)'; ctx.fillRect(0, 0, 1920, 1080); ctx.restore();
    L.text(ctx, String(n).padStart(2, '0'), 960, 430 - (1 - e) * 20, 150, C.acc, 700, 'center', a, 'Cormorant');
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.ink; ctx.fillRect(960 - 60 * e, 525, 120 * e, 2); ctx.restore();
    L.text(ctx, title, 960, 610 + (1 - e) * 20, 96, C.ink, 700, 'center', a, 'Cormorant');
    L.text(ctx, '20×30 HOUSE PLAN', 960, 700, 20, C.soft, 600, 'center', a, 'Inter', 6); }
  function uiLayer(ctx, t, K) {
    const L1 = 330, gap = 160;
    // chapter titles
    [[1, 'Plot and setbacks'], [2, 'Ground-floor layout'], [3, 'Kitchen and bathrooms'], [4, 'Parking and stairs'], [5, 'Mistakes to avoid']].forEach(([n, s]) => chapterTitle(ctx, t, n, s));
    // ch1
    card(ctx, 120, L1, 'Setbacks', 'open space you must leave', win(t, wt('S1_3', 'setbacks'), lsT('S1_5')));
    card(ctx, 120, L1 + gap, 'Light and air in', 'house kept off road and neighbour', win(t, lsT('S1_4') + 0.3, lsT('S1_5')), C.ink);
    card(ctx, 120, L1, 'Size set by your local rules', 'and the road in front', win(t, lsT('S1_6'), lsT('S1_8')), C.ink);
    card(ctx, 120, L1 + gap, 'Engineer marks it first', 'before anyone talks bedrooms', win(t, lsT('S1_7'), lsT('S1_8')));
    card(ctx, 120, L1, 'Front setback = gate + parking', null, win(t, lsT('S1_9'), S[2] - 0.2));
    // ch2
    const pb = win(t, lsT('S2_2'), lsT('S2_10'));
    if (pb > 0) { card(ctx, 120, L1, 'Public in front', 'living faces the road', pb, C.acc); card(ctx, 120, L1 + gap, 'Private at the back', 'bedrooms stay quiet', win(t, wt('S2_2', 'private'), lsT('S2_10')), C.ink); }
    card(ctx, 120, L1 + gap * 2, 'Kitchen + dining together', null, win(t, lsT('S2_6'), lsT('S2_10')), C.ink);
    card(ctx, 120, L1, 'No long corridors', 'space you pay for and never use', win(t, lsT('S2_10'), lsT('S2_13')), C.red);
    card(ctx, 120, L1, 'Living faces the road', 'bedrooms away from it', win(t, lsT('S2_14'), lsT('S2_16')));
    card(ctx, 120, L1, 'Following Vaastu?', 'plan it now · see our Vaastu video', win(t, lsT('S2_16'), S[3] - 0.2), C.ink);
    // ch3
    card(ctx, 120, L1, 'Pipes close together', 'kitchen + bathrooms side by side', win(t, lsT('S3_2'), lsT('S3_5')), C.pipe);
    card(ctx, 120, L1 + gap, 'Less pipework', 'less to go wrong later', win(t, lsT('S3_4'), lsT('S3_5')), C.ink);
    card(ctx, 120, L1, 'Window or vent to outside', 'smoke, steam and smells leave', win(t, lsT('S3_5'), lsT('S3_8')), C.pipe);
    card(ctx, 120, L1 + gap, 'Side setback or open shaft', null, win(t, lsT('S3_7'), lsT('S3_8')), C.ink);
    card(ctx, 120, L1, 'Toilet door ≠ into kitchen', 'turn it, or add a passage', win(t, lsT('S3_8') + 0.5, S[4] - 0.2), C.red);
    // ch4
    card(ctx, 120, L1, 'Bike: fits the front setback', null, win(t, lsT('S4_3'), lsT('S4_8')), C.green);
    card(ctx, 120, L1 + gap, 'Car: measure it', 'setback · gate · car size', win(t, lsT('S4_5'), lsT('S4_8')), C.acc);
    card(ctx, 120, L1, 'Plan the stairs now', 'even for a ground floor only', win(t, lsT('S4_9'), lsT('S4_12')), C.acc);
    card(ctx, 120, L1, 'Stairs along a side wall', 'light stays · own entry later', win(t, lsT('S4_12'), lsT('S4_14')), C.ink);
    card(ctx, 120, L1, 'Tell your engineer', 'design foundation + columns for it', win(t, lsT('S4_14'), S[5] - 0.2), C.acc);
    // ch5 counter
    const items = [['S5_2', 'Long corridors'], ['S5_3', 'Stairs in the middle'], ['S5_4', 'Windows on one side'], ['S5_6', 'No plan for next floor'], ['S5_8', 'Doors that clash']];
    const c5 = win(t, S[5] + 0.3, S[6] - 0.2);
    items.forEach(([id, s], i) => { const a = pg(t, lsT(id), lsT(id) + 0.3) * c5; if (a <= 0) return; const nxt = i < 4 ? lsT(items[i + 1][0]) : S[6]; const active = t < nxt;
      const y = 300 + i * 96; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = active ? C.red : 'rgba(43,42,40,0.18)'; ctx.beginPath(); ctx.arc(150, y, 30, 0, 7); ctx.fill(); ctx.restore();
      L.text(ctx, String(i + 1), 150, y + 1, 34, '#fff', 800, 'center', a); L.text(ctx, s, 200, y, 42, active ? C.ink : C.soft, 800, 'left', a); });
    // ch6 checklist
    const c6 = pg(t, S[6] + 1.0, S[6] + 1.6);
    if (c6 > 0) { L.text(ctx, '20×30 HOUSE PLAN', 960, 770, 84, C.ink, 800, 'center', c6, 'Inter', 1); ctx.save(); ctx.globalAlpha = c6; ctx.fillStyle = C.acc; ctx.fillRect(960 - 240, 820, 480, 6); ctx.restore();
      const ck = [['Setbacks first', wt('S6_3', 'mark')], ['Public front, private back', wt('S6_3', 'mark') + 0.4], ['Pipes together', wt('S6_3', 'mark') + 0.8], ['Stairs planned', wt('S6_3', 'plan')], ['Design for the next floor', wt('S6_3', 'floor')]];
      ck.forEach(([s, tt], i) => { const a = pg(t, tt, tt + 0.3); const x = [380, 760, 1130, 1450, 960][i], y = i < 4 ? 880 : 932; L.tag(ctx, '✓ ' + s, x, y, 28, '#fff', i === 4 ? C.acc : C.ink, a, L.backOut(a)); }); }
    const nt = pg(t, lsT('S6_4'), lsT('S6_4') + 0.3); if (nt > 0) L.text(ctx, 'Every plot and local rule is different · get the final plan checked', 960, 120, 32, C.soft, 700, 'center', nt * (1 - pg(t, T.endcard - 0.3, T.endcard)));
  }

  // opening overlays (from sample A)
  function openingUI(ctx, t, K, pr) {
    if (t > S[1]) return;
    const fd = 1 - pg(t, K.L3, K.L3 + 0.4), d1 = pg(t, K.d20, K.d20 + 0.25) * fd, d2 = pg(t, K.d30, K.d30 + 0.25) * fd, e1 = pr(10, -2.6), e2 = pr(22.8, 15);
    L.tag(ctx, '20 ft', e1[0], e1[1], 38, '#fff', C.ink, d1, L.backOut(d1)); L.tag(ctx, '30 ft', e2[0], e2[1], 38, '#fff', C.ink, d2, L.backOut(d2));
    const pulse = L.bump(t, K.hundred + 0.08, 0.25), cs = [[0, 0], [20, 0], [20, 30], [0, 30]];
    L.drawOn(ctx, [...cs, cs[0]].map(([x, y]) => { const p = pr(x, y, 0.02); return [p[0], p[1]]; }), ease(pg(t, 0.5, 1.4)) * (1 - pg(t, S[1] - 1, S[1])), `rgba(239,75,6,${0.55 + 0.45 * pulse})`, 4 + 6 * pulse, [16, 10]);
    const ci = pg(t, K.six - 0.05, K.six + 0.2), cf = 1 - pg(t, K.L3 - 0.1, K.L3 + 0.3);
    if (ci > 0 && cf > 0) { const v = Math.round(600 * L.easeOut(pg(t, K.six, K.hundred))), land = L.bump(t, K.hundred, 0.12), p = pr(10, 15, 6 + Math.sin(t * 2) * 0.3);
      ctx.save(); ctx.globalAlpha = ci * cf; ctx.translate(p[0], p[1] - 40); ctx.scale(1 + land * 0.1, 1 + land * 0.1); ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(60,40,20,0.25)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12; ctx.beginPath(); ctx.roundRect(-170, -95, 340, 190, 28); ctx.fill(); ctx.restore();
      ctx.save(); ctx.globalAlpha = ci * cf; ctx.translate(p[0], p[1] - 40); ctx.scale(1 + land * 0.1, 1 + land * 0.1); L.text(ctx, String(v), 0, -14, 128, C.acc, 700, 'center', 1, 'Cormorant'); L.text(ctx, 'SQ FT', 0, 58, 22, C.soft, 600, 'center', pg(t, K.sq - 0.05, K.sq + 0.2), 'Inter', 6); ctx.restore(); }
    const qi = pg(t, K.think - 0.05, K.think + 0.3), qo = 1 - pg(t, K.L3 - 0.1, K.L3 + 0.2);
    if (qi > 0 && qo > 0) { const tg = pg(t, K.too - 0.08, K.too + 0.25); L.tag(ctx, 'too small?', 450, 430, 60, '#fff', C.acc, tg * qo, L.backOut(tg)); }
    const items = [['Walls', K.wall], ['Doors', K.door], ['Windows', K.window]], lo = 1 - pg(t, K.L5 - 0.3, K.L5);
    const ta = pg(t, K.trick - 0.05, K.trick + 0.3) * lo;
    if (ta > 0) { L.text(ctx, 'The trick:', 230, 330, 46, C.soft, 700, 'left', ta); L.text(ctx, 'placement.', 228, 396, 86, C.ink, 700, 'left', pg(t, K.space, K.space + 0.3) * lo, 'Cormorant'); }
    items.forEach(([s, tt], i) => { const a = pg(t, tt - 0.05, tt + 0.2) * lo; if (a <= 0) return; const y = 500 + i * 80, hot = L.bump(t, tt + 0.2, 0.4);
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = hot > 0.2 ? C.acc : C.ink; ctx.beginPath(); ctx.arc(250, y, 12, 0, 7); ctx.fill(); ctx.restore(); L.text(ctx, s, 280, y, 48, C.ink, 800, 'left', a); });
    const ti = pg(t, K.L5 + 0.5, K.L5 + 0.9) * (1 - pg(t, S[1] - 0.6, S[1]));
    if (ti > 0) { const e = L.easeOut(ti); L.text(ctx, '20×30 House Plan', 960, 780 + (1 - e) * 30, 112, C.ink, 700, 'center', e, 'Cormorant');
      ctx.save(); ctx.globalAlpha = e; ctx.fillStyle = C.acc; ctx.fillRect(960 - 260 * e, 846, 520 * e, 6); ctx.restore();
      const c1 = pg(t, K.work - 0.1, K.work + 0.2), c2 = pg(t, K.mistakes - 0.1, K.mistakes + 0.2);
      L.tag(ctx, '✓ layout ideas that work', 700, 902, 34, '#fff', C.ink, c1 * ti, L.backOut(c1)); L.tag(ctx, '✗ mistakes that waste space', 1230, 902, 34, '#fff', C.acc, c2 * ti, L.backOut(c2)); }
  }

  // chunked captions (long sentences split into ≤ 7-word groups)
  const KEY = new Set(['600', 'hundred', 'small', 'fits', 'trick', 'wall', 'door', 'window', 'ideas', 'mistakes', 'setbacks', 'engineer', 'public', 'private', 'corridors', 'corridor', 'pipes', 'vent', 'window', 'measure', 'stairs', 'staircase', 'foundation', 'columns', 'one:', 'two:', 'three:', 'four:', 'five:', 'checked', 'vaastu', 'drain']);
  function caps(ctx, t, T) {
    const l = T.lines.find((l) => t >= l.start - 0.15 && t <= l.end + 0.25); if (!l) return;
    const ch = []; let cur = []; l.words.forEach((w, i) => { cur.push(w); const n = l.words.length - i - 1; if ((cur.length >= 7 && n > 2) || (/[,:;]$/.test(w.w) && cur.length >= 4 && n > 2)) { ch.push(cur); cur = []; } }); if (cur.length) ch.push(cur);
    let k = ch.findIndex((c) => t < c[c.length - 1].e + 0.05); if (k < 0) k = ch.length - 1; const words = ch[k];
    const a = pg(t, l.start - 0.15, l.start + 0.05) * (1 - pg(t, l.end + 0.1, l.end + 0.25)); const size = 38, y = 1008;
    ctx.save(); ctx.font = `700 ${size}px "Inter"`; const sp = size * 0.28, ws = words.map((w) => ctx.measureText(w.w).width), tot = ws.reduce((s, x) => s + x, 0) + sp * (ws.length - 1);
    ctx.globalAlpha = a; ctx.fillStyle = 'rgba(32,30,27,0.62)'; ctx.beginPath(); ctx.roundRect(960 - tot / 2 - 30, y - size * 0.85, tot + 60, size * 1.7, 999); ctx.fill();
    let x = 960 - tot / 2; ctx.textBaseline = 'middle';
    words.forEach((w, i) => { const on = t >= w.s - 0.04, key = KEY.has(w.w.toLowerCase().replace(/[^a-z0-9:]/g, '')) || KEY.has(L.norm(w.w)); const pop = L.bump(t, w.s + 0.05, 0.09);
      ctx.fillStyle = on ? (key ? C.acc : '#fff') : 'rgba(255,255,255,0.55)'; ctx.save(); ctx.translate(x + ws[i] / 2, y - pop * 6); ctx.scale(1 + pop * 0.06, 1 + pop * 0.06); ctx.fillText(w.w, -ws[i] / 2, 0); ctx.restore(); x += ws[i] + sp; });
    ctx.restore();
  }

  window.drawScene = function (ctx, t, T, K) {
    const cam = camAt(t, K), st = state(t, K);
    ensure();
    const g = ctx.createRadialGradient(1050, 470, 120, 960, 540, 1250); g.addColorStop(0, '#FBF3E4'); g.addColorStop(0.6, '#F0E1C9'); g.addColorStop(1, '#DCC3A0'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
    const pr = drawHouse(ctx, cam, st, t, K);
    // depth of field: blurred copy blended in at the top and bottom of frame
    dofX.clearRect(0, 0, 960, 540); dofX.filter = 'blur(3.5px)'; dofX.drawImage(ctx.canvas, 0, 0, 960, 540); dofX.filter = 'none';
    dofX.globalCompositeOperation = 'destination-in'; const m = dofX.createLinearGradient(0, 0, 0, 540); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(0.22, 'rgba(0,0,0,0)'); m.addColorStop(0.72, 'rgba(0,0,0,0)'); m.addColorStop(1, 'rgba(0,0,0,0.9)'); dofX.fillStyle = m; dofX.fillRect(0, 0, 960, 540); dofX.globalCompositeOperation = 'source-over';
    ctx.drawImage(dof, 0, 0, 1920, 1080);
    const vg = ctx.createRadialGradient(960, 520, 520, 960, 540, 1180); vg.addColorStop(0, 'rgba(60,40,15,0)'); vg.addColorStop(1, 'rgba(60,40,15,0.20)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, 1920, 1080);
    ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const wg = ctx.createLinearGradient(0, 0, 1920, 1080); wg.addColorStop(0, 'rgba(255,190,110,0.35)'); wg.addColorStop(1, 'rgba(120,80,40,0.25)'); ctx.fillStyle = wg; ctx.fillRect(0, 0, 1920, 1080); ctx.restore();
    snapX.filter = 'blur(10px)'; snapX.drawImage(ctx.canvas, 0, 0, 960, 540); snapX.filter = 'none';
    openingUI(ctx, t, K, pr); uiLayer(ctx, t, K);
    const na = pg(t, K.rooms[0], K.rooms[0] + 0.4) * (1 - pg(t, T.endcard - 0.3, T.endcard));
    if (na > 0) L.text(ctx, 'Example layout · check setbacks with your local authority', 60, 74, 24, C.soft, 600, 'left', na);
    caps(ctx, t, T);
    bnbMark(ctx, t, K, IMG.markO, 1);
    endCard(ctx, t, K, IMG.logoO, '#F3EDE2', C.soft);
    const f = Math.floor(t * 30); ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.5; ctx.translate(-((f * 137) % 512), -((f * 241) % 512)); ctx.fillStyle = ctx.createPattern(grain, 'repeat'); ctx.fillRect(0, 0, 1920 + 512, 1080 + 512); ctx.restore();
  };
})();
