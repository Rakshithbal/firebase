// Y54 EMI kit (Home loan EMI calculator explained · Buildpedia). Sits next to the Y24 guidance kit (imported read-only by full.js: plot, cream house,
// floating 3D cards) on the same 30×40 plot and ADDS:
//  · a big 3D CALCULATOR slab (leaning back on a wedge) with a blank EMI screen and three chunky dials: AMOUNT · RATE · TENURE (blank faces, no numbers),
//  · a TIMELINE RAIL along the front with a row of identical monthly EMI blocks, each split into two layers: interest (orange, bottom) + principal (teal, top),
//    an end-of-loan post at the rail's end,
//  · a BALANCE column (what you still owe) that shrinks, a flying block (prepayment) that drops into it,
//  · two RATE GAUGES (a needle, no scale; the second one carries a padlock = fixed for a period),
//  · a TOTAL-INTEREST stack of blank coin discs (grows / shrinks, orange · red · teal),
//  · a PREPAYMENT LEVER beside the rail,
//  · a monthly BUDGET TRAY (income) with segments: fixed expenses · school fees · running the house · EMI · emergency (pushed off when the EMI overfills).
// No rates, amounts, EMIs, percentages, bank names or logos anywhere.
// Every set(...) is a pure function of its inputs; call reset() once per frame. Canvas faces repaint only when their key changes.
//
// Coordinates as guidance24.js: plan feet, x across (seen from the road), y depth (0 = road side), z height above the plot top.
// The root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no coplanar surfaces — stacked layers keep a ≥ 0.06 ft gap; painted faces sit ≥ 0.05 ft proud with polygonOffset.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { font, sampleMark, blankLine, header, paper, ORANGE, TEAL, RED, NAVYC, PAPER, INKC } from './guidance24.js';
export { font, sampleMark, blankLine, header, paper, ORANGE, TEAL, RED, NAVYC, PAPER, INKC };

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.75, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
function liveTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  let key = null; return { tex: t, w, h, paint(k, fn) { if (k === key) return; key = k; x.clearRect(0, 0, w, h); x.save(); fn(x, w, h); x.restore(); t.needsUpdate = true; } }; }

export const OR = '#EF6A1E', TL = '#2BB3A8';   // interest / principal layer colours (3D, not remapped by the navy palette)

export function buildEmi(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const R = []; const reg = (f) => R.push(f);
  const toPlan = (obj, lx, ly, lz) => { const v = new THREE.Vector3(lx, ly, lz); obj.updateMatrixWorld(true); obj.localToWorld(v); root.worldToLocal(v); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; };

  // ================= CALCULATOR: wedge base + leaning slab + EMI screen + three dials
  const CX = 7.6, CY = 31.5, CW = 9.0, CH = 6.4, CT = 1.0, LEAN = -0.42;
  const cG = add(new THREE.Group()); cG.position.copy(P(CX, CY, 0)); cG.rotation.y = 0.16; const cR = new THREE.Group(); cG.add(cR);
  { const base = rbox(cR, CW + 0.8, 0.7, 4.2, 0.2, std('#2E3B4E', { roughness: 0.55 })); base.position.set(0, 0.35, -0.6); }
  const slabG = new THREE.Group(); slabG.position.set(0, 0.7, 0.6); slabG.rotation.x = LEAN; cR.add(slabG);
  { const body = rbox(slabG, CW, CH, CT, 0.3, std('#E9DECF', { roughness: 0.6 })); body.position.set(0, CH / 2, 0);
    const back = rbox(slabG, CW - 1.2, CH - 1.6, 1.6, 0.2, std('#2E3B4E', { roughness: 0.6 })); back.position.set(0, CH / 2 - 0.3, -1.2); }
  const DIALS = ['AMOUNT', 'RATE', 'TENURE'], DU = [0.2, 0.5, 0.8], DV = 0.66;
  const cLt = liveTex(Math.round(CW * 110), Math.round(CH * 110));
  const paintCalc = (x, w, h, lit = [0, 0, 0], emi = 0) => { x.fillStyle = '#EFE6D8'; x.fillRect(0, 0, w, h);
    // screen band (blank: just "EMI" + a blank ₹ line)
    const sx = 50, sy = 44, sw = w - 100, sh = h * 0.3; const gr = x.createLinearGradient(0, sy, 0, sy + sh); gr.addColorStop(0, '#1C3557'); gr.addColorStop(1, '#132B4D'); x.fillStyle = gr;
    x.beginPath(); x.roundRect(sx, sy, sw, sh, 26); x.fill(); x.strokeStyle = emi > 0.01 ? `rgba(239,75,6,${0.4 + 0.6 * emi})` : 'rgba(255,255,255,0.15)'; x.lineWidth = 8; x.stroke();
    font(x, 86, 800); x.fillStyle = emi > 0.01 ? '#FFB37E' : '#8FA3C0'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('EMI', sx + 50, sy + sh / 2 + 4);
    font(x, 80, 700, 'C'); x.fillStyle = '#8FA3C0'; x.fillText('\u20B9', sx + 300, sy + sh / 2 + 4); blankLine(x, sx + 360, sx + sw - 60, sy + sh / 2 + 30, '#5A7094', 8);
    DIALS.forEach((s, i) => { const cx = DU[i] * w, cy = DV * h; const a = clamp(lit[i]);
      x.fillStyle = a > 0.01 ? `rgba(239,75,6,${0.18 + 0.2 * a})` : 'rgba(42,36,32,0.08)'; x.beginPath(); x.arc(cx, cy, 150, 0, 7); x.fill();
      font(x, 50, 800); x.fillStyle = a > 0.5 ? '#C43D04' : INKC; x.textAlign = 'center'; x.fillText(s, cx, h - 58); }); };
  const cFace = new THREE.Mesh(new THREE.PlaneGeometry(CW - 0.3, CH - 0.3), new THREE.MeshStandardMaterial(decal({ map: cLt.tex, roughness: 0.75, emissive: new THREE.Color('#FFFFFF'), emissiveMap: cLt.tex, emissiveIntensity: 0.14 })));
  cFace.position.set(0, CH / 2, CT / 2 + 0.05); slabG.add(cFace);
  const dials = DIALS.map((s, i) => { const g = new THREE.Group(); g.position.set((DU[i] - 0.5) * (CW - 0.3), CH / 2 + (0.5 - DV) * (CH - 0.3), CT / 2); slabG.add(g);
    const spin = new THREE.Group(); g.add(spin);
    const bodyM = std('#20324A', { roughness: 0.4, metalness: 0.2, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.08, 0.7, 40), bodyM); cyl.rotation.x = Math.PI / 2; cyl.position.z = 0.25; cyl.castShadow = true; spin.add(cyl);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.12, 40), std('#2F4666', { roughness: 0.35 })); cap.rotation.x = Math.PI / 2; cap.position.z = 0.66; spin.add(cap);
    const notch = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.62, 0.1), new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false })); notch.position.set(0, 0.42, 0.76); spin.add(notch);
    const ringM = new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.09, 10, 48), ringM); ring.position.z = 0.12; g.add(ring);
    return { g, spin, bodyM, ringM, ring }; });
  let calcP = 0;
  const calc = { pos: [CX, CY], dialAt: (i, dz = 1.2) => toPlan(dials[i].g, 0, 0, dz), screen: () => toPlan(slabG, 0, CH * 0.78, CT / 2 + 0.3), top: () => toPlan(slabG, 0, CH + 0.8, 0),
    out: () => toPlan(slabG, CW / 2 + 0.4, CH * 0.3, 0.6),
    // p = rise; lit[3] dial glow 0..1; ang[3] dial turn (radians); emi = screen glow
    set(p, lit = [0, 0, 0], ang = [0, 0, 0], emi = 0) { calcP = clamp(p); cG.visible = calcP > 0.01; if (!cG.visible) return; const k = backOut(calcP);
      cR.position.y = -7 * (1 - Math.min(1, k)); cR.scale.setScalar(Math.max(0.001, 0.6 + 0.4 * Math.min(1, k)));
      cLt.paint(lit.map((v) => Math.round(clamp(v) * 8)).join(',') + '|' + Math.round(clamp(emi) * 8), (x, w, h) => paintCalc(x, w, h, lit.map((v) => Math.round(clamp(v) * 8) / 8), Math.round(clamp(emi) * 8) / 8));
      dials.forEach((d, i) => { const a = clamp(lit[i] || 0); d.bodyM.emissiveIntensity = 0.5 * a; d.ringM.opacity = 0.85 * a; d.ring.visible = a > 0.01; d.spin.rotation.z = -(ang[i] || 0); }); } };
  reg(() => calc.set(0));

  // ================= TIMELINE RAIL + monthly EMI blocks (interest bottom / principal top)
  const RX0 = 1.6, RY = 13.5, RMAX = 27.2, NMAX = 24, BW = 1.15, BD = 1.8;
  const railM = std('#2E3B4E', { roughness: 0.55 }); const rail = add(new THREE.Mesh(new RoundedBoxGeometry(1, 0.34, 2.3, 3, 0.1), railM)); rail.castShadow = rail.receiveShadow = true;
  const railLine = add(new THREE.Mesh(new THREE.BoxGeometry(1, 0.05, 0.16), new THREE.MeshBasicMaterial({ color: '#FFB37E', toneMapped: false })));
  const unit = new RoundedBoxGeometry(1, 1, 1, 3, 0.08);
  const blocks = Array.from({ length: NMAX }, () => { const g = add(new THREE.Group());
    const im = std(OR, { roughness: 0.55, emissive: new THREE.Color(OR), emissiveIntensity: 0.12 }), pm = std(TL, { roughness: 0.55, emissive: new THREE.Color(TL), emissiveIntensity: 0.12 });
    const bi = new THREE.Mesh(unit, im), bp = new THREE.Mesh(unit, pm); bi.castShadow = bp.castShadow = true; bi.receiveShadow = bp.receiveShadow = true; g.add(bi, bp); return { g, bi, bp, im, pm }; });
  // end-of-loan post (pole + plate)
  const endG = add(new THREE.Group()); { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 3.4, 10), std('#4A5A70')); pole.position.y = 1.7; pole.castShadow = true; endG.add(pole);
    const flagLt = liveTex(300, 180); flagLt.paint('f', (x, w, h) => { x.fillStyle = NAVYC; x.fillRect(0, 0, w, h); font(x, 64, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('END', w / 2, h / 2 + 3); });
    const fl = rbox(endG, 1.7, 1.0, 0.14, 0.05, std(NAVYC)); fl.position.set(0.95, 2.9, 0); const ff = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.92), new THREE.MeshBasicMaterial(decal({ map: flagLt.tex, toneMapped: false }))); ff.position.set(0.95, 2.9, 0.13); endG.add(ff); }
  let railState = { n: 12, len: 20, h: 3.0 };
  const bx = (i, n, len) => RX0 + 0.9 + (len - 1.8) * (n > 1 ? i / (n - 1) : 0.5);
  const railApi = { y: RY, x0: RX0,
    blockAt: (i, dz = 0.6) => { const { n, len, h } = railState; return [bx(Math.min(i, n - 1), n, len), RY, 0.34 + h + dz]; },
    end: (dz = 3.6) => [RX0 + railState.len, RY, dz], mid: (dz = 0) => [RX0 + railState.len / 2, RY, 0.34 + railState.h + dz],
    // o: { k: roll-out 0..1, n: blocks, len: rail length, h: EMI block height, f0/f1: interest share first/last, glow, hl: index highlighted, tint: [color, a] , endA: end post }
    set(o = {}) { const k = clamp(o.k ?? 1), n = Math.max(1, Math.min(NMAX, Math.round(o.n ?? 12))), len = Math.min(RMAX, o.len ?? 20), h = o.h ?? 3.0; railState = { n, len, h };
      const vis = (o.railA ?? 1) > 0.01 && k > 0.001; rail.visible = railLine.visible = vis; if (!vis) { blocks.forEach((b) => (b.g.visible = false)); endG.visible = false; return; }
      const L = Math.max(0.2, len * ease(Math.min(1, k * 1.6))); rail.scale.x = L; rail.position.copy(P(RX0 + L / 2, RY, 0.17)); railLine.scale.x = Math.max(0.1, L - 0.6); railLine.position.copy(P(RX0 + L / 2, RY - 1.0, 0.36));
      const f0 = o.f0 ?? 0.88, f1 = o.f1 ?? 0.14, gl = clamp(o.glow ?? 0), tint = o.tint;
      blocks.forEach((b, i) => { if (i >= n) { b.g.visible = false; return; } const kb = clamp(k * (n + 3) - i - 1); b.g.visible = kb > 0.01; if (!b.g.visible) return;
        const f = f0 + (f1 - f0) * (n > 1 ? i / (n - 1) : 0), hi = Math.max(0.08, h * f - 0.03), hp = Math.max(0.08, h * (1 - f) - 0.03), e = backOut(kb);
        b.g.position.copy(P(bx(i, n, len), RY, 0.36 + 3 * (1 - Math.min(1, e)))); b.g.scale.setScalar(Math.max(0.001, 0.5 + 0.5 * Math.min(1.05, e)));
        b.bi.scale.set(BW, hi, BD); b.bi.position.y = hi / 2; b.bp.scale.set(BW * 0.96, hp, BD * 0.96); b.bp.position.y = hi + 0.06 + hp / 2;
        const hl = o.hl === i ? 1 : 0; b.im.emissiveIntensity = 0.12 + 0.5 * gl + 0.6 * hl; b.pm.emissiveIntensity = 0.12 + 0.5 * gl + 0.6 * hl;
        b.im.color.set(OR); b.pm.color.set(TL); if (tint && tint[1] > 0.01) { b.im.color.lerp(new THREE.Color(tint[0]), clamp(tint[1])); b.pm.color.lerp(new THREE.Color(tint[0]), clamp(tint[1]) * 0.6); } });
      endG.visible = (o.endA ?? 0) > 0.01; if (endG.visible) { endG.position.copy(P(RX0 + len + 0.2, RY + 0.4, 0.34)); endG.scale.setScalar(Math.max(0.001, backOut(clamp(o.endA)))); } } };
  reg(() => railApi.set({ k: 0 }));

  // ================= a single loose EMI block (ch1: fed out of the calculator; ch5: the EMI in the budget is a tray segment instead)
  const oneG = add(new THREE.Group()); const oneI = new THREE.Mesh(unit, std(OR, { roughness: 0.5, emissive: new THREE.Color(OR), emissiveIntensity: 0.3 })), oneP = new THREE.Mesh(unit, std(TL, { roughness: 0.5, emissive: new THREE.Color(TL), emissiveIntensity: 0.3 }));
  const oneW = new THREE.Mesh(unit, std('#F3E6D2', { roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.35 })); [oneI, oneP, oneW].forEach((m) => { m.castShadow = true; oneG.add(m); });
  const one = { set(p, pos, split = 0, s = 1) { p = clamp(p); oneG.visible = p > 0.01; if (!oneG.visible) return; oneG.position.copy(P(...pos)); oneG.rotation.y = 0.16; oneG.scale.setScalar(Math.max(0.001, s * backOut(p)));
      const H = 2.6, sp = ease(split), f = 0.78; oneW.visible = sp < 0.99; oneW.scale.set(1.5, H, 2.0); oneW.position.y = H / 2; oneW.material.opacity = 1;
      oneI.visible = oneP.visible = sp > 0.01; const hi = H * f, hp = H * (1 - f) - 0.06; oneI.scale.set(1.5, hi, 2.0); oneI.position.set(-0.9 * sp, hi / 2, 0); oneP.scale.set(1.45, hp, 1.95); oneP.position.set(0.9 * sp, hi + 0.06 + hp / 2 + 0.6 * sp, 0);
      if (sp > 0.01) oneW.visible = false; },
    top: () => toPlan(oneG, 0, 3.2, 0) };
  reg(() => { oneG.visible = false; });

  // ================= BALANCE column (what you still owe)
  const BX = 3.0, BY = 22.0, BHMAX = 9.0;
  const bG = add(new THREE.Group()); bG.position.copy(P(BX, BY, 0)); bG.rotation.y = 0.16;
  const bM = std('#D9C7AE', { roughness: 0.6, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 }); const bCol = rbox(bG, 2.4, 1, 2.4, 0.16, bM);
  const bBase = rbox(bG, 3.0, 0.3, 3.0, 0.1, std('#2E3B4E')); bBase.position.y = 0.15;
  let balH = BHMAX;
  const balance = { pos: [BX, BY], top: (dz = 0.5) => [BX, BY, 0.36 + balH + dz],
    set(p, frac = 1, glow = 0) { p = clamp(p); bG.visible = p > 0.01; if (!bG.visible) return; balH = Math.max(0.2, BHMAX * clamp(frac) * ease(p)); bCol.scale.y = balH; bCol.position.y = 0.36 + balH / 2; bM.emissiveIntensity = 0.5 * clamp(glow); } };
  reg(() => balance.set(0));
  // a teal prepayment block that flies from a to b and sinks into the column (k 0..1)
  const flyG = add(new THREE.Group()); const flyB = rbox(flyG, 1.6, 1.2, 1.6, 0.12, std(TL, { emissive: new THREE.Color(TL), emissiveIntensity: 0.5 }));
  const flyer = { set(k, a, b) { k = clamp(k); flyG.visible = k > 0.01 && k < 0.995; if (!flyG.visible) return; const e = ease(k); const v = P(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e + 5 * Math.sin(Math.PI * e));
      flyG.position.copy(v); flyG.rotation.y = 2 * e; flyG.scale.setScalar(Math.max(0.001, 1 - 0.6 * prog(k, 0.85, 1))); } };
  reg(() => { flyG.visible = false; });

  // ================= RATE GAUGES (needle, no scale). gauge[1] carries a padlock (fixed for a period)
  function makeGauge(x, y, rotY, lockable) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, 0)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 2.6, 12), std('#4A5A70')); post.position.y = 1.3; post.castShadow = true; rise.add(post);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 0.3, 24), std('#2E3B4E')); base.position.y = 0.15; base.castShadow = base.receiveShadow = true; rise.add(base);
    const head = new THREE.Group(); head.position.y = 4.4; rise.add(head);
    const rimM = std('#2E3B4E', { roughness: 0.45, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 0.4, 48), rimM); disc.rotation.x = Math.PI / 2; disc.castShadow = true; head.add(disc);
    const lt = liveTex(512, 512); lt.paint('g', (c, w, h) => { c.fillStyle = '#F4EDE2'; c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, 7); c.fill();
      // a plain arc band, teal → orange → red, NO numbers or ticks with values
      const gr = c.createLinearGradient(60, 0, w - 60, 0); gr.addColorStop(0, TEAL); gr.addColorStop(0.5, '#F0A040'); gr.addColorStop(1, RED); c.strokeStyle = gr; c.lineWidth = 46; c.lineCap = 'round';
      c.beginPath(); c.arc(w / 2, h / 2 + 30, 180, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); font(c, 62, 800); c.fillStyle = INKC; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('RATE', w / 2, h * 0.74); });
    const face = new THREE.Mesh(new THREE.CircleGeometry(1.8, 48), new THREE.MeshBasicMaterial(decal({ map: lt.tex, toneMapped: false }))); face.position.z = 0.26; head.add(face);
    const nd = new THREE.Group(); nd.position.set(0, -0.21, 0.36); head.add(nd);
    const needle = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.45, 0.06), new THREE.MeshBasicMaterial({ color: '#2A2420', toneMapped: false })); needle.position.y = 0.72; nd.add(needle);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.14, 20), std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.4 })); hub.rotation.x = Math.PI / 2; nd.add(hub);
    let lockG = null; if (lockable) { lockG = new THREE.Group(); lockG.position.set(1.9, 1.7, 0.4); lockG.scale.setScalar(1.6); head.add(lockG); const lm = std(TEAL, { emissive: new THREE.Color(TEAL), emissiveIntensity: 0.35, roughness: 0.4 });
      rbox(lockG, 1.0, 0.8, 0.4, 0.08, lm); const sh = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.08, 10, 24, Math.PI), std('#C9D2DC', { metalness: 0.5, roughness: 0.3 })); sh.position.y = 0.38; lockG.add(sh); }
    const gg = { top: () => toPlan(head, 0, 2.6, 0.3), center: () => toPlan(head, 0, 0, 0.5),
      // p rise; v needle -1..1 (left..right); glow; lock 0..1
      set(p, v = 0, glow = 0, lock = 0) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const k = backOut(p); rise.scale.setScalar(Math.max(0.001, 1.15 * (0.4 + 0.6 * Math.min(1, k)))); rise.position.y = -3 * (1 - Math.min(1, k));
        nd.rotation.z = -1.0 * Math.max(-1, Math.min(1, v)); rimM.emissiveIntensity = 0.6 * clamp(glow); if (lockG) { lockG.visible = lock > 0.01; lockG.scale.setScalar(Math.max(0.001, 1.6 * backOut(clamp(lock)))); } } };
    reg(() => gg.set(0)); return gg; }
  const gauges = [makeGauge(12.6, 24.5, 0.1, false), makeGauge(16.6, 21.0, -0.05, true)];

  // ================= TOTAL-INTEREST coin stack (blank discs)
  const SX = 27.2, SY = 18.5, NC = 26, DH = 0.34;
  const coinM = std(OR, { roughness: 0.4, metalness: 0.25, emissive: new THREE.Color(OR), emissiveIntensity: 0.15 });
  const coinG = add(new THREE.Group()); coinG.position.copy(P(SX, SY, 0));
  const coinGeo = new THREE.CylinderGeometry(1.25, 1.25, DH - 0.05, 36);
  const coins = Array.from({ length: NC }, (_, i) => { const m = new THREE.Mesh(coinGeo, coinM); m.castShadow = m.receiveShadow = true; m.position.set(0.06 * Math.sin(i * 2.3), DH * i + DH / 2 + 0.3, 0.06 * Math.cos(i * 1.7)); coinG.add(m); return m; });
  { const b = rbox(coinG, 3.0, 0.3, 3.0, 0.1, std('#2E3B4E')); b.position.y = 0.15; }
  let coinN = 0;
  const coinStack = { pos: [SX, SY], top: (dz = 0.6) => [SX, SY, 0.3 + DH * coinN + dz],
    set(p, n = 10, color = OR, glow = 0) { p = clamp(p); coinG.visible = p > 0.01; if (!coinG.visible) return; coinN = Math.max(0, Math.min(NC, n * ease(p)));
      coins.forEach((c, i) => { const v = clamp(coinN - i); c.visible = v > 0.02; c.scale.set(1, Math.max(0.05, v), 1); }); coinM.color.set(color); coinM.emissive.set(color); coinM.emissiveIntensity = 0.15 + 0.45 * clamp(glow); } };
  reg(() => coinStack.set(0));

  // ================= PREPAYMENT LEVER beside the rail
  const LX = 11.2, LY = 9.2;
  const lvG = add(new THREE.Group()); lvG.position.copy(P(LX, LY, 0)); lvG.rotation.y = 0.2;
  { const b = rbox(lvG, 2.2, 0.9, 1.6, 0.16, std('#2E3B4E', { roughness: 0.5 })); b.position.y = 0.45; const slot = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, 1.2), std('#111822')); slot.position.y = 0.93; lvG.add(slot); }
  const arm = new THREE.Group(); arm.position.y = 0.92; lvG.add(arm);
  { const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.8, 12), std('#C9D2DC', { metalness: 0.6, roughness: 0.3 })); rod.position.y = 1.4; rod.castShadow = true; arm.add(rod); }
  const knobM = std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.3, roughness: 0.35 });
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 16), knobM); knob.position.y = 2.9; knob.castShadow = true; arm.add(knob);
  const lever = { pos: [LX, LY], knob: () => toPlan(knob, 0, 0.6, 0), top: () => toPlan(lvG, 0, 1.2, 0),
    set(p, pull = 0, glow = 0) { p = clamp(p); lvG.visible = p > 0.01; if (!lvG.visible) return; lvG.scale.setScalar(Math.max(0.001, 1.2 * backOut(p))); arm.rotation.x = 0.55 - 1.2 * ease(pull); knobM.emissiveIntensity = 0.3 + 0.9 * clamp(glow); } };
  reg(() => lever.set(0));

  // ================= BUDGET TRAY (monthly income): segments laid end to end; the emergency block is pushed off the end when the EMI overfills
  const TX0 = 3.0, TYB = 6.0, TL0 = 23.0;
  const trG = add(new THREE.Group()); trG.position.copy(P(TX0, TYB, 0));
  const trBase = rbox(trG, TL0, 0.4, 2.8, 0.12, std('#2E3B4E', { roughness: 0.5 })); trBase.position.set(TL0 / 2, 0.2, 0);
  [0, TL0].forEach((x) => { const s = rbox(trG, 0.3, 2.4, 2.8, 0.08, std('#4A5A70')); s.position.set(x, 1.2, 0); });
  const freeM = new THREE.MeshBasicMaterial(decal({ color: TEAL, transparent: true, opacity: 0.0, toneMapped: false, depthWrite: false }));
  const free = new THREE.Mesh(new THREE.PlaneGeometry(1, 2.4), freeM); free.rotation.x = -Math.PI / 2; trG.add(free);
  const SEGS = [['fixed expenses', '#D9C7AE', 6.2], ['school fees', '#A9BFDE', 2.6], ['running the house', '#C9B8E6', 2.8], ['EMI', ORANGE, 4.2], ['emergency', '#7FD3C9', 3.0]];
  const segs = SEGS.map(([, c]) => { const m = std(c, { roughness: 0.6, emissive: new THREE.Color(c), emissiveIntensity: 0.08 }); const me = rbox(trG, 1, 1, 1, 0.1, m); me.visible = false; return { me, m, c }; });
  const segPos = [];
  const budget = { segs: SEGS, at: (i, dz = 0.7) => { const s = segPos[i]; return s ? toPlan(trG, s[0], s[1] + dz, 0) : toPlan(trG, 0, 2, 0); }, end: () => toPlan(trG, TL0, 2.6, 0), freeAt: () => toPlan(trG, free.position.x, 0.6, 0),
    // ks[5] segment drop-ins; emiLen: EMI length; spill 0..1 pushes emergency off; red 0..1 tints EMI red; freeA teal free-space glow
    set(p, ks = [], o = {}) { p = clamp(p); trG.visible = p > 0.01; if (!trG.visible) return; trG.scale.setScalar(Math.max(0.001, Math.min(1, backOut(p))));
      const emiLen = o.emiLen ?? SEGS[3][2]; let x = 0.25; segPos.length = 0;
      segs.forEach((s, i) => { const k = clamp(ks[i] ?? 0), len = i === 3 ? emiLen : SEGS[i][2], H = i === 3 ? 1.9 : 1.6, D = 2.2 - 0.04 * i; s.me.visible = k > 0.01;
        let cx = x + len / 2, cz = 0.42 + H / 2, rz = 0;
        if (i === 4) { const sp = ease(o.spill ?? 0); const over = Math.max(0, x + len - TL0 + 0.2); cx += over; if (sp > 0) { cx += 2.2 * sp; cz -= 3.2 * sp * sp; rz = -1.2 * sp; } }
        const e = ease(k); segPos[i] = [cx, cz + H / 2]; if (s.me.visible) { s.me.scale.set(len - 0.08, H, D); s.me.position.set(cx, cz + 4 * (1 - e), 0); s.me.rotation.z = rz;
          s.m.color.set(s.c); if (i === 3) { s.m.color.lerp(new THREE.Color(RED), clamp(o.red ?? 0)); s.m.emissive.copy(s.m.color); s.m.emissiveIntensity = 0.15 + 0.35 * clamp(o.glow ?? 0); } }
        x += len + 0.08; });
      const used = Math.min(TL0, x), fl = Math.max(0, TL0 - used - 0.25); free.visible = (o.freeA ?? 0) > 0.01 && fl > 0.2; if (free.visible) { free.scale.x = fl; free.position.set(used + fl / 2, 0.46, 0); freeM.opacity = 0.75 * clamp(o.freeA); } } };
  reg(() => budget.set(0));

  const cams = {
    wide: { s: 15.5, yaw: -0.5, pitch: 0.95, tx: 960, ty: 600, fx: 15, fy: 20, fz: 3 },
    calc: { s: 46, yaw: -0.2, pitch: 1.08, tx: 1180, ty: 560, fx: 8.2, fy: 30, fz: 4.2 },
    rail: { s: 30, yaw: -0.28, pitch: 1.0, tx: 1120, ty: 600, fx: 14.5, fy: 14, fz: 2.0 },
    railLong: { s: 24, yaw: -0.3, pitch: 0.98, tx: 1100, ty: 600, fx: 15, fy: 15, fz: 2.0 },
    gauges: { s: 44, yaw: -0.12, pitch: 1.08, tx: 1200, ty: 520, fx: 14.6, fy: 22.5, fz: 4.4 },
    coins: { s: 34, yaw: -0.5, pitch: 1.02, tx: 1150, ty: 580, fx: 21, fy: 16, fz: 2.6 },
    lever: { s: 34, yaw: -0.2, pitch: 1.02, tx: 1150, ty: 600, fx: 9, fy: 15, fz: 2.4 },
    budget: { s: 32, yaw: -0.12, pitch: 1.0, tx: 1080, ty: 620, fx: 14.5, fy: 7.5, fz: 1.6 } };

  return { root, calc, rail: railApi, one, balance, flyer, gauges, coinStack, lever, budget, cams, toPlan, reset() { R.forEach((f) => f()); } };
}
