// Notebook-engine scenes for the Shorts (engine vocabulary: Wr, S, rect, line, ell, arrow, tick, cross, cbox, hl, stamp, house, bricks...).
// One orange idea per page. pre() = on the page from frame 0. Never a number.
const NB_SCENES = {
'T02-B': `function build(){ scene(0, () => {
  pre(() => { Wr(-4, 'SKIP THE', 148, 420, { size: 112, cps: 40 }); Wr(-3.6, 'WATER?', 148, 556, { size: 112, cps: 40 });
    rect(-3, .3, 150, 900, 780, 260, { w: 9 }); for (let i = 0; i < 12; i++) line(-2.8 + i * .02, .1, [170 + i * 64, 1150], [230 + i * 64, 912], { w: 4, col: 'rgba(27,28,32,.35)', quiet: true });
    S(-2.5, -2.2, [[380, 680], [380, 790], [560, 790], [560, 840]], { w: 11, smooth: false }); rect(-2.2, .1, 520, 838, 80, 36, { w: 7 }); });
  const tw = w_('water'), tq = w_('why');
  for (let i = 0; i < 4; i++) S(L0() + i * .25, L0() + .15 + i * .25, [[560, 870 + i * 6], [556, 890 + i * 6]], { col: BLUE, w: 6, quiet: i > 0 });
  S(tw - .1, tw + .2, [[480, 676], [640, 676]], { col: OR, w: 16, smooth: false });
  cross(tw + .25, 560, 890, .9);
  Wr(tq - .05, 'why waste it?', 200, 1290, { size: 70, cps: 22 });
}); }`,
'T02-C': `function build(){ scene(0, () => {
  pre(() => { Wr(-4, 'THIRSTY', 148, 420, { size: 112, cps: 40 }); Wr(-3.6, 'SLAB', 148, 556, { size: 112, cps: 40 });
    rect(-3, .3, 150, 860, 680, 260, { w: 9 }); for (let i = 0; i < 10; i++) line(-2.8 + i * .02, .1, [170 + i * 66, 1110], [230 + i * 66, 872], { w: 4, col: 'rgba(27,28,32,.35)', quiet: true }); });
  const ts = w_('sun'), td = w_('dries'), tc = w_('cracks'), te = w_('thirsty');
  ell(ts - .1, .35, 830, 620, 70, 70, { col: OR, w: 10 }); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; S(ts + .2 + i * .03, ts + .3 + i * .03, [[830 + Math.cos(a) * 95, 620 + Math.sin(a) * 95], [830 + Math.cos(a) * 135, 620 + Math.sin(a) * 135]], { col: OR, w: 7, smooth: false, quiet: true }); }
  for (let i = 0; i < 3; i++) S(td + i * .1, td + .3 + i * .1, [[300 + i * 160, 870], [320 + i * 160, 840], [300 + i * 160, 810], [320 + i * 160, 780]], { w: 5, quiet: i > 0 });
  S(tc, tc + .25, [[250, 1000], [300, 960], [350, 1010], [420, 950]], { w: 6, smooth: false }); S(tc + .2, tc + .45, [[520, 960], [580, 1010], [640, 950], [700, 1000]], { w: 6, smooth: false, quiet: true });
  Wr(te - .2, 'water, please', 300, 1270, { size: 66, cps: 22 }); S(te, te + .3, [[200, 1180], [240, 1300], [290, 1300], [320, 1180]], { col: BLUE, w: 7, smooth: false });
}); }`,
'T02-E': `function build(){ scene(0, () => {
  pre(() => { Wr(-4, 'KEEP IT', 148, 420, { size: 112, cps: 40 }); Wr(-3.6, 'WET', 148, 556, { size: 112, cps: 40 });
    rect(-3, .3, 520, 640, 400, 150, { w: 8 }); for (let i = 0; i < 6; i++) S(-2.6 + i * .03, -2.5 + i * .03, [[570 + i * 60, 560], [562 + i * 60, 612]], { col: BLUE, w: 6, quiet: true }); });
  const tw = w_('wet'), ta = w_('ask'), td = w_('days'), tn = w_('who'), tq = w_('when');
  S(tw - .1, tw + .3, [[540, 820], [720, 826], [900, 818]], { w: 7 });
  Wr(ta - .05, 'Ask your engineer:', 148, 900, { size: 70, cps: 24 }); hl(ta + .4, .5, 148, 885, 600, 40);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) rect(td - .3 + (r * 5 + c) * .02, .08, 170 + c * 120, 980 + r * 100, 100, 80, { w: 4, quiet: true });
  Wr(td + .1, 'how long?', 800, 1060, { size: 54, cps: 22 });
  Wr(tn - .05, 'who waters it?', 160, 1280, { size: 60, cps: 24 }); Wr(tq - .1, 'when?', 700, 1280, { size: 60, cps: 20 });
}); }`,
};
if (typeof module !== 'undefined') module.exports = NB_SCENES;
