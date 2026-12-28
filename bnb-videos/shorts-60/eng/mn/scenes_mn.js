const MN_SCENES = {
'T12-B': `function draw(t) { header('1'); title('Twins?');
  frame(72, 430, 936, 760); const sp = .25 * Math.sin(t * .8);
  g.drawImage(pose3d(t, { ply: [-1.45, 0, 0, .5 + sp, 1], blk: [1.45, 0, 0, -.5 - sp, 1], cam: [0, 3.0, 10.4] }), 90, 450, 900, 720);
  tag(300, 1000, 230, 1080, 'BOARD A', 26, 1); tag(780, 1000, 700, 1080, 'BOARD B', 26, 1);
  const ts = W('same'); g.save(); g.globalAlpha *= eo(lin(t, ts - .1, ts + .3)); g.fillStyle = PAL.org; g.fillRect(500, 760, 80, 14); g.fillRect(500, 795, 80, 14); g.restore();
  plateAt(540, 1290, 'WHICH ONE FOR THE WARDROBE?', 26, false, lin(t, W('wardrobe') - .3, W('wardrobe') + .2), 'center'); }`,
'T12-C': `function draw(t) { header('2'); title('Sad shelf.');
  const ti = W('inside'), e = eio(lin(t, ti - .3, ti + .7));
  frame(72, 430, 936, 560);
  g.drawImage(pose3d(t, { ply: [-1.45, 0, e, .55, 1], blk: [1.45, 0, e, -.55, 1], cam: [0, 2.8, 10.2] }), 90, 400, 900, 620);
  plateAt(260, 950, 'LAYERS', 22, false, lin(t, ti, ti + .3), 'center'); plateAt(820, 950, 'STRIPS', 22, false, lin(t, ti + .15, ti + .45), 'center');
  const tw = W('wrong'), ts = W('sulk'), sag = eo(lin(t, tw, ts + .4)) * 90;
  frame(72, 1030, 936, 350); g.save(); g.strokeStyle = PAL.ink; g.lineWidth = 6; g.beginPath(); g.moveTo(150, 1110); g.lineTo(150, 1340); g.moveTo(930, 1110); g.lineTo(930, 1340); g.stroke();
  g.strokeStyle = PAL.org; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(160, 1180); g.quadraticCurveTo(540, 1180 + sag * 2, 920, 1180); g.stroke();
  ['#5d7fa8', '#c0563c', '#e0bb3c', '#6b8f5a'].forEach((c, i) => { const x = 450 + i * 60, u = (x - 540) / 380; g.fillStyle = c; g.fillRect(x - 26, 1180 + sag * (1 - u * u) - 62, 52, 50); });
  g.restore(); tag(860, 1120, 760, 1270, 'WRONG BOARD', 24, lin(t, tw, tw + .3)); }`,
'T12-E': `function draw(t) { header('3'); title('Which board where?', 330, 84);
  const tp = W('plywood'), tb = W('block'), tc = W('carpenter'), tq = W('quote');
  const ep = eio(lin(t, tp, tp + .8)), eb = eio(lin(t, tb, tb + .8)), showB = t > tb - .2;
  frame(72, 410, 936, 620);
  g.drawImage(pose3d(t, showB ? { ply: [-1.5, 0, 1 - eb * .7, .55, 1], blk: [1.5, 0, eb, -.55, 1], cam: [0, 2.8, 10.2] } : { ply: [0, 0, ep, .4 + t * .05, 1], blk: null, cam: [0, 2.4, 7.4] }), 90, 400, 900, 640);
  tag(250, 520, 170, 600, 'PLYWOOD · CROSSWISE LAYERS', 22, lin(t, tp + .3, tp + .6)); if (showB) tag(700, 520, 600, 600, 'BLOCK BOARD · STRIP CORE', 22, lin(t, tb + .3, tb + .6));
  frame(150, 1060, 780, 330); txt('QUOTE', 540, 1105, F(800, 30, 'Plex'), PAL.ink, 'center', 6);
  ['shutters', 'shelves', 'carcass'].forEach((w, i) => { const q = lin(t, tc + .2 + i * .25, tc + .5 + i * .25); g.save(); g.globalAlpha *= eo(q); txt(w, 210, 1170 + i * 66, F(700, 34), PAL.ink); g.fillStyle = i === 0 ? PAL.org : PAL.g1; g.fillRect(470, 1166 + i * 66, 380 * eo(q), i === 0 ? 8 : 5); g.restore(); });
  check(880, 1110, 30, PAL.ink, lin(t, tq, tq + .3)); }`,
};
if (typeof module !== 'undefined') module.exports = MN_SCENES;
