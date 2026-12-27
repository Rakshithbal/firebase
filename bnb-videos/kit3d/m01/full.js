// M01 FULL — "How to build a house in Karnataka", 90-min master in the locked BNB Build Line style, palette B · Navy studio.
// ONE framework for all 9 parts: full.html?part=N loads ../../m01/partN/timing.json and the chapters chapters/sNN.js for that part's 5 segments
// (a missing or broken chapter file is skipped: its station shows an empty, calm hold with chrome + captions).
// World: one long navy Build Line table (buildline.js + palettes.js, read-only), printed track with stations 01–45; station NN always sits at
// x = (NN − 1) · SP, so all 9 parts form one continuous line and the camera travels along it. 0 .. timing.open = calm navy hold on the first
// station (replaced in the edit by the Blender cinematic opener; the hold ends exactly on the first segment's framing so the cut matches).
// Frame (Swiss + manual): top rail, NN/ + segment title, Inter 800 headline with one orange word, deck, verb chips, [confirm …] notes, bottom band
// with FIG. NN caption + 45 station ticks, BNB mark, spoken captions (grey → chalk, orange key words), BNB end card at timing.endcard.
// renderAt: jittered sub-frame AA + motion blur (y10 flicker fixes), light rig snapped to shadow texels, key sanitiser (≥ 1.2 s glides).
// Chapter contract: chapters/README.md. Deterministic: every frame is a pure function of t.
import { THREE, PAL, M, FONT, GRID, createStage, initMaterials, buildTable, block, span, tree, rock, storey, wallWithOpenings, buildHouse, snap, travel, explode,
  ghostGuides, secBox, cut, flowLine, gear, unfoldSheet, sheetPoint, stack, printPlane, printText, printLine, hatchTex, worldUV,
  createOverlay as baseOverlay, ease, easeOut, clamp01, lerp, rng } from '../buildline/buildline.js';
import { palKey, setupPalette, stylizeStage, paletteMats, paletteOverlay } from '../buildline/palettes.js';

// ---------------- part + palette (B is locked for M01) ----------------
const Q = new URLSearchParams(location.search);
if (!palKey()) { Q.set('pal', 'B'); history.replaceState(null, '', location.pathname + '?' + Q.toString()); }
const PART = Math.max(1, Math.min(9, Math.round(+(Q.get('part') || 1)) || 1));
const PP = setupPalette({ PAL, M }); const createOverlay = paletteOverlay(baseOverlay, PP);
const COL = { navy: PP.paper, navy2: PP.paper2, chalk: PP.ink, label: PP.label, orange: PP.orange, red: PAL.red, teal: '#2BB3A8', water: PP.water };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const D2R = Math.PI / 180, W = 1920, H = 1080;
const prog = (t, a, d) => clamp01((t - a) / Math.max(1e-6, d));
const smooth = (x) => { x = clamp01(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const pad = (n) => String(n).padStart(2, '0');

// ---------------- the 45 stations (titles from scripts/M01/part_N.md, verbs from youtube/M01_style_map.md) ----------------
const TITLES = ['The whole journey', 'Choosing a plot: location, road, shape', 'Plot size and what fits', 'Title documents: mother deed, sale deed', 'Khata A vs B and e-khata',
  'Encumbrance and the advocate check', 'Land use, conversion, approved layouts', 'Soil test and site survey', 'Budget: how to think about cost', 'Home loan in stages',
  'Architect, engineer, contractor: who does what', 'Room layout and Vaastu basics', 'Elevation and structural drawings', 'Plan approval: what to submit', 'Act 1 checklist before you break ground',
  'Labour contract or full contract', "Comparing quotes, what's missing", 'Agreement, payment schedule, advances', 'Buy materials yourself or not', 'Site setup, start date, monsoon',
  'Excavation and footings', 'Steel: grades, quantity, checking bars', 'Concrete: grades, cement, sand', 'Plinth beam, DPC, termite treatment', 'Columns',
  'Slab day checks', 'Curing', 'Walls: brick vs block', 'Lintels, sunshades, staircase', 'Act 2 recap: engineer vs supervisor',
  'Electrical planning and conduits', 'Plumbing pipes and slopes', 'Plastering', 'Waterproofing: bathrooms and terrace', 'Doors and windows',
  'Flooring and the tap test', 'Kitchen platform and counters', 'Bathrooms on three budgets', 'Interior and exterior paint', 'Compound wall, gate, outdoor tiles',
  'Water: sump, tank, rainwater', 'Snag list: cracks and checks before handover', 'Final payments and the papers to keep', 'Moving in and the first monsoon', 'The ten rules (full recap)'];
const CODES = 'W B D P S W P M D S MT W T P A S D P A B T M A MT B W M B T S MT M T A W MT B D A T M MT P S D'.split(' ');
const VERB = { W: 'HOLD', B: 'SNAP', A: 'TRAVEL', T: 'EXPLODE', MT: 'CUT', M: 'TURN', P: 'UNFOLD', D: 'STACK', S: 'PRINT' };
const ACTS = ['BEFORE YOU BUILD', 'THE STRUCTURE', 'FINISHING AND MOVING IN'];
const PARTS = ['Plot', 'Papers and plan', 'Design and approval', 'Contract and money', 'Foundation', 'Frame and walls', 'Services', 'Finishes', 'Handover'];
// overlay title: caps, split at ':' or near the middle into two lines
const splitTitle = (s) => { s = s.toUpperCase(); if (s.includes(':')) return s.split(':').map((x) => x.trim()).slice(0, 2);
  const w = s.split(' '); if (w.length < 2) return [s]; let best = 1, bd = 1e9; for (let i = 1; i < w.length; i++) { const d = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (d < bd) { bd = d; best = i; } }
  return [w.slice(0, best).join(' '), w.slice(best).join(' ')]; };
const SEG = TITLES.map((t, i) => ({ n: i + 1, title: t, lines: splitTitle(t), code: CODES[i], verb: VERB[CODES[i]], part: Math.floor(i / 5) + 1, act: Math.floor(i / 15) + 1 }));
const SEGS = [1, 2, 3, 4, 5].map((k) => (PART - 1) * 5 + k), ACT = Math.ceil(PART / 3);
const RAIL = `M01 · ACT ${ACT} · ${ACTS[ACT - 1]} · PART ${PART}`;

// ---------------- timing (draft fallback from lines.json until the voice is generated) ----------------
async function loadTiming() {
  const r = await fetch(`../../m01/part${PART}/timing.json`, { cache: 'no-store' }); if (r.ok) return r.json();
  const L = await (await fetch(`../../m01/part${PART}/lines.json`)).json(); const OPEN = PART === 1 ? 12 : 10; let t = OPEN, prev = null; const secs = {}, lines = [];
  for (const l of L) { if (prev != null && l.sec !== prev) t += 1.4; prev = l.sec; if (secs[l.sec] == null) secs[l.sec] = t; const ws = l.text.split(' '), dur = ws.length * 0.36 + 0.3; let s = t + 0.03;
    const words = ws.map((w) => { const d = (dur - 0.09) / ws.length; const o = { w, s: +s.toFixed(3), e: +(s + d * 0.9).toFixed(3) }; s += d; return o; });
    lines.push({ id: l.id, sec: l.sec, text: l.text, start: t, end: t + dur, words }); t += dur + 0.32; }
  const total = lines[lines.length - 1].end + 3.4; return { fps: 30, w: 1920, h: 1080, open: OPEN, lines, secs, endcard: total - 2.8, total, draft: true };
}
const T = await loadTiming(); if (T.open == null) T.open = PART === 1 ? 12 : 10;
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
const LS = {}; T.lines.forEach((l) => (LS[l.id] = l));
const need = (id) => { const l = LS[id]; if (!l) throw new Error('timing: no line ' + id); return l; };
const secLines = (n) => T.lines.filter((l) => +l.sec === n);
const tl = { lines: T.lines, Ls: LS, open: T.open, endcard: T.endcard, total: T.total,
  start: (id) => need(id).start, end: (id) => need(id).end,
  word: (id, w, nth = 0) => { const ws = need(id).words.filter((x) => norm(x.w) === norm(w)); return ws.length ? ws[Math.min(nth, ws.length - 1)].s : need(id).start; },
  wordEnd: (id, w, nth = 0) => { const ws = need(id).words.filter((x) => norm(x.w) === norm(w)); return ws.length ? ws[Math.min(nth, ws.length - 1)].e : need(id).end; },
  secStart: (n) => (T.secs && T.secs[n] != null ? T.secs[n] : (secLines(n)[0] || { start: T.endcard }).start),
  secEnd: (n) => { const ls = secLines(n); return ls.length ? ls[ls.length - 1].end : tl.secStart(n); },
  has: (id) => !!LS[id] };
// chapter windows: from = 0.4 s before its first line, to = next segment's from (last: the end card)
const WIN = {}; SEGS.forEach((n, i) => { WIN[n] = { from: tl.secStart(n) - 0.4 }; });
SEGS.forEach((n, i) => { WIN[n].to = i < 4 ? WIN[SEGS[i + 1]].from : T.endcard; });

// ---------------- fonts, images, stage ----------------
for (const w of [400, 500, 700, 800]) await document.fonts.load(`${w} 40px ${FONT.sans}`);
for (const w of [500, 600]) await document.fonts.load(`${w} 20px ${FONT.mono}`);
await document.fonts.ready;
const imgReady = (el) => (el.complete && el.naturalWidth ? Promise.resolve() : new Promise((r) => { el.onload = r; el.onerror = r; }));
const mark = document.getElementById('mark'), logo = document.getElementById('logo'); await imgReady(mark); await imgReady(logo);
const S = stylizeStage(createStage(), PP); initMaterials(); const MAT = paletteMats(M, PP);
S.floor.material.color.set(PP.edge); S.fog(60, 240);
const main = document.getElementById('c'); const O = createOverlay(main); const ctx = O.ctx;
const acc = document.createElement('canvas'); acc.width = W; acc.height = H; const axc = acc.getContext('2d');
const scratch = document.createElement('canvas'); scratch.width = W; scratch.height = H; const OS = createOverlay(scratch), sctx = scratch.getContext('2d');
// M01 labels: 24 px callouts (18 px sub-lines), navy halo instead of the paper-palette cream halo (read as doubled text on navy)
for (const o of [O, OS]) { o.halo = 'rgba(14,36,64,0.88)'; o.labelSize = 24; o.subSize = 18; }

// ---------------- the world: one long navy table, stations 01–45 ----------------
const SP = 24, TW = 30;                                   // station spacing along +X, table width (z −15 … +15); 1 unit ≈ model scale of buildline.js
const TB = buildTable({ from: 1, to: 45, spacing: SP, width: TW, before: 36, after: 36, edge: -1, numberUp: 'back', chevrons: true });
const SX = (n) => TB.X(n);
const world = new THREE.Group(); S.content.add(world); world.add(TB.group);
// lead-in: the printed track starts before station 01 (buildTable starts its rails at X(1) − 1.5), so station 01's journey sits on the line too
world.add(printLine(SX(1) - 14, -0.42, SX(1) - 1.5, -0.42, 0.035), printLine(SX(1) - 14, 0.42, SX(1) - 1.5, 0.42, 0.035));
// station plates for this part (± 2): big printed "NN/" + title behind the track; a chalk bar on the track marks the live station
const plates = {};
for (let n = Math.max(1, SEGS[0] - 2); n <= Math.min(45, SEGS[4] + 2); n++) {
  const g = new THREE.Group(); g.position.set(SX(n), 0, 0); world.add(g);
  const num = printText(pad(n) + '/', { size: 1.0, weight: 600, align: 'left', spacing: 0.02, color: PAL.ink }); num.position.set(1.4 + num.userData.w / 2, 0.004, -12.2); g.add(num);
  const tt = printText(SEG[n - 1].title.toUpperCase(), { size: 0.28, weight: 500, align: 'left', spacing: 0.16, color: PP.label }); tt.position.set(1.4 + num.userData.w + 0.15 + tt.userData.w / 2, 0.004, -12.0); g.add(tt);
  const bar = printLine(0, -1.05, 0, 1.05, 0.16, PAL.ink, 0.999, 0.006); g.add(bar);
  plates[n] = { g, bar };
}
// soft studio pool: a faint lighter navy ellipse under each live station so the eye finds it (printed, polygon offset)
const pool = printPlane(30, 22, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(143,179,218,0.10)'); g.addColorStop(1, 'rgba(143,179,218,0)');
  x.fillStyle = g; x.fillRect(0, 0, w, h); }, { px: 24, y: 0.0015 }); world.add(pool);

// ---------------- light: shadow box follows the subject, snapped to shadow texels (no crawling shadows) ----------------
const KD = V(...PP.light.keyDir).normalize(), LZ = KD.clone(), LX = V(0, 1, 0).cross(LZ).normalize(), LY = LZ.clone().cross(LX);
function lightAt(c, ext = 20) { const tx = (2 * ext) / 2048; const a = Math.round(c.dot(LX) / tx) * tx, b = Math.round(c.dot(LY) / tx) * tx, d = Math.round(c.dot(LZ) / tx) * tx;
  S.light({ center: LX.clone().multiplyScalar(a).addScaledVector(LY, b).addScaledVector(LZ, d), extent: ext, softness: 16, aoRadius: 0.9 }); }

// ---------------- camera ----------------
// key: { t, fx, fy, fz (look-at point, world), yaw, pitch (deg; yaw 0 = from +Z, negative = camera swings to −X and looks up the line), dist, fov, tx, ty (screen px of the look-at point) }
const DEF = (n) => ({ fx: SX(n), fy: 1.0, fz: -0.8, yaw: -28, pitch: 26, dist: 30, fov: 30, tx: 1180, ty: 540 });
const K = (t, n, o = {}) => { const k = Object.assign({ t }, DEF(n), o); if (o.dx != null) k.fx = SX(n) + o.dx; delete k.dx; return k; };
let CAM = null;
function setCam(c, jx = 0, jy = 0) { const cam = S.camera, el = c.pitch * D2R, az = c.yaw * D2R; cam.fov = c.fov; cam.near = Math.max(0.1, c.dist * 0.02); cam.far = 1400;
  cam.position.set(c.fx + c.dist * Math.cos(el) * Math.sin(az), c.fy + c.dist * Math.sin(el), c.fz + c.dist * Math.cos(el) * Math.cos(az));
  cam.lookAt(c.fx, c.fy, c.fz); cam.setViewOffset(W, H, -(c.tx - W / 2) + jx, -(c.ty - H / 2) + jy, W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
// monotone cubic Hermite through the keys (kit/core.js camSpline): equal neighbouring keys = a hold with ease in/out
function camSpline(keys) {
  const fields = Object.keys(keys[0]).filter((k) => k !== 't' && typeof keys[0][k] === 'number'), n = keys.length, ts = keys.map((k) => k.t);
  const tan = {}; fields.forEach((f) => { const y = keys.map((k) => k[f]), d = [], m = new Array(n).fill(0);
    for (let i = 0; i < n - 1; i++) d.push((y[i + 1] - y[i]) / Math.max(1e-6, ts[i + 1] - ts[i]));
    for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
    for (let i = 0; i < n - 1; i++) { if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; } const a = m[i] / d[i], b = m[i + 1] / d[i], h = a * a + b * b; if (h > 9) { const s = 3 / Math.sqrt(h); m[i] = s * a * d[i]; m[i + 1] = s * b * d[i]; } }
    tan[f] = m; });
  return (t) => { if (t <= ts[0]) return { ...keys[0] }; if (t >= ts[n - 1]) return { ...keys[n - 1] }; let i = 0; while (i < n - 2 && t > ts[i + 1]) i++;
    const h = ts[i + 1] - ts[i], u = (t - ts[i]) / h, u2 = u * u, u3 = u2 * u, o = {};
    fields.forEach((f) => { const y0 = keys[i][f], y1 = keys[i + 1][f], m0 = tan[f][i] * h, m1 = tan[f][i + 1] * h;
      o[f] = (2 * u3 - 3 * u2 + 1) * y0 + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * y1 + (u3 - u2) * m1; }); return o; };
}

// ---------------- 2D helpers for chapters ----------------
const fade = (t, at, dur = 0.42) => { const e = ease(prog(t, at, dur)); return { a: e, dy: 8 * (1 - e) }; };
// presence window: fades in at t0, out at t1 (alpha 0..1)
const vis = (t, t0, t1 = 1e9, fi = 0.4, fo = 0.4) => ease(prog(t, t0, fi)) * (1 - ease(prog(t, t1 - fo, fo)));
const proj = (x, y, z) => S.project(x && x.isVector3 ? x : V(x, y, z));
function txt(s, x, y, { f = `500 16px ${FONT.mono}`, color = COL.chalk, align = 'left', spacing = 0, alpha = 1, base = 'alphabetic', shadow = 0 } = {}) {
  if (alpha <= 0.002) return 0; ctx.save(); ctx.globalAlpha *= alpha; ctx.font = f; ctx.letterSpacing = spacing + 'px'; ctx.textAlign = align; ctx.textBaseline = base;
  if (shadow) { ctx.shadowColor = 'rgba(5,12,24,0.6)'; ctx.shadowBlur = shadow; } ctx.fillStyle = color; ctx.fillText(s, x, y); const w = ctx.measureText(s).width; ctx.restore(); return w; }
// leader label (manual callout) with its own opacity + 8 px slide: p = 3D point (Vector3) or screen [x,y]; to = elbow [x,y] or {dx,dy}
function leader(p, to, text, opts = {}, a = 1) { if (a <= 0.002) return; const q = Array.isArray(p) ? p : proj(p); const e = Array.isArray(to) ? to : [q[0] + (to.dx || 0), q[1] + (to.dy || 0)];
  sctx.clearRect(0, 0, W, H); OS.leader(q, e, text, opts); ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(scratch, 0, 8 * (1 - a)); ctx.restore(); }
// chip: mono caps in a thin rounded box. kind: 'label' | 'teal' (fix / who answers) | 'red' (mistake) | 'orange' (the one idea) | 'chalk'
function chip(text, x, y, { kind = 'label', a = 1, align = 'left', size = 16, fill = false } = {}) { if (a <= 0.002) return 0;
  const c = { label: COL.label, teal: COL.teal, red: COL.red, orange: COL.orange, chalk: COL.chalk }[kind] || kind; const f = `600 ${size}px ${FONT.mono}`, sp = size * 0.14;
  ctx.save(); ctx.font = f; ctx.letterSpacing = sp + 'px'; const w = ctx.measureText(text).width + size * 1.3, h = size * 2.0; const x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  ctx.globalAlpha *= a; ctx.translate(0, 8 * (1 - a)); ctx.beginPath(); ctx.roundRect(x0, y - h / 2, w, h, 4);
  if (fill) { ctx.fillStyle = c; ctx.fill(); } else { ctx.fillStyle = 'rgba(9,26,47,0.78)'; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 1.5; ctx.stroke(); }
  ctx.fillStyle = fill ? (kind === 'chalk' ? COL.navy : '#FFFFFF') : c; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(text, x0 + size * 0.65, y + 1); ctx.restore(); return w; }
// 2D tick / cross marks (teal tick = fixed/verified, red cross = mistake)
function tick(x, y, s = 18, a = 1, color = COL.teal, w = 4) { if (a <= 0.002) return; const u = ease(a); ctx.save(); ctx.globalAlpha *= Math.min(1, a * 2); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - s, y); const p1 = [x - s * 0.35, y + s * 0.6], p2 = [x + s, y - s * 0.75]; const k = Math.min(1, u * 2); ctx.lineTo(lerp(x - s, p1[0], k), lerp(y, p1[1], k)); if (u > 0.5) ctx.lineTo(lerp(p1[0], p2[0], (u - 0.5) * 2), lerp(p1[1], p2[1], (u - 0.5) * 2)); ctx.stroke(); ctx.restore(); }
function cross(x, y, s = 16, a = 1, color = COL.red, w = 4) { if (a <= 0.002) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s); ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s); ctx.stroke(); ctx.restore(); }
function ring(p, t, t0, color = COL.orange, r0 = 14, r1 = 120) { const u = prog(t, t0, 0.6); if (u <= 0 || u >= 1) return; const q = Array.isArray(p) ? p : proj(p);
  ctx.save(); ctx.globalAlpha *= (1 - u) * 0.9; ctx.strokeStyle = color; ctx.lineWidth = 5 * (1 - u) + 1; ctx.beginPath(); ctx.arc(q[0], q[1], lerp(r0, r1, easeOut(u)), 0, 7); ctx.stroke(); ctx.restore(); }

// ---------------- env + chapters ----------------
let lightSpec = null, freeCam = null;
const kit = { block, span, tree, rock, storey, wallWithOpenings, buildHouse, snap, travel, explode, ghostGuides, secBox, cut, flowLine, gear, unfoldSheet, sheetPoint, stack, printPlane, printText, printLine, hatchTex, worldUV, ease, easeOut, clamp01, lerp, rng };
const env = { THREE, V, PAL, M, MAT, PP, COL, FONT, GRID, kit, ...kit, S, stage: S, world, table: TB, SP, TW, SX, plates, SEG, SEGS, PART, ACT, RAIL, ACTS, PARTS,
  T, tl, WIN, K, DEF, HOLD: (t, k) => Object.assign({}, k, { t }), O, ctx, W, H, prog, smooth, fade, vis, proj, txt, leader, chip, tick, cross, ring,
  light: (spec) => { lightSpec = spec; }, free: (cam) => { freeCam = cam; } };
const stub = (n) => ({ n, stub: true, from: WIN[n].from, to: WIN[n].to, keys: [K(WIN[n].from + 0.6, n), K(Math.max(WIN[n].from + 2, tl.secEnd(n)), n, { dist: 28, pitch: 25 })],
  heads: [[WIN[n].from + 0.3, SEG[n - 1].title.split(':')[0]]] });
const CH = await Promise.all(SEGS.map(async (n) => {
  const e = Object.assign({}, env, { n, seg: SEG[n - 1], from: WIN[n].from, to: WIN[n].to, X: SX(n) });
  try { const m = await import(`./chapters/s${pad(n)}.js`); const c = m.default(e); return Object.assign({ n, from: WIN[n].from, to: WIN[n].to }, c, { n }); }
  catch (err) { if (!/Failed to fetch|dynamically imported|Importing a module/i.test(String(err))) console.warn('chapter s' + pad(n) + ' skipped:', err); return stub(n); }
}));
const chAt = (t) => { let c = null; for (const ch of CH) if (t >= ch.from) c = ch; return c; };

// ---------------- camera keys: merge, sanitise (≥ 1.2 s glides), opening hold ----------------
const keys = CH.flatMap((c) => (c.keys || []).map((k) => Object.assign({}, DEF(c.n), k))).sort((a, b) => a.t - b.t);
for (let i = 1; i < keys.length; i++) { const A = keys[i - 1], B = keys[i];
  const chg = Math.abs(Math.log(B.dist / A.dist)) + Math.abs(B.yaw - A.yaw) / 30 + Math.abs(B.pitch - A.pitch) / 20 + Math.hypot(B.fx - A.fx, B.fy - A.fy, B.fz - A.fz) / 10 + Math.hypot(B.tx - A.tx, B.ty - A.ty) / 400 + Math.abs(B.fov - A.fov) / 10;
  if (chg < 0.08 || B.t - A.t >= 1.2) continue; const nx = keys[i + 1];
  if (!nx || nx.t - (A.t + 1.2) >= 0.3) B.t = A.t + 1.2; else { const pv = keys[i - 2]; A.t = Math.max(pv ? pv.t + 0.3 : 0, B.t - 1.2); } }
// no long drifts: a framing change across a long gap glides over the last 4 s only (the camera holds before it), so it never wanders through whole lines
for (let i = keys.length - 1; i > 0; i--) { const A = keys[i - 1], B = keys[i];
  const chg = Math.abs(Math.log(B.dist / A.dist)) + Math.abs(B.yaw - A.yaw) / 30 + Math.abs(B.pitch - A.pitch) / 20 + Math.hypot(B.fx - A.fx, B.fy - A.fy, B.fz - A.fz) / 10 + Math.hypot(B.tx - A.tx, B.ty - A.ty) / 400 + Math.abs(B.fov - A.fov) / 10;
  if (chg >= 0.08 && B.t - A.t > 6) keys.splice(i, 0, Object.assign({}, A, { t: B.t - 4 })); }
{ const f = keys[0] || K(T.open, SEGS[0]); if (f.t > T.open) keys.unshift(Object.assign({}, f, { t: T.open })); keys.unshift(Object.assign({}, f, { t: 0, dist: f.dist * 1.06, pitch: f.pitch + 1.5 })); }
keys.push(Object.assign({}, keys[keys.length - 1], { t: 1e5 }));
window.__keys = keys;
const rig = camSpline(keys);
env.rig = rig;

// ---------------- per frame ----------------
function sceneAt(t) {
  lightSpec = null; freeCam = null;
  const live = chAt(t);
  Object.entries(plates).forEach(([n, p]) => { const c = CH.find((x) => x.n === +n); p.bar.material.opacity = c ? 0.25 + 0.75 * vis(t, c.from, c.to, 0.6, 0.6) : 0.25; });
  CH.forEach((c) => { if (c.update) { try { c.update(t); } catch (e) { if (!c._warned) { c._warned = 1; console.warn('update s' + pad(c.n), e); } } } });   // one broken chapter must never take the whole part down
  CAM = freeCam ? Object.assign({ fov: 30, tx: W / 2, ty: H / 2 }, freeCam) : rig(t); setCam(CAM);
  const n = live ? live.n : SEGS[0]; pool.position.set(lerp(SX(n), CAM.fx, 0.5), 0.0015, -1);
  if (lightSpec) lightAt(lightSpec.center, lightSpec.extent || 20); else lightAt(V(CAM.fx, 0, CAM.fz), 20);
}

// ---------------- overlay: chrome, band, captions, end card ----------------
const mono = (w, s) => `${w} ${s}px ${FONT.mono}`, sans = (w, s) => `${w} ${s}px ${FONT.sans}`;
const cur = (list, t) => { let k = -1; (list || []).forEach((e, i) => { if (t >= e[0]) k = i; }); return k; };
function headline(src, x, y, size, t, t0, aOut) {
  const f = sans(800, size), sp = -size * 0.035, maxW = GRID.w4 + 30; ctx.save(); ctx.font = f; ctx.letterSpacing = sp + 'px'; const space = ctx.measureText(' ').width;
  const words = src.split(' ').map((w) => ({ t: w.replace(/\*/g, ''), hot: /\*/.test(w), w: 0 })); words.forEach((w) => (w.w = ctx.measureText(w.t).width)); ctx.restore();
  const lines = [[]]; let lw = 0; for (const w of words) { if (lines[lines.length - 1].length && lw + space + w.w > maxW) { lines.push([]); lw = 0; } lines[lines.length - 1].push(w); lw += (lw ? space : 0) + w.w; }
  lines.forEach((ln, i) => { const e = ease(prog(t, t0 + i * 0.08, 0.45)) * aOut; if (e <= 0.002) return; let cx = x; const yy = y + i * size * 0.98 + 8 * (1 - e);
    ln.forEach((w) => { if (w.hot) { ctx.save(); ctx.globalAlpha = e * 0.35; ctx.shadowColor = COL.orange; ctx.shadowBlur = 24; ctx.font = f; ctx.letterSpacing = sp + 'px'; ctx.fillStyle = COL.orange; ctx.fillText(w.t, cx, yy); ctx.restore(); }
      txt(w.t, cx, yy, { f, spacing: sp, color: w.hot ? COL.orange : COL.chalk, alpha: e }); cx += w.w + space; }); });
  return y + (lines.length - 1) * size * 0.98;
}
function wrapLines(s, f, maxW) { ctx.save(); ctx.font = f; const out = []; let line = ''; for (const w of s.split(' ')) { const tt = line ? line + ' ' + w : w; if (ctx.measureText(tt).width > maxW && line) { out.push(line); line = w; } else line = tt; } if (line) out.push(line); ctx.restore(); return out; }
function chrome(t, c) {
  const x = GRID.m, inA = (at, d = 0.45) => ease(prog(t, c.from + at, d)), out = 1 - ease(prog(t, c.to - 0.45, 0.4)); if (out <= 0) return;
  { const a = inA(0, 0.6) * out; const g = ctx.createLinearGradient(0, 0, 980, 0); g.addColorStop(0, `rgba(11,29,53,${0.88 * a})`); g.addColorStop(0.6, `rgba(11,29,53,${0.55 * a})`); g.addColorStop(1, 'rgba(11,29,53,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 980, H); }
  let a = inA(0.1) * out; txt(c.rail || RAIL, x, 78 + 8 * (1 - a), { f: mono(500, 15), spacing: 2.6, color: COL.label, alpha: a });
  a = inA(0.2) * out; const nw = txt(pad(c.n) + '/', x - 4, 196 + 8 * (1 - a), { f: mono(600, 92), spacing: -3, alpha: a });
  a = inA(0.28) * out; (c.titleLines || SEG[c.n - 1].lines).forEach((s, i) => txt(s, x + nw + 18, 158 + i * 26 + 8 * (1 - a), { f: mono(500, 19), spacing: 2.4, alpha: a }));
  a = inA(0.34, 0.6) * out; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(238,243,250,0.5)'; ctx.fillRect(x, 232, GRID.w4 * a, 1.25); ctx.restore();
  // headline (+ deck) by beats: [t0, 'Headline with one *orange* word', 'optional deck']
  const heads = c.heads || []; const k = cur(heads, t); let yEnd = 232 + 30 + 84 * 0.82;
  if (k >= 0) { const [t0, hl, deck] = heads[k]; const nt = heads[k + 1] ? heads[k + 1][0] : 1e9; const o = (1 - ease(prog(t, nt - 0.3, 0.28))) * out;
    const size = hl.length > 34 ? 72 : 84; yEnd = headline(hl, x, 232 + 30 + size * 0.82, size, t, Math.max(t0, c.from + 0.4), o);
    if (deck) { const f = sans(400, 25); wrapLines(deck, f, GRID.w4 - 30).forEach((s, i) => { const e = ease(prog(t, Math.max(t0, c.from + 0.4) + 0.25 + i * 0.07, 0.45)) * o; txt(s, x, yEnd + 62 + i * 35 + 8 * (1 - e), { f, color: 'rgba(238,243,250,0.72)', alpha: e }); }); } }
  // verb chips (lead verb filled) — bottom of the text column
  a = inA(0.6) * out; if (a > 0.002) { const verbs = c.verbs || [SEG[c.n - 1].verb]; const y = 860; txt('VERB', x, y + 5, { f: mono(500, 13), spacing: 2.4, color: COL.label, alpha: a * 0.8 }); let cx = x + 60;
    verbs.forEach((v, i) => { cx += chip(v, cx, y, { kind: i ? 'label' : 'chalk', fill: i === 0, a, size: 13 }) + 8; }); }
  // [confirm …] notes: [t0, t1, text] — stack upward above the verb chips
  let ny = 812; (c.notes || []).forEach(([t0, t1, s]) => { const na = vis(t, t0, t1, 0.4, 0.4) * out; if (na <= 0.002) return; chip(s, x, ny, { kind: 'label', a: na, size: 14 }); ny -= 40; });
}
function band(t, c) {
  const inA = ease(prog(t, c.from + 0.35, 0.45)), out = 1 - ease(prog(t, c.to - 0.45, 0.4)), a = inA * out; if (a <= 0.002) return; const y = 934;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(238,243,250,0.42)'; ctx.fillRect(GRID.m, y, W - 2 * GRID.m, 1); ctx.restore();
  const figs = c.figs && c.figs.length ? c.figs : [[c.from, SEG[c.n - 1].title + ' · not to scale']]; const k = Math.max(0, cur(figs, t)); const nt = figs[k + 1] ? figs[k + 1][0] : 1e9;
  const fa = a * ease(prog(t, Math.max(figs[k][0], c.from + 0.35), 0.4)) * (1 - ease(prog(t, nt - 0.25, 0.22)));
  const fw = txt('FIG. ' + pad(c.n), GRID.m, y + 30, { f: mono(600, 15), spacing: 2.2, alpha: a }); txt('·  ' + figs[k][1], GRID.m + fw + 12, y + 30, { f: sans(400, 18), color: 'rgba(238,243,250,0.72)', alpha: fa });
  const x1 = W - GRID.m, tw = 7, x0 = x1 - 45 * tw;
  for (let i = 1; i <= 45; i++) { const xx = x0 + (i - 1) * tw + 3, on = i === c.n, done = i < c.n; ctx.save(); ctx.globalAlpha = a * (on ? 1 : done ? 0.55 : 0.2); ctx.fillStyle = on ? COL.orange : COL.chalk; ctx.fillRect(xx - (on ? 1.25 : 0.6), y + (on ? 12 : 22), on ? 2.5 : 1.25, on ? 24 : 14); ctx.restore(); }
  txt(`STATION ${pad(c.n)} / 45`, x0 - 18, y + 33, { f: mono(500, 14), spacing: 2.2, align: 'right', color: 'rgba(238,243,250,0.65)', alpha: a });
}
// spoken captions: the line split into ≤ 7-word chunks; unspoken words grey, spoken chalk, chapter key words orange once spoken
const KEYW = new Set(CH.flatMap((c) => c.words || []).map(norm));
function captions(t) { const l = T.lines.find((l) => t >= l.start - 0.15 && t <= l.end + 0.3); if (!l) return;
  const ch = []; let cu = []; l.words.forEach((w, i) => { cu.push(w); const n = l.words.length - i - 1; if ((cu.length >= 7 && n > 2) || (/[,:;.?]$/.test(w.w) && cu.length >= 4 && n > 2)) { ch.push(cu); cu = []; } }); if (cu.length) ch.push(cu);
  let k = ch.findIndex((c) => t < c[c.length - 1].e + 0.05); if (k < 0) k = ch.length - 1; const words = ch[k];
  const a = ease(prog(t, l.start - 0.15, 0.2)) * (1 - ease(prog(t, l.end + 0.1, 0.2))); if (a <= 0.002) return;
  const size = 34, f = sans(500, size), fb = sans(700, size); ctx.save(); const sp = size * 0.27; const ws = words.map((w) => { ctx.font = KEYW.has(norm(w.w)) ? fb : f; return ctx.measureText(w.w).width; });
  const tot = ws.reduce((s, x) => s + x, 0) + sp * (ws.length - 1); let x = W / 2 - tot / 2; ctx.restore();
  words.forEach((w, i) => { const on = t >= w.s - 0.04, key = KEYW.has(norm(w.w)); txt(w.w, x, 1022, { f: key ? fb : f, color: on ? (key ? COL.orange : COL.chalk) : 'rgba(238,243,250,0.34)', alpha: a, base: 'middle' }); x += ws[i] + sp; });
}
let gridCard = null;
function cardGrid() { if (gridCard) return gridCard; const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  x.fillStyle = COL.navy; x.fillRect(0, 0, W, H); const s = 48, ox = (W / 2) % s, oy = (H / 2) % s;
  for (let gx = ox; gx < W; gx += s) { const major = Math.round((gx - W / 2) / s) % 4 === 0; x.fillStyle = major ? 'rgba(143,179,218,0.085)' : 'rgba(143,179,218,0.04)'; x.fillRect(Math.round(gx), 0, 1, H); }
  for (let gy = oy; gy < H; gy += s) { const major = Math.round((gy - H / 2) / s) % 4 === 0; x.fillStyle = major ? 'rgba(143,179,218,0.085)' : 'rgba(143,179,218,0.04)'; x.fillRect(0, Math.round(gy), W, 1); }
  const v = x.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 1150); v.addColorStop(0, 'rgba(14,36,64,0)'); v.addColorStop(1, 'rgba(5,11,20,0.7)'); x.fillStyle = v; x.fillRect(0, 0, W, H);
  return (gridCard = c); }
// BNB end card (finale.js 12–20 s, compressed to the end-card span)
function endCard(t) { const e = T.endcard, inA = smooth(prog(t, e - 0.3, 0.6)); if (inA <= 0) return;
  ctx.save(); ctx.globalAlpha = inA; ctx.drawImage(cardGrid(), 0, 0); ctx.restore(); const rv = (at, d = 0.7) => smooth(prog(t, e + at, d));
  let a = rv(0.1, 0.8); const lw = 470, lh = lw * (logo.naturalHeight || 1) / (logo.naturalWidth || 1), ly = 450 - lh / 2 + 10 * (1 - a); if (a > 0 && logo.naturalWidth) { ctx.save(); ctx.globalAlpha = a; ctx.drawImage(logo, W / 2 - lw / 2, ly, lw, lh); ctx.restore(); }
  a = rv(0.5); if (a > 0) { const rw = 260 * a; ctx.save(); ctx.shadowColor = COL.orange; ctx.shadowBlur = 14; ctx.fillStyle = COL.orange; ctx.fillRect(W / 2 - rw / 2, 612, rw, 2.5); ctx.restore(); }
  a = rv(0.8); txt('BUILDING BETTER FUTURES', W / 2 + 4, 676 + 8 * (1 - a), { f: mono(600, 24), spacing: 9, align: 'center', alpha: a });
  a = rv(1.1); txt('buynbuild.in', W / 2, 730 + 8 * (1 - a), { f: mono(500, 19), spacing: 3, align: 'center', alpha: a, color: COL.label }); }
let grainPat = null;
function grain(t) { if (!grainPat) { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), id = x.createImageData(256, 256); let r = 17;
    for (let i = 0; i < id.data.length; i += 4) { r = (r * 16807) % 2147483647; const v = r % 256; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 10; } x.putImageData(id, 0, 0); grainPat = ctx.createPattern(c, 'repeat'); }
  const o = (Math.floor(t * 30) * 37) % 256; ctx.save(); ctx.translate(-o, -((o * 3) % 256)); ctx.fillStyle = grainPat; ctx.fillRect(o, (o * 3) % 256, W, H); ctx.restore(); }

// ---------------- render: every frame = average of jittered sub-frames (AA, no shimmer on thin lines / labels); fast moves get 8 samples over
// a full-frame shutter (motion blur), never fewer than 3, so frames don't alternate between sharp and blurred (y10/full.js flicker fixes) ----------------
const JIT = [[0, 0], [0.5, 0.25], [-0.25, 0.5], [0.25, -0.5], [-0.5, -0.25], [0.35, 0.35], [-0.35, 0.1], [0.1, -0.35]];
window.renderAt = function (tt) {
  const t = Math.max(0, Math.min(T.total, +tt || 0));
  sceneAt(t - 1 / 60); const p0 = S.camera.position.clone(); sceneAt(t); const moved = p0.distanceTo(S.camera.position);
  const n = moved > 0.02 ? 8 : 3;
  for (let i = 0; i < n; i++) { if (i) sceneAt(t - (i * (1 / 30)) / n); setCam(CAM, JIT[i][0], JIT[i][1]);
    const img = S.render(); axc.globalAlpha = 1 / (i + 1); axc.drawImage(img, 0, 0); }
  axc.globalAlpha = 1; sceneAt(t);                          // leave the scene + un-jittered camera at t for projections in draw()
  ctx.globalAlpha = 1; O.base(acc);
  { const g = ctx.createLinearGradient(0, H - 230, 0, H); g.addColorStop(0, 'rgba(9,26,47,0)'); g.addColorStop(1, 'rgba(9,26,47,0.82)'); ctx.fillStyle = g; ctx.fillRect(0, H - 230, W, 230); }
  const live = t < T.endcard ? chAt(t) : null;
  CH.forEach((c) => { if (c.draw && t >= c.from - 0.4 && t < c.to + 0.4) { ctx.save(); try { c.draw(t); } catch (e) { console.warn('draw s' + pad(c.n), e); } ctx.restore(); } });
  CH.forEach((c) => { if (t >= c.from && t < c.to + 0.05) { chrome(t, c); band(t, c); } });
  captions(t);
  if (T.draft) txt('DRAFT TIMING · VOICE NOT GENERATED YET', W - GRID.m, 120, { f: mono(500, 12), spacing: 2, align: 'right', color: COL.label, alpha: 0.7 });
  O.mark(mark);
  endCard(t); grain(t);
};
window.M01 = { PART, SEGS, CH: CH.map((c) => ({ n: c.n, from: c.from, to: c.to, stub: !!c.stub })), T: { open: T.open, endcard: T.endcard, total: T.total, draft: !!T.draft } };
window.READY = true; window.GPU = S.gpu;
