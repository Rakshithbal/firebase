"""R113 · Paper Trail · "Talk to your neighbour before you build". cinematic-film engine (Skia), document-board look
(cork desk for the hook, dark desk after), built on R63. One slam: the speech-bubble card lands on "Talk".
Drawings only: no people, no measurements, no legal rules; the walls are illustrations, not a real site."""
import math
from qd_kit import *

BLUE = (46, 104, 168)
CEM = (176, 174, 168)
CREAM = (238, 222, 190)
SKY = (212, 226, 232)
SOIL = (172, 142, 108)
BRICK = (178, 108, 80)
GLASS = (150, 190, 206)


def ln(c, x0, y0, x1, y1, rgb, a, w, dash=None):
    p = paint(rgb, a, stroke=w); p.setStrokeCap(skia.Paint.kButt_Cap if dash else skia.Paint.kRound_Cap)
    if dash:
        p.setPathEffect(skia.DashPathEffect.Make(list(dash), 0))
    c.drawLine(x0, y0, x1, y1, p)


def box(c, l, t, r, b, rgb, a, stroke=None):
    c.drawRect(skia.Rect.MakeLTRB(l, t, r, b), paint(rgb, a, stroke=stroke) if stroke else paint(rgb, a))


def fbox(c, l, t, r, b, rgb, a, w=9):
    box(c, l, t, r, b, rgb, a); box(c, l, t, r, b, DARK, a, w)


def poly(c, pts, rgb, a, stroke=None, close=True):
    p = skia.Path(); p.moveTo(*pts[0])
    for q in pts[1:]:
        p.lineTo(*q)
    if close:
        p.close()
    pp = paint(rgb, a, stroke=stroke) if stroke else paint(rgb, a)
    pp.setStrokeJoin(skia.Paint.kRound_Join); c.drawPath(p, pp)


def window(c, l, t, r, b, a):
    box(c, l, t, r, b, GLASS, a); box(c, l, t, r, b, (250, 250, 248), a, 26); box(c, l, t, r, b, DARK, a, 7)
    ln(c, (l + r) / 2, t, (l + r) / 2, b, (250, 250, 248), a, 14)


def crack(c, x, y, s, a):
    p = skia.Path(); p.moveTo(x, y)
    for dx, dy in ((22, 40), (6, 78), (40, 120), (26, 165), (58, 215)):
        p.lineTo(x + dx * s, y + dy * s)
    c.drawPath(p, paint((70, 54, 44), a, stroke=7 * s))


def wall_view(c, W, H, a):
    """The neighbour's side wall as seen from your plot: plaster, two windows, a pipe, one small old crack."""
    box(c, -W / 2, -H / 2, W / 2, H / 2, CREAM, a)
    c.save(); k = max(W / 1000, H / 1250); c.scale(k, k)
    box(c, -700, 430, 700, 700, SOIL, a); ln(c, -700, 430, 700, 430, DARK, a, 9)
    box(c, -700, 340, 700, 430, CEM, a); ln(c, -700, 340, 700, 340, DARK, a, 7)
    box(c, -700, -700, 700, -520, CEM, a); ln(c, -700, -520, 700, -520, DARK, a, 8)
    window(c, -330, -340, -80, -60, a); window(c, 170, -340, 370, -180, a)
    ln(c, 445, -520, 445, 340, (120, 124, 130), a, 34)
    crack(c, -90, 0, 0.9, a)
    c.restore()


class Card(Sheet):
    """Sheet without a watermark that is already there (still) or drops in."""

    def __init__(self, x, y, w, h, rot, t_in, z=12, still=False):
        super().__init__(x, y, w, h, rot, t_in, z, watermark=False); self.still = still

    def pose(self, t):
        return (0.0, 1.0, 1.0, 0.0) if self.still else super().pose(t)

    def cues(self):
        return [] if self.still else super().cues()


class SideBySide(Card):
    """Hook: the neighbour's finished house on the left, your empty plot right against it."""

    def contents(self, c, res, t, a):
        W, H = self.w, self.h; l, r, tp, b = -W / 2 + 70, W / 2 - 70, -H / 2 + 70, H / 2 - 70
        g = b - 470
        box(c, l, tp, r, g, SKY, a); box(c, l, g, r, b, SOIL, a); ln(c, l, g, r, g, DARK, a, 12)
        # neighbour's house up to the boundary (x = 40)
        X0, X1, Y0 = l + 170, 0, g - 1180
        fbox(c, X0, Y0, X1, g, CREAM, a, 12); fbox(c, X0 - 70, Y0 - 90, X1 + 10, Y0, CEM, a, 12)
        fbox(c, X0 - 30, g - 620, X1 + 5, g - 560, CEM, a, 9)
        window(c, X0 + 160, Y0 + 170, X0 + 470, Y0 + 430, a); window(c, X0 + 680, Y0 + 170, X0 + 960, Y0 + 430, a)
        window(c, X0 + 640, g - 420, X0 + 960, g - 170, a); fbox(c, X0 + 190, g - 440, X0 + 430, g, (120, 78, 48), a)
        fbox(c, X0 + 60, g - 60, X1, g, CEM, a, 7)
        # your plot: pegs and string, a block stack, a spade
        for x in (170, r - 130):
            ln(c, x, g + 60, x, g - 230, (150, 104, 60), a, 34)
        ln(c, 170, g - 180, r - 130, g - 180, (236, 236, 228), a, 11)
        for i in range(3):
            for j in range(3 - i):
                x = 620 + j * 190 + i * 95
                fbox(c, x, g - 105 * (i + 1), x + 182, g - 105 * i, CEM, a, 7)
        spade(c, 400, g - 200, 0.75, 10, a)
        draw_text(c, res, "YOUR NEIGHBOUR", (X0 + X1) / 2, b - 170, 125, "label", INK, a, 0.02, "center")
        draw_text(c, res, "YOUR PLOT", (r + 40) / 2, b - 170, 125, "label", INK, a, 0.02, "center")
        ln(c, 20, tp + 40, 20, b - 40, INK, 0.75 * a, 10, (50, 34))


def spade(c, x, y, s, rot, a):
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    ln(c, 0, -330, 0, 130, (150, 96, 52), a, 44)
    c.drawRoundRect(skia.Rect.MakeLTRB(-100, -400, 100, -330), 34, 34, paint((60, 64, 70), a))
    p = skia.Path(); p.moveTo(-120, 110); p.lineTo(120, 110); p.lineTo(115, 300); p.quadTo(90, 400, 0, 450); p.quadTo(-90, 400, -115, 300); p.close()
    c.drawPath(p, paint((156, 162, 170), a)); c.drawPath(p, paint(DARK, a, stroke=12)); ln(c, 0, 120, 0, 330, (110, 116, 124), a, 14)
    c.restore()


class Bubble(Item):
    """A speech-bubble card that slides up and lands on the slam word."""
    z = 30

    def __init__(self, x, y, w, h, rot, t_in, t_land):
        super().__init__(t_in); self.x, self.y, self.w, self.h, self.rot, self.t_land = x, y, w, h, rot, t_land

    def bounds(self, res):
        return skia.Rect.MakeLTRB(self.x - 2500, self.y - 2500, self.x + 2500, self.y + 6500)

    def cues(self):
        return [("paper_slide", self.t_in, 0.9, {}), ("slam", self.t_land, 1.0, {})]

    def shakes(self):
        return [(self.t_land, 26, 0.4)]

    def draw(self, c, res, t):
        a = ramp(t, self.t_in, 0.05)
        if a <= 0:
            return
        e = min(1.0, ramp(t, self.t_in, self.t_land - self.t_in) ** 1.6); W, H = self.w, self.h
        c.save(); c.translate(self.x, self.y + 3900 * (1 - e)); c.rotate(self.rot)
        p = skia.Path(); p.addRoundRect(skia.Rect.MakeLTRB(-W / 2, -H / 2, W / 2, H / 2), 150, 150)
        q = skia.Path(); q.moveTo(-W * 0.05, H / 2 - 20); q.lineTo(W * 0.2, H / 2 - 20); q.lineTo(W * 0.02, H / 2 + 300); q.close()
        p = skia.Op(p, q, skia.PathOp.kUnion_PathOp)
        s = skia.Path(p); s.offset(24, 50); c.drawPath(s, paint((0, 0, 0), 0.5 * a, blur=30))
        c.drawPath(p, paint((250, 246, 236), a)); c.drawPath(p, paint(DARK, a, stroke=18))
        draw_text(c, res, "WE'RE BUILDING", 0, -40, 170, "marker", INK, a, 0.0, "center")
        draw_text(c, res, "NEXT DOOR.", 0, 170, 170, "marker", INK, a, 0.0, "center")
        c.restore()


class Section(Card):
    """Cut through the ground: their wall and footing on the left, your digging on the right; dust and water cross over."""

    def __init__(self, x, y, w, h, rot, t_in, t_dig, t_dust, t_water):
        super().__init__(x, y, w, h, rot, t_in); self.td, self.tu, self.tw = t_dig, t_dust, t_water

    def cues(self):
        return super().cues() + [("whoosh", self.tu, 0.9, {}), ("slide", self.tw, 0.6, {})]

    def contents(self, c, res, t, a):
        W, H = self.w, self.h; l, r, tp, b = -W / 2 + 60, W / 2 - 60, -H / 2 + 60, H / 2 - 60
        g = 60
        c.save(); c.clipRect(skia.Rect.MakeLTRB(l, tp, r, b))
        box(c, l, tp, r, g, SKY, a); box(c, l, g, r, b, SOIL, a)
        for k in range(46):                                               # soil flecks
            c.drawCircle(l + (k * 397) % (r - l), g + 60 + (k * 211) % (b - g - 80), 8 + k % 3 * 5, paint((132, 104, 76), 0.6 * a))
        # their wall in section, floor, footing
        box(c, l, g - 60, -330, g, CEM, a); ln(c, l, g - 60, -330, g - 60, DARK, a, 7)
        fbox(c, -330, tp - 50, -210, g + 330, CREAM, a, 10); fbox(c, -470, g + 330, -70, g + 430, CEM, a, 10)
        fbox(c, l - 30, tp + 190, -330, tp + 260, CEM, a, 8)
        window(c, -850, -560, -560, -260, a)                              # inside their room
        # your side: the pit opens
        u = ease_out_cubic(ramp(t, self.td, 0.6)); d = 90 + 330 * u
        pit = [(130, g - 4), (130 + 0.24 * d, g + d), (r - 330, g + d), (r - 240, g - 4)]
        poly(c, pit, SKY, a); poly(c, pit, (120, 90, 62), 0.35 * a); poly(c, pit, DARK, a, 11, close=False)
        ln(c, l, g, 130, g, DARK, a, 11); ln(c, r - 240, g, r, g, DARK, a, 11)
        hp = 150 * u + 40                                                 # soil heap, on the far side
        poly(c, [(r - 250, g), (r - 130, g - hp), (r, g - hp * 0.8), (r + 60, g)], (150, 118, 84), a); poly(c, [(r - 250, g), (r - 130, g - hp), (r, g - hp * 0.8), (r + 60, g)], DARK, a, 8)
        spade(c, 480, g + d - 330 - 60 * math.sin(min(max(t - self.td, 0), 1.2) * 8), 0.75, 16, a)
        w = ease_out_cubic(ramp(t, self.tw, 0.6))                         # water in the pit, soaking across
        if w > 0:
            hgt = 120 * w
            poly(c, [(130 + 0.24 * (d - hgt), g + d - hgt), (130 + 0.24 * d, g + d), (r - 330, g + d), (r - 330 + 0.27 * hgt, g + d - hgt)], BLUE, 0.75 * a)
            for k in range(3):
                x1 = 205 - (270 + 60 * k) * w; y = g + d - 90 + 75 * k
                ln(c, 205, y, x1, y, BLUE, a, 22); poly(c, [(x1 + 8, y - 34), (x1 - 52, y), (x1 + 8, y + 34)], BLUE, a)
        v = ramp(t, self.tu, 0.8)                                         # dust drifting over their wall
        if v > 0:
            v = ease_out_cubic(v)
            for k in range(16):
                th = k * 2.4; x = 560 - 760 * v * (0.35 + 0.65 * (k % 7) / 6) + 90 * math.cos(th)
                y = -260 - 170 * math.sin(k * 1.3) - 120 * v + 14 * math.sin(t * 2 + k)
                c.drawCircle(x, y, 85 + 22 * (k % 4), paint((196, 172, 138), 0.55 * a * v, blur=16))
        c.restore()
        box(c, l, tp, r, b, (0, 0, 0), 0.3 * a, 5)
        draw_text(c, res, "THEIR SIDE", -650, b - 60, 105, "label", INK, a, 0.02, "center")
        draw_text(c, res, "YOUR SIDE", 520, b - 60, 105, "label", INK, a, 0.02, "center")


class Tempers(Item):
    """Two spiky speech bubbles clashing (no faces): tempers."""
    z = 60

    def __init__(self, x, y, s, t_in):
        super().__init__(t_in); self.x, self.y, self.s = x, y, s

    def cues(self):
        return [("pop", self.t_in, 0.9, {})]

    def draw(self, c, res, t):
        u = ease_out_cubic(ramp(t, self.t_in, 0.25))
        if u <= 0:
            return
        c.save(); c.translate(self.x, self.y); c.scale(self.s * (0.6 + 0.4 * u), self.s * (0.6 + 0.4 * u))
        for sx, rgb in ((-1, (250, 246, 236)), (1, ORANGE)):
            c.save(); c.translate(sx * 265, 0); c.rotate(3 * math.sin(t * 22 + sx))
            pts = []
            for i in range(26):
                th = 2 * math.pi * i / 26; q = 1.0 if i % 2 else 0.76
                pts.append((285 * q * math.cos(th), 235 * q * math.sin(th)))
            poly(c, pts, rgb, u); poly(c, pts, DARK, u, 15)
            ink = INK if sx < 0 else (255, 250, 240)
            draw_text(c, res, "!!", 0, 100, 290, "cond", ink, u, 0.04, "center")
            c.restore()
        c.restore()


class PlotPlan(Card):
    """Top view: their plot and house, your plot and planned house, a compound wall sitting near the line, the road."""

    def __init__(self, x, y, w, h, rot, t_in, t_line):
        super().__init__(x, y, w, h, rot, t_in); self.tl = t_line

    def contents(self, c, res, t, a):
        l, r, tp, b = -self.w / 2 + 130, self.w / 2 - 130, -self.h / 2 + 130, self.h / 2 - 330
        box(c, l, tp, 0, b, (222, 216, 200), a); box(c, 0, tp, r, b, (226, 232, 214), a); box(c, l, tp, r, b, INK, 0.85 * a, 11)
        box(c, l, b + 30, r, b + 210, (120, 118, 114), a); ln(c, l + 40, b + 120, r - 40, b + 120, (240, 236, 226), a, 10, (90, 60))
        draw_text(c, res, "ROAD", 0, b + 290, 74, "mono", SUB, a, 0.1, "center")
        # their house, its wall close to the line
        H0, H1 = -230, b - 170
        box(c, l + 150, H0, -45, H1, (206, 176, 146), a)
        c.save(); c.clipRect(skia.Rect.MakeLTRB(l + 150, H0, -45, H1))
        for k in range(30):
            ln(c, l + k * 75, H1 + 40, l + k * 75 + 900, H1 - 860, (160, 124, 94), 0.6 * a, 6)
        c.restore()
        box(c, l + 150, H0, -45, H1, DARK, a, 14); ln(c, -45, H0, -45, H1, (120, 60, 40), a, 40)
        draw_text(c, res, "THEIR HOUSE", (l + 105) / 2, 180, 92, "label", INK, a, 0.02, "center")
        # your planned house, dashed
        p = paint(BLUE, a, stroke=11); p.setPathEffect(skia.DashPathEffect.Make([48, 30], 0))
        c.drawRect(skia.Rect.MakeLTRB(130, H0, r - 150, H1), p); ln(c, 130, H0, 130, H1, BLUE, a, 34)
        draw_text(c, res, "YOUR HOUSE", (r - 20) / 2, 180, 92, "label", BLUE, a, 0.02, "center")
        # an old compound wall at the back
        c.save(); c.translate(-22, 0); fbox(c, 0, tp + 20, 44, H0 - 170, CEM, a, 8); c.restore()
        u = ease_out_cubic(ramp(t, self.tl, 0.55))                        # the boundary, drawn on
        if u > 0:
            ln(c, 0, b + 5, 0, b + 5 + (tp - 45 - b) * u, ORANGE, a, 24, (90, 34))
            for y, k in ((b, 0.05), (tp, 0.95)):
                if u > k:
                    fbox(c, -52, y - 52, 52, y + 52, (246, 240, 226), a, 12); ln(c, -26, y, 26, y, DARK, a, 10); ln(c, 0, y - 26, 0, y + 26, DARK, a, 10)


class Phone(Item):
    """A phone taking a photo of the neighbour's wall: flash at t_shot, the old crack ringed at t_ring."""
    z = 14

    def __init__(self, x, y, w, h, rot, t_in, t_shot):
        super().__init__(t_in); self.x, self.y, self.w, self.h, self.rot, self.ts = x, y, w, h, rot, t_shot

    def cues(self):
        return [("pop", self.t_in, 0.8, {}), ("shutter", self.ts, 1.0, {})]

    def draw(self, c, res, t):
        s, a, lift = drop_anim(t, self.t_in, 0.45)
        if a <= 0:
            return
        W, H = self.w, self.h
        c.save(); c.translate(self.x, self.y); c.rotate(self.rot + 3 * lift); c.scale(s, s)
        body = skia.Rect.MakeLTRB(-W / 2, -H / 2, W / 2, H / 2)
        c.drawRoundRect(body.makeOffset(24, 50), 150, 150, paint((0, 0, 0), 0.5 * a, blur=36))
        c.drawRoundRect(body, 150, 150, paint((40, 38, 44), a)); c.drawRoundRect(body, 150, 150, paint((120, 118, 128), a, stroke=16))
        scr = skia.Rect.MakeLTRB(-W / 2 + 60, -H / 2 + 170, W / 2 - 60, H / 2 - 300)
        c.save(); c.clipRect(scr); c.translate(scr.centerX(), scr.centerY()); wall_view(c, scr.width(), scr.height(), a); c.restore()
        br = paint((255, 255, 255), 0.95 * a, stroke=16)
        for x, dx in ((scr.left() + 50, 1), (scr.right() - 50, -1)):
            for y, dy in ((scr.top() + 50, 1), (scr.bottom() - 50, -1)):
                c.drawLine(x, y, x + 140 * dx, y, br); c.drawLine(x, y, x, y + 140 * dy, br)
        fl = ramp(t, self.ts, 0.06) * (1 - ramp(t, self.ts + 0.06, 0.35))
        if fl > 0:
            c.drawRect(scr, paint((255, 255, 255), 0.85 * fl * a))
        c.drawCircle(0, H / 2 - 150, 88, paint((246, 244, 240), a)); c.drawCircle(0, H / 2 - 150, 110, paint((246, 244, 240), a, stroke=10))
        c.restore()


class Copy(Card):
    """Printed photo of their wall with a handwritten note; slides out from the phone."""

    def __init__(self, x, y, w, h, rot, t_in, note, x_from):
        super().__init__(x, y, w, h, rot, t_in, 13); self.note, self.xf, self.xt = note, x_from, x

    def cues(self):
        return [("slide", self.t_in, 0.9, {})]

    def pose(self, t):
        return 0.0, 1.0, ramp(t, self.t_in, 0.08), 0.0

    def draw(self, c, res, t):
        self.x = self.xf + (self.xt - self.xf) * ease_out_cubic(ramp(t, self.t_in, 0.4)); super().draw(c, res, t)

    def contents(self, c, res, t, a):
        W, H = self.w, self.h; r = skia.Rect.MakeLTRB(-W / 2 + 60, -H / 2 + 60, W / 2 - 60, H / 2 - 210)
        c.save(); c.clipRect(r); c.translate(r.centerX(), r.centerY() - 20); wall_view(c, r.width(), r.height(), a); c.restore()
        c.drawRect(r, paint((0, 0, 0), 0.3 * a, stroke=5))
        draw_text(c, res, self.note, 0, H / 2 - 70, 128, "marker", INK, 0.92 * a, 0.0, "center")


class Unclear(Card):
    """A small plan whose line is not clear: a dashed line and a question mark."""

    def contents(self, c, res, t, a):
        W, H = self.w, self.h; l, r, tp, b = -W / 2 + 110, W / 2 - 110, -H / 2 + 100, H / 2 - 100
        box(c, l, tp, 0, b, (222, 216, 200), a); box(c, 0, tp, r, b, (226, 232, 214), a); box(c, l, tp, r, b, INK, 0.8 * a, 9)
        ln(c, -60, tp, 60, b, INK, 0.6 * a, 11, (46, 32)); ln(c, 70, tp, -50, b, INK, 0.35 * a, 11, (46, 32))
        draw_text(c, res, "THEIRS", (l - 190) / 2, 45, 135, "label", INK, a, 0.03, "center")
        draw_text(c, res, "YOURS", (r + 190) / 2, 45, 135, "label", INK, a, 0.03, "center")
        c.drawCircle(0, 0, 215, paint((250, 246, 236), a)); c.drawCircle(0, 0, 215, paint(ORANGE, a, stroke=22))
        draw_text(c, res, "?", 0, 125, 350, "cond", ORANGE, a, 0.0, "center")


class Authority(Item):
    """Kraft card: LOCAL AUTHORITY with a plain office building (no emblem)."""
    z = 13

    def __init__(self, x, y, w, h, rot, t_in):
        super().__init__(t_in); self.x, self.y, self.w, self.h, self.rot = x, y, w, h, rot

    def bounds(self, res):
        return skia.Rect.MakeLTRB(self.x - 1500, self.y - 1500, self.x + 1500, self.y + 1500)

    def cues(self):
        return [("pop", self.t_in, 0.8, {})]

    def draw(self, c, res, t):
        s, a, lift = drop_anim(t, self.t_in, 0.45)
        if a <= 0:
            return
        W, H = self.w, self.h; ink = (52, 36, 22)
        c.save(); c.translate(self.x, self.y); c.rotate(self.rot + 3 * lift); c.scale(s, s)
        r = skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H)
        c.drawRect(r.makeOffset(16, 30 + 60 * lift), paint((0, 0, 0), 0.5 * a, blur=24))
        paper_fill(c, res, r, a); c.drawRect(r, paint((176, 136, 86), 0.62 * a))
        draw_pin(c, -W / 2 + 80, -H / 2 + 80, r=38, rgb=(40, 80, 140), a=a)
        c.save(); c.translate(-W / 2 + 370, 30)
        box(c, -220, -190, 220, 210, ink, 0.9 * a, 22); box(c, -260, 200, 260, 235, ink, 0.9 * a); box(c, -250, -235, 250, -190, ink, 0.9 * a)
        for x in (-140, 0, 140):
            box(c, x - 38, -130, x + 38, -40, ink, 0.9 * a)
        for x in (-140, 140):
            box(c, x - 38, 20, x + 38, 110, ink, 0.9 * a)
        box(c, -46, 30, 46, 205, ink, 0.9 * a)
        c.restore()
        draw_text(c, res, "LOCAL", -W / 2 + 730, -90, 150, "cond", ink, 0.92 * a, 0.06)
        draw_text(c, res, "AUTHORITY", -W / 2 + 730, 80, 150, "cond", ink, 0.92 * a, 0.06)
        draw_text(c, res, "ASK THE OFFICE", -W / 2 + 730, 200, 56, "mono", (70, 50, 32), 0.85 * a, 0.04)
        c.restore()


class Spade(Item):
    z = 20

    def __init__(self, x, y, s, rot, t_in):
        super().__init__(t_in); self.x, self.y, self.s, self.rot = x, y, s, rot

    def cues(self):
        return [("pop", self.t_in, 0.6, {})]

    def draw(self, c, res, t):
        s, a, lift = drop_anim(t, self.t_in, 0.4)
        if a > 0:
            spade(c, self.x, self.y, self.s * s, self.rot + 6 * lift, a)


def dim_until(item, t_on):
    """Waits on the desk at low brightness until its word."""
    d0 = item.draw

    def draw(c, res, t):
        u = ramp(t, t_on, 0.3)
        if u >= 1:
            return d0(c, res, t)
        c.saveLayerAlpha(None, int(255 * (0.28 + 0.72 * u))); d0(c, res, t); c.restore()
    item.draw = draw
    return item


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    T_LAND = W(1, "talk"); T_OUT = T_LAND + 0.45
    film.add(Headline("TALK", -120, -2960, 280, -1.5, ORANGE, t_out=T_OUT))
    film.add(Headline("FIRST.", 110, -2530, 230, 1.2, DARKT, t_out=T_OUT))
    film.add(SideBySide(0, -680, 3300, 2450, -1.5, -1, 9, True))
    film.add(Bubble(640, -1130, 1750, 720, 3, T_LAND - 0.6, T_LAND))
    cuts = [(len(film.items), E(1) + 0.05)]

    # L02: digging, dust, water, tempers
    Y2 = 4600
    film.add(Section(0, Y2, 2200, 2200, -1, L(2) - 0.15, L(2) - 0.05, W(2, "dust") - 0.1, W(2, "water") - 0.1))
    film.add(Tag("DIGGING", 500, Y2 + 540, 105, 0, L(2) + 0.12, rgb=DARKT))
    film.add(Tag("DUST", 330, Y2 - 780, 105, 0, W(2, "dust") + 0.05, rgb=DARKT))
    film.add(Tag("WATER", -60, Y2 + 640, 105, 0, W(2, "water") + 0.1, rgb=BLUE))
    film.add(Tempers(-560, Y2 - 780, 0.85, W(2, "tempers") - 0.15))
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: where the line is, whose wall is whose
    Y3 = 9600
    film.add(PlotPlan(0, Y3, 2250, 2300, 1, L(3) - 0.15, W(3, "boundary") - 0.15))
    film.add(Tag("BOUNDARY", 0, Y3 - 1400, 180, -1.5, W(3, "boundary") - 0.05))
    film.add(Tag("THEIRS", -330, Y3 + 420, 125, -2, W(3, "whose") - 0.05, rgb=(120, 60, 40)))
    film.add(Tag("YOURS", 440, Y3 + 430, 125, 2, W(3, "wall") - 0.02, rgb=BLUE))
    film.add(Tag("WHOSE?", 330, Y3 - 760, 125, 1, W(3, "whose", 1) - 0.12, rgb=DARKT))
    cuts.append((len(film.items), E(3) + 0.1))

    # L04: photograph their wall, then give them a copy
    Y4 = 14700
    film.add(Phone(-680, Y4, 1330, 2300, -2, L(4) - 0.15, W(4, "photos") - 0.02))
    film.add(PenMark("ellipse", -725, Y4 + 70, 400, 480, t_in=W(4, "wall") - 0.1, dur=0.45, width=26, seed=5, rgb=ORANGE))
    film.add(Tag("BEFORE YOU START", -680, Y4 - 1400, 150, -1.5, W(4, "before") - 0.05, rgb=(104, 92, 78)))
    film.add(Copy(720, Y4 - 590, 1280, 1120, 2, W(4, "and") - 0.05, "YOUR COPY", -500))
    film.add(Copy(740, Y4 + 600, 1280, 1120, -1.5, W(4, "share") - 0.05, "THEIR COPY", -500))
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: unclear? two places to ask
    Y5 = 19800
    film.add(Unclear(0, Y5 - 960, 2300, 860, 1, L(5) - 0.15))
    film.add(dim_until(Advocate(0, Y5, 2300, 800, -1.2, L(5) - 0.03, "CAN EXPLAIN YOUR PAPERS"), W(5, "advocate") - 0.1))
    film.add(dim_until(Authority(0, Y5 + 920, 2300, 800, 0.9, L(5) + 0.09), W(5, "local") - 0.1))
    cuts.append((len(film.items), E(5) + 0.1))

    YS = Y5 + 5200
    film.add(Sticky(-200, YS, 1700, -2, L(6) - 0.35, [("SAVE THIS", -260, 215), ("BEFORE", 20, 190), ("YOU DIG", 270, 200)]))
    film.add(Bookmark(490, YS - 900, 180, 470, W(6, "save") + 0.05))
    film.add(Spade(1010, YS + 60, 1.7, 14, L(6) - 0.2))
    fade_groups(film, cuts)

    shot(0.0, 0, -1240, 1.0, rad=4400, st=0.3)
    shot(T_LAND + 0.3, 0, -1240, 1.01, rad=4400, st=0.3)
    shot(E(1) + 0.02, 0, -1230, 1.02, rad=4400, st=0.3)
    shot(L(2) + 0.35, 0, Y2 - 40, 1.45, rad=3000, st=0.35)
    shot(E(2) + 0.05, 0, Y2 - 40, 1.48, rad=3000, st=0.35)
    shot(L(3) + 0.35, 0, Y3 - 120, 1.38, rad=3000, st=0.35)
    shot(E(3) + 0.05, 0, Y3 - 120, 1.4, rad=3000, st=0.35)
    shot(L(4) + 0.35, -680, Y4 - 120, 1.38, rad=3200, st=0.35)             # the phone first, then the two copies
    shot(W(4, "and") - 0.4, -680, Y4 - 120, 1.4, rad=3200, st=0.35)
    shot(W(4, "and") + 0.15, 0, Y4 - 110, 1.24, rad=3800, st=0.35)
    shot(E(4) + 0.05, 0, Y4 - 110, 1.25, rad=3800, st=0.35)
    shot(L(5) + 0.35, 0, Y5 - 60, 1.3, rad=3600, st=0.35)
    shot(E(5) + 0.05, 0, Y5 - 60, 1.32, rad=3600, st=0.35)
    shot(L(6) + 0.35, 0, YS - 100, 1.2, rad=2800, st=0.45)
    shot(E(6) + 0.1, 0, YS - 100, 1.24, rad=2800, st=0.45)
    shot(doc.duration, 0, YS - 750, 0.62, rad=9000, st=0.25)
    return film
