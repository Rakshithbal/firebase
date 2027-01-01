"""Session-6 board kit: papers with a free drawing function, a bigger sample quote, and code-drawn site objects.
Every object is drawn around its own origin in world units. No brands, names, amounts or dates."""
from qd_kit import *
from engine import Stamp, ease_out_back, ease_in_out
import qd_kit as _q

STEEL = (112, 122, 134); BRICK = (178, 96, 66); CLAY = (150, 92, 60); PAPER = (246, 242, 234); NAVY = (30, 60, 120)
CONC = (176, 174, 168); WOOD = (156, 108, 66); GLASS = (150, 184, 206)
rect = skia.Rect.MakeXYWH
SAMPLE_Q = "SAMPLE QUOTE FOR ILLUSTRATION · NOT A REAL DOCUMENT"


def eo(t, t0, d=0.4):
    return ease_out_cubic(ramp(t, t0, d))


def poly(c, pts, fill=None, stroke=None, a=1.0, close=True):
    p = skia.Path(); p.moveTo(*pts[0])
    for q in pts[1:]: p.lineTo(*q)
    if close: p.close()
    if fill: c.drawPath(p, paint(fill, a))
    if stroke: c.drawPath(p, paint(stroke[0], a, stroke=stroke[1]))


def box(c, x, y, w, h, fill=None, stroke=None, a=1.0, r=0):
    rr = rect(x, y, w, h)
    if fill: c.drawRoundRect(rr, r, r, paint(fill, a))
    if stroke: c.drawRoundRect(rr, r, r, paint(stroke[0], a, stroke=stroke[1]))


def shadow(c, x, y, w, h, a=1.0, off=30, bl=26, r=10):
    c.drawRoundRect(rect(x + off * .4, y + off, w, h), r, r, paint((0, 0, 0), 0.5 * a, blur=bl))


def dash(c, x0, y0, x1, y1, rgb=INK, w=7, a=1.0, on=30, off=20):
    p = paint(rgb, a, stroke=w); p.setPathEffect(skia.DashPathEffect.Make([on, off], 0)); c.drawLine(x0, y0, x1, y1, p)


def dashbox(c, x, y, w, h, rgb=INK, sw=8, a=1.0, on=34, off=24):
    p = paint(rgb, a, stroke=sw); p.setPathEffect(skia.DashPathEffect.Make([on, off], 0)); c.drawRect(rect(x, y, w, h), p)


def arrow(c, x0, y0, x1, y1, rgb=INK, w=14, u=1.0, a=1.0, both=False):
    if u <= 0: return
    x, y = x0 + (x1 - x0) * u, y0 + (y1 - y0) * u
    pp = paint(rgb, a, stroke=w); c.drawLine(x0, y0, x, y, pp)
    th = math.atan2(y1 - y0, x1 - x0); k = w * 4
    ends = [(x, y, th)] + ([(x0, y0, th + math.pi)] if both else [])
    for ex, ey, e in ends:
        for s in (-.55, .55): c.drawLine(ex, ey, ex - k * math.cos(e + s), ey - k * math.sin(e + s), pp)


class Art(Item):
    """Anything drawn by fn(c, res, t, a), dropped on the desk at t_in. fill: paper | kraft | blue | white | None (bare object).
    land=t: slides up from below and lands at t (the hook slam). t_in < 0: already there, no sound. k: overall scale."""
    def __init__(self, x, y, w, h, rot, t_in, fn, fill="paper", land=None, k=1.0, z=12, deco="tape", snd="pop", move=None, wm=False, lines=False):
        super().__init__(t_in, None, z)
        self.x, self.y, self.w, self.h, self.rot, self.fn, self.fill, self.land, self.k = x, y, w, h, rot, fn, fill, land, k
        self.deco, self.snd, self.move, self.wm, self.lines = deco, snd, move, wm, lines

    def bounds(self, res):
        r = max(self.w, self.h) * self.k + 5000
        return skia.Rect.MakeLTRB(self.x - r, self.y - r, self.x + r, self.y + r)

    def cues(self):
        if self.land is not None: return [("paper_slide", self.t_in, 0.9, {}), ("slam", self.land, 1.0, {})]
        return [(self.snd, self.t_in, 0.8, {})] if self.t_in >= 0 and self.snd else []

    def shakes(self):
        return [(self.land, 26, 0.4)] if self.land is not None else []

    def draw(self, c, res, t):
        dy = 0.0
        if self.land is not None:
            u = ramp(t, self.t_in, self.land - self.t_in); e = min(1.0, u ** 1.6)
            s, a, lift, dy = 1.0, ramp(t, self.t_in, 0.05), 0.25 * (1 - e), 3900 * (1 - e)
        elif self.t_in < 0: s, a, lift = 1.0, 1.0, 0.0
        else: s, a, lift = drop_anim(t, self.t_in, 0.45)
        if a <= 0: return
        dx = 0.0
        if self.move:
            mx, my = self.move(t); dx += mx; dy += my
        W, H = self.w, self.h
        c.save(); c.translate(self.x + dx, self.y + dy); c.rotate(self.rot + 3 * lift); c.scale(s * self.k, s * self.k)
        if self.fill:
            off = 18 + 70 * lift
            r = rect(-W / 2, -H / 2, W, H)
            c.drawRect(r.makeOffset(off * .4, off), paint((0, 0, 0), 0.55 * a, blur=22 + 50 * lift))
            paper_fill(c, res, r, a)
            tint = {"kraft": ((176, 136, 86), .62), "blue": ((206, 222, 238), .75), "white": ((255, 255, 255), .5), "bp": ((24, 58, 104), .95)}.get(self.fill)
            if tint: c.drawRect(r, paint(tint[0], tint[1] * a))
            if self.lines:
                for gx in np.arange(-W / 2 + 80, W / 2, 80): c.drawLine(gx, -H / 2, gx, H / 2, paint((90, 130, 190), .16 * a, stroke=3))
                for gy in np.arange(-H / 2 + 80, H / 2, 80): c.drawLine(-W / 2, gy, W / 2, gy, paint((90, 130, 190), .16 * a, stroke=3))
        self.fn(c, res, t, a)
        if self.wm:
            c.save(); c.clipRect(rect(-W / 2, -H / 2, W, H)); c.rotate(-32)
            draw_text(c, res, "SAMPLE", 0, W * .12, W * .34, "cond", RED, .08 * a, .08, "center"); c.restore()
        if self.fill and self.deco == "tape":
            tape(c, 0, -H / 2 + 6, min(460, W * .3), 105, -3, a)
        elif self.fill and self.deco == "pin": draw_pin(c, 0, -H / 2 + 70, r=40, a=a)
        c.restore()


class SlamStamp(Stamp):
    """The one slam as a rubber stamp: big orange or red ink, a hit sound and a shake."""
    def cues(self): return [("slam", self.t_in + 0.08, 1.0, {})]
    def shakes(self): return [(self.t_in + 0.08, 26, 0.4)]


class Ghost(Item):
    """fn(c, res, t, a) with no paper, sound or drop: loose drawing on the desk from t_in (fades in over d)."""
    def __init__(self, t_in, fn, z=20, d=0.3, snd=None):
        super().__init__(t_in, None, z); self.fn, self.d, self.snd = fn, d, snd
    def bounds(self, res): return skia.Rect.MakeLTRB(-9e5, -9e5, 9e5, 9e5)
    def cues(self): return [(self.snd, self.t_in, 0.7, {})] if self.snd and self.t_in >= 0 else []
    def draw(self, c, res, t):
        a = 1.0 if self.t_in < 0 else ramp(t, self.t_in, self.d)
        if a > 0: self.fn(c, res, t, a)


def quote_fn(rows, W, H, title="QUOTATION", rh=270, foot="SAMPLE QUOTE FOR ILLUSTRATION · NOT A REAL DOCUMENT", xd=0.0, size=104, hot=None, top_y=None, total=None, note=None):
    """rows: (item, detail). detail None = blank line; a string is typed. hot={i: (t, rgb)} tints row i from time t."""
    def fn(c, res, t, a):
        L, R, T_ = -W / 2 + 130, W / 2 - 130, -H / 2
        draw_text(c, res, title, L, T_ + 290, 180, "label", INK, a, 0.02)
        draw_text(c, res, "(SAMPLE)", R, T_ + 285, 96, "cond", RED, 0.9 * a, 0.06, "right")
        c.drawLine(L, T_ + 350, R, T_ + 350, paint(INK, .85 * a, stroke=9)); c.drawLine(L, T_ + 376, R, T_ + 376, paint(INK, .5 * a, stroke=3))
        y0 = top_y or T_ + 376
        for i, (it, det) in enumerate(rows):
            y = y0 + (i + .66) * rh
            if hot and i in hot:
                u = eo(t, hot[i][0], .4)
                if u > 0: c.drawRect(rect(L - 40, y - rh * .56, (R - L + 80) * u, rh * .86), paint(hot[i][1], .30 * a))
            draw_text(c, res, it, L, y, size, "label", INK, a, 0.02)
            if det is None: blank(c, xd, R, y + 10, a)
            elif det: draw_text(c, res, det, xd, y, size, "mono", INK, a)
            c.drawLine(L, y + rh * .34, R, y + rh * .34, paint(GREY, .4 * a, stroke=4))
        if total is not None:
            y = y0 + (len(rows) + .85) * rh
            c.drawLine(L, y - rh * .62, R, y - rh * .62, paint(INK, .8 * a, stroke=9))
            draw_text(c, res, "TOTAL", L, y, size * 1.25, "label", INK, a, 0.03)
            blank(c, xd, R, y + 10, a)
            if total: draw_text(c, res, total, L, y + 130, 62, "mono", INK, a)
        fs = min(50, (W - 200) / (len(foot) * .64)); draw_text(c, res, foot, 0, H / 2 - 60, fs, "mono", (100, 88, 76), a, .02, "center")
    return fn


# ---------------- site objects ----------------
def tile_art(c, a, s=600, v=0, ink=True):
    """One floor tile, s x s. v picks the pattern."""
    base = [(226, 216, 200), (120, 140, 150), (196, 150, 116), (236, 234, 228)][v % 4]; ln = [(176, 158, 132), (84, 102, 112), (150, 104, 74), (168, 172, 178)][v % 4]
    shadow(c, -s / 2, -s / 2, s, s, a, 26, 22); box(c, -s / 2, -s / 2, s, s, base, None, a, 8)
    c.save(); c.clipRect(rect(-s / 2, -s / 2, s, s))
    p = paint(ln, .8 * a, stroke=s * .018)
    if v % 4 == 0:
        for sx in (-1, 1):
            for sy in (-1, 1):
                for r in (.32, .42): c.drawCircle(sx * s / 2, sy * s / 2, s * r, p)
        poly(c, [(0, -s * .2), (s * .2, 0), (0, s * .2), (-s * .2, 0)], ln, None, .75 * a)
        c.drawCircle(0, 0, s * .07, paint(base, a))
    elif v % 4 == 1:
        for k in range(-5, 6): c.drawLine(-s / 2, k * s * .16, s / 2, k * s * .16 + s * .12, p)
    elif v % 4 == 2:
        for k in range(-3, 4):
            c.drawLine(k * s / 5, -s / 2, k * s / 5, s / 2, p); c.drawLine(-s / 2, k * s / 5, s / 2, k * s / 5, p)
    else:
        pth = skia.Path(); pth.moveTo(-s * .5, -s * .2); pth.cubicTo(-s * .1, -s * .35, s * .05, s * .3, s * .5, s * .1); c.drawPath(pth, p)
        pth = skia.Path(); pth.moveTo(-s * .3, s * .5); pth.cubicTo(-s * .2, s * .1, s * .2, s * .1, s * .3, -s * .5); c.drawPath(pth, paint(ln, .5 * a, stroke=s * .012))
    poly(c, [(-s * .5, -s * .5), (-s * .1, -s * .5), (-s * .5, -s * .1)], (255, 255, 255), None, .22 * a)
    c.restore()
    if ink: box(c, -s / 2, -s / 2, s, s, None, (DARK, 9), a, 8)


def tap_art(c, a, s=1.0):
    c.save(); c.scale(s, s); i = (DARK, 10); m = (188, 196, 204)
    p = skia.Path(); p.moveTo(-40, 240); p.lineTo(-40, -40); p.cubicTo(-40, -230, 240, -230, 240, -20); p.lineTo(150, -20); p.cubicTo(150, -120, 50, -120, 50, -40); p.lineTo(50, 240); p.close()
    c.drawPath(p, paint(m, a)); c.drawPath(p, paint(DARK, a, stroke=10))
    box(c, -90, 230, 190, 60, m, i, a, 12); box(c, 138, -30, 114, 40, m, i, a, 8)
    box(c, -25, -250, 60, 90, m, i, a, 8); box(c, -140, -300, 290, 60, m, i, a, 30)
    c.drawLine(-14, 210, -14, -30, paint((255, 255, 255), .7 * a, stroke=14)); c.restore()


def lamp_art(c, a, s=1.0, on=0.0):
    c.save(); c.scale(s, s)
    if on > 0: c.drawCircle(0, 130, 260, paint((255, 214, 110), .45 * a * on, blur=60))
    c.drawLine(0, -330, 0, -130, paint(DARK, a, stroke=12)); box(c, -60, -350, 120, 34, DARK, None, a, 8)
    c.drawCircle(0, 100, 78, paint((255, 226, 140) if on > 0 else (236, 232, 220), a)); c.drawCircle(0, 100, 78, paint(DARK, a, stroke=8))
    p = skia.Path(); p.moveTo(-70, -130); p.lineTo(70, -130); p.lineTo(230, 90); p.lineTo(-230, 90); p.close()
    c.drawPath(p, paint((92, 112, 124), a)); c.drawPath(p, paint(DARK, a, stroke=10)); poly(c, [(-50, -110), (-10, -110), (-110, 75), (-190, 75)], (255, 255, 255), None, .25 * a); c.restore()


def door_art(c, a, s=1.0):
    c.save(); c.scale(s, s); box(c, -190, -330, 380, 660, (120, 82, 50), (DARK, 10), a); box(c, -150, -290, 300, 620, WOOD, (DARK, 7), a)
    for (x, y, w, h) in ((-115, -250, 105, 230), (10, -250, 105, 230), (-115, 20, 105, 250), (10, 20, 105, 250)):
        box(c, x, y, w, h, (174, 124, 78), ((100, 66, 38), 6), a)
    c.drawCircle(118, -4, 17, paint((226, 190, 90), a)); c.drawCircle(118, -4, 17, paint(DARK, a, stroke=5)); c.restore()


def brick_wall(c, x, y, w, h, a=1.0, course=70, bl=170, n=None, alpha=1.0, rgb=BRICK):
    """Staggered courses built from the bottom. n: how many courses are up (float)."""
    rows = int(round(h / course)); n = rows if n is None else n
    c.save(); c.clipRect(rect(x, y, w, h))
    for r in range(rows):
        if r >= n: break
        yy = y + h - (r + 1) * course; f = min(1, n - r)
        box(c, x, yy, w, course, (206, 196, 180), None, a * f * alpha)
        k = 0; xx = x - (bl / 2 if r % 2 else 0)
        while xx < x + w:
            sh = 1 - .12 * ((k * 7 + r * 5) % 4) / 3
            box(c, xx + 5, yy + 5, bl - 10, course - 10, tuple(v * sh for v in rgb), None, a * f * alpha, 5); xx += bl; k += 1
    c.restore()


def soil(c, x, y, w, h, a=1.0, rgb=(150, 108, 72), seed=3, stones=26):
    box(c, x, y, w, h, rgb, None, a); rng = np.random.default_rng(seed); c.save(); c.clipRect(rect(x, y, w, h))
    for _ in range(stones * 5): c.drawCircle(x + rng.uniform(0, w), y + rng.uniform(0, h), rng.uniform(4, 10), paint((92, 62, 40), .5 * a))
    for _ in range(stones):
        cx, cy, r = x + rng.uniform(0, w), y + rng.uniform(0, h), rng.uniform(16, 44)
        c.drawOval(rect(cx - r, cy - r * .7, 2 * r, 1.4 * r), paint((186, 164, 138), .8 * a)); c.drawOval(rect(cx - r, cy - r * .7, 2 * r, 1.4 * r), paint((92, 62, 40), .6 * a, stroke=4))
    c.restore()


def spade_art(c, a, s=1.0):
    """Upright spade, blade tip at the origin."""
    c.save(); c.scale(s, s); c.drawLine(0, -230, 0, -720, paint(DARK, a, stroke=46)); c.drawLine(0, -230, 0, -720, paint(WOOD, a, stroke=30))
    p = skia.Path(); p.moveTo(-60, -720); p.lineTo(60, -720); p.lineTo(80, -830); p.lineTo(-80, -830); p.close(); c.drawPath(p, paint(DARK, a, stroke=26))
    p = skia.Path(); p.moveTo(-120, -270); p.lineTo(120, -270); p.lineTo(120, -110); p.quadTo(100, -30, 0, 0); p.quadTo(-100, -30, -120, -110); p.close()
    c.drawPath(p, paint(STEEL, a)); c.drawPath(p, paint(DARK, a, stroke=10)); c.drawLine(-60, -240, -60, -110, paint((220, 226, 232), .7 * a, stroke=14)); c.restore()


def tape_measure(c, x, y, L, rot, u=1.0, a=1.0, wd=100):
    """Yellow tape with ticks, no figures."""
    if u <= 0: return
    c.save(); c.translate(x, y); c.rotate(rot); w = L * u
    c.drawRect(rect(8, 18, w, wd), paint((0, 0, 0), .35 * a, blur=10)); box(c, 0, 0, w, wd, (242, 200, 40), ((150, 116, 20), 5), a)
    k = 0; x_ = 22
    while x_ < w - 6:
        c.drawLine(x_, 0, x_, wd * (.62 if k % 10 == 0 else .42 if k % 5 == 0 else .25), paint((30, 26, 20), .9 * a, stroke=5)); x_ += 30; k += 1
    box(c, w - 8, -14, 22, wd + 28, STEEL, (DARK, 5), a); box(c, -190, -60, 200, 200, (60, 64, 70), (DARK, 8), a, 40); c.drawCircle(-90, 40, 52, paint((242, 200, 40), a)); c.restore()


def bill_art(c, res, a, W=700, H=960, title="BILL", rows=5, foot="SAMPLE"):
    """Small bill with a zig-zag bottom, centred. Blank lines only."""
    p = skia.Path(); p.moveTo(-W / 2, -H / 2); p.lineTo(W / 2, -H / 2); p.lineTo(W / 2, H / 2 - 40); n = 14
    for k in range(n): p.lineTo(W / 2 - (k + .5) * W / n, H / 2); p.lineTo(W / 2 - (k + 1) * W / n, H / 2 - 40)
    p.close(); sh = skia.Path(p); sh.offset(14, 30); c.drawPath(sh, paint((0, 0, 0), .5 * a, blur=22)); c.drawPath(p, paint((250, 247, 240), a)); c.drawPath(p, paint((150, 140, 124), .7 * a, stroke=4))
    draw_text(c, res, title, -W / 2 + 70, -H / 2 + 170, 120, "label", INK, a, .03); draw_text(c, res, foot, W / 2 - 60, -H / 2 + 165, 62, "cond", RED, .9 * a, .06, "right")
    c.drawLine(-W / 2 + 70, -H / 2 + 215, W / 2 - 60, -H / 2 + 215, paint(INK, .8 * a, stroke=7))
    for k in range(rows):
        y = -H / 2 + 320 + k * (H - 520) / max(1, rows)
        c.drawLine(-W / 2 + 70, y, -W / 2 + 70 + W * (.42 - .05 * (k % 3)), y, paint(GREY, .7 * a, stroke=22)); c.drawLine(W / 2 - 220, y + 8, W / 2 - 60, y + 8, paint(INK, .6 * a, stroke=5))


def pen_art(c, a, s=1.0):
    """Ball pen, tip at the origin, pointing down-left."""
    c.save(); c.rotate(38); c.scale(s, s); sh = paint((0, 0, 0), .35 * a, blur=18); c.drawRoundRect(rect(-14, -760, 84, 700), 30, 30, sh)
    poly(c, [(0, 0), (-34, -110), (34, -110)], (200, 204, 210), (DARK, 7), a); box(c, -40, -640, 80, 532, NAVY, (DARK, 8), a, 16); box(c, -40, -760, 80, 130, (22, 40, 84), (DARK, 8), a, 20); box(c, 26, -740, 22, 250, (200, 204, 210), (DARK, 5), a, 8); c.drawLine(-18, -600, -18, -150, paint((255, 255, 255), .35 * a, stroke=12)); c.restore()


def lens(c, a, r, draw, ang=42):
    """Magnifier at the origin; draw(c) paints the enlarged view inside it."""
    c.save(); c.rotate(ang); box(c, r + 10, -44, r * 1.15, 88, (70, 48, 32), (DARK, 9), a, 30); c.restore()
    c.drawCircle(20, 40, r + 20, paint((0, 0, 0), .45 * a, blur=30)); c.save(); p = skia.Path(); p.addCircle(0, 0, r); c.clipPath(p, True); c.drawCircle(0, 0, r, paint((250, 247, 240), a)); draw(c); c.restore()
    c.drawCircle(0, 0, r, paint((190, 196, 204), a, stroke=46)); c.drawCircle(0, 0, r + 23, paint(DARK, a, stroke=9)); c.drawCircle(0, 0, r - 23, paint(DARK, a, stroke=7))
    pth = skia.Path(); pth.addArc(rect(-r * .78, -r * .78, r * 1.56, r * 1.56), 200, 50); c.drawPath(pth, paint((255, 255, 255), .7 * a, stroke=22))


def phone_art(c, a, W, H, draw=None):
    shadow(c, -W / 2, -H / 2, W, H, a, 40, 34, 90); box(c, -W / 2, -H / 2, W, H, (28, 26, 30), ((90, 88, 96), 12), a, 90)
    sc = rect(-W / 2 + 40, -H / 2 + 130, W - 80, H - 300); c.drawRect(sc, paint((236, 234, 228), a))
    if draw: c.save(); c.clipRect(sc); c.translate(sc.centerX(), sc.centerY()); draw(c); c.restore()
    c.drawCircle(0, H / 2 - 88, 52, paint((246, 244, 240), a)); c.drawCircle(0, H / 2 - 88, 66, paint((246, 244, 240), a, stroke=7))


def tick(c, x, y, s, u, rgb=GREEN, w=26, a=1.0):
    if u <= 0: return
    p = skia.Path(); p.moveTo(x - .5 * s, y + .02 * s); p.lineTo(x - .12 * s, y + .4 * s); p.quadTo(x + .1 * s, y - .1 * s, x + .6 * s, y - .5 * s); c.drawPath(partial_path(p, u), paint(rgb, a, stroke=w))


def cross(c, x, y, s, u, rgb=RED, w=26, a=1.0):
    if u <= 0: return
    c.drawLine(x - s / 2, y - s / 2, x - s / 2 + s * min(1, u * 2), y - s / 2 + s * min(1, u * 2), paint(rgb, a, stroke=w))
    if u > .5: v = (u - .5) * 2; c.drawLine(x + s / 2, y - s / 2, x + s / 2 - s * v, y - s / 2 + s * v, paint(rgb, a, stroke=w))


def sfx(film, kind, t, g=.7, **kw): film.cue(kind, t, g, **kw)


def save_card(film, shot, doc, YS, l2, l3, s2=190, s3=175, extra=None):
    W = Wt; n = len(TIM["lines"])
    if extra: extra(YS)
    film.add(Sticky(0, YS, 1700, -2, doc.L(n) - 0.35, [("SAVE THIS", -260, 215), (l2, 20, s2), (l3, 270, s3)]))
    film.add(Bookmark(690, YS - 900, 180, 470, W(n, "save") + 0.05))
    shot(doc.L(n) + 0.35, 0, YS - 100, 1.25, rad=2600, st=0.45); shot(doc.E(n) + 0.1, 0, YS - 100, 1.3, rad=2600, st=0.45); shot(doc.duration, 0, YS - 750, 0.62, rad=9000, st=0.25)


def hook_shots(shot, T_LAND, T_OUT, y=-1240):
    shot(0.0, 0, y, 1.0, rad=4400, st=0.3); shot(T_LAND + 0.3, 0, y, 1.01, rad=4400, st=0.3); shot(T_OUT + 0.62, 0, y + 20, 1.02, rad=4400, st=0.3)


def hold(shot, a, b, Y, z=1.5, y2=None, z2=None, rad=3000):
    shot(a, 0, Y, z, rad=rad, st=0.35); shot(b, 0, Y + 10 if y2 is None else y2, z2 or z * 1.02, rad=rad, st=0.35)
