"""R70 · Site Check · "Make a snag list before you take the keys". cinematic-film engine (Skia), document-board look
(cork desk for the hook, dark desk after), built on the photo Board reel. One slam: the snag-list clipboard lands on "pen".
Illustrated plan, objects and photos only: no brands, no numbers; the list is marked SAMPLE."""
import math
from qd_kit import *
from engine import ease_out_back

BLUE = (46, 118, 186)
WALL = (226, 217, 196)
WOOD = (156, 108, 70)
STEEL = (150, 154, 160)
BRASS = (204, 164, 74)
GLASS = (190, 220, 238)
NIGHT = (58, 60, 72)
PEN = (30, 62, 130)            # ball-pen ink for anything handwritten


def box(c, l, t, r, b, rgb, a, sw=8, rad=0):
    rr = skia.Rect.MakeLTRB(l, t, r, b)
    c.drawRoundRect(rr, rad, rad, paint(rgb, a))
    if sw:
        c.drawRoundRect(rr, rad, rad, paint(INK, .85 * a, stroke=sw))


def poly(c, pts, rgb, a, sw=8):
    p = skia.Path(); p.moveTo(*pts[0])
    for q in pts[1:]:
        p.lineTo(*q)
    p.close(); c.drawPath(p, paint(rgb, a))
    if sw:
        c.drawPath(p, paint(INK, .85 * a, stroke=sw))


def line_path(pts):
    p = skia.Path(); p.moveTo(*pts[0])
    for q in pts[1:]:
        p.lineTo(*q)
    return p


class Keys(Item):
    """Door keys on a ring with a small house tag. On the desk from frame 0; pushed aside when the clipboard lands."""
    z = 10

    def __init__(self, x0, x1, y, s, t_j, t_push):
        super().__init__(-1)
        self.x0, self.x1, self.y, self.s, self.tj, self.tp = x0, x1, y, s, t_j, t_push

    def cues(self):
        return [("keys", self.tj, .9, {})]

    def key(self, c, rgb, seed):
        def shape(p2):
            c.drawPath(p2, paint(rgb, 1)); c.drawPath(p2, paint((60, 46, 24), .9, stroke=9))
        p = skia.Path(); p.addRoundRect(skia.Rect.MakeLTRB(-32, 190, 32, 760), 16, 16)
        for k, (yy, ln) in enumerate(((560, 95), (630, 70), (700, 100)) if seed else ((540, 75), (610, 105), (690, 80))):
            p.addRect(skia.Rect.MakeLTRB(20, yy, 20 + ln, yy + 42))
        bow = skia.Path(); bow.addCircle(0, 100, 150); hole = skia.Path(); hole.addCircle(0, 40, 52)
        p = skia.Op(skia.Op(p, bow, skia.PathOp.kUnion_PathOp), hole, skia.PathOp.kDifference_PathOp)
        sh = skia.Path(p); sh.offset(22, 34); c.drawPath(sh, paint((0, 0, 0), .45, blur=16))
        shape(p); c.drawLine(-12, 270, -12, 730, paint((255, 240, 200), .5, stroke=9))

    def draw(self, c, res, t):
        u = ease_out_cubic(ramp(t, self.tp, .25)); x = self.x0 + (self.x1 - self.x0) * u
        w = math.sin((t - self.tj) * 26) * 5 * math.exp(-(t - self.tj) * 5) if t > self.tj else 0
        c.save(); c.translate(x, self.y); c.rotate(-5 * u); c.scale(self.s, self.s)
        # tag
        c.save(); c.rotate(48 + w)
        c.drawLine(0, 170, 0, 290, paint(STEEL, 1, stroke=16))
        t_ = [(-190, 470), (0, 280), (190, 470), (190, 760), (-190, 760)]
        c.save(); c.translate(18, 30); poly(c, t_, (0, 0, 0), .4, 0); c.restore()
        poly(c, t_, (232, 222, 200), 1, 9); c.drawCircle(0, 350, 22, paint((60, 46, 24), 1)); box(c, -48, 600, 48, 760, WOOD, 1, 7)
        box(c, -150, 520, -80, 590, GLASS, 1, 6); box(c, 80, 520, 150, 590, GLASS, 1, 6)
        c.restore()
        c.save(); c.translate(-30, 150); c.rotate(14 - w); self.key(c, BRASS, 0); c.restore()
        c.save(); c.translate(-110, 90); c.rotate(-20 + w * .6); self.key(c, (186, 190, 196), 1); c.restore()
        c.drawCircle(10, 20, 175, paint((0, 0, 0), .35, stroke=30, blur=10)); c.drawCircle(0, 0, 175, paint((110, 114, 120), 1, stroke=34)); c.drawCircle(0, 0, 175, paint((206, 210, 216), 1, stroke=16))
        c.restore()


def pen(c, x, y, s, rot, a):
    """Ball pen, tip at (x, y), body going up-right."""
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    c.drawRoundRect(skia.Rect.MakeLTRB(-34, -900, 34, -90).makeOffset(34, 40), 30, 30, paint((0, 0, 0), .4 * a, blur=18))
    poly(c, [(0, 0), (-32, -110), (32, -110)], (210, 206, 196), a, 6); c.drawCircle(0, -6, 8, paint(INK, a))
    box(c, -36, -560, 36, -100, (34, 74, 150), a, 6, 14); box(c, -38, -920, 38, -545, (24, 52, 112), a, 6, 24)
    c.drawRoundRect(skia.Rect.MakeLTRB(18, -900, 34, -620), 8, 8, paint((220, 222, 228), a)); c.drawLine(-16, -530, -16, -130, paint((170, 196, 240), .7 * a, stroke=10))
    c.restore()


class Clipboard(Sheet):
    """SNAG LIST on a clipboard, with a pen. Slides up from below and slams at `land`."""

    def __init__(self, x, y, w, h, rot, t_in, land):
        super().__init__(x, y, w, h, rot, t_in, 30, watermark=False)
        self.land = land

    def cues(self):
        return [("paper_slide", self.t_in, 1.0, {}), ("slam", self.land, 1.0, {})]

    def shakes(self):
        return [(self.land, 26, .4)]

    def pose(self, t):
        u = ramp(t, self.t_in, self.land - self.t_in); e = min(1.0, u ** 1.6)
        return 3900 * (1 - e), 1.0, ramp(t, self.t_in, .05), .25 * (1 - e)

    def contents(self, c, res, t, a):
        W, H = self.w, self.h
        box(c, -W / 2 - 75, -H / 2 - 120, W / 2 + 75, H / 2 + 75, (140, 98, 62), a, 10, 50)
        paper_fill(c, res, skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H), a, 1.0)
        box(c, -300, -H / 2 - 190, 300, -H / 2 + 40, STEEL, a, 8, 40); box(c, -110, -H / 2 - 270, 110, -H / 2 - 150, STEEL, a, 8, 40); c.drawCircle(0, -H / 2 - 205, 26, paint(INK, a))
        draw_text(c, res, "SNAG LIST", 0, -H / 2 + 310, 250, "label", INK, a, .01, "center")
        c.drawLine(-W / 2 + 130, -H / 2 + 380, W / 2 - 130, -H / 2 + 380, paint(INK, .8 * a, stroke=9))
        for k in range(5):
            y = -H / 2 + 590 + k * 330
            c.drawRect(skia.Rect.MakeXYWH(-W / 2 + 130, y - 100, 120, 120), paint(INK, .8 * a, stroke=11))
            c.drawLine(-W / 2 + 310, y + 20, W / 2 - 130, y + 20, paint((90, 130, 190), .6 * a, stroke=8))
        pen(c, -60, H / 2 - 420, 1.35, 34, a)


class Plan(Sheet):
    """Simple room plan (no sizes). A dotted walk visits every room; two snags get a cross."""

    def __init__(self, x, y, w, h, rot, t_in, tw0, tw1, t1, t2):
        super().__init__(x, y, w, h, rot, t_in, None, watermark=False)
        self.tw0, self.tw1, self.t1, self.t2 = tw0, tw1, t1, t2

    def cues(self):
        return [("pop", self.t_in, .8, {})] + [("step", self.tw0 + (self.tw1 - self.tw0) * k / 5, .8, {}) for k in range(6)] + [("pencil", self.t1 - .1, .5, {"dur": .3}), ("pencil", self.t2 - .1, .5, {"dur": .3})]

    def contents(self, c, res, t, a):
        c.save(); c.translate(0, -5)
        w = lambda x0, y0, x1, y1: c.drawLine(x0, y0, x1, y1, paint(INK, .92 * a, stroke=34))
        c.drawRect(skia.Rect.MakeLTRB(-900, -570, 900, 500), paint((250, 246, 236), a))
        c.drawRect(skia.Rect.MakeLTRB(60, 160, 480, 500), paint((206, 224, 232), a))          # bath floor
        w(-900, -570, 900, -570); w(900, -570, 900, 500); w(-900, -570, -900, 500); w(-900, 500, -610, 500); w(-420, 500, 900, 500)
        w(-900, -60, -260, -60); w(-70, -60, 60, -60)
        w(60, -570, 60, -50); w(60, 130, 60, 235); w(60, 400, 60, 500)
        w(60, 160, 600, 160); w(780, 160, 900, 160); w(480, 160, 480, 500)
        for (hx, hy, r, a0) in ((-610, 500, 190, 270), (-260, -60, 190, 270), (60, 235, 165, 0), (780, 160, 180, 90)):   # door swings
            c.drawArc(skia.Rect.MakeLTRB(hx - r, hy - r, hx + r, hy + r), a0, 90 if a0 != 270 else 90, False, paint(INK, .45 * a, stroke=6))
        for (l, tp, r, b) in ((-640, -588, -340, -552), (330, -588, 640, -552), (-918, 120, -882, 340)):               # windows
            c.drawRect(skia.Rect.MakeLTRB(l, tp, r, b), paint(GLASS, a)); c.drawRect(skia.Rect.MakeLTRB(l, tp, r, b), paint(INK, .9 * a, stroke=7))
        for tx, x, y in (("BEDROOM", -430, -430), ("HALL", -690, 60), ("KITCHEN", 470, -430), ("BATH", 270, 470), ("UTILITY", 690, 470)):
            draw_text(c, res, tx, x, y, 84 if tx not in ("BATH", "UTILITY") else 74, "label", SUB, a, .02, "center")
        u = ramp(t, self.tw0, self.tw1 - self.tw0)
        for pts, lo, hi in (([(-515, 640), (-515, 300), (330, 300)], 0, .35), ([(-165, 300), (-165, -260), (-560, -260)], .3, .6), ([(-165, 40), (420, 40), (420, -240), (690, -240), (690, 330)], .55, 1)):
            v = min(1, max(0, (u - lo) / (hi - lo)))
            if v > 0:
                pp = paint(ORANGE, .97 * a, stroke=26); pp.setPathEffect(skia.DashPathEffect.Make([1, 52], 0))
                c.drawPath(partial_path(line_path(pts), v), pp)
        for (x, y, q) in ((400, 230, self.t1), (-770, -170, self.t2)):
            v = ease_out_cubic(ramp(t, q - .1, .3))
            if v > 0:
                pp = paint(RED, a, stroke=30)
                c.drawLine(x - 55, y - 55, x - 55 + 110 * v, y - 55 + 110 * v, pp); c.drawLine(x + 55, y - 55, x + 55 - 110 * v, y - 55 + 110 * v, pp)
        c.restore()


class ListSlip(Sheet):
    """Handwritten SAMPLE lines that write themselves on."""

    def __init__(self, x, y, w, h, rot, t_in, rows):
        super().__init__(x, y, w, h, rot, t_in, 13, watermark=False)
        self.rows = rows

    def cues(self):
        return [("pop", self.t_in, .6, {})] + [("pencil", q, .9, {"dur": .6}) for _, q in self.rows]

    def contents(self, c, res, t, a):
        L, top = -self.w / 2 + 110, -self.h / 2
        draw_text(c, res, "SNAG LIST", L, top + 150, 104, "label", INK, a, .02); draw_text(c, res, "(SAMPLE)", L + 660, top + 150, 84, "cond", RED, .9 * a, .05)
        c.drawLine(L, top + 190, self.w / 2 - 110, top + 190, paint(INK, .7 * a, stroke=7))
        for i, (tx, q) in enumerate(self.rows):
            y = top + 360 + i * 210
            c.drawRect(skia.Rect.MakeXYWH(L, y - 88, 96, 96), paint(INK, .75 * a, stroke=10))
            c.drawLine(L + 140, y + 30, self.w / 2 - 110, y + 30, paint((90, 130, 190), .5 * a, stroke=6))
            draw_text(c, res, tx, L + 150, y, 116, "marker", PEN, .95 * a, 0, "left", len(tx) * ramp(t, q, .55))
            if t < q + .7 and t >= q:
                f = ramp(t, q, .55); pen(c, L + 160 + text_width(res, tx, 116, "marker") * f, y - 6 + 14 * math.sin(t * 40), .55, 34, a)


class TryAll(Sheet):
    """Four things to operate: door, window, tap, electric point. Closed / dry / off from the start; each works on its word."""

    def __init__(self, x, y, w, h, rot, t_in, ts):
        super().__init__(x, y, w, h, rot, t_in, None, watermark=False)
        self.ts = ts

    def cues(self):
        d, w, tp, s = self.ts
        return [("pop", self.t_in, .8, {}), ("creak", d, .8, {}), ("creak", w, .6, {}), ("water", tp, .9, {}), ("click", s, 1.0, {})] + [("tick", q + .35, .6, {}) for q in self.ts]

    def contents(self, c, res, t, a):
        W, H = self.w, self.h
        for i, lab in enumerate(("DOORS", "WINDOWS", "TAPS", "POINTS")):
            u = ease_out_cubic(ramp(t, self.ts[i], .5)); cx = (-1 if i % 2 == 0 else 1) * (W / 4 - 12); cy = (-1 if i < 2 else 1) * (H / 4 - 12)
            c.save(); c.translate(cx, cy - 75)
            r = skia.Rect.MakeXYWH(-470, -400, 940, 780)
            c.save(); c.clipRect(r); c.drawRect(r, paint(WALL, a))
            (self.door, self.window, self.tap, self.point)[i](c, t, u, a)
            c.restore(); c.drawRect(r, paint(INK, .75 * a, stroke=9))
            c.drawRect(skia.Rect.MakeXYWH(-470, 410, 104, 104), paint(INK, .85 * a, stroke=11))
            draw_text(c, res, lab, -325, 502, 122, "label", INK, a, .02)
            v = ease_out_cubic(ramp(t, self.ts[i] + .35, .25))
            if v > 0:
                p = line_path([(-455, 455), (-420, 495), (-345, 385)]); c.drawPath(partial_path(p, v), paint(GREEN, a, stroke=30))
            c.restore()

    def door(self, c, t, u, a):
        c.drawRect(skia.Rect.MakeLTRB(-470, 300, 470, 380), paint((176, 160, 140), a))
        box(c, -210, -330, 210, 300, NIGHT, a, 0); poly(c, [(-210, 300), (210, 300), (110, 210), (-110, 210)], (120, 112, 108), a, 0)
        c.drawRect(skia.Rect.MakeLTRB(-228, -348, 228, 300), paint((110, 74, 46), a, stroke=36))
        th = u * 1.18; ex = -205 + 410 * math.cos(th); dy = 75 * math.sin(th)
        poly(c, [(-205, -325), (ex, -325 - dy), (ex, 298 + dy), (-205, 298)], WOOD, a, 9)
        m = lambda f, g: (-205 + (ex + 205) * f, (-325 - dy * f) + (623 + 2 * dy * f) * g)
        for g0, g1 in ((.08, .45), (.55, .92)):
            poly(c, [m(.18, g0), m(.82, g0), m(.82, g1), m(.18, g1)], (136, 92, 58), a, 6)
        k = m(.9, .5); c.drawCircle(k[0], k[1], 20, paint(BRASS, a)); c.drawCircle(k[0], k[1], 20, paint(INK, a, stroke=6))

    def window(self, c, t, u, a):
        box(c, -270, -270, 270, 230, (160, 206, 236), a, 0)
        c.drawCircle(120, -150, 55, paint((250, 214, 90), a)); c.drawOval(skia.Rect.MakeLTRB(-300, 110, 100, 320), paint((92, 148, 96), a)); c.drawOval(skia.Rect.MakeLTRB(-20, 140, 330, 320), paint((74, 128, 82), a))
        for k in range(5):
            c.drawLine(-216 + k * 108, -270, -216 + k * 108, 230, paint((96, 98, 104), a, stroke=11))          # safety grille
        c.drawRect(skia.Rect.MakeLTRB(-285, -285, 285, 245), paint((240, 238, 230), a, stroke=40)); c.drawRect(skia.Rect.MakeLTRB(-307, -307, 307, 267), paint(INK, .8 * a, stroke=7))
        th = u * 2.0
        for s in (-1, 1):
            ex = s * 270 - s * 268 * math.cos(th); dy = 55 * math.sin(th)
            pts = [(s * 270, -268), (ex, -268 - dy), (ex, 228 + dy), (s * 270, 228)]
            poly(c, pts, GLASS, a * (.95 - .25 * u), 0); poly(c, pts, GLASS, 0, 0)
            p = line_path(pts); p.close(); c.drawPath(p, paint((150, 150, 146), a, stroke=26)); c.drawPath(p, paint((244, 242, 236), a, stroke=16))
        box(c, -330, 262, 330, 300, (206, 202, 194), a, 7)

    def tap(self, c, t, u, a):
        for k in range(1, 6):
            c.drawLine(-470 + k * 157, -400, -470 + k * 157, 380, paint((206, 196, 176), a, stroke=6)); c.drawLine(-470, -400 + k * 130, 470, -400 + k * 130, paint((206, 196, 176), a, stroke=6))
        if u > 0:
            c.drawRect(skia.Rect.MakeLTRB(68, -82, 118, -82 + 330 * u), paint((96, 170, 224), .9 * a))
            for k in range(3):
                f = (t * 3 + k / 3) % 1; c.drawLine(80 + 14 * k, -82 + 320 * f * u, 80 + 14 * k, -82 + min(320 * f + 50, 330) * u, paint((226, 244, 255), .9 * a, stroke=8))
        poly(c, [(-330, 170), (350, 170), (270, 350), (-250, 350)], (246, 246, 244), a, 9)                         # basin
        c.drawOval(skia.Rect.MakeLTRB(-330, 130, 350, 215), paint((228, 230, 232), a)); c.drawOval(skia.Rect.MakeLTRB(-330, 130, 350, 215), paint(INK, .85 * a, stroke=9))
        if u > 0:
            c.drawOval(skia.Rect.MakeLTRB(-200 * u, 150, 93 + 160 * u, 204), paint((96, 170, 224), .75 * a))
            c.drawRect(skia.Rect.MakeLTRB(70, 120, 116, 176), paint((96, 170, 224), .9 * a))
        b = line_path([(-300, -170), (30, -170)]); b.quadTo(93, -170, 93, -110)
        for col, sw in ((INK, 88), (STEEL, 72)):
            c.drawPath(b, paint(col, a, stroke=sw))
        c.drawLine(-290, -186, 20, -186, paint((226, 230, 234), a, stroke=14))
        box(c, 48, -120, 138, -76, STEEL, a, 7, 6); box(c, -330, -240, -276, -100, STEEL, a, 8, 10)
        c.save(); c.translate(-90, -205); c.rotate(-38 * u); box(c, -22, -70, 22, 10, STEEL, a, 7, 8); box(c, -30, -110, 150, -62, (196, 200, 206), a, 8, 24); c.restore()

    def point(self, c, t, u, a):
        on = 1.0 if t >= self.ts[3] + .05 else 0.0
        if on:
            c.drawCircle(-230, -120, 330, paint((255, 224, 120), .55 * a, blur=90))
        c.drawLine(-230, -400, -230, -270, paint(INK, a, stroke=13)); box(c, -278, -290, -182, -205, (70, 72, 78), a, 7, 12)
        c.drawCircle(-230, -110, 118, paint((255, 226, 110) if on else (232, 232, 226), a)); c.drawCircle(-230, -110, 118, paint(INK, .85 * a, stroke=9))
        c.drawPath(line_path([(-265, -90), (-250, -140), (-230, -95), (-210, -140), (-195, -90)]), paint((214, 120, 20) if on else (120, 120, 120), a, stroke=9))
        if on:
            for k in range(8):
                th = k * math.pi / 4 + .2; c.drawLine(-230 + 150 * math.cos(th), -110 + 150 * math.sin(th), -230 + 200 * math.cos(th), -110 + 200 * math.sin(th), paint((236, 170, 40), a, stroke=14))
        c.drawRoundRect(skia.Rect.MakeLTRB(30, -190, 430, 210).makeOffset(14, 22), 26, 26, paint((0, 0, 0), .3 * a, blur=14))
        box(c, 30, -190, 430, 210, (250, 250, 248), a, 9, 26)
        box(c, 70, -110, 200, 130, (236, 236, 232), a, 7, 12)                                                 # rocker switch
        poly(c, [(82, -98), (188, -98), (188, 10), (82, 10)], (214, 214, 210) if on else (250, 250, 248), a, 4); poly(c, [(82, 10), (188, 10), (188, 118), (82, 118)], (250, 250, 248) if on else (214, 214, 210), a, 4)
        c.drawCircle(135, 80 if not on else 80, 11, paint((214, 40, 30) if on else (150, 150, 146), a))
        box(c, 232, -110, 392, 130, (236, 236, 232), a, 7, 12); c.drawCircle(312, -50, 25, paint(INK, a))       # three round pin holes
        for x in (270, 354):
            c.drawCircle(x, 55, 18, paint(INK, a))


def art_tiles(c, a):
    c.drawRect(skia.Rect.MakeLTRB(-400, -350, 400, 350), paint((150, 146, 138), a))
    for i in range(3):
        for j in range(3):
            x, y = -400 + i * 270, -350 + j * 238
            c.drawRect(skia.Rect.MakeXYWH(x + 7, y + 7, 256, 224), paint((222, 224, 220) if (i + j) % 2 else (210, 214, 212), a))
            c.drawLine(x + 30, y + 190, x + 90, y + 130, paint((250, 250, 248), .7 * a, stroke=10))
    c.drawPath(line_path([(-120, -105), (-60, -40), (-75, 5), (20, 40), (40, 88), (128, 118)]), paint((50, 44, 40), a, stroke=13))
    c.drawPath(line_path([(-60, -40), (30, -70)]), paint((50, 44, 40), a, stroke=9)); c.drawPath(line_path([(20, 40), (-40, 100)]), paint((50, 44, 40), a, stroke=8))
    poly(c, [(147, 133), (240, 133), (205, 170), (180, 172), (147, 220)], (120, 100, 84), a, 6)


def art_paint(c, a):
    c.drawRect(skia.Rect.MakeLTRB(-400, -350, 400, 350), paint((150, 186, 176), a))
    r = np.random.default_rng(3)
    p = skia.Path(); p.moveTo(-230, -190)
    for x, y in ((-90, -235), (60, -200), (190, -230), (240, -120), (200, 10), (60, 50), (-40, 20), (-190, 60), (-260, -60)):
        p.lineTo(x, y)
    p.close(); c.drawPath(p, paint((232, 226, 210), a))
    for k in range(16):
        x = -260 + k * 33; c.drawLine(x, r.uniform(-250, -170), x + 6, r.uniform(-40, 80), paint((150, 186, 176), .75 * a, stroke=r.uniform(8, 17)))
    for x, y, ln in ((-310, -120, 260), (300, -40, 200), (340, -200, 150)):
        c.drawLine(x, y, x, y + ln, paint((118, 156, 146), a, stroke=20)); c.drawCircle(x, y + ln, 19, paint((118, 156, 146), a)); c.drawLine(x - 5, y + 10, x - 5, y + ln, paint((196, 220, 212), a, stroke=5))
    c.drawRect(skia.Rect.MakeLTRB(-400, 250, 400, 350), paint((240, 236, 226), a)); c.drawLine(-400, 250, 400, 250, paint((110, 100, 90), a, stroke=8))


def art_joint(c, a):
    c.drawRect(skia.Rect.MakeLTRB(-400, -350, 400, 350), paint((228, 218, 198), a))
    c.drawRect(skia.Rect.MakeLTRB(-400, -350, -130, 350), paint(GLASS, a)); c.drawLine(-380, 40, -200, -180, paint((240, 250, 255), .8 * a, stroke=22))
    c.drawRect(skia.Rect.MakeLTRB(-190, -350, -30, 350), paint((112, 78, 50), a)); c.drawLine(-150, -350, -150, 350, paint((150, 110, 76), a, stroke=14)); c.drawLine(-190, -350, -190, 350, paint(INK, .8 * a, stroke=8))
    p = line_path([(-30, -350), (-30, 350), (15, 350), (40, 230), (20, 150), (62, 40), (34, -60), (58, -150), (10, -230), (4, -350)]); p.close()
    c.drawPath(p, paint((36, 28, 24), a))
    c.drawRect(skia.Rect.MakeLTRB(-34, -350, 10, -225), paint((246, 246, 242), a))                                    # sealant stops short
    for pts in ([(62, 40), (130, 10), (170, 30), (240, -10)], [(40, 230), (110, 250), (150, 235)]):
        c.drawPath(line_path(pts), paint((90, 76, 62), a, stroke=8))


def art_drain(c, a):
    c.drawRect(skia.Rect.MakeLTRB(-400, -350, 400, 350), paint((176, 170, 158), a))
    for i in range(4):
        for j in range(4):
            c.drawRect(skia.Rect.MakeXYWH(-395 + i * 200, -345 + j * 176, 190, 166), paint((206, 200, 186), a))
    p = skia.Path(); p.moveTo(-370, 40); p.cubicTo(-360, -120, -160, -110, -80, -10); p.cubicTo(0, 90, -40, 190, -140, 240); p.cubicTo(-250, 300, -380, 220, -370, 40); p.close()
    c.drawPath(p, paint((92, 156, 206), .8 * a)); c.drawPath(p, paint((226, 242, 252), .9 * a, stroke=8)); c.drawLine(-300, 60, -210, 0, paint((240, 250, 255), .8 * a, stroke=14))
    c.drawCircle(185, -70, 150, paint((0, 0, 0), .3 * a, blur=14)); c.drawCircle(180, -80, 145, paint((196, 200, 206), a)); c.drawCircle(180, -80, 145, paint(INK, .85 * a, stroke=9)); c.drawCircle(180, -80, 112, paint((150, 154, 162), a, stroke=8))
    for k in range(-2, 3):
        h = math.sqrt(max(0, 95 ** 2 - (k * 38) ** 2)); c.drawLine(180 + k * 38, -80 - h, 180 + k * 38, -80 + h, paint((40, 40, 46), a, stroke=16))


class Album(Sheet):
    """Album page with four labelled slots; a photo lands in each on its word, then every one gets a camera frame and flash."""

    def __init__(self, x, y, w, h, rot, t_in, ts, t_shot):
        super().__init__(x, y, w, h, rot, t_in, None, watermark=False)
        self.ts, self.tk = ts, t_shot

    def cues(self):
        return [("pop", self.t_in, .8, {})] + [("tab", q, .9, {}) for q in self.ts] + [("shutter", self.tk + .16 * k, .9, {}) for k in range(4)]

    def contents(self, c, res, t, a):
        W, H = self.w, self.h
        c.drawRect(skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H), paint((74, 60, 50), .93 * a))
        for i, (lab, art) in enumerate((("TILES", art_tiles), ("PAINT", art_paint), ("JOINTS", art_joint), ("DRAINS", art_drain))):
            cx = (-1 if i % 2 == 0 else 1) * (W / 4 - 12); cy = (-1 if i < 2 else 1) * (H / 4 - 12)
            c.save(); c.translate(cx, cy - 65)
            pp = paint((236, 226, 206), .5 * a, stroke=8); pp.setPathEffect(skia.DashPathEffect.Make([40, 26], 0)); c.drawRect(skia.Rect.MakeLTRB(-450, -400, 450, 400), pp)
            draw_text(c, res, lab, 0, 530, 118, "label", (246, 238, 222), a, .03, "center")
            c.save(); c.clipRect(skia.Rect.MakeLTRB(-440, -390, 440, 390)); c.scale(1.1, 1.12); art(c, .2 * a); c.restore()      # faint until its word
            q = self.ts[i]; s, aa, lift = drop_anim(t, q - .08, .35); aa *= a
            if aa > 0:
                c.save(); c.rotate((-2.5, 2, 2, -2)[i] + 4 * lift); c.scale(s, s)
                c.drawRect(skia.Rect.MakeLTRB(-450, -400, 450, 400).makeOffset(14, 26 + 60 * lift), paint((0, 0, 0), .5 * aa, blur=18))
                c.drawRect(skia.Rect.MakeLTRB(-450, -400, 450, 400), paint((248, 245, 238), aa))
                c.save(); c.clipRect(skia.Rect.MakeLTRB(-400, -350, 400, 350)); art(c, aa)
                k = self.tk + .16 * i; fl = ramp(t, k, .05) * (1 - ramp(t, k + .06, .35))
                if fl > 0:
                    c.drawRect(skia.Rect.MakeLTRB(-400, -350, 400, 350), paint((255, 255, 255), .85 * fl * aa))
                c.restore()
                v = ease_out_cubic(ramp(t, k - .04, .2))
                if v > 0:
                    br = paint(ORANGE, .97 * v * aa, stroke=26); m = 340 + 60 * (1 - v)
                    for sx in (-1, 1):
                        for sy in (-1, 1):
                            X, Y = sx * (m + 20), sy * (m - 30); c.drawLine(X, Y, X - sx * 130, Y, br); c.drawLine(X, Y, X, Y - sy * 130, br)
                c.restore()
            c.restore()


class Agreed(Sheet):
    """SAMPLE snag list as a small written agreement: snag, fix, by when, two signatures. No real dates."""
    ROWS = (("BATH: TILE EDGE", "FINISH IT"), ("BEDROOM: SWITCH", "REPAIR"), ("KITCHEN: PAINT", "TOUCH UP"), ("UTILITY: DRAIN", "CLEAR IT"))

    def __init__(self, x, y, w, h, rot, t_in, t_fix, t_when, t_sign):
        super().__init__(x, y, w, h, rot, t_in, None, watermark=False)
        self.tf, self.tw, self.ts = t_fix, t_when, t_sign

    def cues(self):
        return [("pop", self.t_in, .8, {}), ("pencil", self.tf, .9, {"dur": .5}), ("pencil", self.tw, .9, {"dur": .4}), ("pencil", self.ts, 1.0, {"dur": .5})]

    def contents(self, c, res, t, a):
        W, H = self.w, self.h; L, R, top = -W / 2 + 110, W / 2 - 110, -H / 2
        draw_text(c, res, "SNAG LIST", L, top + 230, 170, "label", INK, a, .02); draw_text(c, res, "(SAMPLE)", L + 1080, top + 230, 120, "cond", RED, .9 * a, .05)
        c.drawLine(L, top + 290, R, top + 290, paint(INK, .8 * a, stroke=9))
        xs = (L, L + 930, L + 1450)
        for x, h in zip(xs, ("SNAG", "FIX", "BY WHEN")):
            draw_text(c, res, h, x + 10, top + 420, 84, "label", SUB, a, .03)
        y0, rh = top + 470, 285
        for i in range(5):
            c.drawLine(L, y0 + i * rh, R, y0 + i * rh, paint((90, 130, 190), .55 * a, stroke=6))
        for x in xs[1:]:
            c.drawLine(x - 30, top + 330, x - 30, y0 + 4 * rh, paint(GREY, .6 * a, stroke=6))
        for i, (sn, fx) in enumerate(self.ROWS):
            y = y0 + i * rh + 180
            draw_text(c, res, sn, xs[0] + 5, y, 88, "marker", PEN, .95 * a)
            draw_text(c, res, fx, xs[1] + 5, y, 88, "marker", PEN, .95 * a, 0, "left", len(fx) * ramp(t, self.tf + .08 * i, .35))
            c.drawRect(skia.Rect.MakeLTRB(xs[2] + 5, y - 130, R - 5, y + 60), paint(INK, .45 * a, stroke=6))
            v = ease_out_cubic(ramp(t, self.tw + .07 * i, .3))
            if v > 0:
                draw_text(c, res, "DATE", (xs[2] + R) / 2, y, 96, "marker", PEN, .95 * a * v, 0, "center")
        for k, lab in enumerate(("YOU", "CONTRACTOR")):
            x0 = L + 40 + k * 1000; y = H / 2 - 280
            c.drawLine(x0, y, x0 + 800, y, paint(INK, .75 * a, stroke=8)); draw_text(c, res, lab, x0, y + 100, 80, "label", SUB, a, .04)
            p = skia.Path(); p.moveTo(x0 + 60, y - 40); s = 1 if k == 0 else -1
            for j in range(6):
                p.cubicTo(x0 + 90 + j * 95, y - 210 + 25 * (j % 3) * s, x0 + 150 + j * 85, y + 30 - 12 * j, x0 + 175 + j * 90, y - 70 - 14 * ((j * s) % 2))
            v = ramp(t, self.ts + .12 * k, .45)
            if v > 0:
                c.drawPath(partial_path(p, v), paint(PEN, .95 * a, stroke=13))
        draw_text(c, res, "FOR ILLUSTRATION  ·  NOT A REAL DOCUMENT", 0, H / 2 - 55, 56, "mono", SUB, a, .02, "center")


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    T_LAND = W(1, "pen"); T_OUT = T_LAND + 0.05
    film.add(Headline("LIST IT BEFORE", 0, -2960, 280, -1.5, ORANGE, t_out=T_OUT))
    film.add(Headline("THE KEYS.", 0, -2530, 250, 1.2, DARKT, t_out=T_OUT))
    film.add(Keys(-60, -430, -1540, 1.9, W(1, "keys") - .05, T_LAND - .1))
    film.add(Clipboard(560, -560, 1700, 2150, 4, T_LAND - 0.6, T_LAND))
    cuts = [(len(film.items), E(1) + 0.22)]

    # L02: walk every room, write it down
    Y2 = 4600
    film.add(Plan(0, Y2 - 400, 2100, 1330, -1, L(2) - 0.15, W(2, "walk") + .25, W(2, "write") + .1, W(2, "isn"), W(2, "doesn")))
    film.add(ListSlip(0, Y2 + 720, 2100, 740, 1, L(2) - .05, [("BATH: TILE NOT FINISHED", W(2, "isn") - .1), ("BEDROOM: SWITCH IS DEAD", W(2, "doesn") - .1)]))
    film.add(Tag("EVERY ROOM", 0, Y2 - 1400, 190, -1.5, W(2, "every"), rgb=ORANGE))
    cuts.append((len(film.items), E(2) + 0.12))

    # L03: open, run, switch on
    Y3 = 9600
    film.add(TryAll(0, Y3, 2150, 2170, 1, L(3) - 0.15, (W(3, "door") - .35, W(3, "window") - .15, W(3, "tap") - .4, W(3, "switch") + .25)))
    film.add(Tag("TRY EVERY ONE", 0, Y3 - 1400, 190, -1.5, W(3, "every"), rgb=ORANGE))
    cuts.append((len(film.items), E(3) + 0.12))

    # L04: look close, take photos
    Y4 = 14600
    film.add(Album(0, Y4, 2150, 2170, -1, L(4) - 0.15, (W(4, "tiles") - .15, W(4, "paint") - .1, W(4, "joints") - .1, W(4, "drains") - .15), W(4, "photos") - .1))
    film.add(Tag("PHOTO EACH ONE", 0, Y4 - 1400, 190, -1.5, W(4, "take"), rgb=ORANGE))
    cuts.append((len(film.items), E(4) + 0.12))

    # L05: what gets fixed, by when, signed
    Y5 = 19600
    film.add(Agreed(0, Y5, 2150, 2170, 1, L(5) - 0.15, W(5, "what"), W(5, "by"), W(5, "in") - .1))
    film.add(Tag("AGREE IT IN WRITING", 0, Y5 - 1400, 185, -1.5, W(5, "agree") + .25, rgb=ORANGE))
    cuts.append((len(film.items), E(5) + 0.12))

    # L06: save card
    YS = Y5 + 5200
    film.add(Sticky(0, YS, 1700, -2, L(6) - 0.35, [("SAVE THIS", -260, 215), ("FOR HANDOVER", 20, 185), ("DAY", 290, 215)]))
    film.add(Bookmark(690, YS - 900, 180, 470, W(6, "save") + 0.05))
    fade_groups(film, cuts)
    for it in film.items:                    # orange tags clear before the camera moves, so none slides behind the header
        if isinstance(it, Tag):
            ln = next(n for n in (2, 3, 4, 5) if L(n) <= it.t_in <= E(n))
            fade_after(it, E(ln) - 0.12, 0.2)

    shot(0.0, 0, -1240, 1.0, rad=4400, st=0.3)
    shot(T_LAND + 0.3, 0, -1240, 1.01, rad=4400, st=0.3)
    shot(T_OUT + 0.55, 0, -1225, 1.02, rad=4400, st=0.3)
    for ln, y in ((2, Y2), (3, Y3), (4, Y4), (5, Y5)):
        shot(L(ln) + (0.42 if ln == 2 else 0.35), 0, y - 110, 1.45, rad=3400, st=0.35)
        shot(E(ln) + 0.07, 0, y - 105, 1.47, rad=3400, st=0.35)
    shot(L(6) + 0.35, 0, YS - 100, 1.25, rad=2600, st=0.45)
    shot(E(6) + 0.1, 0, YS - 100, 1.3, rad=2600, st=0.45)
    shot(doc.duration, 0, YS - 750, 0.62, rad=9000, st=0.25)
    return film
