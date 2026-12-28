"""R112 · Paper Trail · "What your contractor agreement should cover". cinematic-film engine (Skia), document-board look
(cork desk for the hook, dark desk after), built on R52/R63. One slam: the written agreement lands on "writing".
Sample papers only: no names, amounts, percentages, dates or legal rules; hands are flat glyphs, no people."""
import math
from qd_kit import *

BLUE = (30, 60, 120)
CEM = (176, 174, 168)
BRICK = (178, 108, 80)
STEEL = (70, 74, 82)


def ln(c, x0, y0, x1, y1, rgb, a, w):
    p = paint(rgb, a, stroke=w); p.setStrokeCap(skia.Paint.kRound_Cap); c.drawLine(x0, y0, x1, y1, p)


def box(c, l, t, r, b, rgb, a, stroke=None):
    c.drawRect(skia.Rect.MakeLTRB(l, t, r, b), paint(rgb, a, stroke=stroke) if stroke else paint(rgb, a))


def poly(c, pts, rgb, a, stroke=None, close=True):
    p = skia.Path(); p.moveTo(*pts[0])
    for q in pts[1:]:
        p.lineTo(*q)
    if close:
        p.close()
    pp = paint(rgb, a, stroke=stroke) if stroke else paint(rgb, a)
    pp.setStrokeJoin(skia.Paint.kRound_Join); c.drawPath(p, pp)


class Handshake(Item):
    """Two flat hand glyphs meeting (no people). Present from frame 0."""
    z = 11

    def __init__(self, x, y, s):
        super().__init__(-1, None, None, False)
        self.x, self.y, self.s = x, y, s

    def draw(self, c, res, t):
        sh = 26 * math.sin(max(0, t) * 9) * (1 - ramp(t, 1.5, 0.5))       # a small shake, up and down
        c.save(); c.translate(self.x, self.y + sh)
        c.save(); c.rotate(-7); hand_icon(c, 0.29 * 630 * self.s, 30, self.s, -1, 1.0, (232, 208, 172)); c.restore()
        c.save(); c.rotate(7); hand_icon(c, -0.29 * 630 * self.s, 30, self.s, 1, 1.0); c.restore()
        c.restore()


class Page(Sheet):
    """SAMPLE AGREEMENT page. clauses=() leaves it blank (ruled lines only). t_land: slides up from below and slams."""

    def __init__(self, x, y, w, h, rot, t_in, clauses=(), t_land=None, z=None, step=330, still=False):
        super().__init__(x, y, w, h, rot, t_in, z)
        self.clauses, self.t_land, self.step, self.still = clauses, t_land, step, still

    def cues(self):
        if self.still:
            return []
        if self.t_land is None:
            return super().cues()
        return [("paper_slide", self.t_in, 1.0, {}), ("slam", self.t_land, 1.0, {})]

    def shakes(self):
        return [(self.t_land, 26, 0.4)] if self.t_land is not None else []

    def pose(self, t):
        if self.still:
            return 0.0, 1.0, 1.0, 0.0
        if self.t_land is None:
            return super().pose(t)
        u = ramp(t, self.t_in, self.t_land - self.t_in)
        e = min(1.0, u ** 1.6)
        return 3900 * (1 - e), 1.0, ramp(t, self.t_in, 0.05), 0.25 * (1 - e)

    def contents(self, c, res, t, a):
        L, R, top, bot = -self.w / 2 + 150, self.w / 2 - 150, -self.h / 2, self.h / 2
        if not self.clauses:
            for k in range(int((self.h - 500) / 190)):
                ln(c, L, top + 330 + k * 190, R, top + 330 + k * 190, GREY, 0.45 * a, 6)
            return
        tape(c, 0, top + 10, 520, 120, -3, a)
        draw_text(c, res, "AGREEMENT", L, top + 270, 200, "label", INK, a, 0.02)
        draw_text(c, res, "SAMPLE", R, top + 270, 110, "cond", RED, 0.85 * a, 0.06, "right")
        ln(c, L, top + 340, R, top + 340, INK, 0.8 * a, 8)
        for i, cl in enumerate(self.clauses):
            y = top + 500 + i * self.step
            draw_text(c, res, cl, L, y, 104, "label", INK, a, 0.02)
            for k in range(2):
                ln(c, L, y + 75 + k * 68, L + (R - L) * (0.96, 0.7)[k], y + 75 + k * 68, GREY, 0.5 * a, 20)
        for k, who in enumerate(("OWNER", "CONTRACTOR")):
            x0 = L + k * (R - L) * 0.54
            ln(c, x0, bot - 200, x0 + (R - L) * 0.44, bot - 200, INK, 0.7 * a, 6)
            draw_text(c, res, who, x0, bot - 125, 58, "mono", SUB, a, 0.04)


class PlanSheet(Sheet):
    """Architect-style house plan: thick walls, door swings, windows, stairs. No sizes."""

    def contents(self, c, res, t, a):
        W, H = self.w, self.h
        box(c, -W / 2, -H / 2, W / 2, H / 2, (206, 222, 236), 0.35 * a)
        draw_text(c, res, "DRAWINGS", -W / 2 + 260, -H / 2 + 170, 120, "label", BLUE, a, 0.03)
        c.save(); c.translate(0, 85); k = (W - 220) / 1200; c.scale(k, k)
        w = 26
        def wall(x0, y0, x1, y1):
            p = paint(BLUE, a, stroke=w); p.setStrokeCap(skia.Paint.kSquare_Cap); c.drawLine(x0, y0, x1, y1, p)
        X0, X1, Y0, Y1 = -580, 580, -440, 440
        wall(X0, Y0, X1, Y0); wall(X0, Y0, X0, Y1); wall(X1, Y0, X1, Y1)
        wall(X0, Y1, -330, Y1); wall(-150, Y1, X1, Y1)                    # main door gap
        wall(60, Y0, 60, -230); wall(60, -80, 60, Y1)                     # spine wall, kitchen/bed doors
        wall(X0, -60, -260, -60); wall(-110, -60, 60, -60)                # kitchen | hall
        wall(60, 120, 260, 120); wall(400, 120, X1, 120)                  # bed | bath+stairs
        wall(330, 120, 330, Y1)
        th = paint(BLUE, 0.8 * a, stroke=7)
        def swing(hx, hy, r, a0, sw):                                     # door leaf + quarter arc
            c.drawArc(skia.Rect.MakeLTRB(hx - r, hy - r, hx + r, hy + r), a0, sw, False, th)
            e = math.radians(a0 + sw if a0 % 180 else a0 + sw)
            c.drawLine(hx, hy, hx + r * math.cos(e), hy + r * math.sin(e), th)
        swing(-330, Y1 - 6, 180, 0, -90); swing(60, -230, 150, 90, -90); swing(-260, -60, 150, 0, 90); swing(260, 120, 140, 0, 90)
        for (x0, y0, x1, y1) in ((-440, Y0, -200, Y0), (220, Y0, 460, Y0), (X0, 120, X0, 330), (X1, -300, X1, -60), (160, Y1, 250, Y1)):
            c.drawLine(x0, y0, x1, y1, paint((236, 240, 244), a, stroke=w + 2)); c.drawLine(x0, y0, x1, y1, th)
        for i in range(8):                                                # stairs
            c.drawLine(360 + i * 27, 150, 360 + i * 27, 425, paint(BLUE, 0.6 * a, stroke=5))
        for s, x, y in (("KITCHEN", -270, -240), ("HALL", -270, 230), ("BEDROOM", 385, -140), ("BATH", 195, 330)):
            draw_text(c, res, s, x, y, 58, "label", BLUE, a, 0.03, "center")
        c.restore()


class Materials(Sheet):
    def contents(self, c, res, t, a):
        W, H = self.w, self.h; L, R, top = -W / 2 + 90, W / 2 - 90, -H / 2
        draw_text(c, res, "MATERIAL LIST", L + 170, top + 175, 120, "label", INK, a, 0.02)
        ln(c, L, top + 225, R, top + 225, INK, 0.8 * a, 7)
        for i, s in enumerate(("CEMENT", "STEEL", "BLOCKS", "TILES", "PAINT")):
            y = top + 390 + i * (H - 480) / 5
            c.save(); c.translate(L + 70, y - 34); self.icon(c, i, a); c.restore()
            draw_text(c, res, s, L + 190, y, 92, "label", INK, a, 0.02)
            blank(c, L + 700, R, y + 8, a)

    def icon(self, c, i, a):
        if i == 0:                                                        # bag
            c.drawRoundRect(skia.Rect.MakeLTRB(-50, -62, 50, 62), 18, 18, paint(CEM, a)); c.drawRoundRect(skia.Rect.MakeLTRB(-50, -62, 50, 62), 18, 18, paint(DARK, a, stroke=7))
            ln(c, -48, -38, 48, -38, DARK, a, 6)
        elif i == 1:                                                      # bars
            for k in range(3):
                ln(c, -60, -35 + k * 35, 60, -35 + k * 35, STEEL, a, 17)
        elif i == 2:                                                      # block
            box(c, -62, -38, 62, 38, CEM, a); box(c, -62, -38, 62, 38, DARK, a, 7)
        elif i == 3:                                                      # tiles
            for dx in (-56, 4):
                for dy in (-56, 4):
                    box(c, dx, dy, dx + 52, dy + 52, (150, 176, 186), a)
        else:                                                             # tin
            box(c, -46, -40, 46, 56, (120, 150, 170), a); box(c, -46, -40, 46, 56, DARK, a, 7)
            c.drawArc(skia.Rect.MakeLTRB(-46, -84, 46, 10), 180, 180, False, paint(DARK, a, stroke=7))


class Clip(Item):
    """Orange paper clip snapping on at t_in: the attachment."""
    z = 40

    def __init__(self, x, y, s, rot, t_in):
        super().__init__(t_in); self.x, self.y, self.s, self.rot = x, y, s, rot

    def cues(self):
        return [("tick", self.t_in, 0.7, {})]

    def draw(self, c, res, t):
        u = ease_out_cubic(ramp(t, self.t_in, 0.25))
        if u <= 0:
            return
        c.save(); c.translate(self.x, self.y - 300 * (1 - u)); c.rotate(self.rot); c.scale(self.s, self.s)
        p = skia.Path(); p.moveTo(-30, 60); p.lineTo(-30, -80); p.arcTo(skia.Rect.MakeLTRB(-30, -110, 30, -50), 180, 180, False)
        p.lineTo(30, 100); p.arcTo(skia.Rect.MakeLTRB(-60, 55, 30, 145), 0, 180, False); p.lineTo(-60, -90)
        p.arcTo(skia.Rect.MakeLTRB(-60, -150, 60, -30), 180, 180, False); p.lineTo(60, 70)
        for off, rgb, al, w in ((8, (0, 0, 0), 0.4, 18), (0, ORANGE, 1, 16)):
            pp = paint(rgb, al * u, stroke=w); pp.setStrokeCap(skia.Paint.kRound_Cap)
            c.save(); c.translate(off, off); c.drawPath(p, pp); c.restore()
        c.restore()


class Stage(Sheet):
    """One payment-stage card: the house grown to stage k, then DONE tick box and a plain coin (no amount)."""

    def __init__(self, x, y, w, h, rot, t_in, k, name, t_tick, t_pay):
        super().__init__(x, y, w, h, rot, t_in, 12, watermark=False)
        self.k, self.name, self.t_tick, self.t_pay = k, name, t_tick, t_pay

    def cues(self):
        return [("pop", self.t_in, 0.7, {}), ("tick", self.t_tick, 0.7, {}), ("pop", self.t_pay, 0.5, {})]

    def contents(self, c, res, t, a):
        W, H, k = self.w, self.h, self.k
        g = 90                                                            # ground level
        box(c, -W / 2 + 70, g, W / 2 - 70, g + 170, (172, 142, 108), 0.75 * a)
        ln(c, -W / 2 + 70, g, W / 2 - 70, g, DARK, a, 9)
        xs = (-330, 0, 330)
        for x in xs:                                                      # footings and column stubs below ground
            box(c, x - 95, g + 105, x + 95, g + 150, CEM, a); box(c, x - 95, g + 105, x + 95, g + 150, DARK, a, 6)
            box(c, x - 28, g - 40, x + 28, g + 105, CEM, a); box(c, x - 28, g - 40, x + 28, g + 105, DARK, a, 6)
        box(c, -375, g - 45, 375, g + 5, CEM, a); box(c, -375, g - 45, 375, g + 5, DARK, a, 6)   # plinth beam
        if k == 0:
            for x in xs:                                                  # column bars waiting above the plinth
                for d in (-16, 0, 16):
                    ln(c, x + d, g - 45, x + d, g - 170, STEEL, a, 7)
        if k >= 1:
            y0, y1 = g - 440, g - 45
            fill = BRICK if k < 3 else (238, 222, 190)
            box(c, -345, y0, 345, y1, fill, a)
            if k < 3:
                for r in range(8):
                    yy = y0 + r * 49.4
                    ln(c, -345, yy, 345, yy, (226, 208, 186), a, 5)
                    for j in range(8):
                        xx = -345 + j * 98 + (49 if r % 2 else 0)
                        if xx < 345:
                            ln(c, xx, yy, xx, yy + 49, (226, 208, 186), a, 5)
            wf, df = ((60, 54, 50), (60, 54, 50)) if k < 3 else ((150, 190, 206), (120, 78, 48))
            box(c, -240, y0 + 110, -50, y0 + 250, wf, a); box(c, 90, y0 + 110, 250, y1, df, a)
            box(c, -345, y0, 345, y1, DARK, a, 7)
            if k == 3:
                box(c, -240, y0 + 110, -50, y0 + 250, (250, 250, 248), a, 14); ln(c, -145, y0 + 110, -145, y0 + 250, (250, 250, 248), a, 10)
                box(c, 90, y0 + 110, 250, y1, (80, 50, 30), a, 10); c.drawCircle(222, y0 + 270, 11, paint((230, 200, 120), a))
        if k >= 2:
            box(c, -410, g - 495, 410, g - 440, CEM if k == 2 else (214, 208, 196), a); box(c, -410, g - 495, 410, g - 440, DARK, a, 7)
        if k == 3:
            box(c, -410, g - 590, 410, g - 495, (238, 222, 190), a); box(c, -410, g - 590, 410, g - 495, DARK, a, 7)
        draw_text(c, res, self.name, 0, 390, 120, "label", INK, a, 0.03, "center")
        by = H / 2 - 130                                                  # DONE box -> coin
        box(c, -420, by - 55, -310, by + 55, INK, 0.85 * a, 9)
        draw_text(c, res, "DONE", -280, by + 36, 100, "cond", INK, a, 0.05)
        u = ease_out_cubic(ramp(t, self.t_tick, 0.25))
        if u > 0:
            p = skia.Path(); p.moveTo(-415, by - 5); p.lineTo(-365, by + 45); p.lineTo(-285, by - 80)
            pp = paint(GREEN, a, stroke=26); pp.setStrokeCap(skia.Paint.kRound_Cap); c.drawPath(partial_path(p, u), pp)
        ln(c, -40, by, 90, by, SUB, a, 11); poly(c, [(85, by - 32), (140, by), (85, by + 32)], SUB, a)
        v = ease_out_cubic(ramp(t, self.t_pay, 0.25)); q = 0.25 + 0.75 * v
        c.drawCircle(225, by, 62, paint((224, 178, 70), a * q)); c.drawCircle(225, by, 62, paint((130, 92, 24), a * q, stroke=9))
        c.drawCircle(225, by, 42, paint((130, 92, 24), a * q, stroke=5))
        draw_text(c, res, "PAY", 305, by + 36, 100, "cond", INK, a * q, 0.05)


class Clause(Sheet):
    """Clause slip: a drawn object on the left, a title and a question with an empty line to fill in."""

    def __init__(self, x, y, w, h, rot, t_in, title, ask, kind, t_draw):
        super().__init__(x, y, w, h, rot, t_in, 12, watermark=False)
        self.title, self.ask, self.kind, self.t_draw, self.t_on = title, ask, kind, t_draw, None

    def contents(self, c, res, t, a):
        W, H = self.w, self.h
        tape(c, -W / 2 + 140, -H / 2 + 10, 280, 90, -10, a); tape(c, W / 2 - 140, -H / 2 + 10, 280, 90, 9, a)
        u = ease_out_cubic(ramp(t, self.t_draw, 0.5))
        c.save(); c.translate(-W / 2 + 480, 10); getattr(self, self.kind)(c, res, a, u); c.restore()
        L = -W / 2 + 950
        draw_text(c, res, self.title, L, -95, 190, "label", INK, a, 0.01)
        draw_text(c, res, self.ask, L, 70, 100, "mono", INK, 0.95 * a)
        blank(c, L, W / 2 - 130, 260, a)
        if self.t_on is not None:                                         # waits in shadow until its words come
            box(c, -W / 2, -H / 2 - 40, W / 2, H / 2, (14, 10, 8), 0.72 * a * (1 - ramp(t, self.t_on, 0.3)))

    def extra(self, c, res, a, u):                                        # existing room, dashed new room added
        box(c, -340, -90, 30, 260, (238, 222, 190), a); box(c, -340, -90, 30, 260, DARK, a, 12)
        box(c, -370, -140, 60, -90, CEM, a); box(c, -370, -140, 60, -90, DARK, a, 10)
        box(c, -260, 60, -150, 260, (120, 78, 48), a); box(c, -90, 40, -10, 130, (150, 190, 206), a)
        ln(c, -390, 260, 390, 260, DARK, a, 12)
        if u > 0:
            p = skia.Path(); p.moveTo(46, 250); p.lineTo(46, -90); p.lineTo(350, -90); p.lineTo(350, 250)
            pp = paint(BLUE, a, stroke=15); pp.setPathEffect(skia.DashPathEffect.Make([42, 26], 0))
            box(c, 46, -90, 350, 254, (150, 180, 220), 0.35 * a * u); c.drawPath(partial_path(p, u), pp)
            ln(c, 198 - 70 * u, 90, 198 + 70 * u, 90, BLUE, a, 24); ln(c, 198, 90 - 70 * u, 198, 90 + 70 * u, BLUE, a, 24)

    def time(self, c, res, a, u):                                         # wall calendar with empty squares
        box(c, -300, -270, 300, 270, (252, 250, 244), a); box(c, -300, -270, 300, -140, (70, 84, 104), a)
        box(c, -300, -270, 300, 270, DARK, a, 11)
        for x in (-170, 170):
            ln(c, x, -315, x, -230, DARK, a, 24)
        for i in range(24):
            x = -258 + (i % 6) * 90; y = -108 + (i // 6) * 90
            box(c, x, y, x + 66, y + 66, GREY, 0.75 * a, 6)
            if u * 24 > i:
                box(c, x + 8, y + 8, x + 58, y + 58, (120, 150, 190), 0.8 * a)

    def defect(self, c, res, a, u):                                       # plastered wall, crack, trowel
        box(c, -340, -260, 340, 260, (222, 208, 184), a); box(c, -340, -260, 340, 260, DARK, a, 11)
        box(c, 60, -190, 260, -30, (150, 190, 206), a); box(c, 60, -190, 260, -30, (250, 250, 248), a, 14); box(c, 60, -190, 260, -30, DARK, a, 6)
        if u > 0:
            p = skia.Path(); p.moveTo(62, -30)
            for q in ((20, 10), (30, 55), (-35, 90), (-25, 140), (-90, 180), (-100, 245)):
                p.lineTo(*q)
            c.drawPath(partial_path(p, u), paint((60, 44, 34), a, stroke=12))
            c.save(); c.translate(-190 - 120 * (1 - u), 40); c.rotate(28)
            poly(c, [(-70, -110), (70, -110), (0, 110)], (168, 174, 182), a * u); poly(c, [(-70, -110), (70, -110), (0, 110)], DARK, a * u, 9)
            ln(c, 0, -110, 0, -165, DARK, a * u, 18); ln(c, 0, -180, 0, -265, (140, 84, 44), a * u, 46)
            c.restore()


class Magnifier(Item):
    """Magnifying glass that slides down over the page while the advocate looks it over."""
    z = 40

    def __init__(self, x, y0, y1, r, t_in, dur):
        super().__init__(t_in); self.x, self.y0, self.y1, self.r, self.dur = x, y0, y1, r, dur

    def cues(self):
        return [("slide", self.t_in, 0.7, {})]

    def draw(self, c, res, t):
        a = ramp(t, self.t_in, 0.2)
        if a <= 0:
            return
        v = ramp(t, self.t_in, self.dur); v = v * v * (3 - 2 * v); r = self.r
        c.save(); c.translate(self.x + 120 * math.sin(v * 5), self.y0 + (self.y1 - self.y0) * v)
        for off, al, rgb in ((26, 0.35, (0, 0, 0)), (0, 1, (70, 50, 36))):
            ln(c, r * 0.75 + off, r * 0.75 + off, r * 1.75 + off, r * 1.75 + off, rgb, al * a, 84)
        c.drawCircle(0, 0, r, paint((190, 220, 240), 0.28 * a)); c.drawCircle(0, 0, r, paint((60, 62, 70), a, stroke=44))
        c.drawArc(skia.Rect.MakeLTRB(-r * 0.7, -r * 0.7, r * 0.7, r * 0.7), 195, 60, False, paint((255, 255, 255), 0.8 * a, stroke=26))
        c.restore()


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    T_LAND = W(1, "writing"); T_OUT = T_LAND + 0.1
    film.add(Headline("PUT IT", -170, -2960, 280, -1.5, ORANGE, t_out=T_OUT))
    film.add(Headline("IN WRITING.", 110, -2530, 230, 1.2, DARKT, t_out=T_OUT))
    film.add(Page(-60, -720, 2500, 2550, -3.5, -1, z=9, still=True))                       # blank page: nothing written yet
    film.add(Handshake(0, -720, 2.7))
    five = ("SCOPE OF WORK", "PAYMENT STAGES", "EXTRA WORK", "TIME", "DEFECTS")
    film.add(Page(40, -700, 2350, 2650, 2, T_LAND - 0.6, five, t_land=T_LAND, z=30, step=345))
    cuts = [(len(film.items), E(1) + 0.05)]

    # L02: scope page, drawings and material list clipped on
    Y2 = 4500
    film.add(Page(-700, Y2, 1700, 2500, -2, L(2) - 0.15, ("SCOPE OF WORK",) , z=12))
    film.items[-1].contents = scope_contents(film.items[-1])
    film.add(PlanSheet(720, Y2 - 640, 1500, 1300, 2, W(2, "drawings") - 0.1, 14, False))
    film.add(Materials(760, Y2 + 690, 1420, 1260, -1.5, W(2, "material") - 0.1, 15, False))
    film.add(Clip(60, Y2 - 1130, 2.0, -18, W(2, "attached") - 0.05))
    film.add(Clip(100, Y2 + 130, 2.0, -14, W(2, "attached") + 0.12))
    film.add(Tag("ATTACHED", 700, Y2 - 1680, 190, 2, W(2, "attached") - 0.02))
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: payment stages; the work is done first, then the payment
    Y3 = 9700
    td, tp = W(3, "done") - 0.1, W(3, "each") - 0.1
    for k, nm in enumerate(("FOUNDATION", "WALLS", "ROOF SLAB", "FINISHES")):
        film.add(Stage((-690, 690)[k % 2], Y3 + (-560, 830)[k // 2], 1300, 1300, (-1.2, 1, 0.8, -1)[k], L(3) - 0.15 + 0.16 * k, k, nm,
                       td + 0.14 * k, tp + 0.12 * k))
    film.add(Tag("PAYMENT STAGES", 0, Y3 - 1600, 210, -1.5, W(3, "payment") - 0.05))
    cuts.append((len(film.items), E(3) + 0.1))

    # L04: three clauses, each with an empty line to fill in
    Y4 = 14900
    rows = (("EXTRA WORK", "PRICED HOW?", "extra", L(4) - 0.15, W(4, "extra") - 0.05, W(4, "priced")),
            ("TIME", "HOW LONG?", "time", W(4, "how", 1) - 0.15, W(4, "long"), W(4, "takes") - 0.1),
            ("DEFECTS", "WHO FIXES THEM?", "defect", W(4, "who") - 0.15, W(4, "fixes") - 0.1, W(4, "defects") - 0.05))
    for i, (ti, ask, kind, t0, t1, t2) in enumerate(rows):
        y = Y4 - 950 + i * 950
        film.add(Clause(0, y, 2500, 840, (-1, 0.8, -0.6)[i], L(4) - 0.15 + 0.12 * i, ti, ask, kind, t1))
        film.items[-1].t_on = t0 if i else None
        film.add(PenMark("underline", 440, y + 262, 1420, 30, t_in=t2, dur=0.4, width=24, seed=3 + i, rgb=ORANGE))
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: the advocate looks it over; the signature lines are still empty
    Y5 = 20100
    film.add(Page(0, Y5 + 480, 2300, 2000, 1, L(5) - 0.15, ("SCOPE OF WORK", "PAYMENT STAGES", "EXTRA WORK"), z=12, step=350))
    film.add(Advocate(0, Y5 - 1010, 2250, 780, -1.5, W(5, "advocate") - 0.25, "LOOKS IT OVER FIRST"))
    film.add(Magnifier(250, Y5 + 60, Y5 + 820, 330, W(5, "look") - 0.15, 1.1))
    film.add(PenMark("ellipse", -540, Y5 + 1250, 1130, 330, t_in=W(5, "before") + 0.05, dur=0.5, width=26, seed=5, rgb=ORANGE))
    cuts.append((len(film.items), E(5) + 0.1))

    YS = Y5 + 5200
    film.add(Sticky(0, YS, 1700, -2, L(6) - 0.35, [("SAVE THIS", -260, 215), ("BEFORE", 20, 190), ("YOU SIGN", 270, 200)]))
    film.add(Bookmark(690, YS - 900, 180, 470, W(6, "save") + 0.05))
    fade_groups(film, cuts)

    shot(0.0, 0, -1240, 1.0, rad=4400, st=0.3)
    shot(T_LAND + 0.3, 0, -1240, 1.01, rad=4400, st=0.3)
    shot(T_OUT + 0.6, 0, -1230, 1.02, rad=4400, st=0.3)
    shot(L(2) + 0.4, -700, Y2 - 60, 1.4, rad=3200, st=0.35)                # the scope page first
    shot(W(2, "drawings") - 0.4, -700, Y2 - 60, 1.42, rad=3200, st=0.35)
    shot(W(2, "drawings") + 0.2, 0, Y2 - 100, 1.12, rad=4000, st=0.35)
    shot(E(2) + 0.05, 0, Y2 - 100, 1.14, rad=4000, st=0.35)
    shot(L(3) + 0.35, 0, Y3 - 40, 1.16, rad=4000, st=0.35)
    shot(E(3) + 0.05, 0, Y3 - 40, 1.18, rad=4000, st=0.35)
    shot(L(4) + 0.35, 0, Y4 - 60, 1.27, rad=3800, st=0.35)
    shot(E(4) + 0.05, 0, Y4 - 50, 1.3, rad=3800, st=0.35)
    shot(L(5) + 0.35, 0, Y5 - 20, 1.2, rad=3800, st=0.35)
    shot(E(5) + 0.05, 0, Y5 - 20, 1.22, rad=3800, st=0.35)
    shot(L(6) + 0.35, 0, YS - 100, 1.25, rad=2600, st=0.45)
    shot(E(6) + 0.1, 0, YS - 100, 1.3, rad=2600, st=0.45)
    shot(doc.duration, 0, YS - 750, 0.62, rad=9000, st=0.25)
    return film


def scope_contents(pg):
    """Scope page: what is included, item by item, each with its own line."""
    def contents(c, res, t, a):
        L, R, top = -pg.w / 2 + 130, pg.w / 2 - 130, -pg.h / 2
        tape(c, -300, top + 10, 460, 110, -3, a)
        draw_text(c, res, "SAMPLE", L, top + 170, 84, "cond", RED, 0.85 * a, 0.06)
        draw_text(c, res, "SCOPE", L, top + 380, 220, "label", INK, a, 0.02)
        draw_text(c, res, "OF WORK", L, top + 590, 220, "label", INK, a, 0.02)
        ln(c, L, top + 660, R, top + 660, INK, 0.8 * a, 8)
        for i, s in enumerate(("STRUCTURE", "WALLS", "PLUMBING", "ELECTRICAL", "TILES", "PAINTING")):
            y = top + 850 + i * 265
            box(c, L, y - 70, L + 80, y + 10, INK, 0.8 * a, 7)
            draw_text(c, res, s, L + 130, y, 96, "label", INK, a, 0.02)
            ln(c, L + 130, y + 75, R - 80, y + 75, GREY, 0.5 * a, 16)
    return contents
