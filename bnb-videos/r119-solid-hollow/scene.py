"""R119 · Honest Compare · "Solid blocks or hollow blocks?". cinematic-film engine (Skia), document-board look
(cork desk for the hook, dark desk after), built on R63. One slam: the NOT AUTOMATICALLY WEAKER stamp lands on "weaker".
Drawn blocks only: no sizes, strengths, weights, prices or brands on screen."""
import math
from qd_kit import *
from engine import ease_out_back

FRONT, TOP, SIDE = (170, 168, 164), (200, 198, 192), (128, 126, 122)
PAPER = (246, 241, 230)


def smooth(u):
    return u * u * (3 - 2 * u)


def poly(pts):
    p = skia.Path(); p.moveTo(*pts[0])
    for q in pts[1:]:
        p.lineTo(*q)
    p.close(); return p


def label(c, res, s, x, y, size, a=1.0, rgb=INK, face="label", al="center"):
    draw_text(c, res, s, x, y, size, face, rgb, a, 0.03, al)


def block(c, a, x, y, W, hollow=False, chipped=False, shadow=True, lw=None):
    """A concrete block in 3/4 view, centred on x, y; W = front length. hollow: two vertical cores open at the top."""
    H, D, E = 0.53 * W, 0.30 * W, 0.20 * W
    lw = lw or max(5, W * 0.009)
    c.save(); c.translate(x - (W + D) / 2, y - (H - E) / 2)          # origin = front face, top left corner
    top = lambda u, v: (u * W + v * D, -v * E)
    if shadow:
        c.drawPath(poly([(0, H), (W, H), (W + D, H - E), (W + D + 0.08 * W, H - E + 0.05 * W), (W + 0.05 * W, H + 0.07 * W), (0.05 * W, H + 0.07 * W)]),
                   paint((0, 0, 0), 0.5 * a, blur=W * 0.03))
    c.save()
    if chipped:
        for b in ([(-60, -60), (0.17 * W, -60), (0.13 * W, 0.05 * H), (0.09 * W, 0.09 * H), (0.07 * W, 0.2 * H), (0.03 * W, 0.22 * H), (-60, 0.34 * H)],
                  [(W * 0.80, H + 60), (W * 0.82, H * 0.93), (W * 0.88, H * 0.86), (W * 0.91, H * 0.74), (W * 1.01, H * 0.64), (W * 1.12, H * 0.72), (W * 1.12, H + 60)],
                  [(W * 0.50, 30), (W * 0.54, 0.06 * H), (W * 0.60, 0.04 * H), (W * 0.66, 0.11 * H), (W * 0.71, 0.0), (W * 0.74, -0.09 * H), (W * 0.62, -0.12 * H), (W * 0.52, -0.07 * H)]):
            c.clipPath(poly(b), skia.ClipOp.kDifference, True)
    faces = ((poly([(0, 0), (W, 0), (W, H), (0, H)]), FRONT), (poly([(0, 0), (W, 0), (W + D, -E), (D, -E)]), TOP),
             (poly([(W, 0), (W + D, -E), (W + D, H - E), (W, H)]), SIDE))
    ink = paint(DARK, 0.9 * a, stroke=lw); ink.setStrokeJoin(skia.Paint.kRound_Join)
    rng = np.random.default_rng(12)
    for p, rgb in faces:
        c.drawPath(p, paint(rgb, a))
        c.save(); c.clipPath(p, True)
        for _ in range(130):
            c.drawCircle(rng.uniform(0, W + D), rng.uniform(-E, H), rng.uniform(0.002, 0.006) * W, paint((80, 78, 74), 0.35 * a))
        c.restore()
        c.drawPath(p, ink)
    if hollow:
        for u0, u1 in ((0.09, 0.46), (0.54, 0.91)):
            h = poly([top(u0, 0.2), top(u1, 0.2), top(u1, 0.8), top(u0, 0.8)])
            c.drawPath(h, paint((44, 40, 38), a))
            c.save(); c.clipPath(h, True)
            (bx0, by), (bx1, _) = top(u0, 0.8), top(u1, 0.8)
            c.drawRect(skia.Rect.MakeLTRB(bx0 - 5, by, bx1, by + 0.075 * W), paint((112, 108, 102), a))     # far wall of the core
            c.restore(); c.drawPath(h, ink)
    if chipped:
        k = skia.Path(); k.moveTo(0.36 * W, 0); k.lineTo(0.40 * W, 0.2 * H); k.lineTo(0.35 * W, 0.38 * H); k.lineTo(0.42 * W, 0.6 * H); k.lineTo(0.39 * W, 0.74 * H)
        c.drawPath(k, ink)
    c.restore()
    c.restore()


class Block(Item):
    """A block lying straight on the desk (present from frame 0)."""
    z = 10

    def __init__(self, x, y, W, hollow):
        super().__init__(-1)
        self.a_ = (x, y, W, hollow)

    def draw(self, c, res, t):
        x, y, W, h = self.a_
        block(c, 1.0, x, y, W, h)


class Stamp(Item):
    """Two-line stamp card that slams down at t_land."""
    z = 40

    def __init__(self, x, y, w, h, rot, t_land, l1, l2):
        super().__init__(t_land - 0.14)
        self.x, self.y, self.w, self.h, self.rot, self.t_land, self.l1, self.l2 = x, y, w, h, rot, t_land, l1, l2

    def cues(self):
        return [("slam", self.t_land, 1.0, {})]

    def shakes(self):
        return [(self.t_land, 26, 0.4)]

    def draw(self, c, res, t):
        u = ramp(t, self.t_in, 0.14)
        if u <= 0:
            return
        s = 1 + 1.2 * (1 - u) ** 1.5
        c.save(); c.translate(self.x, self.y); c.rotate(self.rot); c.scale(s, s)
        r = skia.Rect.MakeXYWH(-self.w / 2, -self.h / 2, self.w, self.h)
        c.drawRoundRect(r.makeOffset(16, 30), 40, 40, paint((0, 0, 0), 0.45 * u, blur=24))
        c.drawRoundRect(r, 40, 40, paint((248, 242, 228), 0.97 * u))
        c.drawRoundRect(r.makeInset(32, 32), 26, 26, paint(RED, u, stroke=20))
        draw_text(c, res, self.l1, 0, -self.h * 0.04, self.h * 0.29, "cond", RED, u, 0.04, "center")
        draw_text(c, res, self.l2, 0, self.h * 0.33, self.h * 0.35, "cond", RED, u, 0.06, "center")
        c.restore()


class Balance(Sheet):
    """Balance scale: a hollow block on the left pan, a solid block on the right; the hollow side rises at t_tip."""

    def __init__(self, x, y, w, h, rot, t_in, t_tip):
        super().__init__(x, y, w, h, rot, t_in, 12, watermark=False)
        self.t_tip = t_tip

    def cues(self):
        return super().cues() + [("whoosh", self.t_tip, 0.9, {})]

    def contents(self, c, res, t, a):
        tape(c, 0, -self.h / 2 + 8, 460, 110, -3, a)
        ink = paint(DARK, a, stroke=30); ink.setStrokeCap(skia.Paint.kRound_Cap)
        px, py = 0, -390
        c.drawLine(px, py, px, 480, ink); c.drawLine(-230, 500, 230, 500, ink)
        ang = math.radians(13) * ease_out_back(ramp(t, self.t_tip, 0.6)) if t >= self.t_tip else 0
        R = 540
        for s, hol, lab in ((-1, True, "HOLLOW"), (1, False, "SOLID")):
            ex, ey = px + s * R * math.cos(ang), py + s * R * math.sin(ang)
            c.drawLine(px, py, ex, ey, ink)
            pan = ey + 560
            th = paint(DARK, a, stroke=9)
            c.drawLine(ex, ey, ex - 320, pan, th); c.drawLine(ex, ey, ex + 320, pan, th)
            block(c, a, ex, pan - 125, 440, hol, shadow=False)
            p = skia.Path(); p.moveTo(ex - 345, pan); p.lineTo(ex + 345, pan); p.quadTo(ex, pan + 120, ex - 345, pan); p.close()
            c.drawPath(p, paint((92, 96, 104), a)); c.drawPath(p, paint(DARK, a, stroke=8))
            label(c, res, lab, ex, pan + 165, 88, a)
        c.drawCircle(px, py, 40, paint(DARK, a))


def arrow(c, x, y0, y1, wd, rgb, a):
    if y1 - y0 < 5:
        return
    pp = paint(rgb, a, stroke=wd); pp.setStrokeCap(skia.Paint.kRound_Cap); pp.setStrokeJoin(skia.Paint.kRound_Join)
    c.drawLine(x, y0, x, y1, pp); k = min(wd * 1.7, (y1 - y0) * 0.6)
    p = skia.Path(); p.moveTo(x - k, y1 - k); p.lineTo(x, y1); p.lineTo(x + k, y1 - k); c.drawPath(p, pp)


class Frames(Sheet):
    """Two bays of the same frame, one filled with each block; arrows show the wall's load coming down onto the beam."""

    def __init__(self, x, y, w, h, rot, t_in, t_load):
        super().__init__(x, y, w, h, rot, t_in, 13, watermark=False)
        self.t_load = t_load

    def cues(self):
        return super().cues() + [("slide", self.t_load, 0.9, {})]

    def contents(self, c, res, t, a):
        u = ease_out_cubic(ramp(t, self.t_load, 0.5))
        for s, hol, lab, sub in ((-1, True, "HOLLOW WALL", "LESS LOAD"), (1, False, "SOLID WALL", "MORE LOAD")):
            c.save(); c.translate(s * 460, -30)
            conc = paint((196, 192, 184), a); ink = paint(DARK, 0.9 * a, stroke=8)
            wr = skia.Rect.MakeLTRB(-280, -390, 280, 150)
            c.drawRect(wr, paint(FRONT, 0.75 * a))
            c.save(); c.clipRect(wr)
            for r in range(6):
                y = -390 + r * 90; off = 0 if r % 2 else -93
                c.drawLine(-280, y, 280, y, paint(PAPER, a, stroke=9))
                for k in range(5):
                    x = -280 + off + k * 186
                    c.drawLine(x, y, x, y + 90, paint(PAPER, a, stroke=9))
                    if hol:                                             # hidden core lines
                        d = paint(DARK, 0.45 * a, stroke=4); d.setPathEffect(skia.DashPathEffect.Make([14, 10], 0))
                        for q in (24, 82, 104, 162):
                            c.drawLine(x + q, y + 8, x + q, y + 84, d)
            c.restore()
            for q in (skia.Rect.MakeLTRB(-370, -480, -280, 420), skia.Rect.MakeLTRB(280, -480, 370, 420), skia.Rect.MakeLTRB(-370, -480, 370, -390),
                      skia.Rect.MakeLTRB(-370, 150, 370, 250)):
                c.drawRect(q, conc); c.drawRect(q, ink)
            c.drawLine(-430, 420, 430, 420, paint(DARK, a, stroke=12))
            for k in range(10):
                c.drawLine(-410 + k * 90, 424, -440 + k * 90, 460, paint(DARK, 0.7 * a, stroke=6))
            col = ORANGE if hol else (60, 56, 52)
            for x in (-170, 0, 170):
                arrow(c, x, -40 if hol else -250, (-40 + 170 * u) if hol else (-250 + 380 * u), 20 if hol else 50, PAPER, 0.9 * a * u) if u > 0 else None
                arrow(c, x, -40 if hol else -250, (-40 + 170 * u) if hol else (-250 + 380 * u), 14 if hol else 38, col, a) if u > 0 else None
            label(c, res, lab, 0, -525, 84, a)
            if u > 0:
                label(c, res, sub, 0, 585, 118, a * u, col, "cond")
            c.restore()


class Fixing(Sheet):
    """Cut through a solid-block wall with a heavy cupboard fixed to it; a solid block below."""

    def __init__(self, x, y, w, h, rot, t_in, t_heavy, t_fix, t_cup):
        super().__init__(x, y, w, h, rot, t_in, 12, watermark=False)
        self.t_heavy, self.t_fix, self.t_cup = t_heavy, t_fix, t_cup

    def cues(self):
        return super().cues() + [("pop", self.t_heavy, 0.9, {}), ("tick", self.t_fix, 0.9, {}), ("tab", self.t_fix + 0.2, 0.9, {}), ("pop", self.t_cup, 1.0, {})]

    def contents(self, c, res, t, a):
        x0, x1, T, B = -800, -420, -820, 820
        for i in range(5):                                     # solid blocks, cut through
            y = T + i * 328
            q = skia.Rect.MakeLTRB(x0, y, x1, y + 306)
            c.drawRect(q, paint(FRONT, a)); c.save(); c.clipRect(q)
            for k in range(-6, 14):
                c.drawLine(x0 + k * 60, y + 306, x0 + k * 60 + 306, y, paint((96, 92, 88), 0.55 * a, stroke=6))
            c.restore(); c.drawRect(q, paint(DARK, 0.9 * a, stroke=9))
        for xx in (x0 - 34, x1):                               # plaster both faces
            c.drawRect(skia.Rect.MakeLTRB(xx, T, xx + 34, B - 22), paint((226, 216, 198), a)); c.drawRect(skia.Rect.MakeLTRB(xx, T, xx + 34, B - 22), paint(DARK, 0.7 * a, stroke=5))
        label(c, res, "SOLID WALL, CUT THROUGH", x0 - 30, B + 80, 56, a, SUB, "mono", "left")
        fx = x1 + 34
        ys = (-560, -160)
        k0 = ramp(t, self.t_cup, 0.35); k = max(0.16, k0); e = ease_out_cubic(k0) if k0 > 0 else 1.0
        if k > 0:                                              # cupboard in side view, full of plates and jars
            c.save(); c.translate(260 * (1 - e), 0)
            q = skia.Rect.MakeLTRB(fx + 8, -680, fx + 660, -40)
            c.drawRect(q.makeOffset(16, 26), paint((0, 0, 0), 0.35 * k * a, blur=16))
            c.drawRect(q, paint((176, 128, 80), k * a)); c.drawRect(q.makeInset(38, 38), paint((232, 214, 184), k * a))
            c.drawRect(q, paint(DARK, 0.9 * k * a, stroke=9))
            c.drawRect(skia.Rect.MakeLTRB(fx + 46, -378, fx + 622, -350), paint((176, 128, 80), k * a))
            for i in range(6):
                c.drawRoundRect(skia.Rect.MakeXYWH(fx + 90, -402 - i * 26, 230, 20), 10, 10, paint((110, 134, 160), k * a))
            for i in range(2):
                c.drawRoundRect(skia.Rect.MakeXYWH(fx + 380 + i * 115, -530, 92, 150), 18, 18, paint((150, 156, 150), k * a))
                c.drawRect(skia.Rect.MakeXYWH(fx + 388 + i * 115, -556, 76, 28), paint(DARK, 0.8 * k * a))
            c.drawRoundRect(skia.Rect.MakeXYWH(fx + 100, -250, 330, 170), 26, 26, paint((104, 108, 116), k * a))
            c.drawRect(skia.Rect.MakeXYWH(fx + 85, -268, 360, 26), paint((70, 74, 82), k * a))
            c.restore()
            label(c, res, "HEAVY THINGS", fx + 380, -730, 84, a * k0)
        for i, y in enumerate(ys):                             # anchors going into solid concrete
            v = ease_out_cubic(ramp(t, self.t_fix + 0.2 * i, 0.3))
            if v > 0:
                xe = fx + 70 - (70 + 34 + 235) * v
                pp = paint(ORANGE, a, stroke=30); c.drawLine(fx + 70, y, xe, y, pp)
                n = int((fx + 60 - xe) / 26)
                for m in range(n):
                    c.drawLine(xe + 12 + m * 26, y - 25, xe + 22 + m * 26, y + 25, paint(ORANGE, a, stroke=8))
                c.drawRect(skia.Rect.MakeLTRB(fx + 56, y - 46, fx + 84, y + 46), paint(ORANGE, a))
        k = ease_out_back(ramp(t, self.t_heavy, 0.35)) if t >= self.t_heavy else 0
        g = 0.3 if k <= 0 else 1.0
        c.save(); c.translate(320, 400); c.scale(0.92 + 0.08 * k, 0.92 + 0.08 * k)
        block(c, a * g, 0, 0, 660, False, shadow=g == 1.0); c.restore()
        if k > 0:
            label(c, res, "SOLID: HEAVIER", 320, 760, 104, a * min(1, k))


class HousePlan(Sheet):
    """Sample house plan; question marks land on different walls. No block type is assigned to any wall."""

    def __init__(self, x, y, w, h, rot, t_in, marks):
        super().__init__(x, y, w, h, rot, t_in, 12)
        self.marks = marks

    def cues(self):
        return super().cues() + [("tab", m[2], 0.9, {}) for m in self.marks]

    def contents(self, c, res, t, a):
        draw_pin(c, 0, -self.h / 2 + 60, r=36, a=a)
        label(c, res, "YOUR WALLS", -self.w / 2 + 120, -self.h / 2 + 190, 120, a, INK, "label", "left")
        label(c, res, "(SAMPLE PLAN)", self.w / 2 - 120, -self.h / 2 + 188, 84, 0.9 * a, RED, "cond", "right")
        c.save(); c.translate(0, 110)
        WALLS = {"outer": [((-780, -600), (780, -600)), ((780, -600), (780, 600)), ((780, 600), (180, 600)), ((-100, 600), (-780, 600)), ((-780, 600), (-780, -600))],
                 "inner": [((-60, -600), (-60, -330)), ((-60, -110), (-60, 60)), ((-780, 60), (-420, 60)), ((-200, 60), (320, 60)), ((560, 60), (780, 60))],
                 "bath": [((330, -600), (330, -400)), ((330, -210), (330, 60))]}
        for key, wd in (("outer", 70), ("inner", 38), ("bath", 38)):
            hot = max([ramp(t, m[2], 0.3) for m in self.marks if m[3] == key] or [0])
            for (p0, p1) in WALLS[key]:
                pp = paint(DARK, a, stroke=wd); pp.setStrokeCap(skia.Paint.kSquare_Cap if key == "outer" else skia.Paint.kButt_Cap); c.drawLine(*p0, *p1, pp)
                if hot > 0:
                    pp.setColor(skia.Color(*ORANGE, int(255 * hot * a))); pp.setStrokeWidth(wd * 0.62); c.drawLine(*p0, *p1, pp)
        for s, x, y in (("BEDROOM", -430, -270), ("KITCHEN", 145, -300), ("BATH", 555, -250), ("HALL", -30, 350)):
            label(c, res, s, x, y, 66, 0.8 * a, SUB)
        for x, y, tt, _ in self.marks:
            k = ease_out_back(ramp(t, tt, 0.3)) if t >= tt else 0
            if k > 0:
                c.save(); c.translate(x, y); c.scale(k, k)
                c.drawCircle(8, 14, 96, paint((0, 0, 0), 0.4 * a, blur=14)); c.drawCircle(0, 0, 92, paint(PAPER, a)); c.drawCircle(0, 0, 92, paint(DARK, a, stroke=12))
                draw_text(c, res, "?", 0, 54, 150, "cond", DARK, a, 0.0, "center"); c.restore()
        c.restore()


class Delivery(Sheet):
    """Blocks as delivered: clean solid and hollow ones ticked, a chipped one crossed."""

    def __init__(self, x, y, w, h, rot, t_in, t_ok, t_bad):
        super().__init__(x, y, w, h, rot, t_in, 13, watermark=False)
        self.t_ok, self.t_bad = t_ok, t_bad

    def cues(self):
        return super().cues() + [("tick", self.t_ok, 0.9, {}), ("tick", self.t_ok + 0.2, 0.9, {}), ("pencil", self.t_bad, 0.7, {"dur": 0.35})]

    def contents(self, c, res, t, a):
        tape(c, 0, -self.h / 2 + 8, 460, 110, 3, a)
        label(c, res, "BLOCKS THAT ARRIVE", 0, -self.h / 2 + 190, 100, a)
        for i, (x, hol) in enumerate(((-480, False), (480, True))):
            block(c, a, x, -270, 600, hol)
            v = ease_out_cubic(ramp(t, self.t_ok + 0.2 * i, 0.3))
            if v > 0:
                p = skia.Path(); p.moveTo(-80, 0); p.lineTo(-20, 62); p.lineTo(100, -80)
                c.save(); c.translate(x + 270, -60); c.drawCircle(8, -6, 128, paint(GREEN, a * min(1, v * 2)))
                w = paint(PAPER, a, stroke=34); w.setStrokeCap(skia.Paint.kRound_Cap); w.setStrokeJoin(skia.Paint.kRound_Join)
                c.drawPath(partial_path(p, v), w); c.restore()
        block(c, a, -330, 455, 640, False, chipped=True, shadow=False)
        label(c, res, "CHIPPED,", 220, 450, 104, a, INK, "label", "left"); label(c, res, "BROKEN CORNERS", 220, 560, 72, a, INK, "label", "left")
        v = ramp(t, self.t_bad, 0.4)
        if v > 0:
            w = paint(RED, a, stroke=44); w.setStrokeCap(skia.Paint.kRound_Cap)
            for k, (p0, p1) in enumerate((((-640, 275), (-20, 660)), ((-20, 275), (-640, 660)))):
                q = min(1, max(0, v * 2 - k))
                if q > 0:
                    c.drawLine(p0[0], p0[1], p0[0] + (p1[0] - p0[0]) * q, p0[1] + (p1[1] - p0[1]) * q, w)


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    T_LAND = W(1, "weaker"); T_OUT = T_LAND + 0.15
    film.add(Headline("DIFFERENT", 0, -2960, 280, -1.5, ORANGE, t_out=T_OUT))
    film.add(Headline("JOBS.", 60, -2530, 230, 1.2, DARKT, t_out=T_OUT))
    film.add(Block(-330, -1560, 1500, False))
    film.add(Block(330, -330, 1500, True))
    film.add(Headline("SOLID", 1080, -1500, 170, 2, DARKT))
    film.add(Headline("HOLLOW", -1130, -330, 170, -2, DARKT))
    film.add(Stamp(80, 190, 2150, 760, -4, T_LAND, "NOT AUTOMATICALLY", "WEAKER"))
    cuts = [(len(film.items), E(1) + 0.1)]

    # L02: lighter on the scale, then less load on the frame
    Y2 = 4300
    film.add(Balance(0, Y2 - 740, 1950, 1350, -1, L(2) - 0.15, W(2, "lighter") - 0.1))
    film.add(Tag("LIGHTER", -520, Y2 - 465, 130, -2, W(2, "lighter") + 0.1, rgb=ORANGE))
    film.add(Frames(0, Y2 + 740, 1950, 1420, 0.8, W(2, "walls") - 0.08, W(2, "less") - 0.05))
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: heavier, and can be easier for fixing heavy things
    Y3 = 9300
    film.add(Fixing(0, Y3, 2050, 1950, 0.8, L(3) - 0.15, W(3, "heavier") - 0.08, W(3, "fixing") - 0.05, W(3, "heavy") - 0.1))
    film.add(Tag("CAN BE EASIER FOR FIXING", 0, Y3 - 1270, 150, -1.5, W(3, "easier") - 0.05, rgb=ORANGE))
    cuts.append((len(film.items), E(3) + 0.1))

    # L04: depends on the design and where the wall is
    Y4 = 14300
    film.add(HousePlan(0, Y4 - 190, 2050, 1750, -0.8, L(4) - 0.15, [(-780, 330, W(4, "which") + 0.1, "outer"), (-60, -30, W(4, "suits"), "inner"), (330, -120, W(4, "walls"), "bath")]))
    film.add(Tag("THE DESIGN", -560, Y4 + 860, 150, -1.5, W(4, "design") - 0.05, rgb=ORANGE))
    film.add(Tag("WHERE THE WALL IS", 430, Y4 + 860, 150, 1, W(4, "where") - 0.05, rgb=ORANGE))
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: ask the engineer, check what arrives
    Y5 = 19300
    film.add(RoleCard(0, Y5 - 980, 1800, 620, -1, L(5) - 0.15, "ASK YOUR", "ENGINEER", "WHICH BLOCK, WHICH WALL?"))
    film.add(Delivery(0, Y5 + 330, 2050, 1500, 0.8, W(5, "and") - 0.25, W(5, "well") - 0.05, W(5, "clean") + 0.2))
    film.add(Tag("CLEAN EDGES", 0, Y5 - 640, 140, -1.5, W(5, "clean") - 0.05, rgb=ORANGE))
    cuts.append((len(film.items), E(5) + 0.1))

    # L06: save card
    YS = Y5 + 5200
    film.add(Sticky(0, YS, 1700, -2, L(6) - 0.35, [("SAVE THIS", -260, 215), ("BEFORE", 20, 190), ("YOU ORDER", 270, 200)]))
    film.add(Bookmark(690, YS - 900, 180, 470, W(6, "save") + 0.05))
    fade_groups(film, cuts)

    shot(0.0, 0, -1240, 1.0, rad=4400, st=0.3)
    shot(T_LAND + 0.3, 0, -1240, 1.01, rad=4400, st=0.3)
    shot(T_OUT + 0.6, 0, -1235, 1.015, rad=4400, st=0.3)
    shot(L(2) + 0.45, 0, Y2 - 780, 1.5, rad=3000, st=0.35)
    shot(W(2, "walls") - 0.45, 0, Y2 - 770, 1.52, rad=3000, st=0.35)
    shot(W(2, "walls") + 0.12, 0, Y2 - 30, 1.23, rad=3600, st=0.35)
    shot(E(2) + 0.05, 0, Y2 - 20, 1.25, rad=3600, st=0.35)
    shot(L(3) + 0.35, 0, Y3 - 100, 1.42, rad=3000, st=0.35)
    shot(E(3) + 0.05, 0, Y3 - 90, 1.45, rad=3000, st=0.35)
    shot(L(4) + 0.35, 0, Y4 - 60, 1.42, rad=3000, st=0.35)
    shot(E(4) + 0.05, 0, Y4 - 50, 1.45, rad=3000, st=0.35)
    shot(L(5) + 0.35, 0, Y5 - 980, 1.5, rad=3000, st=0.35)
    shot(W(5, "and") - 0.4, 0, Y5 - 970, 1.52, rad=3000, st=0.35)
    shot(W(5, "and") + 0.15, 0, Y5 - 100, 1.3, rad=3600, st=0.35)
    shot(E(5) + 0.05, 0, Y5 - 90, 1.32, rad=3600, st=0.35)
    shot(L(6) + 0.35, 0, YS - 100, 1.25, rad=2600, st=0.45)
    shot(E(6) + 0.1, 0, YS - 100, 1.3, rad=2600, st=0.45)
    shot(doc.duration, 0, YS - 750, 0.62, rad=9000, st=0.25)
    return film
