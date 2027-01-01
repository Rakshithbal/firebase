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
