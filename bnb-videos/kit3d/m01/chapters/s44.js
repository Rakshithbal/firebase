// S44 · Moving in and the first monsoon — lead verb PRINT (Swiss data: the first year printed flat on the table as a timeline of phases,
// no months or dates, checks printed along it as they are named; the camera tilts down to read), support TURN (water flow lines: the
// cleared downpipe, sunshade + ground slopes, the path where water gets in).
// Script: scripts/M01/part_9.md § S44. Station 44 sits at env.X; all coordinates are station-local on `root`.
// Beats (on the narrator's word via env.tl):
//   S44_1      the finished house; the orange key lands at the door ("moving in")
//   S44_2–3    the first-year timeline prints in front of the track (MOVE IN → END OF FIRST YEAR, phases only); a water-blue band
//              marks the first monsoon (orange label on "monsoon")
//   S44_4–7    BEFORE THE RAINS: terrace close-up — leaves / cement bits / plastic at the outlet, a red pond rises on "pond", then the
//              outlet clears (teal) and water runs down the rainwater pipe (TURN); slab–parapet joint lights orange, the pipe through
//              the slab gets a ring. Checklist rows print + tick in the BEFORE THE RAINS column
//   S44_8–11   outside walls: crack filled + painted (teal tick), sunshade slope arrow, ground slope arrows away from the plinth (TURN)
//   S44_12–13  sump + tank: teal "clean before use" · "how often? ask your plumber"
//   S44_14–18  FIRST HEAVY RAIN: rain on the house; the camera tilts down to a printed sample plan — ceilings, wall corners, window
//              edges, walls behind bathrooms light up on their words; a damp patch appears; photo card 1 (date line left blank),
//              THE DAY AFTER: photo card 2
//   S44_19–21  the damp patch on the model + an orange path from the terrace joint (where water gets in) · red "just paint over it",
//              teal "fix the source first" (engineer / waterproofing contractor)
//   S44_22–24  the marked crack (pencil marks) · "settles and dries" · it grows past the mark → teal "your engineer"
//   S44_25–26  doors may stick · AFTER THE SEASON: "ease them" ticks teal
//   S44_27–29  snag-file bracket over the whole year (orange) · wide hold · drift on toward the ten rules
// After `to` the station keeps the house and the printed, ticked timeline (calm); rain, pond, orange and callouts are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis, FONT } = env;
  const { span, block, storey, printPlane, printText, printLine, flowLine, snap, ease, easeOut, lerp, rng } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to, N = env.n;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const timberMat = std(PP.timber, 0.8), pvcMat = std('#B9BFC5', 0.5), darkMat = std('#2E3238', 0.7), tankMat = std('#3F5D78', 0.6), lidMat = std('#7D7A74', 0.85);
  const leafMat = std('#6E7A3A', 0.9), bitMat = std('#9C978E', 0.95), plasticMat = std('#D9DEE3', 0.6);
  const waterMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.15, transparent: true, opacity: 0.0 });
  const rainMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0.0 });
  const ink = (a) => `rgba(21,21,21,${a})`;
  const pop = (o, t, t0, dur = 0.45, drop = 0.7) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, Math.min(1, u)), { drop, settle: 0.02 }); };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = a; } }); };
  const grp = (parent = root) => { const g = new THREE.Group(); parent.add(g); return g; };
  const ptxt = (s, size, color, x, z, { align = 'left', spacing = 0.04, weight = 600, font = FONT.mono, maxW = 0, y = 0.006, parent = root } = {}) => {
    const p = printText(s, { size, weight, align, spacing, color, font }); const k = maxW && p.userData.w > maxW ? maxW / p.userData.w : 1; p.scale.setScalar(k);
    const w = p.userData.w * k; p.position.set(align === 'left' ? x + w / 2 : align === 'right' ? x - w / 2 : x, y, z); p.renderOrder = 3; parent.add(p); return p; };
  const pline = (x0, z0, x1, z1, w, color, parent = root, y = 0.005) => { const l = printLine(x0, z0, x1, z1, w, color, 0.999, y); parent.add(l); return l; };
  // a vertical decal (wall face): printPlane stood up, facing +z ('z') or −x ('-x')
  const decal = (w, h, draw, face, px = 200) => { const p = printPlane(w, h, draw, { px }); p.rotation.set(0, face === '-x' ? -Math.PI / 2 : 0, 0); p.renderOrder = 2; return p; };

  // ---------- times ----------
  const tL = (i) => at('S44_' + i), tE = (i) => tl.end('S44_' + i);
  const tKey = at('S44_1', 'moving'), tYear = at('S44_2', 'first'), tMon = at('S44_3', 'monsoon');
  const tBefore = at('S44_4', 'before'), tTerr = at('S44_4', 'terrace'), tOutl = at('S44_5', 'outlets'), tRwp = at('S44_5', 'pipes'), tDebris = at('S44_5', 'leaves');
  const tBlock = at('S44_6', 'blocked'), tPond = at('S44_6', 'pond'), tClear = tL(7) + 0.3;
  const tJoint = at('S44_7', 'joints'), tParapet = at('S44_7', 'parapet'), tPass = at('S44_7', 'pipes');
  const tWalls = at('S44_8', 'outside'), tCracks = at('S44_9', 'cracks'), tPainted = at('S44_9', 'painted'), tSun = at('S44_10', 'sunshades'), tGround = at('S44_11', 'ground'), tPlinth = at('S44_11', 'plinth');
  const tSump = at('S44_12', 'sump'), tTank = at('S44_12', 'tank'), tPlumber = at('S44_13', 'plumber');
  const tRain = at('S44_14', 'rain'), tWalk = at('S44_14', 'walk'), tSpots = [at('S44_15', 'ceilings'), at('S44_15', 'corners'), at('S44_15', 'window'), at('S44_15', 'bathrooms')];
  const tDamp = at('S44_16', 'damp'), tMsg = at('S44_16', 'message'), tPhoto = at('S44_17', 'photo'), tDate = at('S44_17', 'date'), tAfter = at('S44_18', 'after'), tAgain = at('S44_18', 'again');
  const tGoes = at('S44_19', 'goes'), tGets = at('S44_19', 'gets'), tPaint = at('S44_20', 'paint'), tShow = at('S44_21', 'show'), tSource = at('S44_21', 'source');
  const tMarked = at('S44_22', 'marked'), tSettle = at('S44_23', 'settles'), tGrows = at('S44_24', 'grows'), tNew = at('S44_24', 'new'), tEng = at('S44_24', 'engineer');
  const tDoors = at('S44_25', 'doors'), tStick = at('S44_25', 'stick'), tNote = at('S44_26', 'note'), tEase = at('S44_26', 'ease'), tAfterS = at('S44_26', 'after'), tDuring = at('S44_26', 'during');
  const tSnag = at('S44_27', 'snag'), tWhole = at('S44_27', 'whole'), tSeason = tL(28), tTen = at('S44_29', 'ten');

  // ---------- the house (behind the track) ----------
  const HX = 2.6, HZ = -2.75;
  const hs = grp(); hs.position.set(HX, 0, HZ);
  hs.add(span(-4.3, 3.4, 0, 0.1, -2.0, 2.0, MAT.soilSide, 0.03), span(-4.22, 3.32, 0.1, 0.105, -1.92, 1.92, MAT.grass, 0.01));
  const PH = 0.42, WH = 1.45, Y1 = PH + WH, HW = 4.6, HD = 2.8, FZ = HD / 2;    // FZ = front wall outer face
  const apron = span(-2.85, 2.85, 0.1, 0.15, -1.85, 1.85, MAT.concrete, 0.02); hs.add(apron);      // sloped ground / plinth protection
  hs.add(span(-2.4, 2.4, 0.15, PH, -1.5, 1.5, MAT.plinthBase, 0.02));
  const OPEN = { front: [{ x0: -0.3, x1: 0.4, y0: 0, y1: 1.02 }, { x0: -1.75, x1: -1.0, y0: 0.45, y1: 1.0 }, { x0: 1.05, x1: 1.8, y0: 0.45, y1: 1.0 }],
    left: [{ x0: 0.2, x1: 0.7, y0: 0.45, y1: 1.0 }], right: [{ x0: -0.3, x1: 0.3, y0: 0.45, y1: 1.0 }], back: [{ x0: 0.9, x1: 1.3, y0: 0.8, y1: 1.08 }] };
  const walls = storey(HW, HD, WH, { t: 0.12, mat: MAT.house, ...OPEN }); walls.position.y = PH; hs.add(walls);
  hs.add(span(-2.4, 2.4, Y1, Y1 + 0.13, -1.5, 1.5, MAT.slab, 0.02));
  const YT = Y1 + 0.13;                                                                    // terrace top
  [[-2.4, 2.4, 1.4, 1.5], [-2.4, 2.4, -1.5, -1.4]].forEach(([a, b, c, d]) => hs.add(span(a, b, YT, YT + 0.3, c, d, MAT.parapet, 0.012)));
  [[-2.4, -2.3], [2.3, 2.4]].forEach(([a, b]) => hs.add(span(a, b, YT, YT + 0.3, -1.4, 1.4, MAT.parapet, 0.012)));
  const door = span(-0.29, 0.39, PH, PH + 1.01, FZ - 0.1, FZ - 0.06, timberMat, 0.01); hs.add(door);
  [[-1.75, -1.0], [1.05, 1.8]].forEach(([a, b]) => hs.add(span(a - 0.12, b + 0.12, PH + 1.07, PH + 1.12, FZ, FZ + 0.36, MAT.lintel, 0.008)));   // sunshades
  const step = span(-0.45, 0.55, 0.15, 0.27, FZ + 0.1, FZ + 0.55, MAT.concrete, 0.02); hs.add(step);
  // rainwater outlet (right parapet, front corner) + downpipe
  hs.add(span(2.28, 2.52, YT, YT + 0.1, 0.92, 1.12, darkMat, 0.01));
  const dp = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, YT - 0.1, 16), pvcMat); dp.position.set(2.56, 0.1 + (YT - 0.1) / 2, 1.02); dp.castShadow = true; hs.add(dp);
  hs.add(span(2.5, 2.75, 0.15, 0.2, 0.96, 1.08, pvcMat, 0.01));
  // pipe through the slab (vent stub with collar) + tank on the terrace
  const vent = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.6, 14), pvcMat); vent.position.set(-0.6, YT + 0.3, 0.35); hs.add(vent);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 18), MAT.mortar); collar.position.set(-0.6, YT + 0.015, 0.35); hs.add(collar);
  { const tk = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.85, 28), tankMat); tk.position.set(-1.45, YT + 0.425, -0.65); tk.castShadow = true; hs.add(tk);
    const tl2 = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.06, 20), tankMat); tl2.position.set(-1.45, YT + 0.88, -0.65); hs.add(tl2); }
  // sump (below ground, front-left): only its cover slab shows
  hs.add(span(-3.75, -2.95, 0.1, 0.17, 0.55, 1.35, MAT.concrete, 0.02)); hs.add(span(-3.55, -3.15, 0.17, 0.2, 0.75, 1.15, lidMat, 0.01));
  // debris at the outlet, pond, joint, flows
  const debris = grp(hs); { const r = rng(44); for (let i = 0; i < 14; i++) { const k = i % 3; const m = [leafMat, bitMat, plasticMat][k]; const s = [[0.12, 0.012, 0.08], [0.06, 0.05, 0.06], [0.1, 0.01, 0.07]][k];
    const b = block(s[0], s[1], s[2], m, { r: 0.004, at: V(lerp(1.8, 2.26, r()), YT + s[1] / 2 + 0.002 + (i > 9 ? 0.03 : 0), lerp(0.75, 1.3, r())) }); b.rotation.y = r() * 3; debris.add(b); } }
  const pond = span(-2.28, 2.28, 0, 0.1, -1.38, 1.38, waterMat, 0.005); pond.position.y = YT + 0.003; hs.add(pond);
  const jointO = grp(hs); [[-2.29, 2.29, 1.37, 1.4], [-2.29, 2.29, -1.4, -1.37], [-2.3, -2.27, -1.37, 1.37], [2.27, 2.3, -1.37, 1.37]].forEach(([a, b, c, d]) => jointO.add(span(a, b, YT, YT + 0.035, c, d, M.orange, 0.004)));
  const flowPipe = flowLine([V(1.1, YT + 0.012, 0.5), V(1.9, YT + 0.012, 0.85), V(2.3, YT + 0.012, 1.02)], { color: PP.water, width: 0.05, dash: 0.14, gap: 0.08, normal: V(0, 1, 0), arrows: 1, opacity: 0.999 }); hs.add(flowPipe);
  const flowDown = flowLine([V(2.64, YT - 0.05, 1.02), V(2.64, 0.6, 1.02), V(2.64, 0.25, 1.02)], { color: PP.water, width: 0.05, dash: 0.14, gap: 0.08, normal: V(1, 0, 0), arrows: 1, opacity: 0.999 }); hs.add(flowDown);
  const mkSun = (color) => { const g = grp(hs); [-1.375, 1.425].forEach((x) => g.add(flowLine([V(x, PH + 1.125, FZ + 0.02), V(x, PH + 1.125, FZ + 0.34)], { color, width: 0.05, dash: 0.4, gap: 0.001, normal: V(0, 1, 0), arrows: 1, opacity: 0.999 }))); return g; };
  const sunO = mkSun(PP.orange), sunC = mkSun(PP.water);
  const mkGround = (color) => { const g = grp(hs); [-1.9, -0.95, 1.0, 1.95].forEach((x) => g.add(flowLine([V(x, 0.156, 1.55), V(x, 0.156, 1.84)], { color, width: 0.05, dash: 0.4, gap: 0.001, normal: V(0, 1, 0), arrows: 1, opacity: 0.999 })));
    [-1.0, 0.0].forEach((z) => g.add(flowLine([V(-2.45, 0.156, z), V(-2.84, 0.156, z)], { color, width: 0.05, dash: 0.4, gap: 0.001, normal: V(0, 1, 0), arrows: 1, opacity: 0.999 }))); return g; };
  const groundO = mkGround(PP.orange), groundC = mkGround(PP.water);
  // left wall: damp patch + the path where water gets in (from the slab–parapet joint)
  const LX = -HW / 2 - 0.014;
  const damp = decal(0.75, 0.6, (x, w, h) => { const g = x.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.48); g.addColorStop(0, 'rgba(92,98,96,0.85)'); g.addColorStop(0.6, 'rgba(110,112,104,0.55)'); g.addColorStop(1, 'rgba(110,112,104,0)');
    x.fillStyle = g; x.beginPath(); x.ellipse(w * 0.5, h * 0.5, w * 0.47, h * 0.42, 0.2, 0, 7); x.fill(); x.strokeStyle = 'rgba(70,70,66,0.6)'; x.lineWidth = 3; x.beginPath(); x.ellipse(w * 0.5, h * 0.5, w * 0.4, h * 0.34, 0.2, 0, 7); x.stroke(); }, '-x', 160);
  damp.position.set(LX, PH + 1.0, -0.55); damp.material.opacity = 0; hs.add(damp);
  const pathO = flowLine([V(LX - 0.004, YT + 0.2, -1.05), V(LX - 0.004, YT - 0.05, -0.95), V(LX - 0.004, PH + 1.25, -0.7), V(LX - 0.004, PH + 1.05, -0.55)], { color: PP.orange, width: 0.05, dash: 0.12, gap: 0.07, normal: V(-1, 0, 0), arrows: 1, opacity: 0.999 }); hs.add(pathO);
  // front wall cracks: A (filled + painted on S44_9), B (marked with pencil, grows past the mark on S44_24)
  const crackDraw = (pts, marks, color = 'rgba(58,51,44,0.95)') => (x, w, h) => { x.strokeStyle = color; x.lineWidth = 4; x.lineJoin = 'round'; x.beginPath(); pts.forEach(([u, v], i) => (i ? x.lineTo(u * w, v * h) : x.moveTo(u * w, v * h))); x.stroke();
    x.strokeStyle = 'rgba(238,243,250,0.95)'; x.lineWidth = 4; marks.forEach(([u, v]) => { x.beginPath(); x.moveTo(u * w - 14, v * h); x.lineTo(u * w + 14, v * h); x.stroke(); }); };
  const crackA = decal(0.5, 0.55, crackDraw([[0.2, 0.1], [0.4, 0.3], [0.35, 0.5], [0.6, 0.7], [0.7, 0.9]], []), 'z', 160); crackA.position.set(-0.65, PH + 0.62, FZ + 0.012); crackA.material.opacity = 0; hs.add(crackA);
  const patchA = decal(0.32, 0.5, (x, w, h) => { x.fillStyle = 'rgba(232,226,214,0.95)'; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, 12); x.fill(); }, 'z', 120); patchA.position.set(-0.64, PH + 0.62, FZ + 0.016); patchA.material.opacity = 0; hs.add(patchA);
  const crackB = decal(0.5, 0.75, crackDraw([[0.3, 0.25], [0.45, 0.4], [0.4, 0.55], [0.58, 0.72]], [[0.3, 0.22], [0.58, 0.75]]), 'z', 160); crackB.position.set(0.72, PH + 0.6, FZ + 0.012); crackB.material.opacity = 0; hs.add(crackB);
  const crackB2 = decal(0.5, 0.75, crackDraw([[0.58, 0.72], [0.66, 0.84], [0.62, 0.97]], []), 'z', 160); crackB2.position.set(0.72, PH + 0.6, FZ + 0.014); crackB2.material.opacity = 0; hs.add(crackB2);
  // the key (orange on "moving in", brass once the next idea takes the orange)
  const key = new THREE.Group(); { const km = M.orange; const bow = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.028, 10, 28), km); bow.rotation.x = Math.PI / 2; bow.position.x = -0.16; key.add(bow);
    key.add(block(0.26, 0.035, 0.04, km, { r: 0.008, at: V(0.04, 0, 0) }), block(0.03, 0.035, 0.07, km, { r: 0.006, at: V(0.12, 0, 0.04) }), block(0.03, 0.035, 0.05, km, { r: 0.006, at: V(0.06, 0, 0.035) })); }
  const keyMeshes = []; key.traverse((o) => { if (o.isMesh) { o.castShadow = true; keyMeshes.push(o); } }); const keyCalm = std('#D8C9A4', 0.45, { metalness: 0.4 });
  key.position.set(0.05, 0.29, FZ + 0.33); key.rotation.y = 0.5; hs.add(key);
  // rain
  const drops = []; { const r = rng(9); for (let i = 0; i < 70; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.34, 0.014), rainMat); d.userData.p = [lerp(-4.2, 3.4, r()), lerp(-1.9, 1.9, r()), r(), 0.8 + r() * 0.5]; hs.add(d); drops.push(d); } }

  // ---------- the first-year timeline (PRINT, in front of the track) ----------
  const AZ = 2.05, TX0 = -10.0, TX1 = 10.4;
  const PHX = [TX0, -7.4, -2.6, 1.0, 4.4, TX1];
  const PHN = ['MOVE IN', 'BEFORE THE RAINS', 'FIRST HEAVY RAIN', 'THE DAY AFTER', 'AFTER THE SEASON', 'END OF FIRST YEAR'];
  const axis = grp(); pline(TX0, AZ, TX1, AZ, 0.045, PAL.ink, axis); pline(TX1 - 0.25, AZ - 0.16, TX1, AZ, 0.045, PAL.ink, axis); pline(TX1 - 0.25, AZ + 0.16, TX1, AZ, 0.045, PAL.ink, axis);
  ptxt('THE FIRST YEAR · PHASES, NOT DATES', 0.2, PP.label, TX0, AZ - 0.42, { parent: axis, spacing: 0.14, weight: 500 });
  const band = printPlane(6.9, 0.3, (x, w, h) => { x.fillStyle = 'rgba(126,182,224,0.42)'; x.fillRect(0, 0, w, h); }, { px: 60, y: 0.0035 }); band.position.set(-3.0 + 3.45, 0.0035, AZ); root.add(band);
  const monO = grp(), monC = grp(); ptxt('FIRST MONSOON', 0.24, PP.orange, 0.45, AZ - 0.42, { parent: monO, align: 'center', spacing: 0.14 }); ptxt('FIRST MONSOON', 0.24, PP.water, 0.45, AZ - 0.42, { parent: monC, align: 'center', spacing: 0.14 });
  const phases = PHX.map((x, i) => { const g = grp(); pline(x, AZ - 0.2, x, AZ + 0.2, 0.05, PAL.ink, g, 0.006);
    const al = i === 5 ? 'right' : 'left'; const lab = (c) => { const h = grp(g); ptxt(PHN[i], 0.22, c, x, AZ + 0.46, { parent: h, align: al, spacing: 0.12 }); return h; };
    return { g, c: lab(PP.label), o: i === 2 ? lab(PP.orange) : null }; });
  const nowM = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.05, 3), std(PP.ink, 0.6)); nowM.rotation.y = Math.PI / 6; root.add(nowM);
  // rows: box + text (+ teal tick)
  const mkRow = (x, z, s, { color = PAL.ink, box = true, maxW = 5.2, size = 0.3 } = {}) => { const g = grp(); const tk = grp();
    if (box) { const b = 0.13, bx = x + 0.15; [[bx - b, z - b, bx + b, z - b], [bx + b, z - b, bx + b, z + b], [bx + b, z + b, bx - b, z + b], [bx - b, z + b, bx - b, z - b]].forEach(([a, c, d, e]) => pline(a, c, d, e, 0.03, PAL.ink, g));
      pline(bx - 0.14, z - 0.01, bx - 0.03, z + 0.12, 0.06, COL.teal, tk, 0.007); pline(bx - 0.03, z + 0.12, bx + 0.2, z - 0.22, 0.06, COL.teal, tk, 0.007); }
    ptxt(s, size, color, x + (box ? 0.5 : 0), z, { parent: g, font: FONT.sans, spacing: -0.005, maxW }); return { g, tk }; };
  const RZ = (i) => 3.25 + i * 0.5;
  const BEF = [['Terrace outlets cleared', tOutl, tClear + 0.6], ['Rainwater pipes cleared', tRwp, tClear + 0.8], ['Slab–parapet joints checked', tParapet, tE(7) - 0.9], ['Pipes through the slab checked', tPass, tE(7) - 0.4],
    ['Cracks filled and painted', tCracks, tE(9) - 0.3], ['Sunshades slope away', tSun, tE(10) - 0.3], ['Ground slopes away from plinth', tGround, tE(11) - 0.3], ['Sump and tank cleaned', tSump, tE(12) - 0.3]];
  const befRows = BEF.map(([s, t0, t1], i) => Object.assign(mkRow(TX0, RZ(i), s), { t0, t1 }));
  // FIRST HEAVY RAIN column: printed sample plan (walk the house) + two photo cards
  const PX0 = -2.6, PZ0 = 3.3, PW = 3.0, PD = 2.0;
  const plan = printPlane(PW, PD, (x, w, h) => { x.strokeStyle = 'rgba(238,243,250,0.92)'; x.lineWidth = 5; x.strokeRect(6, 6, w - 12, h - 12); x.lineWidth = 3;
    x.beginPath(); x.moveTo(w * 0.55, 6); x.lineTo(w * 0.55, h * 0.6); x.moveTo(6, h * 0.6); x.lineTo(w - 6, h * 0.6); x.moveTo(w * 0.3, h * 0.6); x.lineTo(w * 0.3, h - 6); x.stroke();
    x.fillStyle = 'rgba(14,36,64,1)'; x.fillRect(w - 10, h * 0.22, 8, h * 0.18); x.strokeStyle = 'rgba(143,179,218,0.95)'; x.lineWidth = 2; x.beginPath(); x.moveTo(w - 6, h * 0.22); x.lineTo(w - 6, h * 0.4); x.stroke();
    x.fillStyle = 'rgba(143,179,218,0.9)'; x.font = `500 ${Math.round(h * 0.075)}px Plex`; x.fillText('LIVING', w * 0.07, h * 0.14); x.fillText('BED', w * 0.62, h * 0.14); x.fillText('BATH', w * 0.05, h * 0.9); x.fillText('KITCHEN', w * 0.38, h * 0.9);
    x.font = `500 ${Math.round(h * 0.05)}px Plex`; x.fillText('SAMPLE PLAN', w * 0.62, h * 0.52); }, { px: 170, y: 0.004 });
  plan.position.set(PX0 + PW / 2, 0.004, PZ0 + PD / 2); root.add(plan);
  const planHead = grp(); ptxt('WALK THE HOUSE', 0.22, PAL.ink, PX0, PZ0 - 0.3, { parent: planHead, spacing: 0.14 });
  const SPOT = [[0.28, 0.33], [0.94, 0.08], [0.985, 0.31], [0.32, 0.8]];
  const spotP = SPOT.map(([u, v]) => V(PX0 + u * PW, 0.01, PZ0 + v * PD));
  const spots = spotP.map((p) => { const s = printPlane(0.42, 0.42, (x, w, h) => { x.strokeStyle = 'rgba(143,179,218,0.95)'; x.lineWidth = 6; x.beginPath(); x.arc(w / 2, h / 2, w * 0.38, 0, 7); x.stroke(); }, { px: 120, y: 0.006 }); s.position.set(p.x, 0.006, p.z); root.add(s); return s; });
  const blot = printPlane(0.55, 0.42, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w * 0.46); g.addColorStop(0, 'rgba(126,160,190,0.85)'); g.addColorStop(1, 'rgba(126,160,190,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(w / 2, h / 2, w * 0.46, h * 0.44, 0.3, 0, 7); x.fill(); }, { px: 140, y: 0.0045 });
  blot.position.set(PX0 + 0.42 * PW, 0.0045, PZ0 + 0.8 * PD); root.add(blot);
  const card = (title) => printPlane(1.3, 1.45, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.16); x.fillRect(w * 0.08, h * 0.08, w * 0.84, h * 0.5);
    const g = x.createRadialGradient(w * 0.5, h * 0.33, 2, w * 0.5, h * 0.33, w * 0.25); g.addColorStop(0, ink(0.4)); g.addColorStop(1, ink(0)); x.fillStyle = g; x.fillRect(w * 0.08, h * 0.08, w * 0.84, h * 0.5);
    x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.075)}px Plex`; x.fillText(title, w * 0.08, h * 0.7); x.fillStyle = ink(0.6); x.font = `500 ${Math.round(h * 0.065)}px Plex`; x.fillText('DATE', w * 0.08, h * 0.82);
    x.fillStyle = ink(0.4); x.fillRect(w * 0.32, h * 0.83, w * 0.58, 2); x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.042)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.08, h * 0.95); }, { px: 200, y: 0.005 });
  const cards = ['PHOTO 1 · RAIN', 'PHOTO 2 · DAY AFTER'].map((s, i) => { const c = card(s); c.position.set(1.15 + i * 1.5 + 0.65, 0.005, PZ0 + 0.73); root.add(c); return c; });
  const rainRows = [mkRow(PX0, 5.85, 'Just paint over it', { color: COL.red, box: false, maxW: 5.6 }), mkRow(PX0, 6.37, 'Fix the source first', { color: COL.teal, maxW: 5.6 }), mkRow(PX0 + 0.5, 6.85, 'ENGINEER / WATERPROOFING CONTRACTOR', { color: PP.label, box: false, maxW: 5.2, size: 0.2 })];
  const redX = grp(); pline(PX0 - 0.05, 5.72, PX0 + 0.21, 5.98, 0.06, COL.red, redX, 0.007); pline(PX0 + 0.21, 5.72, PX0 - 0.05, 5.98, 0.06, COL.red, redX, 0.007);
  const strike = grp(); pline(PX0 + 0.45, 5.85, PX0 + 3.2, 5.85, 0.04, COL.red, strike, 0.008);
  // AFTER THE SEASON column
  const AX0 = 4.4;
  const AFT = [mkRow(AX0, RZ(0), 'Marked cracks: same as before?'), mkRow(AX0, RZ(1), 'Some settling as it dries', { color: PP.label, box: false }), mkRow(AX0, RZ(2), 'Growing or new → your engineer', { color: COL.teal, box: false }),
    mkRow(AX0, RZ(3), 'Sticking doors: note them'), mkRow(AX0, RZ(4), 'Ease them after the season')];
  const aftT = [[tMarked, tE(22) - 0.3], [tSettle, 0], [tGrows, 0], [tNote, tEase + 0.2], [tAfterS, tDuring + 0.2]];
  // snag-file bracket over the whole year
  const SBZ = 1.2;
  const mkBr = (color) => { const g = grp(); pline(TX0, SBZ, TX1, SBZ, 0.045, color, g, 0.006); pline(TX0, SBZ, TX0, SBZ + 0.25, 0.045, color, g, 0.006); pline(TX1, SBZ, TX1, SBZ + 0.25, 0.045, color, g, 0.006);
    ptxt('SNAG FILE · OPEN ALL YEAR', 0.26, color, 0.2, SBZ - 0.34, { parent: g, align: 'center', spacing: 0.14 }); return g; };
  const brO = mkBr(PP.orange), brC = mkBr(PAL.ink);

  // ---------- update ----------
  function update(t) {
    const on = t >= from; root.visible = on; if (!on) return;
    const live = t < to;
    // key
    pop(key, t, tKey - 0.1, 0.55, 0.9); { const m = t < tMon ? M.orange : keyCalm; keyMeshes.forEach((o) => (o.material = m)); }
    // timeline prints on "first year"
    const ta = ease(prog(t, tYear - 0.1, 0.8)); setOp(axis, ta);
    phases.forEach((P, i) => { const a = ease(prog(t, tYear + i * 0.12, 0.5)); setOp(P.g, a); if (P.o) { const hot = live && t >= tRain && t < tDamp; setOp(P.c, hot ? 0 : a); setOp(P.o, hot ? a : 0); } });
    { const a = ease(prog(t, tMon - 0.15, 0.6)); band.visible = a > 0.003; band.material.opacity = a; band.scale.set(Math.max(0.001, a), 1, 1); band.position.x = -3.0 + 3.45 * Math.max(0.001, a);
      const hot = live && t < tBefore; setOp(monO, hot ? a : 0); setOp(monC, hot ? 0 : a); }
    // NOW marker
    { const stops = [[tYear, PHX[0]], [tBefore, PHX[1]], [tRain, PHX[2]], [tAfter, PHX[3]], [tAfterS, PHX[4]], [tWhole, PHX[5]]]; let x = stops[0][1];
      for (let i = 1; i < stops.length; i++) x = lerp(x, stops[i][1], ease(prog(t, stops[i][0] - 0.2, 1.0)));
      const a = vis(t, tYear + 0.3, tSeason + 0.3, 0.4, 0.5); nowM.visible = a > 0.02; nowM.scale.setScalar(Math.max(0.001, a)); nowM.position.set(x, 0.03, AZ - 0.25); }
    // rows
    // BEFORE THE RAINS rows sit under the text column while the camera reads the rain plan: dim them for that beat
    const befDim = 1 - 0.82 * vis(t, tSpots[0] - 0.8, tGoes, 0.5, 0.5);
    befRows.forEach((r) => { const a = ease(prog(t, r.t0 - 0.1, 0.45)); setOp(r.g, a * befDim); r.g.position.z = 0.12 * (1 - a); setOp(r.tk, ease(prog(t, r.t1, 0.35)) * befDim); });
    setOp(planHead, ease(prog(t, tWalk - 0.1, 0.45))); { const a = ease(prog(t, tWalk, 0.6)); plan.visible = a > 0.003; plan.material.opacity = a; }
    spots.forEach((s, i) => { const a = ease(prog(t, tSpots[i] - 0.05, 0.4)); s.visible = a > 0.003; s.material.opacity = a; });
    { const a = ease(prog(t, tDamp, 0.7)); blot.visible = a > 0.003; blot.material.opacity = a; }
    cards.forEach((c, i) => { const a = ease(prog(t, i ? tAgain - 0.3 : tPhoto - 0.1, 0.45)); c.visible = a > 0.003; c.material.opacity = a; c.position.z = PZ0 + 0.73 + 0.15 * (1 - a); });
    { const a = ease(prog(t, tPaint - 0.1, 0.4)); setOp(rainRows[0].g, a); setOp(redX, ease(prog(t, tPaint + 0.3, 0.3))); setOp(strike, ease(prog(t, tPaint + 0.5, 0.35))); strike.scale.x = Math.max(0.001, ease(prog(t, tPaint + 0.5, 0.35)));
      strike.position.x = (PX0 + 0.45) * (1 - strike.scale.x); }
    setOp(rainRows[1].g, ease(prog(t, tSource - 0.6, 0.45))); setOp(rainRows[1].tk, ease(prog(t, tSource + 0.2, 0.35))); setOp(rainRows[2].g, ease(prog(t, tShow + 0.3, 0.45)));
    AFT.forEach((r, i) => { const [t0, t1] = aftT[i]; const a = ease(prog(t, t0 - 0.1, 0.45)); setOp(r.g, a); r.g.position.z = 0.12 * (1 - a); if (t1) setOp(r.tk, ease(prog(t, t1, 0.35))); });
    { const a = ease(prog(t, tSnag - 0.1, 0.6)), hot = live && t < tSeason; setOp(brO, hot ? a : 0); setOp(brC, hot ? 0 : a); }

    // terrace: debris (S44_4 → cleared), pond on "pond", cleared at the end of S44_6, water runs down the pipe
    { const cl = ease(prog(t, tClear, 0.8)); debris.visible = live && t >= tTerr - 0.2 && cl < 0.999; debris.scale.setScalar(Math.max(0.001, 1 - cl)); }
    { const up = ease(prog(t, tBlock + 0.5, 1.5)), dn = ease(prog(t, tClear + 0.2, 1.0)); const h = live ? Math.max(0.001, up * (1 - dn)) : 0.001; pond.visible = h > 0.01; pond.scale.y = h; waterMat.opacity = 0.82 * Math.min(1, h * 3); }
    { const a = live ? vis(t, tClear + 0.4, tParapet + 0.3, 0.4, 0.5) : 0; [flowPipe, flowDown].forEach((g) => { g.visible = a > 0.01; g.children.forEach((m) => (m.material.opacity = a)); }); }
    jointO.visible = live && t >= tJoint && t < tWalls;
    // walls: crack A filled + painted, slopes
    { const a = ease(prog(t, tCracks - 0.1, 0.4)); crackA.visible = a > 0.003; crackA.material.opacity = a; const p = ease(prog(t, tPainted - 0.1, 0.6)); patchA.visible = p > 0.003; patchA.material.opacity = p; }
    { const a = ease(prog(t, tSun, 0.45)) * (live ? 1 : 0), hot = t < tGround; setOp(sunO, hot ? a : 0); setOp(sunC, hot ? 0 : a * (1 - ease(prog(t, tRain, 0.6)))); }
    { const a = ease(prog(t, tGround, 0.45)) * (live ? 1 : 0), hot = t < tSump; setOp(groundO, hot ? a : 0); setOp(groundC, hot ? 0 : a * (1 - ease(prog(t, tRain, 0.6)))); }
    // rain: first heavy rain → fades after "fix the source"
    { const ra = live ? vis(t, tRain - 0.2, tSource + 0.8, 0.6, 1.0) : 0; rainMat.opacity = 0.7 * ra;
      drops.forEach((d) => { const [x, z, ph, sp] = d.userData.p; d.visible = ra > 0.01; const y = 4.0 - (((t * sp * 2.4 + ph * 4.0) % 4.0) + 4.0) % 4.0; d.position.set(x, y + 0.2, z); }); }
    // damp patch on the model + the path where water gets in
    { const a = ease(prog(t, tDamp, 0.8)) * (live ? 1 : 0.0); damp.visible = a > 0.003; damp.material.opacity = a; }
    { const a = live ? vis(t, tGets - 0.1, tPaint, 0.4, 0.3) : 0; pathO.visible = a > 0.01; pathO.children.forEach((m) => (m.material.opacity = a)); }
    // marked crack, then it grows past the mark
    { const a = ease(prog(t, tMarked - 0.2, 0.45)); crackB.visible = a > 0.003; crackB.material.opacity = a; const g = live ? ease(prog(t, tGrows, 0.8)) * (1 - ease(prog(t, tDoors, 0.5))) : 0; crackB2.visible = g > 0.003; crackB2.material.opacity = g; }
  }

  // ---------- 2D: callouts ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, H = (x, y, z) => V(X + HX + x, y, HZ + z), T = (x, z, y = 0.02) => V(X + x, y, z);
    // moving in
    L(H(0.05, 0.35, FZ + 0.33), { dx: -60, dy: -150 }, 'KEYS · MOVING IN', { side: -1 }, vis(t, tKey + 0.4, tYear, 0.3, 0.4));
    // terrace
    { const a = vis(t, tOutl, tBlock, 0.3, 0.35); if (a > 0) { env.ring(H(2.4, YT + 0.05, 1.02), t, tOutl, COL.orange, 12, 90); L(H(2.4, YT + 0.08, 1.02), { dx: 70, dy: -120 }, 'OUTLET + RAINWATER PIPE', { side: 1 }, a); } }
    L(H(2.0, YT + 0.05, 1.0), { dx: -80, dy: -130 }, 'LEAVES · CEMENT BITS · PLASTIC', { side: -1 }, vis(t, tDebris + 0.2, tBlock, 0.3, 0.35));
    L(H(0.3, YT + 0.08, 0.2), { dx: -90, dy: -150 }, 'BLOCKED OUTLET = A POND', { side: -1, color: COL.red }, vis(t, tPond - 0.6, tClear + 0.4, 0.3, 0.35));
    L(H(2.6, 1.2, 1.02), { dx: 80, dy: -110 }, 'CLEARED · WATER RUNS OFF', { side: 1, color: COL.teal }, vis(t, tClear + 0.6, tParapet, 0.3, 0.35));
    L(H(-1.2, YT + 0.03, 1.38), { dx: -80, dy: -140 }, 'SLAB–PARAPET JOINT', { side: -1 }, vis(t, tParapet + 0.1, tPass + 0.2, 0.3, 0.35));
    { const a = vis(t, tPass, tWalls, 0.3, 0.35); if (a > 0) { env.ring(H(-0.6, YT + 0.03, 0.35), t, tPass, COL.label, 10, 70); L(H(-0.6, YT + 0.32, 0.35), { dx: -70, dy: -120 }, 'PIPE THROUGH THE SLAB', { side: -1 }, a); } }
    // walls
    { const a = vis(t, tCracks + 0.2, tSun, 0.3, 0.35); if (a > 0) { L(H(-0.65, PH + 0.62, FZ), { dx: -70, dy: -150 }, 'CRACKS FILLED + PAINTED?', { side: -1 }, a); const q = env.proj(H(-0.65, PH + 0.62, FZ + 0.05)); env.tick(q[0] + 34, q[1], 16, ease(prog(t, tPainted + 0.4, 0.45)) * a, COL.teal, 4); } }
    L(H(1.425, PH + 1.13, FZ + 0.3), { dx: 90, dy: -130 }, 'SUNSHADE SLOPES AWAY', { side: 1 }, vis(t, tSun + 0.3, tGround + 0.2, 0.3, 0.35));
    L(H(1.95, 0.16, 1.75), { dx: 100, dy: -90 }, 'GROUND SLOPES AWAY', { side: 1, sub: 'NO WATER STANDING AT THE PLINTH' }, vis(t, tGround + 0.3, tSump, 0.3, 0.35));
    // sump + tank (teal: the fix)
    L(H(-3.35, 0.2, 0.95), { dx: -60, dy: -130 }, 'SUMP · CLEAN BEFORE USE', { side: -1, color: COL.teal }, vis(t, tSump + 0.2, tRain, 0.3, 0.35));
    L(H(-1.45, YT + 0.88, -0.65), { dx: 60, dy: -110 }, 'TANK · CLEAN BEFORE USE', { side: 1, color: COL.teal }, vis(t, tTank + 0.2, tRain, 0.3, 0.35));
    env.chip('HOW OFTEN AFTER THAT? ASK YOUR PLUMBER', 1180, 250, { kind: 'label', a: vis(t, tPlumber, tRain, 0.3, 0.35), size: 22 });
    // first heavy rain: the house walk
    L(H(0.6, YT + 0.4, 0), { dx: 60, dy: -110 }, 'FIRST HEAVY RAIN', { side: 1, sub: 'WALK THE HOUSE' }, vis(t, tRain + 0.4, tSpots[0] - 0.3, 0.3, 0.35));
    const SPN = ['CEILINGS', 'WALL CORNERS', 'WINDOW EDGES', 'WALLS BEHIND BATHROOMS'], SPD = [{ dx: -80, dy: 90 }, { dx: 120, dy: -50 }, { dx: 130, dy: 50 }, { dx: -90, dy: 100 }];
    spotP.forEach((p, i) => L(p.clone().add(V(X, 0, 0)), SPD[i], SPN[i], { side: SPD[i].dx < 0 ? -1 : 1 }, vis(t, tSpots[i] + 0.25, tDamp - 0.1, 0.3, 0.3)));
    L(T(PX0 + 0.42 * PW, PZ0 + 0.8 * PD), { dx: 70, dy: 150 }, 'DAMP PATCH', { side: 1, sub: 'PEELING PAINT · MUSTY SMELL' }, vis(t, tDamp + 0.4, tGoes, 0.3, 0.35));
    L(T(1.8, PZ0 + 1.3), { dx: 30, dy: 110 }, 'PHOTO + DATE', { side: 1 }, vis(t, tPhoto + 0.3, tAfter, 0.3, 0.3));
    L(T(3.3, PZ0 + 1.3), { dx: 30, dy: 110 }, 'THE DAY AFTER · LOOK AGAIN', { side: 1 }, vis(t, tAgain + 0.1, tGoes, 0.3, 0.35));
    // where water gets in (on the model)
    L(H(-HW / 2, PH + 1.0, -0.55), { dx: -80, dy: 90 }, 'COMES AND GOES WITH RAIN', { side: -1 }, vis(t, tGoes + 0.2, tShow, 0.3, 0.35));
    L(H(-HW / 2, YT + 0.1, -1.0), { dx: -70, dy: -120 }, 'WHERE WATER GETS IN', { side: -1 }, vis(t, tGets + 0.3, tPaint, 0.3, 0.3));
    { const a = vis(t, tPaint, tMarked, 0.3, 0.4); const x = 1180, y = 250; const w = env.chip('JUST PAINT OVER IT', x, y, { kind: 'red', a, size: 24 }); env.cross(x + w + 26, y, 13, a * ease(prog(t, tPaint + 0.3, 0.3)), COL.red, 4);
      const b = vis(t, tSource - 0.5, tMarked, 0.3, 0.4); env.chip('FIX THE SOURCE FIRST', x, y + 62, { kind: 'teal', a: b, size: 24 }); env.chip('ENGINEER / WATERPROOFING CONTRACTOR', x, y + 118, { kind: 'teal', a: vis(t, tShow + 0.2, tMarked, 0.3, 0.4), size: 20 }); }
    // the marked crack
    { const a = vis(t, tMarked + 0.1, tDoors, 0.3, 0.35); if (a > 0) { env.ring(H(0.72, PH + 0.6, FZ), t, tMarked, COL.orange, 10, 80); L(H(0.72, PH + 0.75, FZ), { dx: 80, dy: -140 }, 'THE CRACK YOU MARKED', { side: 1, sub: 'PENCIL MARKS AT BOTH ENDS' }, a * (1 - ease(prog(t, tGrows, 0.3)))); } }
    env.chip('SOME MOVEMENT AS THE HOUSE SETTLES AND DRIES', 1180, 250, { kind: 'label', a: vis(t, tSettle - 0.2, tGrows, 0.3, 0.35), size: 22 });
    L(H(0.75, PH + 0.28, FZ), { dx: 250, dy: -80 }, 'GROWING OR NEW?', { side: 1, sub: 'TO YOUR ENGINEER', color: COL.teal }, vis(t, tGrows + 0.3, tDoors, 0.3, 0.35));
    // doors
    L(H(0.05, PH + 0.6, FZ - 0.06), { dx: -80, dy: -140 }, 'DOORS MAY STICK', { side: -1, sub: 'WOOD TAKES IN MOISTURE' }, vis(t, tStick, tAfterS - 0.2, 0.3, 0.35));
    { const a = vis(t, tAfterS + 0.3, tSnag, 0.3, 0.35); if (a > 0) { const q = env.proj(T(AX0 + 0.15, RZ(4))); env.ring(q, t, tDuring + 0.2, COL.teal, 10, 60); } }
  }

  return {
    from, to, update, draw,
    verbs: ['PRINT', 'TURN'],
    keys: [
      K(from, N, { dx: 1.4, fy: 0.6, fz: 0.4, yaw: -22, pitch: 34, dist: 40, tx: 1210, ty: 560 }),
      K(tKey, N, { dx: HX, fy: 0.7, fz: HZ + 1.7, yaw: -26, pitch: 24, dist: 17, tx: 1180, ty: 620 }),
      K(tYear, N, { dx: 0.6, fy: 0.0, fz: 3.4, yaw: -12, pitch: 50, dist: 35, tx: 1230, ty: 540 }),
      K(tMon + 1.0, N, { dx: 0.6, fy: 0.0, fz: 3.4, yaw: -12, pitch: 50, dist: 33.5, tx: 1230, ty: 540 }),
      K(tTerr - 0.2, N, { dx: HX + 0.9, fy: YT, fz: HZ + 0.3, yaw: -26, pitch: 40, dist: 14.5, tx: 1180, ty: 600 }),
      K(tPond + 1.0, N, { dx: HX + 0.6, fy: YT, fz: HZ + 0.2, yaw: -26, pitch: 41, dist: 14, tx: 1180, ty: 600 }),
      K(tJoint, N, { dx: HX, fy: YT, fz: HZ + 0.1, yaw: -24, pitch: 43, dist: 14.5, tx: 1180, ty: 600 }),
      K(tWalls, N, { dx: HX, fy: 0.95, fz: HZ + 1.5, yaw: -22, pitch: 22, dist: 17.5, tx: 1180, ty: 620 }),
      K(tGround, N, { dx: HX + 0.3, fy: 0.6, fz: HZ + 1.5, yaw: -24, pitch: 30, dist: 19, tx: 1180, ty: 600 }),
      K(tSump - 0.2, N, { dx: HX - 1.3, fy: 1.1, fz: HZ + 0.6, yaw: -28, pitch: 30, dist: 20, tx: 1180, ty: 600 }),
      K(tPlumber + 0.8, N, { dx: HX - 1.2, fy: 1.1, fz: HZ + 0.6, yaw: -28, pitch: 30, dist: 19.5, tx: 1180, ty: 600 }),
      K(tRain - 0.2, N, { dx: HX - 0.4, fy: 1.2, fz: HZ + 0.6, yaw: -26, pitch: 26, dist: 22, tx: 1180, ty: 600 }),
      K(tSpots[0] - 0.5, N, { dx: 0.7, fy: 0.0, fz: 4.7, yaw: -10, pitch: 56, dist: 18.5, tx: 1340, ty: 550 }),   // BEFORE THE RAINS list kept out of the text column
      K(tAgain + 0.6, N, { dx: 0.9, fy: 0.0, fz: 4.7, yaw: -10, pitch: 56, dist: 18, tx: 1340, ty: 550 }),
      K(tGoes - 0.2, N, { dx: HX - 2.6, fy: 1.2, fz: HZ + 0.2, yaw: -34, pitch: 22, dist: 15, tx: 1200, ty: 600 }),
      K(tSource, N, { dx: HX - 2.4, fy: 1.2, fz: HZ + 0.2, yaw: -34, pitch: 22, dist: 15.5, tx: 1200, ty: 600 }),
      K(tMarked - 0.3, N, { dx: HX + 0.6, fy: 0.95, fz: HZ + 1.5, yaw: -20, pitch: 18, dist: 13, tx: 1180, ty: 620 }),
      K(tDoors, N, { dx: HX + 0.2, fy: 0.9, fz: HZ + 1.5, yaw: -20, pitch: 18, dist: 13.5, tx: 1180, ty: 620 }),
      K(tAfterS - 0.4, N, { dx: 7.2, fy: 0.0, fz: 4.2, yaw: -12, pitch: 50, dist: 18, tx: 1230, ty: 540 }),
      K(tL(27) - 0.3, N, { dx: 7.2, fy: 0.0, fz: 4.2, yaw: -12, pitch: 50, dist: 18, tx: 1230, ty: 540 }),   // hold on AFTER THE SEASON through "not during it"
      K(Math.max(tSnag - 0.2, tL(27) + 0.9), N, { dx: 0.6, fy: 0.0, fz: 3.6, yaw: -12, pitch: 52, dist: 36, tx: 1230, ty: 540 }),
      K(tSeason, N, { dx: 1.4, fy: 0.6, fz: 1.0, yaw: -20, pitch: 38, dist: 42, tx: 1210, ty: 560 }),
      K(tTen, N, { dx: 3.6, fy: 0.6, fz: 0.6, yaw: -22, pitch: 34, dist: 40, tx: 1210, ty: 560 }),
    ],
    heads: [
      [from, 'Moving in is not the *end*.'],
      [tL(2), 'The first year tells *secrets*.', 'And the first monsoon tells you the most.'],
      [tL(4), 'Before the rains: the *terrace*.', 'Clear outlets and rainwater pipes of leaves, cement bits and plastic.'],
      [tL(6), 'A blocked outlet makes a *pond*.'],
      [tL(7), 'Check every *joint*.', 'Where the slab meets the parapet, and around pipes that pass through.'],
      [tL(8), 'Walk the outside *walls*.', 'Cracks filled and painted? Sunshades and ground sloped away?'],
      [tL(12), 'Clean the sump and *tank*.', 'Before you start drinking the water.'],
      [tL(14), 'First heavy rain: walk the *house*.', 'Ceilings, wall corners, window edges, walls behind bathrooms.'],
      [tL(16), 'Damp is a *message*.', 'Take a photo, note the date, look again the day after.'],
      [tL(19), 'Fix the *source* first.', 'Do not just paint over it.'],
      [tL(22), 'Watch the cracks you *marked*.', 'Some movement can happen as the house settles and dries.'],
      [tL(24), 'Growing or new? Your *engineer*.'],
      [tL(25), 'Ease doors after the *season*.', 'Not during it.'],
      [tL(27), 'Keep the snag file *open*.', 'For the whole first year.'],
      [tL(28), 'One season watched, one house *understood*.'],
      [tL(29), 'Next: ten simple *rules*.'],
    ],
    figs: [
      [from, 'Station 44 · moving in and the first monsoon · not to scale'],
      [tYear, 'The first year as a timeline · phases, not dates'],
      [tL(4), 'Before the rains · terrace, outlets, joints · not to scale'],
      [tL(8), 'Outside walls, sunshades, ground slope · not to scale'],
      [tL(14), 'First heavy rain · walk the house · sample plan'],
      [tL(22), 'After the season · cracks and doors · not to scale'],
      [tL(27), 'The first year, checked · phases, not dates'],
    ],
    notes: [
      [tL(4), tL(12), '[PRE-MONSOON TERRACE AND WALL CHECKS: CONFIRM WITH YOUR ENGINEER]'],
      [tL(12), tL(14), '[CLEANING FREQUENCY: ASK YOUR PLUMBER / LOCAL HEALTH GUIDANCE]'],
      [tL(19), tL(22), '[DAMP DIAGNOSIS: CONFIRM WITH YOUR ENGINEER / WATERPROOFING SPECIALIST]'],
      [tL(22), tL(25), '[FIRST-YEAR CRACKS AND WHEN TO CALL: CONFIRM WITH YOUR ENGINEER]'],
    ],
    words: ['secrets', 'monsoon', 'terrace', 'pond', 'joints', 'walls', 'sump', 'tank', 'rain', 'message', 'photo', 'source', 'marked', 'engineer', 'season', 'snag'],
  };
}
