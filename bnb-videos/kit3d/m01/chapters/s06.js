// S06 · Encumbrance and the advocate check (lead verb HOLD, support UNFOLD + SNAP). Script: scripts/M01/part_2.md § S06.
// Station 06 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (all on the narrator's word via env.tl):
//   S06_1–3   calm hold on the plot (timber pegs) with the two title documents standing beside it ("look fine")
//   S06_4–7   "hidden burden": claim tags rise out of the soil on posts — ENCUMBRANCE (orange, the idea), then LOAN, MORTGAGE, COURT CASE, CLAIM
//   S06_8     red printed arrow: an uncleared burden follows the property to the buyer
//   S06_9–13  the sample encumbrance certificate UNFOLDs; rows light as named (sale / mortgage / gift / release); repaid loan → teal link to release
//   S06_14–18 orange "registered entries only"; two ghost cards rise beside it (pending court case, unregistered agreement) — not on it
//   S06_19–20 a period bracket printed in front grows back from TODAY (no numbers); teal: how many years → your advocate
//   S06_21–24 read together: orange chain printed under the three papers; teal checklist (names chain · survey no. + area · mortgage released)
//   S06_25–29 the set folds flat and SNAPs into one pile for YOUR advocate (seller's advocate crossed red); the written opinion unfolds, teal stamp;
//             the token / advance boom stays down until the opinion, then lifts
//   S06_30–32 a small orange fee block vs the whole plot; teal "protected" ticks
//   S06_33–34 the burden tags lift off the plot (clear); the question turns to building
// After its window the station keeps the plot, the paper pile, the opinion sheet and the token blocks; tags, arrows, ghosts and callouts are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis, FONT } = env;
  const { span, block, unfoldSheet, sheetPoint, printPlane, printText, printLine, flowLine, snap, ease, easeOut, clamp01, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const timberMat = std(PP.timber, 0.8), steelMat = std(PP.steel, 0.55, { metalness: 0.35 });
  const slateMat = std('#33465F', 0.75), ghostMat = std('#2A3B52', 0.85, { transparent: true, opacity: 0.82 });
  const ink = (a) => `rgba(21,21,21,${a})`;
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };
  const grow = (o, u) => { o.visible = u > 0.001; o.scale.setScalar(Math.max(0.001, easeOut(clamp01(u)))); };
  const op = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = a; } }); };
  const sampleDoc = (title, sub) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.075)}px ${FONT.mono}`; x.fillText(title, w * 0.1, h * 0.15);
    if (sub) { x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.045)}px ${FONT.mono}`; x.fillText(sub, w * 0.1, h * 0.22); }
    for (let i = 0; i < 8; i++) { x.fillStyle = ink(0.18); x.fillRect(w * 0.1, h * (0.3 + i * 0.07), w * (0.8 - (i % 3) * 0.12), h * 0.022); }
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.038)}px ${FONT.mono}`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.1, h * 0.94); };

  // ---------- claim tag: a card hanging from a timber post (canvas text on a slate card; never coplanar: face 0.017 in front of the body) ----------
  const mkCard = (text, w, h, bodyMat, dashed = false) => {
    const g = new THREE.Group(); const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.03), bodyMat); body.castShadow = true; g.add(body);
    const c = document.createElement('canvas'); c.width = Math.round(w * 300); c.height = Math.round(h * 300); const x = c.getContext('2d');
    x.strokeStyle = 'rgba(238,243,250,0.9)'; x.lineWidth = 6; if (dashed) x.setLineDash([22, 14]); x.strokeRect(12, 12, c.width - 24, c.height - 24); x.setLineDash([]);
    let fs = Math.round(c.height * 0.4); x.font = `600 ${fs}px ${FONT.mono}`; const mw = x.measureText(text).width; if (mw > c.width * 0.84) fs = Math.floor(fs * (c.width * 0.84) / mw);
    x.font = `600 ${fs}px ${FONT.mono}`; x.fillStyle = '#EEF3FA'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, c.width / 2, c.height / 2 + 2);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    face.position.z = 0.017; g.add(face); return { g, body };
  };
  const mkTag = (text, w, h, postH, bodyMat, dashed) => { const g = new THREE.Group(); g.add(block(0.055, postH, 0.055, timberMat, { r: 0.01, at: V(0, postH / 2, 0) }));
    const c = mkCard(text, w, h, bodyMat, dashed); c.g.position.set(w / 2 + 0.03, postH - h / 2 - 0.04, 0); g.add(c.g); return { g, body: c.body, top: postH }; };

  // ---------- layout (x offsets from X) ----------
  const PL = { x: -6.0, z: -2.3 };                            // the plot
  const TD = [{ x: -2.75, z: -1.45 }, { x: -1.65, z: -1.45 }]; // title documents
  const ECP = { x: 0.95, z: -1.5 };                           // encumbrance certificate
  const GH = { x: 2.55 };                                     // ghost cards (not on the certificate)
  const PILE = { x: 4.9, z: -1.05 }, OPN = { x: 6.45, z: -1.35 }, TOK = { x: 8.35, z: -1.9 };

  // plot: soil + grass, timber pegs + string
  const plot = new THREE.Group(); plot.position.set(PL.x, 0, PL.z); root.add(plot);
  plot.add(span(-2.2, 2.2, 0, 0.14, -1.5, 1.5, MAT.soilSide, 0.03), span(-2.12, 2.12, 0.14, 0.18, -1.42, 1.42, MAT.grass, 0.02));
  const PG = [[-1.95, -1.25], [1.95, -1.25], [1.95, 1.25], [-1.95, 1.25]];
  PG.forEach(([x, z]) => plot.add(block(0.07, 0.42, 0.07, timberMat, { r: 0.01, at: V(x, 0.39, z) })));
  PG.forEach(([a, b], i) => { const [c, d] = PG[(i + 1) % 4]; const l = Math.hypot(c - a, d - b); const m = new THREE.Mesh(new THREE.BoxGeometry(l, 0.012, 0.012), std(PP.mortar, 0.9)); m.position.set((a + c) / 2, 0.5, (b + d) / 2); m.rotation.y = -Math.atan2(d - b, c - a); plot.add(m); });

  // the claim tags (rise out of the soil): ENCUMBRANCE first, then its kinds
  const TAGS = [
    { s: 'ENCUMBRANCE', x: -0.95, z: 0.15, w: 1.75, h: 0.5, ph: 1.75, t: () => at('S06_4', 'burden') },
    { s: 'LOAN', x: -1.85, z: -0.85, w: 1.0, h: 0.38, ph: 1.25, t: () => at('S06_6', 'loan') },
    { s: 'MORTGAGE', x: -0.35, z: -1.0, w: 1.35, h: 0.38, ph: 1.05, t: () => at('S06_7', 'mortgage') },
    { s: 'COURT CASE', x: 0.95, z: -0.5, w: 1.5, h: 0.38, ph: 1.5, t: () => at('S06_7', 'court') },
    { s: 'CLAIM', x: 1.0, z: 0.85, w: 0.95, h: 0.38, ph: 0.95, t: () => at('S06_7', 'claim') },
  ];
  const tags = TAGS.map((d, i) => { const tg = mkTag(d.s, d.w, d.h, d.ph, i === 0 ? slateMat : slateMat.clone(), false); tg.g.position.set(d.x, 0.18, d.z); plot.add(tg.g); return Object.assign(tg, d, { t0: d.t() }); });
  const tClear = at('S06_33', 'clear');

  // red printed arrow (front row): an uncleared burden follows the property to the buyer
  const ZF = 1.75;
  const follow = new THREE.Group(); root.add(follow);
  follow.add(flowLine([V(PL.x + 0.6, 0.006, ZF), V(PL.x + 2.4, 0.006, ZF), V(-2.6, 0.006, ZF)], { color: PAL.red, width: 0.07, dash: 0.22, gap: 0.12, normal: V(0, 1, 0), arrows: 2 }));
  { const tb = printText('THE BUYER · YOU', { size: 0.3, weight: 600, spacing: 0.12, color: PAL.ink, align: 'left' }); tb.position.set(-2.4 + tb.userData.w / 2, 0.006, ZF); follow.add(tb); }

  // title documents (standing from the start: "they look fine")
  const titles = TD.map((p, i) => { const s = unfoldSheet({ w: 0.9, h: 1.2, angle: 72, base: 0.38, px: 230, draw: sampleDoc(i ? 'SALE DEED' : 'MOTHER DEED', 'TITLE DOCUMENT') }); s.position.set(p.x, 0, p.z); root.add(s); return s; });

  // the encumbrance certificate (sample): rows sale / mortgage / gift / release / sale, blank dates and parties (no numbers)
  const ROWS = ['SALE', 'MORTGAGE', 'GIFT', 'RELEASE', 'SALE'], RY = [0.36, 0.45, 0.54, 0.63, 0.72], RH = 0.085;
  const ec = unfoldSheet({ w: 1.7, h: 2.2, angle: 0, base: 0.5, px: 300, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h);
    x.fillStyle = ink(0.88); x.font = `700 ${Math.round(h * 0.046)}px ${FONT.mono}`; x.fillText('ENCUMBRANCE', w * 0.08, h * 0.1); x.fillText('CERTIFICATE', w * 0.08, h * 0.155);
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.03)}px ${FONT.mono}`; x.fillText('REGISTERED TRANSACTIONS · PERIOD ASKED FOR', w * 0.08, h * 0.205);
    x.strokeStyle = ink(0.55); x.lineWidth = 2; x.strokeRect(w * 0.06, h * 0.25, w * 0.88, h * 0.52);
    x.fillStyle = ink(0.6); x.font = `600 ${Math.round(h * 0.028)}px ${FONT.mono}`; x.fillText('DATE', w * 0.09, h * 0.295); x.fillText('TRANSACTION', w * 0.3, h * 0.295); x.fillText('PARTIES', w * 0.7, h * 0.295);
    x.beginPath(); x.moveTo(w * 0.06, h * 0.315); x.lineTo(w * 0.94, h * 0.315); x.moveTo(w * 0.27, h * 0.25); x.lineTo(w * 0.27, h * 0.77); x.moveTo(w * 0.66, h * 0.25); x.lineTo(w * 0.66, h * 0.77); x.stroke();
    ROWS.forEach((r, i) => { const y = h * RY[i]; x.fillStyle = ink(0.18); x.fillRect(w * 0.09, y - h * 0.008, w * 0.14, h * 0.016); x.fillRect(w * 0.7, y - h * 0.008, w * 0.2, h * 0.016);
      x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.036)}px ${FONT.mono}`; x.fillText(r, w * 0.3, y + h * 0.012);
      if (i < ROWS.length - 1) { x.strokeStyle = ink(0.18); x.lineWidth = 1.5; x.beginPath(); x.moveTo(w * 0.06, y + h * 0.045); x.lineTo(w * 0.94, y + h * 0.045); x.stroke(); } });
    for (let i = 0; i < 3; i++) { x.fillStyle = ink(0.16); x.fillRect(w * 0.08, h * (0.81 + i * 0.035), w * (0.78 - i * 0.15), h * 0.014); }
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.03)}px ${FONT.mono}`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.08, h * 0.955); } });
  ec.position.set(ECP.x, 0, ECP.z); root.add(ec);
  const rowQuad = (i, inset = 0) => { const v0 = 1 - (RY[i] + RH / 2) + inset, v1 = 1 - (RY[i] - RH / 2) - inset; return [[0.07, v0], [0.93, v0], [0.93, v1], [0.07, v1]].map(([u, v]) => env.proj(sheetPoint(ec, u, v, 0.03))); };

  // ghost cards: what may not appear (rise through the table beside the certificate)
  const ghosts = [['COURT CASE · PENDING', -1.15, 0.95, 'court'], ['UNREGISTERED AGREEMENT', -2.05, 1.8, 'unregistered']].map(([s, z, ph, w]) => {
    const tg = mkTag(s, 1.95, 0.42, ph, ghostMat, true); tg.g.position.set(GH.x, 0, z); root.add(tg.g); return Object.assign(tg, { t0: at('S06_17', w) }); });

  // period bracket printed in front: base line with plain ticks (no numbers), TODAY at the right; the bracket grows back in time (orange, then calm)
  const ZT = 1.75, TX0 = 0.3, TX1 = 4.3;
  const tline = new THREE.Group(); root.add(tline);
  tline.add(printLine(TX0, ZT, TX1, ZT, 0.035, PAL.ink, 0.999, 0.005));
  for (let i = 0; i <= 8; i++) { const xx = lerp(TX0, TX1, i / 8); tline.add(printLine(xx, ZT - 0.12, xx, ZT + 0.12, 0.025, PAL.ink, 0.999, 0.005)); }
  { const td = printText('TODAY', { size: 0.26, weight: 600, spacing: 0.14, color: PAL.ink }); td.position.set(TX1, 0.006, ZT + 0.5); tline.add(td);
    const pc = printText('PERIOD COVERED', { size: 0.24, weight: 500, spacing: 0.14, color: PP.label, align: 'left' }); pc.position.set(TX0 + pc.userData.w / 2, 0.006, ZT - 0.75); tline.add(pc); }
  const mkBr = (color, w) => { const g = new THREE.Group(); g.position.set(TX1, 0, 0); const L = TX1 - TX0;
    g.add(printLine(-L, ZT - 0.42, 0, ZT - 0.42, w, color, 0.999, 0.007), printLine(-L, ZT - 0.58, -L, ZT - 0.26, w, color, 0.999, 0.007), printLine(-0.001, ZT - 0.58, 0, ZT - 0.26, w, color, 0.999, 0.007)); root.add(g); return g; };
  const brO = mkBr(PP.orange, 0.07), brC = mkBr(PAL.ink, 0.045);

  // chain printed under the three papers (orange on "chain", then calm)
  const ZC = -0.74;
  const chainO = flowLine([V(TD[0].x, 0.006, ZC), V(TD[1].x, 0.006, ZC), V(ECP.x, 0.006, ZC)], { color: PP.orange, width: 0.06, dash: 0.2, gap: 0.1, normal: V(0, 1, 0), arrows: 2 }); root.add(chainO);
  const chainC = flowLine([V(TD[0].x, 0.006, ZC), V(TD[1].x, 0.006, ZC), V(ECP.x, 0.006, ZC)], { color: PAL.ink, width: 0.04, dash: 0.2, gap: 0.1, normal: V(0, 1, 0), arrows: 2 }); root.add(chainC);

  // pile targets for "hand the full set" (fold flat, slide, stack)
  const SET = [titles[0], titles[1], ec]; const setHome = SET.map((s) => s.position.clone());
  const tSet = at('S06_26', 'full');

  // written title opinion (unfolds) + token / advance blocks behind a boom that lifts after the opinion
  const opinion = unfoldSheet({ w: 1.0, h: 1.35, angle: 0, base: 0.4, px: 240, draw: (x, w, h) => { sampleDoc('TITLE OPINION', 'WRITTEN · BY YOUR ADVOCATE')(x, w, h);
    x.strokeStyle = ink(0.5); x.lineWidth = 2; x.beginPath(); x.moveTo(w * 0.5, h * 0.86); x.lineTo(w * 0.9, h * 0.86); x.stroke(); } });
  opinion.position.set(OPN.x, 0, OPN.z); root.add(opinion);
  const tokens = [0, 1].map((i) => { const b = block(0.6, 0.2, 0.6, MAT.budget[0], { r: 0.025, at: V(TOK.x, 0.1 + i * 0.22, TOK.z) }); root.add(b); return b; });
  const boom = new THREE.Group(); boom.position.set(TOK.x - 0.85, 0.5, TOK.z + 0.75); root.add(boom);
  const boomPost = block(0.12, 0.62, 0.12, steelMat, { r: 0.02, at: V(TOK.x - 0.85, 0.31, TOK.z + 0.75) }); root.add(boomPost);
  boom.add(block(1.75, 0.07, 0.07, steelMat, { r: 0.015, at: V(0.9, 0.05, 0) }));
  const tOpinion = at('S06_29', 'opinion'), tLift = Math.max(tOpinion + 1.4, tl.end('S06_29') - 0.4);

  // the fee: a small block in the front row (orange while it is the idea), next to the whole plot
  const feeMats = [M.orange, MAT.budget[0]];
  const fee = block(0.3, 0.3, 0.3, M.orange, { r: 0.03, at: V(PILE.x, 0.15, 1.55) }); root.add(fee);
  const tFee = at('S06_30', 'fee');

  function update(t) {
    const on = t >= from;
    plot.visible = on;
    // tags rise out of the soil; ENCUMBRANCE is orange while it is the idea; all lift away on "clear"
    const cu = ease(prog(t, tClear, 1.1));
    // the tags sink into the soil while the camera works on the certificate (keeps them out of the text column), and rise again before "clear"
    const sk = ease(prog(t, at('S06_9'), 0.8)) * (1 - ease(prog(t, at('S06_33') - 1.2, 0.8)));
    tags.forEach((g, i) => { const u = prog(t, g.t0, 0.75); g.g.visible = on && u > 0 && cu < 0.999 && sk < 0.999; if (!g.g.visible) return;
      const y = 0.18 - (g.top + 0.3) * (1 - easeOut(Math.min(1, u / 0.85))) - (u > 0.85 && u < 1 ? 0.02 * Math.sin(Math.PI * (u - 0.85) / 0.15) : 0);
      g.g.position.y = y - (g.top + 0.3) * sk + 2.4 * cu; g.g.scale.setScalar(Math.max(0.001, 1 - cu));
      if (i === 0) g.body.material = t >= at('S06_5', 'encumbrance') && t < at('S06_8') ? M.orange : slateMat; });
    // red follow arrow
    op(follow, on ? vis(t, at('S06_8', 'follow'), at('S06_9') + 0.5, 0.5, 0.5) : 0);
    // title documents: standing from the start
    titles.forEach((s, i) => { if (t < tSet) { grow(s, on ? prog(t, from + 0.1 + i * 0.12, 0.5) : 0); } });
    // certificate unfolds on "certificate"
    if (t < tSet) { grow(ec, on ? prog(t, at('S06_10', 'certificate') - 0.25, 0.4) : 0); setAngle(ec, 80 * ease(prog(t, at('S06_10', 'certificate'), 0.9))); }
    // hand the full set: fold flat, slide to the pile, stack
    SET.forEach((s, i) => { if (t < tSet) { if (i < 2) setAngle(s, 72); s.position.copy(setHome[i]); s.rotation.y = 0; return; }
      const u = ease(prog(t, tSet + i * 0.15, 1.2)); const a0 = i < 2 ? 72 : 80; setAngle(s, a0 * (1 - Math.min(1, u * 1.6))); s.visible = on; s.scale.setScalar(1);
      s.position.set(lerp(setHome[i].x, PILE.x, u), 0.032 * i * u + 0.06 * Math.sin(Math.PI * u), lerp(setHome[i].z, PILE.z, u)); s.rotation.y = (i - 1) * 0.07 * u; });
    // ghost cards: rise on their words, sink once the papers are read together
    ghosts.forEach((g) => { const u = prog(t, g.t0, 0.8), d = ease(prog(t, at('S06_19'), 0.8)); g.g.visible = on && u > 0 && d < 0.999; if (!g.g.visible) return;
      g.g.position.y = -(g.top + 0.3) * (1 - easeOut(u)) - (g.top + 0.3) * d; });
    // period bracket
    { const a = on ? vis(t, at('S06_19') - 0.2, at('S06_21') + 0.3, 0.5, 0.6) : 0; op(tline, a); const g = ease(prog(t, at('S06_19', 'long'), 1.4));
      const hot = t < at('S06_21'); [brO, brC].forEach((b, k) => { op(b, a * ((k === 0) === hot ? 1 : 0)); b.scale.x = Math.max(0.001, 0.12 + 0.88 * g); }); }
    // chain
    { const a = on ? vis(t, at('S06_22', 'chain') - 0.2, tSet, 0.4, 0.4) : 0; const hot = t < at('S06_23'); op(chainO, hot ? a : 0); op(chainC, hot ? 0 : a); }
    // opinion + tokens + boom
    grow(opinion, on ? prog(t, at('S06_29', 'written') - 0.25, 0.4) : 0); setAngle(opinion, 78 * ease(prog(t, at('S06_29', 'written'), 0.9)));
    tokens.forEach((b, i) => { const u = prog(t, at('S06_29', 'token') - 0.6 + i * 0.12, 0.5); b.visible = on && u > 0; if (b.visible) snap(b, u, { drop: 0.7, settle: 0.02 }); });
    { const u = prog(t, at('S06_29', 'token') - 0.4, 0.5); boom.visible = boomPost.visible = on && u > 0; boomPost.scale.y = Math.max(0.001, easeOut(clamp01(u))); boom.scale.x = Math.max(0.001, easeOut(clamp01(u)));
      boom.rotation.z = 78 * D2R * ease(prog(t, tLift, 1.0)); }
    // fee block
    { const u = prog(t, tFee - 0.1, 0.5); fee.visible = on && u > 0; if (fee.visible) snap(fee, u, { drop: 0.8, settle: 0.02 }); fee.material = t < at('S06_32') ? feeMats[0] : feeMats[1]; }
  }

  // ---------- 2D ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, ctx = env.ctx;
    const P = (x, y, z) => V(X + x, y, z);
    // plot + title documents
    L(P(PL.x - 1.2, 0.5, PL.z + 1.2), { dx: -40, dy: -150 }, 'THE PLOT YOU LIKE', { side: -1 }, vis(t, from + 0.6, at('S06_4'), 0.4, 0.4));
    L(sheetPoint(titles[1], 0.5, 1.0, 0.02), { dx: 60, dy: -120 }, 'TITLE DOCUMENTS', { side: 1, sub: 'LOOK FINE' }, vis(t, at('S06_2') + 0.2, at('S06_4'), 0.4, 0.4));
    // the question: before you pay anything
    env.chip('BEFORE YOU PAY ANYTHING', 1180, 250, { a: vis(t, at('S06_3', 'pay'), at('S06_5'), 0.4, 0.4), size: 18 });
    // encumbrance tag
    { const g = tags[0]; const a = vis(t, at('S06_5', 'encumbrance') + 0.1, at('S06_8'), 0.4, 0.4); if (a > 0) { const p = P(PL.x + g.x + 0.03 + g.w / 2, g.top + 0.18 + 0.05, PL.z + g.z);
      env.ring(p, t, at('S06_5', 'encumbrance'), COL.orange, 12, 90); L(p, { dx: 30, dy: -120 }, 'A BURDEN ON THE PROPERTY', { side: 1, hot: true }, a); } }
    // follows to you (red: not cleared)
    L(P(-3.2, 0.02, ZF), { dx: 40, dy: -110 }, 'NOT CLEARED? IT FOLLOWS TO YOU', { side: 1, color: COL.red }, vis(t, at('S06_8', 'follow') + 0.3, at('S06_9') + 0.4, 0.3, 0.4));
    // certificate + issuing office
    { const a = vis(t, at('S06_10', 'certificate') + 0.5, at('S06_12'), 0.4, 0.4); if (a > 0) { const p = sheetPoint(ec, 0.5, 1.0, 0.02);
      env.ring(env.proj(p), t, at('S06_10', 'certificate') + 0.4, COL.orange, 12, 80); L(p, { dx: 70, dy: -90 }, 'ENCUMBRANCE CERTIFICATE', { side: 1, hot: true, sub: 'SAMPLE' }, a); } }
    { const a = vis(t, at('S06_11', 'sub'), at('S06_12') + 0.4, 0.4, 0.4); L(sheetPoint(ec, 1.0, 0.22, 0.02), { dx: 90, dy: 50 }, "SUB-REGISTRAR'S OFFICE", { side: 1, sub: 'GENERALLY ISSUES IT' }, a);
      L(sheetPoint(ec, 1.0, 0.6, 0.02), { dx: 90, dy: 10 }, 'REGISTERED TRANSACTIONS', { side: 1, sub: 'OVER THE PERIOD YOU ASK FOR' }, vis(t, at('S06_11', 'lists'), at('S06_12') + 0.4, 0.4, 0.4)); }
    // rows light as named (label blue); repaid loan → teal link mortgage → release
    const quad = (pts, fill, stroke, a) => { if (a <= 0.003) return; ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); pts.forEach((q, k) => (k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath();
      ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); };
    const ecUp = t >= at('S06_10', 'certificate') + 0.8 && t < tSet;
    if (ecUp) {
      const rw = [['Sales', 0], ['mortgages', 1], ['gifts', 2], ['releases', 3]];
      rw.forEach(([w, i]) => { const a = vis(t, at('S06_12', w), at('S06_13'), 0.25, 0.35); quad(rowQuad(i), 'rgba(143,179,218,0.28)', COL.label, a); if (i === 0) quad(rowQuad(4), 'rgba(143,179,218,0.28)', COL.label, a); });
      // loan taken and later repaid (S06_13) and "any mortgage should show as released" (S06_24)
      const link = (t0, t1) => { const a1 = vis(t, t0, t1, 0.3, 0.4); if (a1 <= 0) return; quad(rowQuad(1), 'rgba(143,179,218,0.22)', COL.label, a1);
        const a2 = a1 * ease(prog(t, t0 + 0.9, 0.4)); quad(rowQuad(3), 'rgba(43,179,168,0.28)', COL.teal, a2);
        if (a2 > 0) { const m = rowQuad(1), r = rowQuad(3); const p1 = [m[1][0] + 6, (m[1][1] + m[2][1]) / 2], p2 = [r[1][0] + 6, (r[1][1] + r[2][1]) / 2];
          ctx.save(); ctx.globalAlpha = a2; ctx.strokeStyle = COL.teal; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p1[0] + 28, p1[1]); ctx.lineTo(p2[0] + 28, p2[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); ctx.restore();
          L([p2[0] + 28, (p1[1] + p2[1]) / 2], { dx: 70, dy: -10 }, 'LOAN → RELEASED', { side: 1, color: COL.teal }, a2); } };
      link(at('S06_13', 'loan'), at('S06_14')); link(at('S06_24', 'mortgage'), at('S06_25') + 0.3);
    }
    // registered entries only (orange: the idea), ghost cards beside it
    { const a = vis(t, at('S06_15', 'registered'), at('S06_19'), 0.3, 0.4); if (a > 0) { const q = env.proj(sheetPoint(ec, 0.5, 0.62, 0.03)); env.chip('REGISTERED ENTRIES ONLY', q[0], q[1], { kind: 'orange', a, align: 'center', size: 18 }); } }
    ghosts.forEach((g, i) => { const a = vis(t, g.t0 + 0.6, at('S06_19'), 0.35, 0.4); if (a <= 0) return; L(V(X + GH.x + 0.03 + 1.95, g.top - 0.25, g.g.position.z), { dx: 70, dy: -60 - i * 70 }, i ? 'NOT ON IT' : 'MAY NOT APPEAR', { side: 1, sub: i ? 'NOT REGISTERED' : 'PENDING CASES' }, a); });
    { const a = vis(t, at('S06_18', 'starting'), at('S06_19'), 0.3, 0.4); env.chip('STARTING POINT', 1180, 250, { kind: 'label', a, size: 18 }); env.chip('NOT THE FINAL ANSWER', 1430, 250, { kind: 'label', a: a * ease(prog(t, at('S06_18', 'final'), 0.4)), size: 18 }); }
    // period: how many years → your advocate (teal)
    L(P(TX0 + 0.6, 0.02, ZT - 0.42), { dx: -20, dy: -210 }, 'HOW MANY YEARS?', { side: 1, color: COL.teal, sub: 'YOUR ADVOCATE WILL TELL YOU' }, vis(t, at('S06_20', 'advocate'), at('S06_21'), 0.4, 0.4));
    // read together: checklist (teal ticks on their words)
    { const items = [[at('S06_22', 'chain'), 'OWNER NAMES · ONE CLEAN CHAIN'], [at('S06_23', 'match'), 'SURVEY NO. + AREA · MATCH'], [at('S06_24', 'released'), 'ANY MORTGAGE · RELEASED']];
      const a0 = vis(t, at('S06_21') + 0.3, at('S06_25'), 0.4, 0.4);
      items.forEach(([t0, s], i) => { const a = a0 * ease(prog(t, t0 - 0.6, 0.4)); if (a <= 0) return; const y = 250 + i * 52; env.chip(s, 1240, y, { kind: 'label', a, size: 17 }); env.tick(1212, y, 13, ease(prog(t, t0, 0.5)) * a0, COL.teal, 4); }); }
    // the advocate: not the seller's (red), your own (teal); the written opinion (teal stamp)
    { const a = vis(t, at('S06_27'), at('S06_29'), 0.3, 0.4); if (a > 0) { const w = env.chip("SELLER'S ADVOCATE", 1240, 260, { kind: 'red', a, size: 18 }); env.cross(1240 + w + 26, 260, 13, a * ease(prog(t, at('S06_27', 'seller') + 0.2, 0.3)), COL.red); } }
    L(P(PILE.x, 0.12, PILE.z - 0.8), { dx: -30, dy: -150 }, 'YOUR OWN ADVOCATE', { side: 1, color: COL.teal, sub: 'THE FULL SET' }, vis(t, at('S06_28', 'own'), at('S06_30'), 0.3, 0.4));
    { const a = vis(t, tOpinion, at('S06_30'), 0.2, 0.4); if (a > 0) { const q = env.proj(sheetPoint(opinion, 0.72, 0.3, 0.04)); env.ring(q, t, tOpinion, COL.teal, 10, 70); env.tick(q[0], q[1], 20, ease(prog(t, tOpinion, 0.45)) * a, COL.teal, 5);
      L(sheetPoint(opinion, 0.5, 1.0, 0.02), { dx: 40, dy: -110 }, 'WRITTEN TITLE OPINION', { side: 1, color: COL.teal, sub: 'SAMPLE' }, a * ease(prog(t, tOpinion + 0.3, 0.3))); } }
    { const a = vis(t, at('S06_29', 'token'), at('S06_30') + 0.3, 0.3, 0.4); L(V(X + TOK.x, 0.46, TOK.z), { dx: 60, dy: -120 }, 'AGREEMENT · TOKEN', { side: 1, sub: t < tLift + 0.5 ? 'WAIT FOR THE OPINION' : 'AFTER THE OPINION' }, a); }
    // the fee vs the investment
    L(V(X + PILE.x, 0.32, 1.55), { dx: 50, dy: -90 }, 'FEE', { side: 1, hot: t < at('S06_32') }, vis(t, tFee + 0.2, at('S06_32'), 0.3, 0.4));
    L(P(PL.x, 0.5, PL.z + 1.0), { dx: -30, dy: -140 }, "WHAT YOU'RE INVESTING", { side: -1 }, vis(t, at('S06_31', 'investing'), at('S06_32') + 0.4, 0.3, 0.4));
    // protected: teal ticks on the pile and the opinion
    { const a = vis(t, at('S06_32', 'protect'), at('S06_33'), 0.3, 0.4); if (a > 0) { [P(PILE.x, 0.2, PILE.z - 1.0), sheetPoint(opinion, 0.5, 1.0, 0.05)].forEach((p) => { const q = env.proj(p); env.tick(q[0], q[1] - 30, 18, a * ease(prog(t, at('S06_32', 'protect'), 0.5)), COL.teal, 5); }); } }
    // burden check clear (teal) on the plot
    { const a = vis(t, tClear + 0.4, to, 0.4, 0.4); if (a > 0) { const p = P(PL.x, 0.3, PL.z); const q = env.proj(p); env.tick(q[0], q[1] - 40, 22, a, COL.teal, 5);
      L(p, { dx: 60, dy: -150 }, 'BURDEN CHECK CLEAR', { side: 1, color: COL.teal }, a); } }
  }

  return {
    from, to, update, draw,
    verbs: ['HOLD', 'UNFOLD', 'SNAP'],
    keys: [
      K(from, 6, { dx: -4.3, fy: 0.7, fz: PL.z + 0.7, yaw: -26, pitch: 28, dist: 24, tx: 1180, ty: 580 }),
      K(at('S06_2'), 6, { dx: -3.6, fy: 0.7, fz: PL.z + 0.8, yaw: -26, pitch: 27, dist: 22.5, tx: 1180, ty: 590 }),
      K(at('S06_4'), 6, { dx: PL.x + 0.2, fy: 0.9, fz: PL.z + 0.4, yaw: -28, pitch: 26, dist: 19.5, tx: 1170, ty: 600 }),
      K(at('S06_7'), 6, { dx: PL.x + 0.3, fy: 0.9, fz: PL.z + 0.4, yaw: -28, pitch: 25.5, dist: 20.5, tx: 1170, ty: 600 }),
      K(at('S06_8'), 6, { dx: -4.4, fy: 0.5, fz: -0.4, yaw: -24, pitch: 34, dist: 25, tx: 1180, ty: 580 }),
      K(at('S06_9'), 6, { dx: ECP.x, fy: 1.0, fz: ECP.z + 0.4, yaw: -18, pitch: 24, dist: 17, tx: 1170, ty: 580 }),
      K(at('S06_12'), 6, { dx: ECP.x + 0.1, fy: 1.1, fz: ECP.z + 0.4, yaw: -18, pitch: 22, dist: 14.5, tx: 1150, ty: 580 }),
      K(at('S06_14'), 6, { dx: ECP.x + 1.0, fy: 0.9, fz: ECP.z, yaw: -19, pitch: 25, dist: 18.5, tx: 1150, ty: 590 }),
      K(at('S06_18'), 6, { dx: ECP.x + 1.1, fy: 0.9, fz: ECP.z, yaw: -19, pitch: 24.5, dist: 17.5, tx: 1150, ty: 590 }),
      K(at('S06_19'), 6, { dx: 2.2, fy: 0.0, fz: 0.9, yaw: -18, pitch: 46, dist: 18, tx: 1180, ty: 560 }),
      K(at('S06_21'), 6, { dx: -0.9, fy: 0.7, fz: -1.3, yaw: -24, pitch: 29, dist: 19.5, tx: 1180, ty: 590 }),
      K(at('S06_24') + 0.8, 6, { dx: -0.7, fy: 0.7, fz: -1.3, yaw: -24, pitch: 28.5, dist: 18.5, tx: 1180, ty: 590 }),
      K(at('S06_26'), 6, { dx: PILE.x + 0.6, fy: 0.5, fz: -1.4, yaw: -22, pitch: 31, dist: 17.5, tx: 1170, ty: 600 }),
      K(at('S06_29'), 6, { dx: OPN.x + 0.4, fy: 0.6, fz: -1.4, yaw: -22, pitch: 28, dist: 16, tx: 1170, ty: 600 }),
      K(at('S06_30'), 6, { dx: -0.6, fy: 0.3, fz: -0.5, yaw: -20, pitch: 34, dist: 40, tx: 1190, ty: 590 }),
      K(at('S06_32', 'protect'), 6, { dx: -0.3, fy: 0.3, fz: -0.5, yaw: -20, pitch: 33.5, dist: 38, tx: 1190, ty: 590 }),
      K(at('S06_33'), 6, { dx: PL.x + 0.4, fy: 0.8, fz: PL.z + 0.4, yaw: -27, pitch: 28, dist: 21, tx: 1170, ty: 600 }),
      K(Math.max(at('S06_33') + 1.4, tl.end('S06_34') + 0.3), 6, { dx: PL.x + 0.5, fy: 0.8, fz: PL.z + 0.4, yaw: -27, pitch: 28, dist: 20, tx: 1170, ty: 600 }),
    ],
    heads: [
      [from, 'One more *question*.', 'Before you pay anything for the plot.'],
      [at('S06_4'), 'Any hidden *burden*?'],
      [at('S06_5'), 'It is an *encumbrance*.', 'A loan, a mortgage, a court case, or a claim by someone else.'],
      [at('S06_8'), 'It can *follow* you.', "If it isn't cleared before you buy."],
      [at('S06_9'), 'Ask for the *certificate*.', "Generally issued by the sub-registrar's office."],
      [at('S06_12'), 'Every registered *entry*.', 'Sales, mortgages, gifts, releases.'],
      [at('S06_14'), 'Registered entries *only*.', 'A pending court case or an unregistered agreement may not appear.'],
      [at('S06_18'), 'A starting *point*.', 'Not the final answer.'],
      [at('S06_19'), 'A long enough *period*.', 'Your advocate will tell you how many years.'],
      [at('S06_21'), 'Read them *together*.', 'Owner names, survey number, area, releases.'],
      [at('S06_25'), 'Your *own* advocate.', "Not the seller's advocate."],
      [at('S06_29'), 'A written *opinion*.', 'Before you sign an agreement or pay a token.'],
      [at('S06_30'), 'A small *fee*.', "Next to what you're investing."],
      [at('S06_32'), 'Your biggest purchase, *protected*.'],
      [at('S06_33'), 'Can you *build* here?'],
    ],
    figs: [
      [from, 'Station 06 · the plot and its title documents · not to scale'],
      [at('S06_4'), 'Claims tagged on the plot · not to scale'],
      [at('S06_10'), 'Encumbrance certificate · sample, not a real document'],
      [at('S06_19'), 'Period covered · no fixed number of years'],
      [at('S06_21'), 'Title documents read with the certificate · samples'],
      [at('S06_26'), 'Your own advocate, a written opinion, then the token'],
      [at('S06_33'), 'The burden check is clear · not to scale'],
    ],
    notes: [
      [at('S06_10'), at('S06_14'), '[CONFIRM WITH AN ADVOCATE] · EC OFFICE + ENTRIES'],
      [at('S06_15'), at('S06_19'), '[CONFIRM WITH AN ADVOCATE] · WHAT MAY NOT APPEAR'],
      [at('S06_19'), at('S06_21'), '[ASK YOUR ADVOCATE] · PERIOD TO REQUEST'],
      [at('S06_26'), at('S06_30'), '[CONFIRM WITH AN ADVOCATE] · WRITTEN TITLE OPINION'],
    ],
    words: ['burden', 'encumbrance', 'certificate', 'registered', 'advocate', 'opinion'],
  };
}
