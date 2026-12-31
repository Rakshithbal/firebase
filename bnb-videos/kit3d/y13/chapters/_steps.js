// Y13: the step strip (top-right under the BNB mark) — five numbered dots, the current one orange, with its name. Pure 2D.
const NAMES = ['role', 'registration', 'skills', 'clients', 'trust'];
export function stepStrip(env, t, n, a) { if (a <= 0.01) return; const { ctx, O, BRAND } = env; ctx.save(); ctx.globalAlpha *= a; env.card(1340, 140, 520, 84, 1);
  NAMES.forEach((s, i) => { const x = 1390 + i * 105; ctx.fillStyle = i === n ? BRAND.orange : i < n ? 'rgba(255,179,126,0.55)' : 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.arc(x, 172, 15, 0, 7); ctx.fill();
    O.text(String(i + 1), x, 173, 16, '#fff', 800, 'center', 1, 'Inter'); O.text(s, x, 204, 15, i === n ? '#FFB37E' : 'rgba(255,255,255,0.6)', 700, 'center', 1, 'Inter'); }); ctx.restore(); }
export function stepTag(env, t, n, t0, a = 1) { const k = env.U.prog(t, t0, t0 + 0.4) * a; if (k <= 0) return; const p = env.scr(...env.A.steps.pos[n]); env.O.tag('STEP ' + (n + 1), p[0], p[1] - 40, 24, '#fff', env.BRAND.orange, k, env.U.backOut(k)); env.ring([p[0], p[1]], t, t0, env.BRAND.orange, 14, 140); }
