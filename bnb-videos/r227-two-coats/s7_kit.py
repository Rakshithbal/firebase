"""Objects for the R226-R234 board reels, code-drawn. Each sits on its own origin in world units. No brands, names, amounts or dates."""
from s6_kit import *

CREAMT = (250, 246, 238); LIGHT = (232, 226, 214); YEL = (236, 186, 52); BLUE = (64, 112, 150); WATER = (70, 140, 190); MINT = (126, 168, 150)


def title(c, res, s, x, y, size, a=1.0, rgb=INK, font="label", al="left", tr=.02, mw=None):
    """draw_text that shrinks to the width mw."""
    if mw:
        w = text_width(res, s, size, font, tr)
        if w > mw: size *= mw / w
    draw_text(c, res, s, x, y, size, font, rgb, a, tr, al)


def sample(c, res, H, a, W=2200, y=None):
    title(c, res, "SAMPLE · NOT A REAL DOCUMENT", 0, H / 2 - 50 if y is None else y, 52, a, (100, 88, 76), "mono", "center", .02, W - 160)


def plate(s, size=460, W_=2300, H_=620):
    """Orange slam plate with a cream frame."""
    def fn(c, res, t, a):
        box(c, -W_ / 2, -H_ / 2, W_, H_, ORANGE, None, a); box(c, -W_ / 2 + 45, -H_ / 2 + 45, W_ - 90, H_ - 90, None, (CREAMT, 10), a)
        title(c, res, s, 0, size * .36, size, a, CREAMT, "cond", "center", .05, W_ - 240)
    return fn


def scribble(c, x, y, w, h, seed, a=1.0, u=1.0, rgb=NAVY, sw=11):
    """An unreadable pen scribble: stands for a name or a signature, never a real one."""
    rng = np.random.default_rng(seed); p = skia.Path(); k = h / 100
    p.moveTo(x, y - 20 * k); p.cubicTo(x + 10 * k, y - 150 * k, x + 90 * k, y - 150 * k, x + 50 * k, y - 30 * k); p.cubicTo(x + 30 * k, y + 40 * k, x - 10 * k, y + 10 * k, x + 60 * k, y - 40 * k)
    px = x + 60 * k; end = x + w * .82
    while px < end:
        kind = rng.integers(0, 3); st = rng.uniform(38, 64) * k; up = rng.uniform(40, 62) * k
        if kind == 0: p.cubicTo(px + st * .9, y - up, px + st * 1.1, y - up * 1.3, px + st * .6, y - up); p.cubicTo(px + st * .2, y - 2 * k, px + st * .7, y + 6 * k, px + st, y - 22 * k)
        elif kind == 1: p.quadTo(px + st * .35, y - up, px + st * .5, y - 4 * k); p.quadTo(px + st * .8, y - 2 * k, px + st, y - 26 * k)
        else: p.cubicTo(px + st * 1.2, y - up * 2.3, px + st * .5, y - up * 2.6, px + st * .5, y - 8 * k); p.quadTo(px + st * .7, y + 4 * k, px + st, y - 24 * k)
        px += st
    p.cubicTo(px + 30 * k, y - 50 * k, x + w * .95, y - 10 * k, x + w, y - rng.uniform(20, 70) * k)
    pp = paint(rgb, a, stroke=sw); pp.setStrokeCap(skia.Paint.kRound_Cap); pp.setStrokeJoin(skia.Paint.kRound_Join)
    if u > 0: c.drawPath(partial_path(p, min(1, u)), pp)


def bubble(c, a, w, h, tail=-1):
    """Speech bubble centred on the origin, tail bottom-left (-1) or bottom-right (1)."""
    p = skia.Path(); p.addRoundRect(rect(-w / 2, -h / 2, w, h), 110, 110); q = skia.Path(); q.moveTo(tail * w * .30, h / 2 - 20); q.lineTo(tail * w * .42, h / 2 + h * .42); q.lineTo(tail * w * .08, h / 2 - 20); q.close()
    for s in (p, q): z = skia.Path(s); z.offset(12, 30); c.drawPath(z, paint((0, 0, 0), .45 * a, blur=26))
    c.drawPath(q, paint(CREAMT, a)); c.drawPath(p, paint(CREAMT, a))


def wheel(c, x, y, r, a=1.0):
    c.drawCircle(x, y, r, paint((44, 42, 44), a)); c.drawCircle(x, y, r * .6, paint((190, 194, 198), a)); c.drawCircle(x, y, r * .6, paint(DARK, a, stroke=7)); c.drawCircle(x, y, r * .2, paint(DARK, a))


def mixer(c, a, s=1.0, spin=0.0, body=YEL):
    """Site concrete mixer on two wheels, ground line at the origin; spin turns the blades' stripes."""
    c.save(); c.scale(s, s); o = (DARK, 11); fr = (74, 84, 96)
    for (x0, y0, x1, y1) in ((-430, -130, 430, -130), (-330, -130, -250, -560), (330, -130, 260, -560), (-250, -560, 260, -560), (430, -130, 760, -60)):
        c.drawLine(x0, y0, x1, y1, paint(DARK, a, stroke=58)); c.drawLine(x0, y0, x1, y1, paint(fr, a, stroke=38))
    c.drawLine(760, -60, 760, 0, paint(DARK, a, stroke=30))
    wheel(c, -270, -125, 125, a); wheel(c, 270, -125, 125, a)
    box(c, -660, -560, 300, 330, (196, 66, 50), o, a, 24)            # engine box
    for k in range(4): c.drawLine(-620, -500 + k * 50, -470, -500 + k * 50, paint(DARK, .8 * a, stroke=14))
    c.drawCircle(-430, -330, 62, paint((210, 214, 218), a)); c.drawCircle(-430, -330, 62, paint(DARK, a, stroke=9)); box(c, -600, -640, 44, 90, (90, 90, 94), (DARK, 7), a, 8)
    c.save(); c.translate(0, -760); c.rotate(-24)                     # drum, mouth up and to the right
    d = skia.Path(); d.moveTo(-400, -150); d.lineTo(-170, -330); d.lineTo(120, -330); d.lineTo(430, -190); d.lineTo(430, 190); d.lineTo(120, 330); d.lineTo(-170, 330); d.lineTo(-400, 150); d.close()
    c.drawPath(d, paint(body, a)); c.save(); c.clipPath(d, True)
    c.drawRect(rect(-420, 130, 900, 240), paint((150, 104, 20), .35 * a)); c.drawRect(rect(-420, -260, 900, 70), paint((255, 244, 200), .5 * a))
    for k in range(-2, 7):
        y = -330 + ((k * 165 + spin * 165) % 1155) - 165
        poly(c, [(-170, y), (120, y + 90), (120, y + 124), (-170, y + 34)], (150, 104, 20), None, .8 * a)
    c.drawRect(rect(-178, -340, 40, 680), paint(DARK, .85 * a)); c.drawRect(rect(90, -340, 40, 680), paint(DARK, .85 * a)); c.restore()
    c.drawPath(d, paint(DARK, a, stroke=12)); c.drawOval(rect(370, -195, 120, 390), paint((58, 50, 44), a)); c.drawOval(rect(370, -195, 120, 390), paint(DARK, a, stroke=12)); c.drawOval(rect(396, -120, 74, 240), paint((120, 116, 108), a)); c.restore()
    c.restore()


def vibrator(c, a, s=1.0, sh=0.0):
    """Needle vibrator: motor box, long flexible hose, steel needle standing in fresh concrete. Centred."""
    c.save(); c.scale(s, s)
    box(c, 60, 130, 380, 230, CONC, (DARK, 9), a, 6); rng = np.random.default_rng(4)
    for _ in range(26): c.drawCircle(60 + rng.uniform(20, 360), 150 + rng.uniform(10, 190), rng.uniform(6, 15), paint((110, 108, 104), .8 * a))
    c.save(); c.translate(sh * 6, 0); box(c, 224, -90, 56, 320, (190, 198, 206), (DARK, 9), a, 26); c.drawLine(240, -60, 240, 200, paint((255, 255, 255), .7 * a, stroke=10)); c.restore()
    if sh: [c.drawArc(rect(252 - r, 190 - r, 2 * r, 2 * r), a0, 60, False, paint(DARK, .7 * a, stroke=8)) for r in (70, 110) for a0 in (150, -30)]
    p = skia.Path(); p.moveTo(-170, 40); p.cubicTo(40, -60, -60, -380, 100, -370); p.cubicTo(250, -370, 252, -250, 252, -80)
    c.drawPath(p, paint(DARK, a, stroke=52)); c.drawPath(p, paint((70, 72, 78), a, stroke=34)); c.drawPath(p, paint((130, 134, 140), .8 * a, stroke=8))
    box(c, -440, -60, 290, 240, (52, 110, 160), (DARK, 11), a, 30); box(c, -400, -130, 210, 50, (70, 72, 78), (DARK, 9), a, 20); c.drawLine(-380, -85, -380, -55, paint(DARK, a, stroke=20)); c.drawLine(-210, -85, -210, -55, paint(DARK, a, stroke=20))
    for k in range(4): c.drawLine(-400 + k * 48, -10, -400 + k * 48, 120, paint((24, 62, 96), a, stroke=14))
    box(c, -470, 175, 350, 34, (70, 72, 78), (DARK, 8), a, 10); c.restore()


def tile_cutter(c, a, s=1.0, x=0.0):
    """Manual rail tile cutter with a tile on its bed. x in 0..1 slides the cutting head."""
    c.save(); c.scale(s, s)
    poly(c, [(-430, 210), (-330, -40), (430, -40), (440, 210)], (96, 104, 114), (DARK, 11), a); poly(c, [(-430, 210), (440, 210), (440, 262), (-430, 262)], (70, 76, 84), (DARK, 9), a)
    poly(c, [(-300, 170), (-215, -15), (260, -15), (285, 170)], (236, 232, 222), ((150, 140, 124), 7), a); poly(c, [(-215, -15), (-60, -15), (-170, 170), (-300, 170)], (255, 255, 255), None, .5 * a)
    hx = -240 + 480 * x; c.drawLine(-270, 80, hx, 80, paint(RED, a, stroke=10))
    for xx in (-400, 400): box(c, xx - 28, -190, 56, 290, (196, 66, 50), (DARK, 9), a, 10)
    for y in (-165, -115): c.drawLine(-400, y, 400, y, paint(DARK, a, stroke=32)); c.drawLine(-400, y, 400, y, paint((206, 212, 218), a, stroke=18))
    box(c, hx - 75, -200, 150, 125, (232, 176, 40), (DARK, 10), a, 16); c.drawLine(hx, -75, hx, 50, paint(DARK, a, stroke=26)); c.drawCircle(hx, 58, 26, paint((206, 212, 218), a)); c.drawCircle(hx, 58, 26, paint(DARK, a, stroke=8))
    c.drawLine(hx + 20, -170, hx + 190, -330, paint(DARK, a, stroke=44)); c.drawLine(hx + 20, -170, hx + 190, -330, paint((70, 72, 78), a, stroke=26)); c.restore()


def pump(c, a, s=1.0, flow=0.0):
    """Small monoblock water pump with a pipe and a stream of water."""
    c.save(); c.scale(s, s); o = (DARK, 11)
    c.drawLine(80, 60, 430, 60, paint(DARK, a, stroke=78)); c.drawLine(80, 60, 430, 60, paint((196, 200, 204), a, stroke=56))
    c.drawLine(140, -60, 140, -310, paint(DARK, a, stroke=78)); c.drawLine(140, -60, 140, -310, paint((196, 200, 204), a, stroke=56))
    p = skia.Path(); p.moveTo(140, -300); p.lineTo(360, -300)
    c.drawPath(p, paint(DARK, a, stroke=78)); c.drawPath(p, paint((196, 200, 204), a, stroke=56)); c.drawCircle(140, -300, 38, paint((196, 200, 204), a))
    if flow > 0:
        q = skia.Path(); q.moveTo(395, -300); q.cubicTo(470, -290, 490, -160, 492, -60); c.drawPath(partial_path(q, min(1, flow)), paint(WATER, .9 * a, stroke=46)); c.drawPath(partial_path(q, min(1, flow)), paint((196, 226, 244), .9 * a, stroke=12))
    box(c, -430, -120, 420, 290, (58, 124, 96), o, a, 60)
    for k in range(6): c.drawLine(-330 + k * 52, -105, -330 + k * 52, 155, paint((30, 76, 56), a, stroke=15))
    box(c, -300, -200, 190, 84, (70, 72, 78), (DARK, 9), a, 14)
    c.drawCircle(105, 30, 185, paint((58, 124, 96), a)); c.drawCircle(105, 30, 185, paint(DARK, a, stroke=11)); c.drawCircle(105, 30, 95, paint((96, 160, 130), a)); c.drawCircle(105, 30, 95, paint(DARK, a, stroke=8))
    box(c, -400, 170, 620, 46, (70, 72, 78), (DARK, 9), a, 8); c.restore()


def spanner(c, a, s=1.0):
    """Open-ended spanner, centred, jaws up."""
    c.save(); c.scale(s, s); p = skia.Path()
    p.moveTo(-42, 330); p.lineTo(-42, -130); p.cubicTo(-150, -180, -170, -310, -90, -390); p.lineTo(-62, -250); p.lineTo(0, -215); p.lineTo(62, -250); p.lineTo(90, -390); p.cubicTo(170, -310, 150, -180, 42, -130); p.lineTo(42, 330); p.cubicTo(42, 400, -42, 400, -42, 330); p.close()
    z = skia.Path(p); z.offset(12, 28); c.drawPath(z, paint((0, 0, 0), .4 * a, blur=18)); c.drawPath(p, paint((178, 186, 196), a)); c.drawPath(p, paint(DARK, a, stroke=11)); c.drawLine(-14, -100, -14, 300, paint((255, 255, 255), .7 * a, stroke=14)); c.drawCircle(0, 325, 20, paint(DARK, a)); c.restore()


def house(c, a, s=1.0, wall=LIGHT):
    """Small flat-roof Indian house, ground line at the origin."""
    c.save(); c.scale(s, s); o = (DARK, 10)
    box(c, -330, -380, 660, 380, wall, o, a); box(c, -380, -430, 760, 60, CONC, o, a); box(c, -330, -530, 660, 100, wall, o, a); box(c, -170, -690, 300, 160, wall, o, a); box(c, -200, -720, 360, 40, CONC, o, a)
    box(c, -80, -250, 150, 250, WOOD, o, a); c.drawCircle(40, -120, 11, paint(YEL, a))
    for x in (-275, 125): box(c, x, -270, 150, 150, GLASS, o, a); c.drawLine(x + 75, -270, x + 75, -120, paint(DARK, a, stroke=8)); box(c, x - 20, -300, 190, 26, CONC, (DARK, 7), a)
    box(c, -400, -14, 800, 34, CONC, o, a); c.restore()


def roller(c, a, s=1.0, rgb=BLUE):
    """Paint roller, sleeve centred on the origin, handle going down."""
    c.save(); c.scale(s, s)
    p = skia.Path(); p.moveTo(250, 0); p.lineTo(330, 0); p.lineTo(330, 130); p.lineTo(0, 170); p.lineTo(0, 260); c.drawPath(p, paint(DARK, a, stroke=34)); c.drawPath(p, paint((190, 196, 204), a, stroke=18))
    box(c, -38, 240, 76, 330, (196, 66, 50), (DARK, 10), a, 34); shadow(c, -260, -80, 520, 160, a, 16, 16, 40); box(c, -260, -80, 520, 160, rgb, (DARK, 10), a, 36)
    c.drawLine(-225, -40, 225, -40, paint((255, 255, 255), .35 * a, stroke=22)); c.restore()


def brush(c, a, s=1.0, rgb=None):
    """Flat paint brush, bristle tip at the origin, handle up."""
    c.save(); c.scale(s, s); poly(c, [(-95, 0), (95, 0), (110, -190), (-110, -190)], rgb or (206, 176, 120), (DARK, 9), a)
    for k in range(-3, 4): c.drawLine(k * 28, -8, k * 31, -185, paint((96, 70, 40), .6 * a, stroke=5))
    box(c, -118, -290, 236, 105, (196, 202, 208), (DARK, 9), a, 8); p = skia.Path(); p.moveTo(-90, -290); p.cubicTo(-70, -400, -44, -420, -40, -640); p.lineTo(40, -640); p.cubicTo(44, -420, 70, -400, 90, -290); p.close()
    c.drawPath(p, paint((196, 66, 50), a)); c.drawPath(p, paint(DARK, a, stroke=10)); c.restore()


def tin(c, res, a, s=1.0, label="", rgb=BLUE, W=420, H=480):
    """Paint tin, base at the origin."""
    c.save(); c.scale(s, s); shadow(c, -W / 2, -H, W, H, a, 24, 22, 20); box(c, -W / 2, -H, W, H, (206, 210, 214), (DARK, 10), a, 16)
    c.drawArc(rect(-W / 2, -H - 190, W, 340), 180, 180, False, paint((120, 124, 130), a, stroke=12)); box(c, -W / 2 - 12, -H - 20, W + 24, 48, (228, 232, 234), (DARK, 9), a, 14)
    box(c, -W / 2 + 6, -H * .74, W - 12, H * .5, rgb, None, a)
    if label: title(c, res, label, 0, -H * .45, 100, a, CREAMT, "cond", "center", .05, W - 50)
    c.restore()


def fan(c, a, s=1.0, ang=0.0, rod=330):
    """Ceiling fan seen from below the ceiling (side view); blades swing with ang (radians). Ceiling hook at the origin."""
    c.save(); c.scale(s, s); o = (DARK, 9); br = (150, 104, 66)
    c.drawLine(0, 0, 0, rod, paint(DARK, a, stroke=34)); c.drawLine(0, 0, 0, rod, paint((214, 218, 222), a, stroke=18)); poly(c, [(-70, 0), (70, 0), (34, 74), (-34, 74)], (214, 218, 222), o, a)
    y = rod + 60
    for k in range(3):
        th = ang + k * 2 * math.pi / 3; x1 = 560 * math.cos(th); dy = 62 * math.sin(th); w = 30 + 26 * abs(math.sin(th))
        poly(c, [(90 * math.cos(th), y + dy * .15 - 16), (x1, y + dy - w), (x1, y + dy + w * .5), (90 * math.cos(th), y + dy * .15 + 16)], br, o, a)
    box(c, -150, rod, 300, 110, (214, 218, 222), o, a, 50); box(c, -84, rod + 104, 168, 54, (190, 194, 200), o, a, 26); c.restore()


def bulb(c, a, s=1.0, on=1.0):
    """Pendant lamp from the ceiling, hook at the origin."""
    c.save(); c.scale(s, s)
    if on > 0: c.drawCircle(0, 480, 330, paint((255, 214, 110), .5 * a * on, blur=70))
    c.drawLine(0, 0, 0, 270, paint(DARK, a, stroke=14)); box(c, -60, 0, 120, 36, (214, 218, 222), (DARK, 8), a, 8); box(c, -48, 262, 96, 110, (70, 72, 78), (DARK, 8), a, 10)
    c.drawCircle(0, 480, 125, paint((255, 232, 150) if on > 0 else LIGHT, a)); c.drawCircle(0, 480, 125, paint(DARK, a, stroke=10)); c.drawArc(rect(-82, 398, 164, 164), 190, 70, False, paint((255, 255, 255), .9 * a, stroke=16)); c.restore()


def switch(c, a, s=1.0, n=2, on=0):
    """Switch plate, centred. n rockers; rocker `on` pressed."""
    c.save(); c.scale(s, s); W = 130 * n + 90; shadow(c, -W / 2, -165, W, 330, a, 20, 18, 26); box(c, -W / 2, -165, W, 330, (248, 246, 240), (DARK, 10), a, 28)
    for k in range(n):
        x = -65 * n + k * 130 + 10; box(c, x, -110, 110, 220, (232, 230, 224), (DARK, 7), a, 12); poly(c, [(x + 8, -102), (x + 102, -102), (x + 102, 0), (x + 8, 0)], (210, 208, 202) if k == on else (255, 255, 255), None, a); c.drawLine(x + 6, 0, x + 104, 0, paint(DARK, .6 * a, stroke=6)); c.drawCircle(x + 55, 70, 9, paint(RED if k == on else GREY, a))
    c.restore()


def cement_bag(c, res, a, s=1.0):
    """Plain cement bag, base at the origin. Word only, no brand."""
    c.save(); c.scale(s, s); p = skia.Path(); p.moveTo(-230, 0); p.quadTo(-262, -270, -236, -540); p.quadTo(0, -575, 236, -540); p.quadTo(262, -270, 230, 0); p.quadTo(0, 26, -230, 0); p.close()
    z = skia.Path(p); z.offset(12, 26); c.drawPath(z, paint((0, 0, 0), .45 * a, blur=22)); c.drawPath(p, paint((206, 196, 176), a)); c.save(); c.clipPath(p, True)
    c.drawRect(rect(-270, -385, 540, 190), paint((84, 104, 118), a)); c.drawRect(rect(150, -600, 130, 640), paint((120, 100, 70), .22 * a)); c.restore(); c.drawPath(p, paint(DARK, a, stroke=10))
    for yy in (-505, -36): dash(c, -215, yy, 215, yy, DARK, 6, .7 * a, 22, 14)
    title(c, res, "CEMENT", 0, -245, 140, a, CREAMT, "cond", "center", .05); c.restore()


def steel_bundle(c, a, s=1.0, L=1000):
    """Bundle of ribbed bars lying down, tied twice. Centred."""
    c.save(); c.scale(s, s); ds = ((0, 95), (-58, 48), (58, 48), (0, 0))
    for i, (k, y) in enumerate(((0, 105), (1, 52), (2, 0), (3, -52), (4, -105))):
        x0 = -L / 2 + (k % 2) * 40; c.drawLine(x0, y, x0 + L, y, paint(DARK, a, stroke=52)); c.drawLine(x0, y, x0 + L, y, paint((122, 112, 106), a, stroke=36)); c.drawLine(x0, y - 9, x0 + L, y - 9, paint((184, 176, 168), a, stroke=8))
        for xx in np.arange(x0 + 20, x0 + L - 10, 46): c.drawLine(xx, y + 16, xx + 16, y - 16, paint((66, 58, 54), .9 * a, stroke=7))
        c.drawCircle(x0 + L, y, 25, paint((150, 142, 134), a)); c.drawCircle(x0 + L, y, 25, paint(DARK, a, stroke=7))
    for xx in (-L * .26, L * .26): box(c, xx, -140, 30, 280, (196, 202, 208), (DARK, 7), a, 10)
    c.restore()


def updown(c, x, y, s, a=1.0, t=0.0, rgb=ORANGE):
    """Up and down arrows that bob: a price that moves."""
    for sx, sg in ((-1, -1), (1, 1)):
        d = 26 * math.sin(t * 5) * s; arrow(c, x + sx * 85 * s, y - sg * 150 * s + sg * d, x + sx * 85 * s, y + sg * 150 * s + sg * d, rgb, 34 * s, 1, a)


def layers(c, a, x, y, w, h, names, u):
    """Floor build-up in section, bottom layer first; names = [(thickness share, rgb)], u[i] = how far layer i is laid."""
    yy = y + h
    for (k, rgb), v in zip(names, u):
        th = h * k; yy -= th
        if v > 0: box(c, x, yy, w * v, th, rgb, (DARK, 8), a)


def chai(c, a, s=1.0):
    """Small glass of tea, base at the origin."""
    c.save(); c.scale(s, s); p = skia.Path(); p.moveTo(-120, -330); p.lineTo(120, -330); p.lineTo(88, 0); p.lineTo(-88, 0); p.close(); z = skia.Path(p); z.offset(10, 20); c.drawPath(z, paint((0, 0, 0), .4 * a, blur=16))
    c.drawPath(p, paint((236, 240, 240), .85 * a)); q = skia.Path(); q.moveTo(-112, -250); q.lineTo(112, -250); q.lineTo(86, -18); q.lineTo(-86, -18); q.close(); c.drawPath(q, paint((186, 120, 66), a)); c.drawRect(rect(-112, -262, 224, 26), paint((222, 176, 124), a))
    c.drawPath(p, paint(DARK, a, stroke=9))
    for k in (-50, 0, 50): c.drawLine(k, -235, k * .8, -30, paint((255, 255, 255), .28 * a, stroke=12))
    c.restore()


def steam(c, x, y, t, a=1.0):
    for k in (-44, 44):
        p = skia.Path(); p.moveTo(x + k, y)
        for i in range(1, 7): p.lineTo(x + k + 26 * math.sin(i * 1.1 + t * 3 + k), y - i * 36)
        c.drawPath(p, paint((230, 226, 218), .55 * a, stroke=12))


def card(fn, label=None, w=1100, h=1100, on=None, lsz=150):
    """Picture card: fn(c, res, t, a) above, a label strip below. Ghosted until time `on`."""
    def f(c, res, t, a):
        u = 1 if on is None else eo(t, on, .3)
        c.save(); c.translate(0, -h * .06); fn(c, res, t, a * (.22 + .78 * u)); c.restore()
        if label: title(c, res, label, 0, h / 2 - 70, lsz, a * (.30 + .70 * u), INK, "cond", "center", .05, w - 100)
    return f


def marks(film, lo=0):
    """Number of items so far: for the cut list."""
    return len(film.items)


def putty_knife(c, a, s=1.0):
    """Putty blade, edge at the origin, handle up."""
    c.save(); c.scale(s, s); poly(c, [(-150, 0), (150, 0), (70, -260), (-70, -260)], (206, 212, 218), (DARK, 10), a); c.drawLine(-95, -40, -45, -230, paint((255, 255, 255), .8 * a, stroke=16)); box(c, -48, -560, 96, 310, WOOD, (DARK, 10), a, 36); c.restore()


def sand_block(c, a, s=1.0):
    """Sanding block, face down on the origin."""
    c.save(); c.scale(s, s); box(c, -190, -36, 380, 36, (150, 92, 60), (DARK, 9), a, 4)
    for k in range(16): c.drawCircle(-175 + k * 23, -18, 5, paint((226, 190, 150), a))
    box(c, -190, -150, 380, 114, WOOD, (DARK, 10), a, 26); c.drawLine(-150, -120, 150, -120, paint((230, 190, 140), .8 * a, stroke=14)); c.restore()


def broom(c, a, s=1.0):
    """Soft dusting brush, bristles at the origin, handle up."""
    c.save(); c.scale(s, s); poly(c, [(-190, 0), (190, 0), (160, -150), (-160, -150)], (214, 184, 120), (DARK, 9), a)
    for k in range(-6, 7): c.drawLine(k * 28, -6, k * 25, -145, paint((120, 88, 46), .7 * a, stroke=6))
    box(c, -172, -215, 344, 70, (196, 66, 50), (DARK, 9), a, 14); box(c, -32, -560, 64, 350, WOOD, (DARK, 9), a, 26); c.restore()


def speck(c, x, y, w, h, n, rgb, a=1.0, seed=1, r0=4, r1=12):
    rng = np.random.default_rng(seed)
    for _ in range(n): c.drawCircle(x + rng.uniform(0, w), y + rng.uniform(0, h), rng.uniform(r0, r1), paint(rgb, a))
