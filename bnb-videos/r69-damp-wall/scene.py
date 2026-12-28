"""R69 · Site Check · "Paint won't fix a damp wall". cinematic-film engine (Skia), document-board look
(cork desk for the hook, dark desk after), built on the photo-pipes Board reel. One slam: the "back again" photo lands on "back".
Illustrated photos and section drawings only: no brands, no numbers, nothing to scale."""
import math
from qd_kit import *
from engine import ease_out_back

BLUE = (46, 118, 186)          # water
OLDW = (226, 217, 196)         # old wall paint
NEWW = (176, 200, 206)         # fresh paint
PLAS = (196, 188, 176)
BRICK = (170, 106, 82)
SOIL = (132, 102, 74)
STEEL = (140, 144, 150)


def blob(cx, cy, rx, ry, seed, amp=0.16):
    """Smooth irregular closed shape."""
    r = np.random.default_rng(seed); ph = r.uniform(0, 6.28, 5); am = r.uniform(0.4, 1, 5) * amp
    p = skia.Path()
    for i in range(121):
        th = 2 * math.pi * i / 120
        k = 1 + sum(am[j] * math.sin((j + 2) * th + ph[j]) / (1 + 0.5 * j) for j in range(5))
        (p.moveTo if i == 0 else p.lineTo)(cx + rx * k * math.cos(th), cy + ry * k * math.sin(th))
    p.close()
    return p


def damp(c, cx, cy, s, a, seed=3, flakes=True):
    """Damp patch: tide rings, darker wet core, specks and lifted paint flakes. s = half width."""
    if a <= 0.01:
        return
    c.drawPath(blob(cx, cy, s, s * 0.8, seed), paint((186, 156, 108), 0.55 * a, blur=s * 0.05))
    c.drawPath(blob(cx, cy, s * 0.95, s * 0.76, seed), paint((128, 92, 52), 0.75 * a, stroke=s * 0.035))
    c.drawPath(blob(cx + s * .04, cy + s * .03, s * 0.74, s * 0.58, seed + 1), paint((158, 122, 78), 0.6 * a))
    c.drawPath(blob(cx + s * .04, cy + s * .03, s * 0.72, s * 0.56, seed + 1), paint((112, 80, 46), 0.6 * a, stroke=s * 0.025))
    c.drawPath(blob(cx - s * .02, cy + s * .1, s * 0.44, s * 0.32, seed + 2), paint((104, 80, 56), 0.6 * a, blur=s * 0.03))
    r = np.random.default_rng(seed + 9)
    for _ in range(46):
        th, q = r.uniform(0, 6.28), r.uniform(0.1, 0.85)
        c.drawCircle(cx + s * q * math.cos(th), cy + s * .78 * q * math.sin(th), s * r.uniform(0.008, 0.024), paint((62, 58, 46), 0.6 * a))
    if flakes:
        for k in range(5):
            th = k * 1.27 + 0.4
            fx, fy = cx + s * 0.5 * math.cos(th), cy + s * 0.42 * math.sin(th)
            f = blob(fx, fy, s * 0.13, s * 0.09, seed + 20 + k, 0.3)
            g = skia.Path(f); g.offset(s * 0.02, s * 0.03)
            c.drawPath(g, paint((40, 30, 20), 0.5 * a)); c.drawPath(f, paint((206, 198, 184), a))


def drop(c, x, y, r, a, rgb=BLUE):
    p = skia.Path(); p.moveTo(x, y - 1.7 * r); p.cubicTo(x + .5 * r, y - .8 * r, x + r, y - .3 * r, x + r, y + .15 * r)
    p.arcTo(skia.Rect.MakeLTRB(x - r, y - .85 * r, x + r, y + 1.15 * r), 0, 180, False)
    p.cubicTo(x - r, y - .3 * r, x - .5 * r, y - .8 * r, x, y - 1.7 * r); p.close()
    c.drawPath(p, paint(rgb, a))
    c.drawCircle(x - .35 * r, y + .2 * r, .2 * r, paint((235, 246, 255), 0.7 * a))


def arrow(c, x0, y0, x1, y1, w, a, rgb=BLUE, u=1.0):
    x1, y1 = x0 + (x1 - x0) * u, y0 + (y1 - y0) * u
    th = math.atan2(y1 - y0, x1 - x0); h = w * 2.6
    if u < 0.05:
        return
    c.drawLine(x0, y0, x1 - h * .6 * math.cos(th), y1 - h * .6 * math.sin(th), paint(rgb, a, stroke=w))
    p = skia.Path(); p.moveTo(x1, y1)
    for s_ in (2.6, -2.6):
        p.lineTo(x1 + h * math.cos(th + s_), y1 + h * math.sin(th + s_))
    p.close(); c.drawPath(p, paint(rgb, a))


def roller(c, x, y, s, a, rgb=NEWW, rot=0.0):
    """Paint roller, sleeve centred on (x, y), handle below."""
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    wire = skia.Path(); wire.moveTo(-120, 0); wire.lineTo(-158, 0); wire.lineTo(-158, 110); wire.lineTo(0, 110); wire.lineTo(0, 200)
    sh = skia.Path(wire); sh.offset(14, 24)
    c.drawPath(sh, paint((0, 0, 0), 0.3 * a, stroke=16, blur=8)); c.drawPath(wire, paint(STEEL, a, stroke=16))
    body = skia.Rect.MakeXYWH(-125, -44, 250, 88)
    c.drawRoundRect(body.makeOffset(12, 22), 20, 20, paint((0, 0, 0), 0.35 * a, blur=12))
    c.drawRoundRect(body, 20, 20, paint(rgb, a))
    c.drawRoundRect(skia.Rect.MakeXYWH(-125, -44, 250, 30), 20, 20, paint((255, 255, 255), 0.35 * a))
    c.drawRoundRect(skia.Rect.MakeXYWH(-125, 12, 250, 32), 16, 16, paint((60, 80, 90), 0.25 * a))
    c.drawRoundRect(body, 20, 20, paint((70, 84, 92), a, stroke=6))
    h = skia.Rect.MakeXYWH(-30, 190, 60, 240)
    c.drawRoundRect(h.makeOffset(12, 20), 26, 26, paint((0, 0, 0), 0.35 * a, blur=12))
    c.drawRoundRect(h, 26, 26, paint((58, 62, 70), a)); c.drawRoundRect(skia.Rect.MakeXYWH(-18, 205, 14, 200), 7, 7, paint((120, 126, 136), a))
    c.restore()


def room(c, W, H, a, patch=1.0, cover=0.0, bleed=0.0, s=300, cy=-60):
    """A plastered, painted room wall (skirting + floor) in a W x H box; the damp patch; `cover` 0..1 of roller strokes;
    `bleed` = the patch showing through the fresh paint. Returns the roller sleeve position (box units) or None."""
    c.save(); c.clipRect(skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H))
    k = W / 1000
    c.scale(k, k); h = H / k
    c.drawRect(skia.Rect.MakeXYWH(-500, -h / 2, 1000, h), paint(OLDW, a))
    r = np.random.default_rng(2)
    for _ in range(26):                                  # soft roller texture
        x, y = r.uniform(-500, 500), r.uniform(-h / 2, h / 2)
        c.drawLine(x, y, x + r.uniform(-8, 8), y + r.uniform(60, 180), paint((206, 194, 170), 0.35 * a, stroke=14))
    fl = h / 2 - 95
    c.drawRect(skia.Rect.MakeXYWH(-500, fl, 1000, 95), paint((150, 128, 108), a))
    c.drawRect(skia.Rect.MakeXYWH(-500, fl - 46, 1000, 46), paint((240, 236, 226), a)); c.drawLine(-500, fl - 46, 500, fl - 46, paint((150, 140, 124), a, stroke=5))
    c.drawLine(-500, fl, 500, fl, paint((90, 74, 60), a, stroke=6))
    damp(c, 0, cy, s, patch * a)
    pos = None
    if cover > 0:
        n = 4; x0 = -s * 1.2; bw = 2.4 * s / n; top, bot = cy - s * 1.0, cy + s * 1.0
        for i in range(n):
            u = min(1, max(0, cover * n - i))
            if u <= 0:
                break
            up = i % 2 == 0
            ya, yb = (bot, bot + (top - bot) * u) if up else (top, top + (bot - top) * u)
            xx = x0 + bw * (i + .5)
            rr = skia.Rect.MakeLTRB(xx - bw * .54, min(ya, yb), xx + bw * .54, max(ya, yb) + 6)
            c.drawRoundRect(rr, 14, 14, paint(NEWW, a))
            c.drawLine(rr.left() + 12, rr.top() + 10, rr.left() + 12, rr.bottom() - 10, paint((210, 228, 232), 0.6 * a, stroke=8))
            pos = (xx * k, yb * k, bw * k)
    if bleed > 0:
        damp(c, 0, cy, s * (0.7 + 0.22 * bleed), 0.9 * bleed * a)
    c.restore()
    return pos


class Photo(Sheet):
    """White-bordered print of the wall. cov=(t0, t1): roller strokes over the patch. land: slides up and slams at that time."""

    def __init__(self, x, y, w, h, rot, t_in, note, z=None, cov=None, land=None):
        super().__init__(x, y, w, h, rot, t_in, z, watermark=False)
        self.note, self.cov, self.land = note, cov, land

    def cues(self):
        if self.land is not None:
            return [("paper_slide", self.t_in, 1.0, {}), ("slam", self.land, 1.0, {})]
        n = 4; (a, b) = self.cov
        return [("roll", a + (b - a) * i / n, 0.8, {"dur": round((b - a) / n, 2)}) for i in range(n)]

    def shakes(self):
        return [(self.land, 26, 0.4)] if self.land is not None else []

    def pose(self, t):
        if self.land is None:
            return super().pose(t)
        u = ramp(t, self.t_in, self.land - self.t_in); e = min(1.0, u ** 1.6)
        return 3900 * (1 - e), 1.0, ramp(t, self.t_in, 0.05), 0.25 * (1 - e)

    def contents(self, c, res, t, a):
        W, H = self.w - 150, self.h - 390
        c.save(); c.translate(0, -120)
        if self.land is None:
            u = ramp(t, *(self.cov[0], self.cov[1] - self.cov[0]))
            u = 0.12 + 0.88 * u
            pos = room(c, W, H, a, 1.0, u)
            roller(c, pos[0], pos[1], pos[2] / 235, a)
        else:
            room(c, W, H, a, 0.0, 1.0, ramp(t, self.t_in, 0.05))
        c.drawRect(skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H), paint((0, 0, 0), 0.25 * a, stroke=4))
        c.restore()
        draw_text(c, res, self.note, 0, self.h / 2 - 85, 170, "marker", (40, 36, 40), 0.9 * a, 0.01, "center")


class Section(Sheet):
    """Cut through a wall: brick, plaster, paint, room. Water moves through it; paint only hides the stain."""

    def __init__(self, x, y, w, h, rot, t_in, t_cov, t_w, t_b):
        super().__init__(x, y, w, h, rot, t_in, None, watermark=False)
        self.tc, self.tw, self.tb = t_cov, t_w, t_b

    def cues(self):
        return [("pop", self.t_in, .8, {}), ("roll", self.tc, .8, {"dur": .6}), ("drip", self.tw, .9, {}), ("drip", self.tw + .35, .7, {}), ("drip", self.tb + .1, .8, {})]

    def contents(self, c, res, t, a):
        x0, xb, xp, x1 = -900, 130, 370, 900
        y0, y1 = -950, 730
        c.save(); c.clipRect(skia.Rect.MakeLTRB(x0, y0, x1, y1))
        c.drawRect(skia.Rect.MakeLTRB(x0, y0, x1, y1), paint((236, 230, 216), a))
        c.drawRect(skia.Rect.MakeLTRB(x0, y0, xb, y1), paint((204, 192, 176), a))                  # mortar
        rh = 210
        for r in range(9):
            y = y0 + r * rh
            for (a0, a1) in (((x0 - 80, x0 + 480), (x0 + 505, xb - 25)) if r % 2 == 0 else ((x0 - 80, x0 + 200), (x0 + 225, x0 + 740), (x0 + 765, xb - 25))):
                rr = skia.Rect.MakeLTRB(a0, y + 12, a1, y + rh - 12)
                c.drawRoundRect(rr, 10, 10, paint(BRICK, a)); c.drawRoundRect(rr, 10, 10, paint((120, 70, 52), .6 * a, stroke=5))
        c.drawRect(skia.Rect.MakeLTRB(xb, y0, xp, y1), paint(PLAS, a))
        rg = np.random.default_rng(4)
        for _ in range(150):
            c.drawCircle(rg.uniform(xb + 10, xp - 10), rg.uniform(y0, y1), rg.uniform(3, 8), paint((140, 130, 118), .6 * a))
        # wet zone through brick and plaster (ghosted from the start, full on "water")
        w = 0.35 + 0.65 * ease_out_cubic(ramp(t, self.tw, 0.5))
        wet = skia.Path(); wet.moveTo(x0, -640); wet.cubicTo(-300, -600, 0, -520, xp, -330); wet.lineTo(xp, 230); wet.cubicTo(0, 420, -300, 520, x0, 560); wet.close()
        c.drawPath(wet, paint((40, 92, 150), 0.42 * w * a, blur=16))
        for k, yy in enumerate((-430, -210, 10, 230, 420)):
            ph = (t * 0.55 + k * 0.23) % 1.0
            end = xp - 40 if k in (1, 2, 3) else 60
            arrow(c, x0 + 40, yy * 1.05, end, yy * (0.72 if k != 2 else 1) , 26, 0.9 * w * a, u=0.25 + 0.75 * ramp(t, self.tw - .1 + .06 * k, .5))
            for q in (0.0, 0.5):
                f = (ph + q) % 1.0
                drop(c, x0 + 60 + (xb - x0 - 60) * f, yy + 95, 24, 0.9 * w * a * math.sin(math.pi * f))
        c.restore()
        # stain on the room face of the plaster, then the paint film drawn down over it
        st = skia.Path(); st.moveTo(xp, -400); st.cubicTo(xp - 120, -260, xp - 110, 160, xp, 300); st.close()
        c.drawPath(st, paint((112, 78, 42), .85 * a))
        c.drawPath(st, paint((78, 52, 28), .7 * a, stroke=8))
        u = ease_out_cubic(ramp(t, self.tc - .15, .7))
        bl = ease_out_cubic(ramp(t, self.tb, .6))
        if u > 0:
            yb = y0 + (y1 - y0) * u
            p = skia.Path(); p.moveTo(xp, y0); p.lineTo(xp + 85, y0)
            p.lineTo(xp + 85, -330); p.cubicTo(xp + 85 + 190 * bl, -230, xp + 85 + 190 * bl, 130, xp + 85, 230); p.lineTo(xp + 85, y1)
            p.lineTo(xp, y1); p.lineTo(xp, 230); p.cubicTo(xp + 150 * bl, 130, xp + 150 * bl, -230, xp, -330); p.close()
            c.save(); c.clipRect(skia.Rect.MakeLTRB(xp - 10, y0, x1, yb))
            if bl > 0:                                       # water held behind the lifted film
                g = skia.Path(); g.moveTo(xp, 230); g.cubicTo(xp + 150 * bl, 130, xp + 150 * bl, -230, xp, -330); g.close()
                c.drawPath(g, paint(BLUE, .9 * a))
            c.drawPath(p, paint((130, 172, 184), a)); c.drawPath(p, paint((58, 92, 104), a, stroke=7))
            c.restore()
            if u < 1:
                c.save(); c.translate(xp + 125, yb); c.rotate(-90); roller(c, 0, 0, .8, a, (130, 172, 184)); c.restore()
        c.drawRect(skia.Rect.MakeLTRB(x0, y0, x1, y1), paint(INK, .7 * a, stroke=8))
        for tx, xx in (("BRICK", -385), ("PLASTER", 250)):
            draw_text(c, res, tx, xx, y1 + 120, 88, "label", INK, a, .02, "center")
        draw_text(c, res, "ROOM", 690, 640, 88, "label", SUB, a * ramp(t, self.tc + .55, .2), .02, "center")
        if u > 0:
            draw_text(c, res, "PAINT", 700, y0 + 200, 96, "label", (40, 84, 98), a * u, .02, "center")
            c.drawLine(545, y0 + 168, xp + 60, y0 + 168, paint((40, 84, 98), a * u, stroke=9)); c.drawCircle(xp + 48, y0 + 168, 17, paint((40, 84, 98), a * u))
        draw_text(c, res, "CUT THROUGH THE WALL  ·  NOT TO SCALE", 0, self.h / 2 - 80, 58, "mono", SUB, a, .02, "center")


class House(Sheet):
    """Section through a one-floor house: a pipe leak in a wall, water standing on the terrace, damp rising from the ground."""

    def __init__(self, x, y, w, h, rot, t_in, tp, tt, tg):
        super().__init__(x, y, w, h, rot, t_in, None, watermark=False)
        self.tp, self.tt, self.tg = tp, tt, tg

    def cues(self):
        return [("pop", self.t_in, .8, {})] + [("drip", q + d, .9, {}) for q in (self.tp, self.tt, self.tg) for d in (0, .22)]

    def contents(self, c, res, t, a):
        W, H = self.w, self.h
        ink = paint(INK, .85 * a, stroke=9)
        R = lambda l, tp, r, b, col: (c.drawRect(skia.Rect.MakeLTRB(l, tp, r, b), paint(col, a)), c.drawRect(skia.Rect.MakeLTRB(l, tp, r, b), ink))
        gy = 560
        c.drawRect(skia.Rect.MakeLTRB(-W / 2 + 60, gy, W / 2 - 60, H / 2 - 60), paint(SOIL, .85 * a))
        rg = np.random.default_rng(6)
        for _ in range(90):
            c.drawCircle(rg.uniform(-W / 2 + 80, W / 2 - 80), rg.uniform(gy + 25, H / 2 - 80), rg.uniform(5, 14), paint((96, 72, 50), .6 * a))
        c.drawLine(-W / 2 + 60, gy, W / 2 - 60, gy, paint((70, 50, 34), a, stroke=12))
        c.drawRect(skia.Rect.MakeLTRB(-660, -560, 660, 440), paint((240, 234, 220), a))            # rooms
        for (l, r) in ((-780, -660), (660, 780)):
            R(l, -560, r, 760, BRICK); R(l - 70, 760, r + 70, 850, (176, 172, 166))                # wall down to its footing
            c.save(); c.clipRect(skia.Rect.MakeLTRB(l, -560, r, 760))
            for k in range(1, 20):
                c.drawLine(l, -560 + k * 66, r, -560 + k * 66, paint((206, 190, 170), .8 * a, stroke=6))
            c.restore()
        R(-660, 440, 660, 510, (188, 186, 180)); c.drawRect(skia.Rect.MakeLTRB(-655, 515, 655, 640), paint((150, 122, 92), a))
        R(-860, -650, 860, -560, (188, 186, 180))                                                  # roof slab
        R(-860, -850, -780, -650, BRICK); R(780, -850, 860, -650, BRICK)                             # parapets
        R(-90, -560, 10, 440, BRICK)                                                                 # inner wall
        R(230, 60, 430, 440, (150, 112, 78)); c.drawCircle(405, 260, 14, paint((60, 44, 30), a))     # door
        R(-560, -260, -300, 20, (196, 218, 230)); c.drawLine(-430, -260, -430, 20, ink)              # window
        # pipe in the inner wall, to a tap
        p = skia.Path(); p.moveTo(-40, -560); p.lineTo(-40, 40); p.lineTo(-170, 40)
        c.drawPath(p, paint((60, 70, 84), a, stroke=34)); c.drawPath(p, paint((150, 160, 172), a, stroke=20))
        c.drawRect(skia.Rect.MakeLTRB(-190, 20, -150, 90), paint((110, 116, 124), a))
        c.drawPath(partial_path(p, 0), ink)
        R(-300, 180, -95, 250, (226, 226, 224))                                                       # basin
        c.drawLine(-200, 250, -200, 440, ink)
        g = lambda q: 0.0 + ease_out_cubic(ramp(t, q - .1, .45))
        # 1 pipe leak at the joint
        u = g(self.tp - .1)
        if u > 0:
            damp(c, 60, -210, 190 * (0.5 + .5 * u), .9 * u * a, 5, False)
            c.drawCircle(-40, -210, 34 * u, paint((34, 40, 50), a))
            for k in range(3):
                f = (t * 1.3 + k / 3) % 1
                drop(c, 55 + 45 * k, -210 + 330 * f - 60, 28, u * a * (1 - f * .7))
        # 2 water standing on the terrace, seeping through the slab
        u = g(self.tt - .1)
        if u > 0:
            pd = skia.Path(); pd.moveTo(-760, -652); pd.quadTo(-700, -652 - 62 * u, -420, -652 - 58 * u); pd.quadTo(-180, -652 - 60 * u, -120, -652); pd.close()
            c.drawPath(pd, paint(BLUE, .9 * a))
            for k in range(3):
                x = -560 + k * 130
                c.drawLine(x, -645, x + 14, -645 + 95 * u, paint(BLUE, a, stroke=15))
                f = (t * 1.2 + k * .37) % 1
                drop(c, x + 14, -520 + 220 * f, 28, u * a * (1 - f * .7))
            c.drawRect(skia.Rect.MakeLTRB(-640, -552, -200, -500), paint((150, 112, 66), .55 * u * a, blur=14))
        # 3 damp rising from the ground through the outer wall
        u = g(self.tg - .1)
        if u > 0:
            c.drawRect(skia.Rect.MakeLTRB(662, 440 - 380 * u, 778, 750), paint((36, 88, 148), .62 * a, blur=10))
            st = skia.Path(); st.moveTo(652, 436); st.lineTo(652, 436 - 330 * u); st.quadTo(590, 436 - 230 * u, 540, 436); st.close()
            c.drawPath(st, paint((150, 112, 66), .6 * a, blur=8))
            for x, yb in ((620, 740), (720, 700), (840, 760)):
                arrow(c, x, yb + 160, x, yb - 190, 24, .95 * a, u=u) if x != 720 else arrow(c, x, 640, x, 130, 28, .98 * a, (214, 234, 250), u)
        draw_text(c, res, "HOUSE SECTION  ·  FOR ILLUSTRATION  ·  NOT TO SCALE", 0, -H / 2 + 105, 56, "mono", SUB, a, .02, "center")


class Steps(Sheet):
    """Three drawn steps: fix, dry, paint. Each is ghosted from the start and comes up to full on its word."""

    def __init__(self, x, y, w, h, rot, t_in, ts):
        super().__init__(x, y, w, h, rot, t_in, None, watermark=False)
        self.ts = ts

    def cues(self):
        return [("pop", self.t_in, .8, {}), ("ratchet", self.ts[0], .8, {}), ("air", self.ts[1], .8, {}), ("roll", self.ts[2], .8, {"dur": .5})]

    def contents(self, c, res, t, a):
        W, H = self.w, self.h
        rh = (H - 120) / 3
        for i, (big, sub) in enumerate((("FIX", "THE SOURCE"), ("DRY", "THE WALL"), ("PAINT", "LAST"))):
            k = 0.3 + 0.7 * ease_out_cubic(ramp(t, self.ts[i] - .12, .3)); aa = a * k
            cy = -H / 2 + 60 + rh * (i + .5)
            c.save(); c.translate(-W / 2 + 80 + 560, cy)
            pw, ph = 1120, rh - 70
            c.save(); c.clipRect(skia.Rect.MakeXYWH(-pw / 2, -ph / 2, pw, ph))
            c.drawRect(skia.Rect.MakeXYWH(-pw / 2, -ph / 2, pw, ph), paint(OLDW, aa))
            if i == 0:
                self.fix(c, t, aa, pw, ph)
            elif i == 1:
                self.dry(c, t, aa, pw, ph)
            else:
                self.pnt(c, t, aa, pw, ph)
            c.restore()
            c.drawRect(skia.Rect.MakeXYWH(-pw / 2, -ph / 2, pw, ph), paint(INK, .75 * aa, stroke=8))
            c.restore()
            tx = -W / 2 + 80 + pw + 80
            draw_text(c, res, big, tx, cy + 30, 250, "label", INK, aa, .0)
            draw_text(c, res, sub, tx, cy + 160, 96, "mono", SUB, aa, .0)
            if i < 2:
                arrow(c, tx + 60, cy + rh * .5 - 120, tx + 60, cy + rh * .5 + 60, 24, .8 * a, INK)

    def fix(self, c, t, a, pw, ph):
        u = ease_out_cubic(ramp(t, self.ts[0], .6))
        damp(c, 40, 110, 230, .55 * a, 7, False)
        c.drawLine(-600, -70, 600, -70, paint((52, 66, 84), a, stroke=130)); c.drawLine(-600, -70, 600, -70, paint((128, 150, 176), a, stroke=108))
        c.drawLine(-600, -100, 600, -100, paint((190, 206, 222), .8 * a, stroke=16))
        for x in (-70, 70):
            r = skia.Rect.MakeXYWH(x - 62, -165, 124, 190); c.drawRoundRect(r, 14, 14, paint((88, 98, 110), a)); c.drawRoundRect(r, 14, 14, paint(INK, a, stroke=7))
        if u < 1:
            for k in range(3):
                f = (t * 1.6 + k / 3) % 1
                drop(c, -4 + 26 * (k - 1), 60 + 220 * f, 24, a * (1 - u) * (1 - .6 * f))
        # spanner turning on the joint
        c.save(); c.translate(70, -70); c.rotate(-62 + 40 * u)
        c.drawRoundRect(skia.Rect.MakeXYWH(90, -38, 520, 76).makeOffset(12, 20), 30, 30, paint((0, 0, 0), .35 * a, blur=10))
        c.drawRoundRect(skia.Rect.MakeXYWH(90, -38, 520, 76), 30, 30, paint((206, 208, 212), a)); c.drawRoundRect(skia.Rect.MakeXYWH(90, -38, 520, 76), 30, 30, paint(INK, a, stroke=7))
        jaw = skia.Path(); jaw.addArc(skia.Rect.MakeLTRB(-125, -125, 125, 125), 215, 290)
        j = paint((206, 208, 212), a, stroke=66); j.setStrokeCap(skia.Paint.kButt_Cap)
        o = paint(INK, a, stroke=80); o.setStrokeCap(skia.Paint.kButt_Cap)
        jaw = skia.Path(); jaw.addArc(skia.Rect.MakeLTRB(-118, -118, 118, 118), 225 + 0, -90 - 180)
        c.drawPath(jaw, o); c.drawPath(jaw, j)
        c.restore()

    def dry(self, c, t, a, pw, ph):
        u = ramp(t, self.ts[1] - .2, 1.1)
        wx = skia.Rect.MakeXYWH(-500, -230, 340, 400)
        c.drawRect(wx, paint((190, 222, 240), a))
        c.drawCircle(-330, -90, 70, paint((250, 206, 70), a))
        for k in range(10):
            th = k * math.pi / 5 + t * .3
            c.drawLine(-330 + 88 * math.cos(th), -90 + 88 * math.sin(th), -330 + 122 * math.cos(th), -90 + 122 * math.sin(th), paint((250, 206, 70), a, stroke=12))
        c.drawRect(wx, paint((108, 82, 58), a, stroke=26))
        sh = skia.Path(); sh.moveTo(-160, -243); sh.lineTo(-60, -290); sh.lineTo(-60, 230); sh.lineTo(-160, 183); sh.close()     # open shutter
        c.drawPath(sh, paint((214, 232, 242), .9 * a)); c.drawPath(sh, paint((108, 82, 58), a, stroke=18))
        damp(c, 290, 40, 210, a * (1 - .88 * u), 3, False)
        for k in range(3):
            y = -150 + k * 120
            p = skia.Path(); p.moveTo(-30, y); p.cubicTo(60, y - 60, 110, y + 60, 200, y); p.cubicTo(280, y - 50, 320, y + 40, 400, y)
            f = (t * .9 + k * .3) % 1
            c.save(); c.translate(60 * f, 0); c.drawPath(p, paint((70, 120, 150), .75 * a * math.sin(math.pi * f), stroke=13)); c.restore()

    def pnt(self, c, t, a, pw, ph):
        u = .1 + .9 * ease_out_cubic(ramp(t, self.ts[2], .55))
        c.drawRect(skia.Rect.MakeXYWH(-pw / 2, -ph / 2, 230, ph), paint(NEWW, a)); c.drawRect(skia.Rect.MakeXYWH(-pw / 2 + 225, -ph / 2, 230, ph), paint(NEWW, a))
        yb = ph / 2 - ph * u
        c.drawRect(skia.Rect.MakeLTRB(-pw / 2 + 450, yb, -pw / 2 + 700, ph / 2), paint(NEWW, a))
        for x in (225, 450):
            c.drawLine(-pw / 2 + x, -ph / 2, -pw / 2 + x, ph / 2, paint((206, 224, 228), .8 * a, stroke=8))
        roller(c, -pw / 2 + 575, max(yb, -ph / 2 + 90), 1.0, a)


class CallList(Sheet):
    """Notepad: who to call first. Engineer (magnifier on the patch), then the painter (paint tin and brush)."""

    def __init__(self, x, y, w, h, rot, t_in, t1, t2):
        super().__init__(x, y, w, h, rot, t_in, None, watermark=False)
        self.t1, self.t2 = t1, t2

    def cues(self):
        return [("pop", self.t_in, .8, {}), ("tick", self.t1 + .5, .8, {}), ("tab", self.t2, .8, {})]

    def contents(self, c, res, t, a):
        W, H = self.w, self.h
        for k in range(13):
            x = -W / 2 + 130 + k * (W - 260) / 12
            c.drawCircle(x, -H / 2 + 70, 26, paint((24, 18, 14), a)); c.drawLine(x, -H / 2 - 45, x, -H / 2 + 70, paint(STEEL, a, stroke=18))
        draw_text(c, res, "WHO TO CALL", -W / 2 + 130, -H / 2 + 310, 170, "marker", (40, 36, 40), .92 * a)
        c.drawLine(-W / 2 + 130, -H / 2 + 370, W / 2 - 130, -H / 2 + 370, paint(RED, .5 * a, stroke=6))
        c.drawLine(-W / 2 + 130, 330, W / 2 - 130, 330, paint((90, 130, 190), .5 * a, stroke=6))
        # engineer row
        k1 = .35 + .65 * ease_out_cubic(ramp(t, self.t1 - .1, .3)); a1 = a * k1
        c.save(); c.translate(-W / 2 + 490, -160)
        mx = 60 * math.sin(t * 1.6) * .5
        c.save(); c.clipRect(skia.Rect.MakeXYWH(-350, -340, 700, 700)); c.drawRect(skia.Rect.MakeXYWH(-350, -340, 700, 700), paint(OLDW, a1)); damp(c, 0, 0, 230, a1, 3); c.restore()
        c.drawRect(skia.Rect.MakeXYWH(-350, -340, 700, 700), paint(INK, .7 * a1, stroke=8))
        c.save(); c.translate(mx, 10)
        c.drawLine(140, 150, 330, 350, paint((0, 0, 0), .3 * a1, stroke=70, blur=14)); c.drawLine(135, 140, 320, 335, paint((58, 62, 70), a1, stroke=64))
        lens = skia.Path(); lens.addCircle(0, 0, 185)
        c.save(); c.clipPath(lens, True); c.scale(1.5, 1.5); c.drawCircle(0, 0, 200, paint(OLDW, a1)); damp(c, -mx, -7, 230, a1, 3); c.drawCircle(0, 0, 200, paint((200, 230, 245), .18 * a1)); c.restore()
        c.drawCircle(0, 0, 185, paint((58, 62, 70), a1, stroke=36)); c.drawCircle(0, 0, 185, paint((170, 176, 184), a1, stroke=10))
        c.restore(); c.restore()
        tx = -W / 2 + 910
        draw_text(c, res, "ENGINEER", tx, -160, 170, "label", INK, a1)
        draw_text(c, res, "FINDS THE SOURCE", tx, -20, 98, "mono", SUB, a1)
        # painter row
        k2 = .35 + .65 * ease_out_cubic(ramp(t, self.t2 - .1, .3)); a2 = a * k2
        c.save(); c.translate(-W / 2 + 490, 690)
        body = skia.Rect.MakeXYWH(-210, -150, 420, 400)
        c.drawRoundRect(body.makeOffset(24, 30), 24, 24, paint((0, 0, 0), .35 * a2, blur=18))
        c.drawRoundRect(body, 24, 24, paint((168, 174, 182), a2)); c.drawRect(skia.Rect.MakeXYWH(-210, -30, 420, 170), paint(NEWW, a2)); c.drawRoundRect(body, 24, 24, paint(INK, a2, stroke=9))
        c.drawOval(skia.Rect.MakeXYWH(-210, -205, 420, 110), paint(NEWW, a2)); c.drawOval(skia.Rect.MakeXYWH(-210, -205, 420, 110), paint(INK, a2, stroke=9))
        dr = skia.Path(); dr.moveTo(-150, -110); dr.lineTo(-150, 30); dr.quadTo(-125, 60, -100, 30); dr.lineTo(-100, -100); dr.close(); c.drawPath(dr, paint(NEWW, a2))
        c.save(); c.translate(60, -190); c.rotate(28)                 # brush standing in the tin
        c.drawRoundRect(skia.Rect.MakeXYWH(-34, -270, 68, 210), 30, 30, paint((176, 120, 70), a2)); c.drawRoundRect(skia.Rect.MakeXYWH(-34, -270, 68, 210), 30, 30, paint(INK, a2, stroke=7))
        c.drawRect(skia.Rect.MakeXYWH(-75, -80, 150, 60), paint(STEEL, a2)); c.drawRect(skia.Rect.MakeXYWH(-75, -80, 150, 60), paint(INK, a2, stroke=7))
        c.drawRect(skia.Rect.MakeXYWH(-70, -20, 140, 60), paint((70, 60, 50), a2)); c.restore()
        c.restore()
        draw_text(c, res, "PAINTER", tx, 660, 170, "label", INK, a2)
        draw_text(c, res, "CALL AFTER THAT", tx, 800, 98, "mono", SUB, a2)


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    T_LAND = W(1, "back"); T_OUT = T_LAND + 0.1
    film.add(Headline("FIX THE WATER", 0, -2960, 280, -1.5, ORANGE, t_out=T_OUT))
    film.add(Headline("FIRST.", 0, -2530, 250, 1.2, DARKT, t_out=T_OUT))
    film.add(Photo(-120, -760, 2700, 2300, -3, -1, "PAINT OVER IT?", z=9, cov=(W(1, "painting") + .1, W(1, "it") - .1)))
    film.add(Photo(150, -520, 2700, 2300, 3, T_LAND - 0.6, "BACK AGAIN", z=30, land=T_LAND))
    cuts = [(len(film.items), E(1) + 0.1)]

    # L02: the paint film hides the stain, the water keeps coming
    Y2 = 4600
    film.add(Section(0, Y2, 2080, 2130, -1, L(2) - 0.15, W(2, "covers"), W(2, "water"), W(2, "behind")))
    film.add(Tag("THE WATER IS STILL THERE", 0, Y2 - 1370, 165, -1.5, W(2, "doesn"), rgb=ORANGE))
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: where from? pipe, terrace, ground
    Y3 = 9600
    film.add(House(0, Y3, 2150, 2130, 1, L(3) - 0.15, W(3, "pipe"), W(3, "terrace"), W(3, "ground")))
    film.add(Tag("WHERE FROM?", 0, Y3 - 1370, 190, -1.5, W(3, "where") - .05, rgb=ORANGE))
    film.add(Tag("PIPE", 330, Y3 - 330, 130, 0, W(3, "pipe") - .15, rgb=BLUE))
    film.add(Tag("TERRACE", 180, Y3 - 850, 130, 0, W(3, "terrace") - .15, rgb=BLUE))
    film.add(Tag("GROUND", 160, Y3 + 740, 130, 0, W(3, "ground") - .15, rgb=BLUE))
    cuts.append((len(film.items), E(3) + 0.15))

    # L04: fix, dry, paint, in that order
    Y4 = 14600
    film.add(Steps(0, Y4, 2150, 2180, -1, L(4) - 0.15, (W(4, "fix") + .05, W(4, "dry") - .35, W(4, "paint") - .1)))
    film.add(Tag("IN THIS ORDER", 0, Y4 - 1390, 180, -1.5, W(4, "that") + .1, rgb=ORANGE))
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: engineer first, then the painter
    Y5 = 19600
    film.add(CallList(0, Y5, 2100, 2130, 1, L(5) - 0.15, W(5, "engineer"), W(5, "call")))
    film.add(Tag("ENGINEER FIRST", 0, Y5 - 1410, 180, -1.5, W(5, "engineer") + .1, rgb=ORANGE))
    cuts.append((len(film.items), E(5) + 0.1))

    # L06: save card
    YS = Y5 + 5200
    film.add(Sticky(0, YS, 1700, -2, L(6) - 0.35, [("SAVE THIS", -260, 215), ("BEFORE YOU", 20, 190), ("REPAINT", 290, 215)]))
    film.add(Bookmark(690, YS - 900, 180, 470, W(6, "save") + 0.05))
    fade_groups(film, cuts)
    for it in film.items:                    # orange tags clear before the camera moves, so none slides behind the header
        if isinstance(it, Tag) and it.rgb == ORANGE:
            ln = next(n for n in (2, 3, 4, 5) if L(n) <= it.t_in <= E(n))
            fade_after(it, E(ln) - 0.12, 0.2)

    shot(0.0, 0, -1240, 1.0, rad=4400, st=0.3)
    shot(T_LAND + 0.3, 0, -1240, 1.01, rad=4400, st=0.3)
    shot(T_OUT + 0.62, 0, -1220, 1.02, rad=4400, st=0.3)
    for ln, y in ((2, Y2), (3, Y3), (4, Y4), (5, Y5)):
        shot(L(ln) + (0.45 if ln == 2 else 0.35), 0, y - 110, 1.45, rad=3400, st=0.35)
        shot(E(ln) + 0.07, 0, y - 105, 1.47, rad=3400, st=0.35)
    shot(L(6) + 0.35, 0, YS - 100, 1.25, rad=2600, st=0.45)
    shot(E(6) + 0.1, 0, YS - 100, 1.3, rad=2600, st=0.45)
    shot(doc.duration, 0, YS - 750, 0.62, rad=9000, st=0.25)
    return film
