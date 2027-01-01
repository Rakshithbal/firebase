// Y65 chapter 6 — Close (S6_1–S6_3). The house holds on the tile, inner walls finished, the outer face clean after a passing shower; the three
// rooms glow in turn on the words (distemper → store room · emulsion → children's room · exterior → outer face); S6_2 the wall section fans
// open once more and the checklist board rises and ticks; S6_3 "confirm with your painter and your engineer", slow pull-back; BNB end card.
import { W, chip, note, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, BRAND, INK, HOLD, C } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), A = C.at;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const s2 = tl.start('S6_2'), s3 = tl.start('S6_3'), tDist = w('S6_1', 'distemper'), tEmul = w('S6_1', 'emulsion'), tExt = w('S6_1', 'exterior'), tUnder = w('S6_2', 'under'), tLayers = w('S6_2', 'layers'), tPainter = w('S6_3', 'painter'), tEng = w('S6_3', 'engineer');
  const keys = [HOLD(from + 0.6, cam(K.house, { s: 28, yaw: -0.6, fz: 4 })), HOLD(tExt - 0.4, cam(K.ext, { s: 30, yaw: -1.0 })),
    HOLD(s2 + 0.1, cam(K.board, { s: 48, yaw: -0.2, fx: 12.6, fy: 9.5, fz: 2.8, pitch: 1.12 })), HOLD(s3 + 0.1, cam(K.board, { s: 60, yaw: -0.08, fx: 16.8 })), HOLD(tEng - 0.4, cam(K.wide, { s: 15, yaw: -0.5 })), HOLD(to + 0.5, cam(K.wide, { s: 14.5, yaw: -0.38 }))];
  const win = (t, a, b) => P(t, a - 0.2, a + 0.3) * (1 - P(t, b - 0.3, b + 0.1));
  return { from, to, keys, words: ['distemper', 'lowtouch', 'emulsion', 'used', 'exterior', 'weather', 'under', 'layers', 'painter', 'engineer'],
    update(t) { if (t < from) return;
      C.walls.set({ store: { kind: 'dist', paint: 1, glow: win(t, tDist, tEmul), teal: win(t, tDist, tEmul) }, child: { kind: 'emul', paint: 1, glow: win(t, tEmul, tExt), teal: win(t, tEmul, tExt) }, bath: { kind: 'bath', paint: 1, tiles: 1 } });
      C.roof.set({ lift: P(t, from, from + 0.8) * (1 - P(t, tExt - 0.8, tExt)) });
      C.ext.set({ good: win(t, tExt, s2 + 0.5), clean: 1 });
      C.weather.set({ cloud: P(t, from, from + 0.6) * (1 - P(t, tEmul, tExt)), rain: P(t, from + 0.2, from + 0.8) * (1 - P(t, tEmul - 0.6, tEmul)), t, cloudDx: 3 * P(t, from, tExt) });
      C.tins.forEach((tn) => tn.set({ show: 1, t }));
      C.stackA.set({ show: P(t, s2 - 0.3, s2 + 0.5) * (1 - P(t, tEng - 0.6, tEng)), fan: P(t, tUnder - 0.2, tUnder + 0.8), x: 0 });
      const n = [s2 - 0.2, tUnder - 0.3, tUnder + 0.3, tLayers - 0.2, tLayers + 0.4].reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.4), 0);
      C.checklist.set(P(t, s2 - 0.3, s2 + 0.5)); C.checklist.redraw('n' + Math.round(n * 20), n); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return;
      note(env, P(t, from + 0.3, from + 0.7) * (1 - P(t, s2 - 0.3, s2)) * fade, 'PICK THE PAINT BY THE JOB', [['distemper · low-touch spaces', INK, P(t, tDist - 0.3, tDist)], ['emulsion · rooms in use', INK, P(t, tEmul - 0.3, tEmul)], ['exterior paint · the weather', TEAL, P(t, tExt - 0.3, tExt)]], { w: 660 });
      note(env, P(t, tUnder - 0.4, tUnder) * (1 - P(t, s3 - 0.3, s3)) * fade, 'ASK WHAT GOES UNDER IT', [['the layers matter as much', BRAND.orange]], { w: 620 });
      note(env, P(t, s3 - 0.1, s3 + 0.3) * fade, 'CONFIRM THE PLAN', [['with your painter', INK, P(t, tPainter - 0.4, tPainter)], ['and your engineer', TEAL, P(t, tEng - 0.4, tEng)]], { w: 600 }); } };
}
