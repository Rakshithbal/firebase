// Y46 (from Y39 — Y28/Y15 — from Y11/Y13) shared 2D helpers for the chapter modules (dark-glass cards, ticks, crosses, chips). Pure functions of t.
export const TEAL = '#1FA39A', SOFT = '#FFB37E', GREY = '#A79C92', RED = '#D93A2B', LABEL = '#5A2A12', COOLC = '#3F7FBF';
export function tick(ctx, x, y, k, color = '#EF4B06', s = 1) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 7 * s; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); const a = Math.min(1, k * 2), b = Math.max(0, k * 2 - 1); ctx.moveTo(x, y); ctx.lineTo(x + 10 * s * a, y + 12 * s * a); if (b > 0) ctx.lineTo(x + 10 * s + 20 * s * b, y + 12 * s - 28 * s * b); ctx.stroke(); ctx.restore(); }
// a word time by normalised word (U.norm); n = nth occurrence
export const W = (env) => (id, word, n = 0) => env.tl.word(id, word, n);
// one dark-glass card on the left third — small kicker (Inter 800 caps) + 1–3 lines (Cormorant). lines: 'text' or ['text', color, alpha]
export function gcard(env, a, kicker, lines, o = {}) { if (a <= 0.01) return; const { O, ctx, INK } = env; const x = o.x ?? 70, y = o.y ?? 300, size = o.size ?? 46, gap = size * 1.22;
  ctx.save(); ctx.font = `700 ${size}px "Cormorant"`; const L = lines.map((l) => (Array.isArray(l) ? l : [l])); const w = Math.max(o.w ?? 480, ...L.map(([s]) => ctx.measureText(s).width + 90)); ctx.restore();
  const h = 96 + L.length * gap; env.card(x, y, w, h, a); O.text(kicker, x + 40, y + 46, 20, o.kc || SOFT, 800, 'left', a, 'Inter', 5);
  L.forEach(([s, col, la], i) => O.text(s, x + 40, y + 46 + gap * 0.5 + 40 + i * gap, size, col || INK, 700, 'left', a * (la ?? 1), 'Cormorant')); }
// chip anchored to a 3D plan point (x, y, z in feet); hidden near the caption band, the note and the mark
export function chip(env, s, pt, a, bg = '#A8532C', size = 24) { if (a <= 0.01) return; const p = env.scr(pt[0], pt[1], pt[2] ?? 0);
  a *= env.U.clamp((880 - p[1]) / 40) * env.U.clamp((p[1] - 110) / 40) * env.U.clamp((p[0] - 60) / 60) * env.U.clamp((1860 - p[0]) / 60); if (a <= 0.01) return;
  env.O.tag(s, p[0], p[1], size, '#fff', bg, a, env.U.backOut(Math.min(1, a))); }
export const win = (env, t, a, b, f = 0.3) => env.U.prog(t, a - f, a) * (1 - env.U.prog(t, b - f, b));
// Y46: room blocks. FOOT = footprint height factor (low slabs with labels); blk(E, name, p, hk, slide, rect)
export const FOOT = 0.12;
export function blk(E, name, p, hk = 1, slide = [0, 0], rect = null) { E.blocks[name].set(p, slide, rect, hk); }
export const lerpR = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
// hide the finished-house props (the kit's reset shows the finished example house: all rooms, door, verandah + bench, car)
export function bare(E) { Object.keys(E.blocks).forEach((k) => E.blocks[k].set(0)); E.verandah.set(0, 0); E.door.set(12.5, 0); E.car.set(0); }
// the finished example house (as at the end of the video): verandah, buffer, fins, pergola, tree, small shaded west windows
export function finished(E) { E.roof.set(0); E.fins.set(1); E.pergola.set(1, 1); E.tree.set(1); E.wins.stW.on = 1; E.wins.stW.span(20.5, 23.5, 2.2, 4.2); E.chajja.set(1, 'stW', 0, '#2BB3A8'); }
