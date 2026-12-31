// Y27 short headline card: kicker + one line (two at most), left third. The 3D scene carries the rest.
export function hl(env, kicker, line, a, color, line2 = '') { if (a <= 0.01) return; const { O } = env; env.card(70, 300, 600, line2 ? 200 : 150, a);
  O.text(kicker, 110, 345, 22, '#FFB37E', 800, 'left', a, 'Inter', 5); O.text(line, 110, 405, 46, color || env.INK, 700, 'left', a, 'Cormorant'); if (line2) O.text(line2, 110, 458, 34, '#E9DED3', 700, 'left', a, 'Cormorant'); }
