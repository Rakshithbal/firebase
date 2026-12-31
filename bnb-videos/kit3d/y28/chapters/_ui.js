// Y28 (copied from Y15 — from Y11/Y13) shared 2D helpers for the chapter modules (dark-glass cards, ticks, crosses, pills). Pure functions of t.
export const TEAL = '#1FA39A', SOFT = '#FFB37E', GREY = '#A79C92', RED = '#D93A2B';
export function tick(ctx, x, y, k, color = '#EF4B06', s = 1) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 7 * s; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); const a = Math.min(1, k * 2), b = Math.max(0, k * 2 - 1); ctx.moveTo(x, y); ctx.lineTo(x + 10 * s * a, y + 12 * s * a); if (b > 0) ctx.lineTo(x + 10 * s + 20 * s * b, y + 12 * s - 28 * s * b); ctx.stroke(); ctx.restore(); }
export function cross(ctx, x, y, k, color = RED, s = 1) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 7 * s; ctx.lineCap = 'round'; const r = 13 * s;
  const a = Math.min(1, k * 2), b = Math.max(0, k * 2 - 1); ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); if (b > 0) { ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); } ctx.stroke(); ctx.restore(); }
export function pill(env, s, x, y, a, bg, size = 40, fg = '#fff') { if (a <= 0.01) return; const { ctx, O, U } = env; ctx.save(); ctx.globalAlpha *= a; const sc = U.backOut(Math.min(1, a));
  ctx.font = `700 ${size}px "Cormorant"`; const w = ctx.measureText(s).width + size * 1.4, h = size * 1.75; ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.fillStyle = bg; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 16; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill(); ctx.shadowBlur = 0;
  O.text(s, 0, 2, size, fg, 700, 'center', 1, 'Cormorant'); ctx.restore(); }
// a word time by normalised word (U.norm); n = nth occurrence
export const W = (env) => (id, word, n = 0) => env.tl.word(id, word, n);
// Y15: one dark-glass card on the left third — small kicker (Inter 800 caps) + 1–3 lines (Cormorant). lines: 'text' or ['text', color, alpha]
export function gcard(env, a, kicker, lines, o = {}) { if (a <= 0.01) return; const { O, ctx, INK } = env; const x = o.x ?? 70, y = o.y ?? 300, size = o.size ?? 46, gap = size * 1.22;
  ctx.save(); ctx.font = `700 ${size}px "Cormorant"`; const L = lines.map((l) => (Array.isArray(l) ? l : [l])); const w = Math.max(o.w ?? 480, ...L.map(([s]) => ctx.measureText(s).width + 90)); ctx.restore();
  const h = 96 + L.length * gap; env.card(x, y, w, h, a); O.text(kicker, x + 40, y + 46, 20, SOFT, 800, 'left', a, 'Inter', 5);
  L.forEach(([s, col, la], i) => O.text(s, x + 40, y + 46 + gap * 0.5 + 40 + i * gap, size, col || INK, 700, 'left', a * (la ?? 1), 'Cormorant')); }
// chip anchored to a 3D plan point (x, y, z in feet)
export function chip(env, s, pt, a, bg = '#A8532C', size = 24) { if (a <= 0.01) return; const p = env.scr(pt[0], pt[1], pt[2] ?? 0);
  a *= env.U.clamp((880 - p[1]) / 40) * env.U.clamp((p[1] - 110) / 40) * env.U.clamp((p[0] - 60) / 60) * env.U.clamp((1860 - p[0]) / 60); if (a <= 0.01) return;   // never over the caption band, the note or the mark
  env.O.tag(s, p[0], p[1], size, '#fff', bg, a, env.U.backOut(Math.min(1, a))); }
export const win = (env, t, a, b, f = 0.3) => env.U.prog(t, a - f, a) * (1 - env.U.prog(t, b - f, b));
// Y28 additions: chip on the option-B tile (plan point + X2), build/unbuild the house by k (1 = built, 0 = gone; pure), split framing, a P2 board framing
export function chip2(env, s, pt, a, bg = '#A8532C', size = 24) { if (a <= 0.01) return; const p = env.scr2(pt[0], pt[1], pt[2] ?? 0);
  a *= env.U.clamp((880 - p[1]) / 40) * env.U.clamp((p[1] - 110) / 40) * env.U.clamp((p[0] - 60) / 60) * env.U.clamp((1860 - p[0]) / 60); if (a <= 0.01) return;
  env.O.tag(s, p[0], p[1], size, '#fff', bg, a, env.U.backOut(Math.min(1, a))); }
export function buildK(house, k) { house.buildIn(k, { slab: [-10, -9], shell: [0.3, 0.75], rooms: [0.05, 0.1, 0.15, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.55, 0.6], door: [0.7, 0.95], window: [0.65, 0.95], landscape: [0.7, 1] }); }
export const SPLIT = { s: 12.5, yaw: -0.3, pitch: 0.95, tx: 1120, ty: 610, fx: 36, fy: 24, fz: 2 };
export const on2 = (env, c) => Object.assign({}, c, { fx: c.fx + env.X2 });
export const LABEL = '#5A2A12';
