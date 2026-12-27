// S33 · Plastering — lead verb EXPLODE (teardown), support SNAP + PRINT.
// Script: scripts/M01/part_7.md § S33. Station 33 sits at env.X; everything is built in station-local coordinates on `root`.
// One wall stands behind the track: clay brickwork, a concrete column at its right end and a concrete beam on top, two plaster coats
// on its face (base coat grey, finish coat warm cream). The coats are drawn as soft bands with NO thicknesses anywhere.
// Beats (on the narrator's word via env.tl):
//   S33_1–2   "skin": the coats arrive lifted apart along Z (EXPLODE, stepped so every layer shows, ghost guides) · orange callout SKIN ·
//             three jobs: protects the brickwork, flat for paint + tiles, outside = first defence against rain (rain falls in front)
//   S33_3–4   the coats close into one calm wall ("nobody notices") · done badly: cracks, a hollow patch (void behind), peeling paint (red)
//   S33_5–7   "before the first trowel": the coats lift off · dust and loose mortar fall away · conduit + pipe in the wall, teal ticks
//   S33_8–9   orange joint where brick meets the concrete column and beam · teal: ask your engineer · a crack starts on that line (red)
//   S33_10–11 wetting: mist drifts onto the brick and the brick darkens · engineer / supervisor says how (teal)
//   S33_12–14 EXPLODE again: coats lifted apart, "thickness + number of coats depend on the wall · inside / outside" (no numbers) ·
//             red: a crooked wall hidden under a heavy wedge of plaster (side vignette) · teal: ask why it's needed
//   S33_15–17 the coats close; curing mist keeps it damp (teal) · skipped curing → fine cracks (red)
//   S33_18–21 checks: a long straight edge SNAPs onto the wall and slides; a light gap glows (red) · corners + edges dashed, teal ticks
//   S33_22–25 tap test: a wooden handle taps, orange rings · one spot rings hollow (red): the patch lifts, the void shows · chalk ring ·
//             teal "fix before painting"
//   S33_26–27 PRINT: a card on the table — hairline = watch · wide or growing = your engineer (teal); both cracks shown on the wall
//   S33_28–29 bridge: rain runs down the finished plaster; camera eases back toward the next station (waterproofing)
// After its window the station keeps the finished, plastered wall; every crack, void, tool, mist, rain, card and callout is gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, printPlane, flowLine, snap, ease, easeOut, lerp, rng } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const flat = (c, o = {}) => new THREE.MeshBasicMaterial(Object.assign({ color: c, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }, o));

  // ---------- the wall (station-local) ----------
  const BX0 = -3.2, BX1 = 1.9, CX1 = 2.4, Y0 = 0.1, YB = 2.25, YT = 2.6, ZF = -2.2, ZBK = -2.46;
  const wall = new THREE.Group(); root.add(wall);
  const brickMat = std(PP.brick, 0.82), brickDry = new THREE.Color(PP.brick), brickWet = new THREE.Color('#6A2C1D');
  wall.add(span(BX0 - 0.05, CX1 + 0.05, 0, Y0, ZBK - 0.04, ZF + 0.04, MAT.plinthBase, 0.015));          // plinth strip
  wall.add(span(BX0, BX1, Y0, YB, ZBK, ZF - 0.03, MAT.mortar, 0.01));                                // mortar bed behind the bricks
  { const CH = 0.15, BL = 0.4; let row = 0;                                                            // running-bond brick courses
    for (let y = Y0; y < YB - 0.01; y += CH, row++) { const off = (row % 2) * BL * 0.5; for (let x = BX0 - off; x < BX1 - 0.01; x += BL) {
      const x0 = Math.max(BX0, x) + 0.012, x1 = Math.min(BX1, x + BL) - 0.012; if (x1 - x0 < 0.06) continue;
      wall.add(span(x0, x1, y + 0.012, Math.min(YB, y + CH) - 0.012, ZBK + 0.02, ZF, brickMat, 0.01)); } } }
  wall.add(span(BX1, CX1, Y0, YT, ZBK, ZF, MAT.concrete, 0.015));                                       // column
  wall.add(span(BX0, BX1, YB, YT, ZBK, ZF, MAT.concrete, 0.015));                                       // beam

  // plaster coats: base coat (grey) and finish coat (warm cream), nested with ≥ 0.012 gaps, never coplanar
  const FW = CX1 - BX0;
  const coat1Mat = std('#A39C92', 0.95), coat2Mat = std('#F3E7CE', 0.88);
  const coat1 = span(BX0, CX1, Y0, YT, -2.186, -2.142, coat1Mat, 0.008); root.add(coat1);
  const coat2 = span(BX0, CX1, Y0, YT, -2.128, -2.097, coat2Mat, 0.006); root.add(coat2);
  const C2F = -2.097;                                                                                   // finish-coat front face
  const coats = [{ m: coat1, z: -2.164, dz: 0.6, step: -1.9 }, { m: coat2, z: -2.1125, dz: 1.2, step: -0.3 }];
  // ghost guides (dashed, along Z) from the brick face to each lifted coat's left corners
  const gMat = new THREE.LineDashedMaterial({ color: PAL.ink, dashSize: 0.06, gapSize: 0.05, transparent: true, opacity: 0.4 });
  const guides = coats.map(() => [Y0 + 0.02, YT - 0.02].map((y) => { const geo = new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(0, 0, 1)]);
    const l = new THREE.Line(geo, gMat); l.computeLineDistances(); l.position.set(0, y, ZF); root.add(l); return l; }));

  // wall decals (cracks, joint crack): flat strips in the XY plane at a given z
  const wline = (pts, w, mat, z) => { const g = new THREE.Group(); for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]]; const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const me = new THREE.Mesh(new THREE.PlaneGeometry(len + w * 0.6, w), mat); me.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z); me.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]); g.add(me); } root.add(g); return g; };
  const crackMat = () => flat('#3A2F27', { transparent: true }), crackDZ = C2F + 0.006;
  const cracksBad = new THREE.Group(), cbMat = crackMat(); root.add(cracksBad);                                            // S33_4 · cracks
  [[[0.55, 2.3], [0.72, 2.02], [0.66, 1.78], [0.86, 1.5], [0.8, 1.22]], [[0.72, 2.02], [0.98, 1.92], [1.12, 1.7]]].forEach((p) => cracksBad.add(wline(p, 0.028, cbMat, crackDZ)));
  const jointCrack = wline([[1.9, 2.25], [1.76, 2.08], [1.83, 1.88], [1.66, 1.64], [1.72, 1.45]], 0.03, crackMat(), ZF + 0.006);   // S33_9
  const fineCracks = new THREE.Group(), fcMat = crackMat(); root.add(fineCracks);                                          // S33_17 · map of fine cracks
  { const r = rng(33); for (let k = 0; k < 9; k++) { const x = lerp(-2.95, -2.0, r()), y = lerp(1.3, 2.3, r()); const p = [[x, y]]; for (let s = 0; s < 3; s++) { const q = p[p.length - 1]; p.push([q[0] + lerp(-0.16, 0.16, r()), q[1] + lerp(-0.16, 0.16, r())]); }
    fineCracks.add(wline(p, 0.012, fcMat, crackDZ)); } }
  const hairline = wline([[1.0, 2.15], [1.04, 1.9], [0.99, 1.66], [1.03, 1.42]], 0.016, crackMat(), crackDZ);              // S33_26
  const wideCrack = wline([[1.62, 2.4], [1.5, 2.12], [1.6, 1.86], [1.46, 1.56], [1.55, 1.3]], 0.05, crackMat(), crackDZ);  // S33_27

  // hollow patch (a square of finish coat that lifts to show the void behind) + void + chalk ring
  const HX = -0.9, HY = 1.2;
  const patch = span(HX - 0.3, HX + 0.3, HY - 0.3, HY + 0.3, C2F + 0.012, C2F + 0.026, coat2Mat, 0.008); root.add(patch); patch.userData.home = patch.position.clone();
  const voidD = new THREE.Mesh(new THREE.CircleGeometry(0.25, 40), flat('#060F1C')); voidD.position.set(HX, HY, C2F + 0.005); root.add(voidD);
  const chalkRing = new THREE.Mesh(new THREE.RingGeometry(0.36, 0.4, 48), flat(PAL.ink, { transparent: true })); chalkRing.position.set(HX, HY, C2F + 0.034); root.add(chalkRing);
  // peeling paint flap (hinged at its top edge)
  const peel = new THREE.Group(); peel.position.set(-2.3, 0.95, C2F + 0.012); root.add(peel);
  peel.add(span(-0.22, 0.22, -0.36, 0, 0, 0.01, std(PP.model, 0.7), 0.004));

  // orange joint lines (brick meets concrete column + beam)
  const jointV = span(BX1 - 0.03, BX1 + 0.03, Y0, YB, ZF - 0.002, ZF + 0.012, M.orange, 0.006); root.add(jointV);
  const jointH = span(BX0, BX1 + 0.03, YB - 0.03, YB + 0.03, ZF - 0.002, ZF + 0.012, M.orange, 0.006); root.add(jointH);

  // conduit + pipe already in the wall (in a chase on the brick face; the coats cover them later)
  const conduitMat = std('#C9CED6', 0.6), pipeMat = std(PP.water, 0.4);
  const tube = (pts, r, mat) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, r, 10, false), mat); m.castShadow = true; root.add(m); return m; };
  const conduit = tube([V(-2.55, YB - 0.02, -2.215), V(-2.55, 1.6, -2.215), V(-2.5, 1.38, -2.215), V(-2.3, 1.32, -2.215)], 0.026, conduitMat);
  const swBox = block(0.2, 0.2, 0.05, conduitMat, { r: 0.01, at: V(-2.2, 1.32, -2.205) }); root.add(swBox);
  const pipe = tube([V(-1.45, YB - 0.02, -2.215), V(-1.45, 0.7, -2.215), V(-1.38, 0.5, -2.215), V(-1.15, 0.45, -2.215)], 0.03, pipeMat);
  const services = [conduit, swBox, pipe];

  // dust + loose mortar on the bare brick
  const dustMat = std('#8E857A', 1), dust = [];
  { const r = rng(7); for (let i = 0; i < 40; i++) { const s = i < 6 ? 0.075 : 0.032; const d = block(s, s, s, i < 6 ? MAT.mortar : dustMat, { r: s * 0.2, at: V(lerp(BX0 + 0.2, BX1 - 0.2, r()), lerp(0.4, 2.1, r()), ZF + s / 2 + 0.004) });
    d.userData.p = [d.position.clone(), 0.6 + r() * 0.5]; root.add(d); dust.push(d); } }

  // mist (wetting + curing) and rain: small streaks, positions from t only
  const mistMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0 });
  const mist = []; { const r = rng(11); for (let i = 0; i < 48; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.028, 0.09), mistMat); d.userData.p = [lerp(BX0 + 0.1, CX1 - 0.1, r()), lerp(0.4, 2.4, r()), r(), 0.55 + r() * 0.4]; root.add(d); mist.push(d); } }
  const rainMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0 });
  const rain = []; { const r = rng(21); for (let i = 0; i < 36; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.3, 0.014), rainMat); d.userData.p = [lerp(BX0, CX1, r()), lerp(-1.95, -1.6, r()), r(), 0.8 + r() * 0.5]; root.add(d); rain.push(d); } }

  // straight edge (aluminium) + the light gap behind it
  const edge = block(2.4, 0.075, 0.045, std('#B9C0C8', 0.35, { metalness: 0.5 }), { r: 0.012 }); root.add(edge);
  const EY = 1.8, EZ = C2F + 0.04;
  const gapGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.2), flat('#F4FAFF', { transparent: true, opacity: 0 })); gapGlow.position.set(-0.85, EY, C2F + 0.008); root.add(gapGlow);
  // corners + edges: dashed chalk lines on the finished wall
  const cornerL = [flowLine([V(CX1 - 0.01, Y0 + 0.03, C2F + 0.012), V(CX1 - 0.01, YT - 0.03, C2F + 0.012)], { color: PAL.ink, width: 0.03, dash: 0.1, gap: 0.07, opacity: 0.99 }),
    flowLine([V(BX0 + 0.03, YT - 0.02, C2F + 0.012), V(CX1 - 0.03, YT - 0.02, C2F + 0.012)], { color: PAL.ink, width: 0.03, dash: 0.1, gap: 0.07, opacity: 0.99 })];
  cornerL.forEach((g) => root.add(g));

  // tap tool: a small wooden handle, local origin = contact point on the wall
  const tool = new THREE.Group(); root.add(tool);
  { const tm = std(PP.timber, 0.75); tool.add(block(0.17, 0.17, 0.18, tm, { r: 0.03, at: V(0, 0, 0.09) }), block(0.075, 0.075, 0.75, tm, { r: 0.018, at: V(0, 0, 0.55) })); }
  tool.rotation.set(-0.35, -0.55, 0);

  // red vignette: a crooked (leaning) wall hidden under a heavy wedge of plaster, left of the main wall
  const vig = new THREE.Group(); vig.position.set(-6.4, 0, -2.3); root.add(vig);
  const VH = 1.5, VL = 1.3, lean = 0.13;
  vig.add(span(-VL / 2 - 0.05, VL / 2 + 0.05, 0, 0.06, -0.2, 0.3, MAT.plinthBase, 0.01));
  { const g = new THREE.Group(); g.position.y = 0.06; g.rotation.x = -Math.atan2(lean, VH); g.add(span(-VL / 2, VL / 2, 0, VH, -0.22, 0, brickMat, 0.01)); vig.add(g); }
  { const s = new THREE.Shape([new THREE.Vector2(0.004, 0.06), new THREE.Vector2(0.06, 0.06), new THREE.Vector2(0.06, 0.06 + VH), new THREE.Vector2(-lean + 0.004, 0.06 + VH)]);
    const geo = new THREE.ExtrudeGeometry(s, { depth: VL, bevelEnabled: false }); const w = new THREE.Mesh(geo, coat2Mat); w.rotation.y = -Math.PI / 2; w.position.x = VL / 2; w.castShadow = w.receiveShadow = true; vig.add(w); }
  const vigPlumb = flowLine([V(-VL / 2 - 0.02, 0.08, 0.075), V(-VL / 2 - 0.02, VH + 0.04, 0.075)], { color: PAL.ink, width: 0.02, dash: 0.07, gap: 0.05, normal: V(-1, 0, 0), opacity: 0.9 }); vig.add(vigPlumb);

  // printed card (PRINT): crack rule, in front of the track
  const card = printPlane(5.0, 1.35, (x, w, h) => { x.strokeStyle = 'rgba(143,179,218,0.7)'; x.lineWidth = 3; x.strokeRect(4, 4, w - 8, h - 8);
    x.font = `600 ${Math.round(h * 0.16)}px Plex`; x.textBaseline = 'middle';
    x.fillStyle = 'rgba(238,243,250,0.95)'; x.fillText('HAIRLINE', w * 0.05, h * 0.3); x.fillText('WIDE OR GROWING', w * 0.05, h * 0.71);
    x.fillStyle = COL.label; x.fillText('→ WATCH IT', w * 0.5, h * 0.3); x.fillStyle = COL.teal; x.fillText('→ YOUR ENGINEER', w * 0.5, h * 0.71);
    x.strokeStyle = 'rgba(143,179,218,0.35)'; x.lineWidth = 2; x.beginPath(); x.moveTo(w * 0.04, h * 0.5); x.lineTo(w * 0.96, h * 0.5); x.stroke(); }, { px: 160, y: 0.005 });
  card.position.set(-0.5, 0.005, 2.15); card.material.opacity = 0; root.add(card);

  // ---------- timing ----------
  const tSkin = at('S33_1', 'skin'), tClose1 = at('S33_3'), tOff = at('S33_5', 'starts'), tIn2 = at('S33_12', 'thickness') - 0.3, tClose2 = at('S33_14');
  const T = {
    rain1: at('S33_2', 'rain'), bad: at('S33_4'), cracks: at('S33_4', 'cracks'), hollow: at('S33_4', 'hollow'), peel: at('S33_4', 'peeling'),
    removed: at('S33_6', 'removed'), conduits: at('S33_7'), tested: at('S33_7', 'tested'), fixed: at('S33_7', 'fixed'),
    meet: at('S33_8', 'meet'), eng: at('S33_8', 'engineer'), crackStart: at('S33_9', 'cracks'), wet: at('S33_10', 'wetted'), how: at('S33_11'),
    coats: at('S33_12', 'coats'), inside: at('S33_12', 'inside'), heavy: at('S33_13', 'heavy'), crooked: at('S33_13', 'crooked'), why: at('S33_14'),
    curing: at('S33_15', 'curing'), damp: at('S33_16', 'damp'), fine: at('S33_17', 'fine'), checks: at('S33_18'),
    edge: at('S33_19', 'straight'), gaps: at('S33_20', 'gaps'), corners: at('S33_21', 'corners'), edges: at('S33_21', 'edges'),
    tap: at('S33_22', 'tap'), tapA: at('S33_23', 'Tap'), knuckles: at('S33_23', 'knuckles'), handle: at('S33_23', 'handle'), dull: at('S33_24', 'dull'), hol2: at('S33_24', 'hollow'),
    chalk: at('S33_25', 'chalk'), fixed2: at('S33_25', 'fixed'), hairline: at('S33_26', 'hairline'), wide: at('S33_27', 'Wide'), eng2: at('S33_27', 'engineer'),
    rain2: at('S33_28', 'rain'), roof: at('S33_29', 'roof'),
  };
  const SA = [-2.3, 1.0], SB = [0.6, 0.85], SH = [HX, HY];
  const toolKeys = [[T.tap, [-2.9, 1.3], 0.6], [T.tapA - 0.1, SA, 1], [T.knuckles, SA, 1], [T.knuckles + 0.5, SB, 1], [T.handle, SB, 1], [T.handle + 0.5, SH, 1], [T.hol2 + 0.15, SH, 1], [T.hol2 + 0.75, [HX - 0.9, HY - 0.45], 0.6]];
  const taps = [[T.tapA + 0.15, 'A'], [T.tapA + 0.6, 'A'], [T.knuckles + 0.6, 'B'], [T.knuckles + 1.05, 'B'], [T.dull, 'H'], [T.hol2, 'H']];
  const bump = (t) => { let b = 0; taps.forEach(([ti]) => { const d = t - ti; if (d > -0.1 && d < 0.12) b = Math.max(b, d < 0 ? 1 + d / 0.1 : 1 - d / 0.12); }); return Math.max(0, b); };

  const setOpG = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = a; } }); };
  // coat state (pure): explode e (0 closed … 1 lifted apart), extra z, shrink, visible
  function coatState(t) {
    if (t < tIn2) {
      const a = prog(t, tSkin - 0.2, 0.9), e = 1 - ease(prog(t, tClose1, 1.3)), r = ease(prog(t, tOff, 1.0)), s = 1 - ease(prog(t, tOff + 0.55, 0.6));
      return { show: a > 0 && s > 0.002, e, extra: (1 - ease(a)) * 1.6 + r * 1.4, s };
    }
    const a = prog(t, tIn2, 1.0), e = 1 - ease(prog(t, tClose2, 1.4));
    return { show: a > 0, e, extra: (1 - ease(a)) * 1.6, s: 1 };
  }

  function update(t) {
    const on = t >= from; root.visible = on; if (!on) return;
    const live = t < to;
    // brick wetness
    { const w = vis(t, T.wet, tIn2 + 0.6, 0.9, 1.2); brickMat.color.copy(brickDry).lerp(brickWet, w * 0.75); }
    // coats (EXPLODE along Z, stepped so every layer shows) + ghost guides
    const cs = coatState(t);
    coats.forEach((c, i) => { const left = lerp(BX0, c.step, cs.e), w = CX1 - left; c.m.visible = cs.show; c.m.scale.set(w / FW, Math.max(0.001, cs.s), 1);
      c.m.position.set((left + CX1) / 2, Y0 + (YT - Y0) / 2 * Math.max(0.001, cs.s), c.z + c.dz * cs.e + cs.extra);
      guides[i].forEach((l) => { const zc = c.z + c.dz * cs.e + cs.extra - 0.03; l.visible = cs.show && cs.e > 0.04 && cs.extra < 0.2; l.position.x = left; l.scale.z = Math.max(0.001, zc - ZF); }); });
    gMat.opacity = 0.45 * cs.e;
    // faults (done badly) + later cracks
    setOpG(cracksBad, vis(t, T.cracks, tOff - 0.4, 0.3, 0.3));
    setOpG(jointCrack, vis(t, T.crackStart, T.wet, 0.4, 0.4));
    setOpG(fineCracks, vis(t, T.fine - 0.1, T.checks + 0.2, 0.5, 0.4));
    setOpG(hairline, vis(t, T.hairline, T.rain2, 0.5, 0.5));
    setOpG(wideCrack, vis(t, T.wide, T.rain2, 0.5, 0.5));
    // hollow patch + void
    { const w1 = vis(t, T.hollow - 0.5, tOff - 0.3, 0.2, 0.2), w2 = vis(t, T.tapA - 0.3, at('S33_26'), 0.2, 0.3);
      const lift = 0.28 * Math.max(vis(t, T.hollow, tOff - 0.6, 0.45, 0.4), vis(t, T.hol2 + 0.25, T.chalk - 0.2, 0.45, 0.45));
      patch.visible = live && Math.max(w1, w2) > 0.5;
      patch.position.set(patch.userData.home.x, patch.userData.home.y, patch.userData.home.z + lift); voidD.visible = patch.visible && lift > 0.02; }
    { const a = vis(t, T.chalk, at('S33_26') + 0.3, 0.5, 0.5); chalkRing.visible = live && a > 0.01; chalkRing.material.opacity = a; chalkRing.scale.setScalar(Math.max(0.001, easeOut(prog(t, T.chalk, 0.5)))); }
    { const a = vis(t, T.peel, tOff - 0.4, 0.4, 0.3); peel.visible = a > 0.01; peel.rotation.x = 0.75 * ease(a); }
    // orange joint
    { const a = vis(t, T.meet, T.wet, 0.6, 0.4); [jointV, jointH].forEach((m) => { m.visible = a > 0.01; }); jointV.scale.set(1, Math.max(0.001, a), 1); jointH.scale.set(Math.max(0.001, a), 1, 1); }
    // services: in the wall from "conduits" on (stay: they are part of the wall, covered by the coats)
    services.forEach((m, i) => { const u = ease(prog(t, T.conduits + (i === 2 ? 0.7 : 0), 0.6)); m.visible = u > 0.001; m.scale.set(1, Math.max(0.001, u), 1); if (!m.userData.home) m.userData.home = m.position.clone(); m.position.y = m.userData.home.y + (1 - u) * (i === 1 ? 0 : 2.2); });
    // dust: on the bare brick once the coats are off, falls on "removed"
    { const show = t > tOff + 0.4 && t < T.removed + 1.2; dust.forEach((d) => { const [h, sp] = d.userData.p; const f = Math.max(0, t - T.removed) * sp; d.visible = show;
      d.position.set(h.x, Math.max(0.02, h.y - 3.2 * f * f), h.z + f * 0.25); d.scale.setScalar(Math.max(0.001, 1 - ease(prog(t, T.removed + 0.6, 0.6)))); }); }
    // mist: wetting, then curing
    { const ma = Math.max(vis(t, T.wet - 0.2, at('S33_11') + 2.0, 0.5, 0.6), vis(t, T.curing, at('S33_17') + 0.3, 0.6, 0.6)); mistMat.opacity = 0.7 * ma;
      mist.forEach((d) => { const [x, y, ph, sp] = d.userData.p; d.visible = ma > 0.01; const f = (((t * sp + ph) % 1) + 1) % 1; d.position.set(x - 0.25 * f, y - 0.15 * f, lerp(-0.9, C2F + 0.06, f)); }); }
    // rain: the three jobs (outside) and the bridge
    { const ra = Math.max(vis(t, T.rain1 - 0.2, tClose1 + 0.6, 0.4, 0.5), vis(t, T.rain2 - 0.3, T.roof + 0.7, 0.4, 0.5)); rainMat.opacity = 0.75 * ra;
      rain.forEach((d) => { const [x, z, ph, sp] = d.userData.p; d.visible = ra > 0.01; const y = 3.3 - ((((t * sp * 2.0 + ph * 3.3) % 3.3) + 3.3) % 3.3); d.position.set(x, y + 0.15, z); }); }
    // straight edge: snaps onto the wall, slides, leaves on "corners"
    { const a = prog(t, T.edge - 0.3, 0.6), out = ease(prog(t, T.corners - 0.2, 0.6)); edge.visible = a > 0 && out < 0.999;
      const x = lerp(-2.0, -0.8, ease(prog(t, T.edge + 0.6, at('S33_20') - T.edge - 0.4))); edge.position.set(x, EY + out * 0.6, EZ + (1 - easeOut(Math.min(1, a))) * 0.9 + out * 0.8); }
    { const a = vis(t, T.gaps, T.corners + 0.2, 0.3, 0.3); gapGlow.visible = a > 0.01; gapGlow.material.opacity = a * (0.85 + 0.15 * Math.sin(t * 9)); }
    cornerL.forEach((g, i) => { const a = vis(t, (i ? T.edges : T.corners) - 0.1, T.tap, 0.4, 0.4); g.visible = a > 0.01; g.children.forEach((m) => (m.material.opacity = a)); });
    // tap tool
    { const ta = vis(t, T.tap, T.chalk + 0.5, 0.4, 0.4); tool.visible = ta > 0.01;
      let p = toolKeys[0][1], dz = 0.6; for (let i = 1; i < toolKeys.length; i++) { const u = ease(prog(t, toolKeys[i - 1][0], Math.max(0.05, toolKeys[i][0] - toolKeys[i - 1][0])));
        if (t >= toolKeys[i - 1][0]) { p = [lerp(toolKeys[i - 1][1][0], toolKeys[i][1][0], u), lerp(toolKeys[i - 1][1][1], toolKeys[i][1][1], u)]; dz = lerp(toolKeys[i - 1][2], toolKeys[i][2], u); } }
      const k = Math.min(1, Math.max(0, (dz - 0.6) / 0.4)), back = lerp(0.6, 0.14 * (1 - bump(t)), k); tool.position.set(p[0], p[1], C2F + 0.03 + back + (1 - ta) * 0.6); }
    // vignette: crooked wall under a heavy coat (S33_13 → S33_14)
    { const a = vis(t, T.heavy - 0.4, T.curing, 0.5, 0.5); vig.visible = a > 0.01; vig.scale.set(1, Math.max(0.001, easeOut(a)), 1); vigPlumb.visible = t > T.crooked - 0.2 && a > 0.5; }
    // printed card
    { const a = vis(t, T.hairline - 0.2, T.rain2, 0.6, 0.5); card.visible = a > 0.01; card.material.opacity = a; }
  }

  // ---------- 2D: callouts on cue ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, P = (x, y, z) => V(X + x, y, z);
    const cs = coatState(t);
    const czOf = (i) => coats[i].z + coats[i].dz * cs.e + cs.extra;
    // S33_1–2: skin (the one orange idea), three jobs
    L(P(0.6, YT - 0.25, czOf(1) + 0.02), { dx: 120, dy: -120 }, 'PLASTER = THE SKIN', { side: 1, hot: true, sub: 'COATS LIFTED APART · NOT TO SCALE' }, vis(t, tSkin + 0.4, at('S33_2', 'protects'), 0.3, 0.3));
    L(P(-2.6, 1.6, ZF + 0.02), { dx: 20, dy: -250 }, 'PROTECTS THE BRICKWORK', { side: 1, num: 1 }, vis(t, at('S33_2', 'brickwork'), tClose1, 0.3, 0.35));
    L(P(0.4, 1.5, czOf(1) + 0.02), { dx: 150, dy: -170 }, 'FLAT FOR PAINT + TILES', { side: 1, num: 2 }, vis(t, at('S33_2', 'flat'), tClose1, 0.3, 0.35));
    L(P(1.6, 0.9, czOf(1) + 0.02), { dx: -60, dy: 150 }, 'OUTSIDE: FIRST DEFENCE VS RAIN', { side: -1, num: 3 }, vis(t, at('S33_2', 'outside'), tClose1 + 0.3, 0.3, 0.35));
    // S33_3: done well
    { const a = vis(t, at('S33_3', 'nobody'), T.bad, 0.3, 0.3); if (a > 0) { const q = env.proj(P(-0.4, 1.3, C2F)); env.tick(q[0] + 260, q[1] - 200, 22, ease(prog(t, at('S33_3', 'nobody'), 0.5)) * a); env.chip('DONE WELL · NOBODY NOTICES', q[0] + 290, q[1] - 200, { kind: 'teal', a, size: 20 }); } }
    // S33_4: done badly (red)
    const badOut = tOff - 0.3;
    L(P(0.8, 1.9, C2F), { dx: 150, dy: -130 }, 'CRACKS', { side: 1, color: COL.red }, vis(t, T.cracks + 0.2, badOut, 0.3, 0.3));
    L(P(HX, HY + 0.1, C2F + 0.3), { dx: 120, dy: -230 }, 'HOLLOW PATCH', { side: 1, color: COL.red, sub: 'NOT BONDED BEHIND' }, vis(t, T.hollow + 0.3, badOut, 0.3, 0.3));
    L(P(-2.3, 0.7, C2F + 0.2), { dx: 80, dy: 150 }, 'PEELING PAINT', { side: 1, color: COL.red }, vis(t, T.peel + 0.3, badOut, 0.3, 0.3));
    // S33_5–7: preparation
    L(P(-0.6, 1.9, ZF + 0.03), { dx: 150, dy: -170 }, 'CLEAN: DUST + LOOSE MORTAR OFF', { side: 1, num: 1 }, vis(t, at('S33_6', 'clean'), T.conduits, 0.3, 0.3));
    { const a = vis(t, T.conduits + 0.4, T.meet - 0.2, 0.3, 0.3); L(P(-2.55, 1.9, -2.19), { dx: 260, dy: -230 }, 'CONDUITS + PIPES IN FIRST', { side: 1, num: 2, sub: 'TESTED · FIXED IN PLACE' }, a);
      if (a > 0) { const q1 = env.proj(P(-2.2, 1.32, -2.17)), q2 = env.proj(P(-1.45, 1.0, -2.18)); env.tick(q1[0] + 26, q1[1] - 26, 16, ease(prog(t, T.tested, 0.5)) * a); env.tick(q2[0] + 26, q2[1] - 20, 16, ease(prog(t, T.fixed, 0.5)) * a); } }
    // S33_8–9: the joint
    { const a = vis(t, T.meet + 0.3, T.wet - 0.2, 0.3, 0.35); L(P(BX1, 1.2, ZF + 0.01), { dx: 150, dy: 110 }, 'BRICK MEETS CONCRETE', { side: 1, hot: true }, a);
      L(P(0.2, YB, ZF + 0.01), { dx: 90, dy: -170 }, 'ASK YOUR ENGINEER', { side: 1, color: COL.teal, sub: 'HOW WILL THIS JOINT BE TREATED?' }, vis(t, T.eng, T.wet - 0.2, 0.3, 0.35));
      L(P(1.72, 1.6, ZF + 0.01), { dx: 200, dy: 40 }, 'CRACKS START HERE', { side: 1, color: COL.red }, vis(t, T.crackStart + 0.2, T.wet - 0.2, 0.3, 0.35)); }
    // S33_10–11: wetting
    L(P(-0.8, 1.7, ZF + 0.02), { dx: 150, dy: -160 }, 'WET THE WALL FIRST', { side: 1, sub: 'DRY BRICK DRINKS THE MIX' }, vis(t, T.wet + 0.4, T.coats - 1.2, 0.3, 0.35));
    { const a = vis(t, T.how, T.coats - 1.2, 0.3, 0.3); const q = env.proj(P(1.4, 0.6, C2F)); env.chip('HOW? ENGINEER / SUPERVISOR', q[0] + 60, q[1] + 60, { kind: 'teal', a, size: 20 }); }
    // S33_12–14: coats lifted apart again — no thicknesses
    L(P(-1.4, YT - 0.3, czOf(0) + 0.02), { dx: 60, dy: -150 }, 'BASE COAT', { side: 1, num: 1 }, vis(t, T.coats - 0.2, T.heavy - 0.4, 0.3, 0.3));
    L(P(0.4, YT - 0.3, czOf(1) + 0.02), { dx: 180, dy: -110 }, 'FINISH COAT', { side: 1, num: 2 }, vis(t, T.coats + 0.1, T.heavy - 0.4, 0.3, 0.3));
    L(P(1.3, 1.1, czOf(1) + 0.02), { dx: 180, dy: 80 }, 'HOW THICK · HOW MANY COATS', { side: 1, hot: true, sub: 'DEPENDS ON THE WALL · INSIDE OR OUTSIDE' }, vis(t, at('S33_12', 'depend'), T.heavy - 0.4, 0.3, 0.3));
    L(P(-6.4 - VL / 2, 1.2, -2.25), { dx: 30, dy: -160 }, 'HEAVY COAT', { side: 1, color: COL.red, sub: 'HIDES A CROOKED WALL' }, vis(t, T.crooked, T.curing - 0.3, 0.3, 0.35));
    { const a = vis(t, T.why, T.curing - 0.3, 0.3, 0.3); const q = env.proj(P(-6.4, 0.2, -2.0)); env.chip('ASK WHY IT IS NEEDED', q[0] + 90, q[1] + 70, { kind: 'teal', a, size: 20 }); }
    // S33_15–17: curing
    L(P(-0.2, 1.8, C2F + 0.02), { dx: 150, dy: -170 }, 'KEEP IT DAMP · CURE', { side: 1, color: COL.teal, sub: 'WHILE IT GAINS STRENGTH' }, vis(t, T.curing + 0.3, T.fine - 0.3, 0.3, 0.3));
    L(P(-2.4, 1.8, C2F + 0.02), { dx: 260, dy: -190 }, 'SKIPPED CURING → FINE CRACKS', { side: 1, color: COL.red }, vis(t, T.fine + 0.3, T.checks + 0.2, 0.3, 0.3));
    // S33_18–21: straight edge (the one orange idea), gap, corners
    L(edge.position.clone().add(V(X + 0.6, 0.04, 0)), { dx: 120, dy: -150 }, 'LONG STRAIGHT EDGE', { side: 1, hot: true }, vis(t, T.edge + 0.4, T.gaps, 0.3, 0.3));
    L(P(-0.85, EY - 0.1, C2F + 0.02), { dx: 140, dy: -170 }, 'BIG GAP = NOT FLAT', { side: 1, color: COL.red }, vis(t, T.gaps + 0.3, T.corners, 0.3, 0.3));
    { const a = vis(t, T.corners + 0.2, T.tap - 0.2, 0.3, 0.3); L(P(CX1, 1.4, C2F + 0.02), { dx: 120, dy: 120 }, 'CORNERS + EDGES', { side: 1, sub: 'STRAIGHT AND SHARP' }, a);
      if (a > 0) { const q1 = env.proj(P(CX1, 2.0, C2F)), q2 = env.proj(P(-1.0, YT, C2F)); env.tick(q1[0] + 30, q1[1], 18, ease(prog(t, at('S33_21', 'straight'), 0.5)) * a); env.tick(q2[0], q2[1] - 30, 18, ease(prog(t, at('S33_21', 'sharp'), 0.5)) * a); } }
    // S33_22–25: tap test
    taps.forEach(([ti, k]) => { const s = k === 'A' ? SA : k === 'B' ? SB : SH; env.ring(P(s[0], s[1], C2F), t, ti, k === 'H' ? COL.red : COL.orange, 10, 80); });
    L(P(SA[0], SA[1] + 0.2, C2F + 0.1), { dx: 120, dy: -190 }, 'TAP TEST', { side: 1, hot: true, sub: 'KNUCKLES OR A WOODEN HANDLE' }, vis(t, T.tapA + 0.3, T.dull - 0.2, 0.3, 0.3));
    L(P(HX + 0.2, HY + 0.2, C2F + 0.35), { dx: 170, dy: -200 }, 'DULL, HOLLOW = NOT BONDED', { side: 1, color: COL.red }, vis(t, T.hol2 + 0.3, T.chalk, 0.3, 0.3));
    { const a = vis(t, T.chalk + 0.3, at('S33_26'), 0.3, 0.3); L(P(HX + 0.38, HY - 0.1, C2F + 0.04), { dx: 170, dy: 120 }, 'MARK WITH CHALK', { side: 1, color: COL.teal, sub: 'FIX BEFORE PAINTING' }, a);
      if (a > 0) { const q = env.proj(P(HX, HY, C2F)); env.tick(q[0] + 70, q[1] - 70, 20, ease(prog(t, T.fixed2, 0.5)) * a); } }
    // S33_26–27: cracks on the wall (card printed on the table)
    L(P(1.0, 1.9, C2F + 0.02), { dx: 160, dy: -180 }, 'HAIRLINE · WATCH', { side: 1 }, vis(t, T.hairline + 0.3, T.rain2 - 0.2, 0.3, 0.3));
    L(P(1.55, 1.6, C2F + 0.02), { dx: 200, dy: -40 }, 'WIDE / GROWING → ENGINEER', { side: 1, color: COL.teal }, vis(t, T.eng2 - 0.2, T.rain2 - 0.2, 0.3, 0.3));
    // S33_28–29: bridge
    L(P(0.0, 1.6, C2F + 0.02), { dx: 170, dy: -170 }, 'RAIN STAYS OFF THE WALL', { side: 1 }, vis(t, T.rain2 + 0.2, to - 0.6, 0.3, 0.4));
    { const a = vis(t, at('S33_29', 'Waterproofing'), to - 0.5, 0.3, 0.4); const q = env.proj(P(2.6, 0.3, -1.0)); env.chip('NEXT · WATERPROOFING: FLOORS + ROOF', q[0] + 40, q[1] + 40, { a, size: 20 }); }
  }

  return {
    from, to, update, draw,
    verbs: ['EXPLODE', 'SNAP', 'PRINT'],
    keys: [
      K(from, 33, { dx: -0.4, fy: 1.2, fz: -2.0, yaw: -26, pitch: 25, dist: 22, tx: 1180, ty: 560 }),
      K(tSkin, 33, { dx: -0.3, fy: 1.2, fz: -1.6, yaw: -30, pitch: 24, dist: 19.5, tx: 1180, ty: 570 }),
      K(at('S33_2', 'outside'), 33, { dx: -0.1, fy: 1.2, fz: -1.6, yaw: -29, pitch: 23.5, dist: 18.8, tx: 1180, ty: 570 }),
      K(tClose1, 33, { dx: -0.3, fy: 1.25, fz: -2.0, yaw: -26, pitch: 24, dist: 19, tx: 1180, ty: 570 }),
      K(T.bad + 0.6, 33, { dx: -0.4, fy: 1.25, fz: -2.0, yaw: -25, pitch: 23.5, dist: 17.5, tx: 1180, ty: 575 }),
      K(tOff, 33, { dx: -0.5, fy: 1.2, fz: -2.0, yaw: -27, pitch: 24, dist: 19.5, tx: 1180, ty: 570 }),
      K(T.conduits, 33, { dx: -1.4, fy: 1.3, fz: -2.1, yaw: -27, pitch: 23, dist: 16.5, tx: 1180, ty: 575 }),
      K(T.meet, 33, { dx: 0.9, fy: 1.55, fz: -2.1, yaw: -24, pitch: 22, dist: 16, tx: 1160, ty: 560 }),
      K(at('S33_9'), 33, { dx: 1.1, fy: 1.6, fz: -2.1, yaw: -23, pitch: 22, dist: 15, tx: 1160, ty: 560 }),
      K(T.wet - 0.3, 33, { dx: -0.5, fy: 1.25, fz: -2.0, yaw: -27, pitch: 24, dist: 19, tx: 1180, ty: 570 }),
      K(tIn2 + 0.3, 33, { dx: -0.7, fy: 1.25, fz: -1.4, yaw: -32, pitch: 24, dist: 19.5, tx: 1190, ty: 570 }),
      K(T.heavy - 0.2, 33, { dx: -6.0, fy: 0.85, fz: -2.0, yaw: -42, pitch: 20, dist: 12.5, tx: 1150, ty: 590 }),
      K(T.why + 0.6, 33, { dx: -5.9, fy: 0.85, fz: -2.0, yaw: -41, pitch: 20, dist: 12, tx: 1150, ty: 590 }),
      K(T.curing - 0.1, 33, { dx: -0.5, fy: 1.25, fz: -2.0, yaw: -27, pitch: 24, dist: 19, tx: 1180, ty: 570 }),
      K(T.fine, 33, { dx: -1.4, fy: 1.4, fz: -2.0, yaw: -27, pitch: 23, dist: 16.5, tx: 1180, ty: 575 }),
      K(T.edge - 0.4, 33, { dx: -0.9, fy: 1.45, fz: -2.0, yaw: -26, pitch: 23, dist: 16, tx: 1180, ty: 570 }),
      K(T.corners, 33, { dx: 0.2, fy: 1.35, fz: -2.0, yaw: -26, pitch: 23.5, dist: 18, tx: 1180, ty: 570 }),
      K(T.tap, 33, { dx: -0.9, fy: 1.25, fz: -2.0, yaw: -26, pitch: 23, dist: 16, tx: 1180, ty: 575 }),
      K(T.hol2, 33, { dx: -0.8, fy: 1.2, fz: -2.0, yaw: -25, pitch: 23, dist: 14.5, tx: 1170, ty: 580 }),
      K(T.hairline - 0.3, 33, { dx: 0.1, fy: 0.6, fz: 0.4, yaw: -22, pitch: 38, dist: 21, tx: 1180, ty: 560 }),
      K(T.rain2 - 0.2, 33, { dx: 0.6, fy: 1.1, fz: -1.4, yaw: -27, pitch: 27, dist: 25, tx: 1190, ty: 560 }),
      K(Math.max(T.rain2 + 1.4, to - 0.2), 33, { dx: 1.4, fy: 1.0, fz: -1.2, yaw: -27, pitch: 28, dist: 27, tx: 1190, ty: 560 }),
    ],
    heads: [
      [from, 'Plaster is the *skin*.', 'It protects the brickwork, gives a flat surface, and keeps rain off.'],
      [tClose1, 'Done well, nobody *notices*.', 'Done badly: cracks, hollow patches, peeling paint.'],
      [at('S33_5'), 'Before the first *trowel*.', 'A clean wall. Conduits and pipes in, tested, fixed.'],
      [at('S33_8'), 'Where two materials *meet*.', 'Ask your engineer how that joint will be treated.'],
      [at('S33_10'), 'Wet the wall *first*.', "So the dry brick doesn't suck water out of the mix."],
      [at('S33_12'), 'Coats depend on the *wall*.', "Inside or outside. Don't accept a heavy coat that hides a crooked wall."],
      [at('S33_15'), 'Then keep it *damp*.', 'Skipping curing is a common cause of fine cracks.'],
      [at('S33_18'), 'Check with a straight *edge*.', 'Big gaps mean it is not flat. Corners straight and sharp.'],
      [at('S33_22'), 'Tap before you *pay*.', 'A dull, hollow sound: not bonded. Chalk it, fix it before painting.'],
      [at('S33_26'), 'Hairline or *wide*?', 'Hairlines can appear as walls dry. Wide or growing: your engineer.'],
      [at('S33_28'), 'Next: keep water *out*.', 'Plaster keeps rain off the walls. Waterproofing keeps it out of floors and roof.'],
    ],
    figs: [
      [from, 'Wall · brickwork, concrete column and beam, plaster coats · not to scale'],
      [at('S33_5'), 'Preparing the wall before plaster · not to scale'],
      [at('S33_12'), 'Plaster coats lifted apart · no thicknesses shown · not to scale'],
      [at('S33_18'), 'Checks before you pay for plastering · not to scale'],
      [at('S33_26'), 'Cracks: watch it, or call your engineer'],
    ],
    notes: [
      [at('S33_6'), at('S33_8'), '[WALL PREPARATION: CONFIRM WITH YOUR ENGINEER]'],
      [at('S33_8'), at('S33_10'), '[JOINT TREATMENT: CONFIRM WITH YOUR ENGINEER]'],
      [at('S33_10'), at('S33_12'), '[WETTING METHOD: CONFIRM WITH YOUR ENGINEER]'],
      [at('S33_12'), at('S33_15'), '[MIX, THICKNESS + NUMBER OF COATS: CONFIRM WITH YOUR ENGINEER]'],
      [at('S33_15'), at('S33_18'), '[CURING METHOD + DURATION: CONFIRM WITH YOUR ENGINEER]'],
      [at('S33_26'), at('S33_28'), '[CRACK LIMITS: CONFIRM WITH YOUR ENGINEER]'],
    ],
    words: ['skin', 'trowel', 'joint', 'wetted', 'coats', 'curing', 'straight', 'tap', 'hollow', 'chalk', 'engineer'],
  };
}
