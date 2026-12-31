// Y11 shared 2D helpers for the chapter modules (dark-glass cards, ticks, crosses, pills). Pure functions of t.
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
// Y20: one dark-glass card on the left third — small Inter kicker + 1–2 Cormorant lines (+ optional grey note). lines: [[text, color?], ...]
export function note(env, a, kicker, lines, o = {}) { if (a <= 0.01) return; const { O, ctx, INK } = env; const x = o.x ?? 70, y = o.y ?? 300, w = o.w ?? 600;
  const h = 96 + lines.length * 52 + (o.sub ? 40 : 0); env.card(x, y, w, h, a); O.text(kicker, x + 40, y + 46, 22, o.kc || SOFT, 800, 'left', a, 'Inter', 5);
  lines.forEach(([s, c, la = 1], i) => O.text(s, x + 42, y + 100 + i * 52, 40, c || INK, 700, 'left', a * la, 'Cormorant'));
  if (o.sub) O.text(o.sub, x + 42, y + 100 + lines.length * 52 - 4, 20, GREY, 700, 'left', a, 'Inter', 1); }
// a chip anchored to a 3D plan point (offset dy px above it)
export function chip(env, s, at, a, bg, dy = 40, size = 24, dx = 0) { if (a <= 0.01) return; const p = env.scr(...at); env.O.tag(s, p[0] + dx, p[1] - dy, size, '#fff', bg, a, env.U.backOut(Math.min(1, a))); }
// Y44: the timeline rail + its six blocks in one call. st = array of 6 states ('n' | 'teal' | 'red' | 'dim') or one state; drop = per-block appear 0..1
export function railAll(env, p, o = {}) { const G = env.G; G.rail.set(p, o.teal ?? 0); const st = o.st || 'n';
  G.blocks.forEach((b, i) => { const a = (o.drop ? o.drop[i] : 1) * p; b.set(a, G.blockU[i], { state: Array.isArray(st) ? st[i] : st, pulse: o.pulse ?? 0, swing: 0.03 * Math.sin(i * 1.7 + (o.t || 0) * 1.3) }); }); }
