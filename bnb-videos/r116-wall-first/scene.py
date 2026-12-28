"""R116 · Ask BNB · "Should I build the compound wall first?". cinematic-film engine (Skia), document-board look
(cork desk for the hook, dark desk after), built on R63. One slam: a CHECK THIS stamp lands on "check".
Every drawing is a sample sketch: no sizes, dates, prices or rules on screen."""
import math
from qd_kit import *
from engine import ease_out_back

ROAD = (112, 110, 108)
SOIL = (222, 204, 170)
WALLC = (150, 146, 140)
YEL = (238, 182, 40)
PX, PT, PB, GATE = 720, -960, 330, 210        # plot half width, back, front line, half gate opening (sheet units)


def box(c, l, t, r, b, rgb, a, line=6, rad=0, lc=DARK):
    q = skia.Rect.MakeLTRB(l, t, r, b)
    c.drawRoundRect(q, rad, rad, paint(rgb, a))
    if line:
        c.drawRoundRect(q, rad, rad, paint(lc, 0.85 * a, stroke=line))


def wall_path():
    """The compound wall centre line: from the left gate post, round the plot, to the right gate post."""
    p = skia.Path(); p.moveTo(-GATE, PB)
    for q in ((-PX, PB), (-PX, PT), (PX, PT), (PX, PB), (GATE, PB)):
        p.lineTo(*q)
    return p


def ground(c, res, a, house=True):
    c.drawRect(skia.Rect.MakeLTRB(-1000, 400, 1000, 1010), paint(ROAD, 0.8 * a))
    pp = paint((244, 240, 230), 0.9 * a, stroke=12); pp.setPathEffect(skia.DashPathEffect.Make([90, 60], 0))
    c.drawLine(-980, 745, 980, 745, pp)
    c.drawRect(skia.Rect.MakeLTRB(-PX, PT, PX, PB), paint(SOIL, 0.85 * a))
    draw_text(c, res, "ROAD", -860, 500, 60, "mono", (250, 246, 238), 0.95 * a, 0.1, "center")
    if house:
        r = skia.Rect.MakeLTRB(-470, -850, 470, -420)
        c.drawRect(r, paint((246, 240, 226), 0.9 * a))
        c.drawRect(r, paint(INK, 0.85 * a, stroke=14))
        for (x0, y0, x1, y1) in ((-60, -850, -60, -560), (-60, -640, 470, -640), (-470, -640, -180, -640)):
            c.drawLine(x0, y0, x1, y1, paint(INK, 0.7 * a, stroke=9))
        draw_text(c, res, "HOUSE", 0, -470, 92, "label", INK, 0.9 * a, 0.06, "center")


def compound_wall(c, a, u=1.0, dashed=False, open_u=0.0, gates=True):
    if dashed:
        pp = paint(INK, 0.85 * a, stroke=22); pp.setPathEffect(skia.DashPathEffect.Make([70, 42], 0))
        c.drawPath(wall_path(), pp); return
    p = partial_path(wall_path(), u)
    for rgb, wd in ((DARK, 58), (WALLC, 46)):
        q = paint(rgb, a, stroke=wd); q.setStrokeJoin(skia.Paint.kMiter_Join); c.drawPath(p, q)
    j = paint((92, 88, 84), a, stroke=46); j.setPathEffect(skia.DashPathEffect.Make([5, 75], 0)); c.drawPath(p, j)
    if gates and u >= 1:
        for s in (-1, 1):
            box(c, s * GATE - 42, PB - 42, s * GATE + 42, PB + 42, (120, 116, 110), a)
            c.save(); c.translate(s * (GATE - 32), PB); c.rotate(s * 82 * open_u)     # leaves swing in, into the plot
            box(c, *((0, -11, 174, 11) if s < 0 else (-174, -11, 0, 11)), (70, 90, 120), a, 4)
            c.restore()


def materials(c, res, a, k=1.0):
    """Sand heap (left), blocks and cement bags (right), seen from above."""
    if k <= 0:
        return
    def at(x, y):
        c.save(); c.translate(x, y); c.scale(k, k)
    at(-480, -60)
    p = skia.Path(); n = 26
    for i in range(n + 1):
        th = 2 * math.pi * i / n; r = 165 + 14 * math.sin(3 * th) + 9 * math.sin(7 * th)
        (p.moveTo if i == 0 else p.lineTo)(math.cos(th) * r, math.sin(th) * r * 0.85)
    c.drawPath(p, paint((206, 164, 96), a)); c.drawPath(p, paint(DARK, 0.7 * a, stroke=6))
    rng = np.random.default_rng(3)
    for _ in range(110):
        th, rr = rng.uniform(0, 6.28), 140 * math.sqrt(rng.uniform())
        c.drawCircle(math.cos(th) * rr, math.sin(th) * rr * 0.85, 5, paint((140, 100, 50), 0.7 * a))
    draw_text(c, res, "SAND", 0, 215, 58, "label", INK, a, 0.05, "center"); c.restore()
    at(480, -215)
    for i in range(4):
        for m in range(3):
            box(c, -150 + i * 76, -84 + m * 58, -80 + i * 76, -30 + m * 58, (176, 172, 166), a, 5)
    draw_text(c, res, "BLOCKS", 0, 160, 58, "label", INK, a, 0.05, "center"); c.restore()
    at(480, 95)
    for i in range(2):
        for m in range(3):
            box(c, -142 + i * 146, -100 + m * 56, -4 + i * 146, -48 + m * 56, (214, 206, 188), a, 5, 14)
            c.drawLine(-118 + i * 146, -74 + m * 56, -28 + i * 146, -74 + m * 56, paint((120, 110, 96), 0.7 * a, stroke=5))
    draw_text(c, res, "CEMENT", 0, 130, 58, "label", INK, a, 0.05, "center"); c.restore()


def truck(c, a, x, y, deg):
    """Tipper truck from above, nose pointing up at deg = 0 (520 long, 210 wide)."""
    c.save(); c.translate(x, y); c.rotate(deg)
    c.drawRoundRect(skia.Rect.MakeLTRB(-95, -245, 125, 285), 20, 20, paint((0, 0, 0), 0.4 * a, blur=16))
    for yy in (-190, 90, 180):
        for s in (-1, 1):
            box(c, s * 100 - 14, yy - 36, s * 100 + 14, yy + 36, (34, 32, 32), a, 0, 6)
    box(c, -100, -262, 100, -110, (54, 104, 160), a, 7, 26)
    box(c, -84, -240, 84, -196, (196, 222, 236), a, 5, 10)                    # windscreen
    for s in (-1, 1):
        box(c, s * 118 - 14, -216, s * 118 + 14, -190, (34, 32, 32), a, 0)     # mirrors
    box(c, -105, -96, 105, 260, (92, 96, 104), a, 7, 6)
    box(c, -84, -76, 84, 240, (206, 164, 96), a, 4, 20)
    rng = np.random.default_rng(8)
    for _ in range(60):
        c.drawCircle(rng.uniform(-72, 72), rng.uniform(-62, 226), 5, paint((140, 100, 50), 0.7 * a))
    c.restore()


def digger(c, a, x, y, deg):
    """Excavator from above: two tracks, body with cab, boom and toothed bucket in front."""
    c.save(); c.translate(x, y); c.rotate(deg)
    for s in (-1, 1):
        box(c, s * 88 - 30, -125, s * 88 + 30, 135, (48, 46, 46), a, 0, 14)
        for k in range(9):
            yy = -110 + k * 28
            c.drawLine(s * 88 - 28, yy, s * 88 + 28, yy, paint((100, 98, 96), a, stroke=6))
    box(c, -92, -70, 92, 120, YEL, a, 7, 22)
    box(c, -78, -56, -14, 34, (196, 222, 236), a, 6, 10)                       # cab roof / glass
    for k in range(3):
        c.drawLine(-60, 66 + k * 18, 66, 66 + k * 18, paint(DARK, 0.7 * a, stroke=6))
    box(c, 8, -205, 48, 20, YEL, a, 7, 10)                                    # boom
    c.drawCircle(28, -120, 11, paint(DARK, a))
    box(c, -26, -258, 82, -200, (92, 96, 104), a, 7, 8)                       # bucket
    for k in range(4):
        c.drawRect(skia.Rect.MakeXYWH(-22 + k * 28, -276, 14, 20), paint((60, 62, 66), a))
    c.restore()


def drive(u, side, y_end):
    """Road -> quarter turn -> straight in through the gate. side = -1 comes from the left. Returns x, y, heading."""
    R, y0, x0 = 260, 880, 640
    s1 = x0 - R; s2 = math.pi / 2 * R; s3 = (y0 - R) - y_end
    d = u * (s1 + s2 + s3)
    if d < s1:
        return side * (x0 - d), y0, -side * 90
    if d < s1 + s2:
        th = (d - s1) / R
        return side * (R - R * math.sin(th)), y0 - R + R * math.cos(th), -side * (90 - math.degrees(th))
    return 0, y0 - R - (d - s1 - s2), 0


def smooth(u):
    return u * u * (3 - 2 * u)


class Plan(Sheet):
    """Sample plot plan (2000 x 2200 units, scaled by k). mode picks what is shown and when."""

    def __init__(self, x, y, k, rot, t_in, mode, z=12, **kw):
        super().__init__(x, y, 2000 * k, 2200 * k, rot, t_in, z, watermark=False)
        self.k, self.mode, self.kw = k, mode, kw

    def cues(self):
        if self.t_in < 0:
            return []
        out = super().cues(); g = self.kw
        if self.mode == "wall":
            out += [("pencil", g["t_wall"], 0.7, {"dur": 0.8}), ("pop", g["t_mat"], 0.9, {}), ("pencil", g["t_bound"], 0.7, {"dur": 0.6})]
        if self.mode == "drive":
            out += [("whoosh", g["t_truck"], 1.0, {}), ("whoosh", g["t_dig"], 0.8, {}), ("pencil", g["t_gate"], 0.6, {"dur": 0.4})]
        return out

    def contents(self, c, res, t, a):
        g = self.kw
        c.save(); c.scale(self.k, self.k); c.translate(0, -30)
        ground(c, res, a)
        if self.mode in ("hook", "small"):
            compound_wall(c, a, dashed=True)
            if self.mode == "hook":
                truck(c, a, -420, 880, 90); materials(c, res, a)
        if self.mode == "wall":
            u = smooth(ramp(t, g["t_wall"], 0.85))
            compound_wall(c, 0.35 * a, dashed=True)
            if u > 0:
                compound_wall(c, a, u)
            materials(c, res, a, ease_out_back(ramp(t, g["t_mat"], 0.35)))
            v = smooth(ramp(t, g["t_bound"], 0.6))
            if v > 0:
                p = skia.Path(); p.addRect(skia.Rect.MakeLTRB(-PX - 58, PT - 58, PX + 58, PB + 58))
                c.drawPath(partial_path(p, v), paint(ORANGE, 0.4 * a, stroke=60, blur=16))
                c.drawPath(partial_path(p, v), paint(ORANGE, a, stroke=24))
        if self.mode == "drive":
            compound_wall(c, a, 1.0, open_u=1.0); materials(c, res, a)
            digger(c, a, *drive(smooth(ramp(t, g["t_dig"], 1.1)), 1, 610))
            truck(c, a, *drive(smooth(ramp(t, g["t_truck"], 1.3)), -1, -90))
            v = ease_out_cubic(ramp(t, g["t_gate"], 0.4))
            if v > 0:
                y, x = PB - 65, 158 * v
                pp = paint(ORANGE, a, stroke=26); pp.setStrokeCap(skia.Paint.kRound_Cap)
                c.drawLine(-x, y, x, y, pp)
                for s in (-1, 1):
                    c.drawLine(s * x, y, s * (x - 48), y - 44, pp); c.drawLine(s * x, y, s * (x - 48), y + 44, pp)
        c.restore()
        draw_text(c, res, "SAMPLE SKETCH  ·  NOT TO SCALE", 0, self.h / 2 - 34 * self.k, 48 * self.k, "mono", (110, 98, 86), a, 0.03, "center")


class CheckStamp(Item):
    """Big rubber stamp CHECK THIS. that slams onto the plan at t_land."""
    z = 40

    def __init__(self, x, y, w, h, rot, t_land):
        super().__init__(t_land - 0.14)
        self.x, self.y, self.w, self.h, self.rot, self.t_land = x, y, w, h, rot, t_land

    def cues(self):
        return [("slam", self.t_land, 1.0, {})]

    def shakes(self):
        return [(self.t_land, 26, 0.4)]

    def draw(self, c, res, t):
        u = ramp(t, self.t_in, 0.14)
        if u <= 0:
            return
        s = 1 + 1.3 * (1 - u) ** 1.5
        c.save(); c.translate(self.x, self.y); c.rotate(self.rot); c.scale(s, s)
        r = skia.Rect.MakeXYWH(-self.w / 2, -self.h / 2, self.w, self.h)
        c.drawRoundRect(r.makeOffset(16, 30), 40, 40, paint((0, 0, 0), 0.45 * u, blur=24))
        c.drawRoundRect(r, 40, 40, paint((248, 242, 228), 0.96 * u))
        c.drawRoundRect(r.makeInset(34, 34), 26, 26, paint(RED, u, stroke=22))
        draw_text(c, res, "CHECK THIS.", 0, self.h * 0.17, self.h * 0.5, "cond", RED, u, 0.05, "center")
        c.restore()


CORN = ((-640, -430), (640, -430), (640, 430), (-640, 430))


class SiteSketch(Sheet):
    """Sample site sketch: the plot outline with a dot at each corner."""

    def contents(self, c, res, t, a):
        tape(c, 0, -self.h / 2 + 8, 420, 100, -3, a)
        draw_text(c, res, "SITE SKETCH", -self.w / 2 + 110, -self.h / 2 + 170, 104, "label", INK, a, 0.03)
        draw_text(c, res, "(SAMPLE)", self.w / 2 - 110, -self.h / 2 + 168, 84, "cond", RED, 0.9 * a, 0.06, "right")
        c.save(); c.translate(0, 80); c.scale(0.62, 0.62)
        c.drawRect(skia.Rect.MakeLTRB(-640, -430, 640, 430), paint(INK, 0.85 * a, stroke=14))
        for x, y in CORN:
            c.drawCircle(x, y, 34, paint(INK, a))
        draw_text(c, res, "YOUR PLOT", 0, 40, 150, "marker", INK, 0.9 * a, 0.02, "center")
        c.restore()


class Pegs(Sheet):
    """The plot on site from above: a marker stone at each corner, string between them, ticks, then the first blocks."""

    def __init__(self, x, y, w, h, rot, t_in, t_string, ticks, t_wall):
        super().__init__(x, y, w, h, rot, t_in, 13, watermark=False)
        self.t_string, self.ticks, self.t_wall = t_string, ticks, t_wall

    def cues(self):
        return super().cues() + [("pencil", self.t_string, 0.7, {"dur": 0.7})] + [("tick", q, 0.8, {}) for q in self.ticks] + \
            [("tab", self.t_wall + 0.12 * i, 0.7, {}) for i in range(5)]

    def contents(self, c, res, t, a):
        c.drawRect(skia.Rect.MakeXYWH(-self.w / 2 + 60, -self.h / 2 + 60, self.w - 120, self.h - 120), paint(SOIL, 0.9 * a))
        rng = np.random.default_rng(6)
        for _ in range(150):
            c.drawCircle(rng.uniform(-900, 900), rng.uniform(-self.h / 2 + 80, self.h / 2 - 80), rng.uniform(3, 8), paint((160, 134, 96), 0.6 * a))
        p = skia.Path(); p.addRect(skia.Rect.MakeLTRB(-640, -430, 640, 430))
        g = paint(INK, 0.28 * a, stroke=8); g.setPathEffect(skia.DashPathEffect.Make([40, 30], 0)); c.drawPath(p, g)
        n = 13; bw = 1280 / n                                 # first course, inside the string along the front
        for i in range(n):
            u = ease_out_back(ramp(t, self.t_wall + 0.045 * i, 0.2)) if t >= self.t_wall + 0.045 * i else 0
            if u > 0 and i not in (5, 6, 7):                 # gap for the gate
                xx = -640 + bw * (i + 0.5)
                box(c, xx - bw / 2 * u + 3, 392 - 38 * u, xx + bw / 2 * u - 3, 392 + 32 * u, (176, 172, 166), a, 5)
        v = smooth(ramp(t, self.t_string, 0.75))
        if v > 0:
            c.drawPath(partial_path(p, v), paint(ORANGE, a, stroke=16))
        for (x, y), q in zip(CORN, self.ticks):
            box(c, x - 58, y - 58, x + 58, y + 58, (200, 194, 184), a, 8, 10)
            c.drawLine(x - 26, y, x + 26, y, paint(DARK, a, stroke=9)); c.drawLine(x, y - 26, x, y + 26, paint(DARK, a, stroke=9))
            k = ease_out_cubic(ramp(t, q, 0.25))
            if k > 0:
                sx = 1 if x < 0 else -1
                tx, ty = x + sx * 180, y + (165 if y < 0 else -185)
                c.drawCircle(tx, ty, 86 * k, paint(GREEN, a))
                m = skia.Path(); m.moveTo(tx - 38, ty + 2); m.lineTo(tx - 10, ty + 32); m.lineTo(tx + 42, ty - 34)
                w = paint((250, 246, 238), a, stroke=20); w.setStrokeCap(skia.Paint.kRound_Cap); c.drawPath(partial_path(m, k), w)
        draw_text(c, res, "ON SITE", 0, 30, 130, "label", INK, 0.85 * a, 0.06, "center")
        draw_text(c, res, "CORNER STONES + STRING", 0, 125, 58, "mono", SUB, a, 0.02, "center")


class Schedule(Sheet):
    """Sample schedule strip: bars only, no dates. The wall bar has two possible places."""

    def contents(self, c, res, t, a):
        L, T = -self.w / 2 + 90, -self.h / 2
        draw_text(c, res, "SCHEDULE", L, T + 165, 100, "label", INK, a, 0.03)
        draw_text(c, res, "(SAMPLE)", L, T + 250, 70, "cond", RED, 0.9 * a, 0.06)
        x0, x1 = L, self.w / 2 - 90
        for i, (lab, spans) in enumerate((("FOUNDATION", ((0.18, 0.46),)), ("HOUSE", ((0.40, 0.86),)), ("WALL?", ((0.0, 0.22), (0.78, 1.0))))):
            y = T + 390 + i * 215
            draw_text(c, res, lab, L, y, 62, "label", INK, a, 0.04)
            for s, e in spans:
                r = skia.Rect.MakeLTRB(x0 + (x1 - x0) * s, y + 24, x0 + (x1 - x0) * e, y + 98)
                if i < 2:
                    c.drawRect(r, paint((120, 128, 140), a))
                else:
                    c.drawRect(r, paint(ORANGE, 0.25 * a)); pp = paint(ORANGE, a, stroke=12)
                    pp.setPathEffect(skia.DashPathEffect.Make([30, 18], 0)); c.drawRect(r, pp)
            c.drawLine(x0, y + 112, x1, y + 112, paint(GREY, 0.5 * a, stroke=4))


class Bubble(Item):
    """Large paper speech bubble: GOT A QUESTION?, then an orange COMMENT IT button lands inside."""
    z = 14

    def __init__(self, x, y, w, h, t_in, t_btn):
        super().__init__(t_in)
        self.x, self.y, self.w, self.h, self.t_btn = x, y, w, h, t_btn

    def cues(self):
        return [("pop", self.t_in, 0.9, {}), ("tab", self.t_btn, 1.0, {})]

    def draw(self, c, res, t):
        s, a, lift = drop_anim(t, self.t_in, 0.4)
        if a <= 0:
            return
        W, H = self.w, self.h
        c.save(); c.translate(self.x, self.y); c.rotate(-2 + 3 * lift); c.scale(s, s)
        p = skia.Path(); p.addRoundRect(skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H), 170, 170)
        q = skia.Path(); q.moveTo(-W * 0.3, H / 2 - 30); q.lineTo(-W * 0.36, H / 2 + 330); q.lineTo(-W * 0.06, H / 2 - 30); q.close()
        p = skia.Op(p, q, skia.PathOp.kUnion_PathOp)
        sh = skia.Path(p); sh.offset(20, 44); c.drawPath(sh, paint((0, 0, 0), 0.5 * a, blur=28))
        c.save(); c.clipPath(p, True); paper_fill(c, res, skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H + 340), a); c.restore()
        c.drawPath(p, paint(DARK, 0.9 * a, stroke=14))
        draw_text(c, res, "GOT A", 0, -H / 2 + 330, 250, "marker", INK, 0.94 * a, 0.01, "center")
        draw_text(c, res, "QUESTION?", 0, -H / 2 + 620, 250, "marker", INK, 0.94 * a, 0.01, "center")
        u = ramp(t, self.t_btn, 0.3)
        if u > 0:
            k = ease_out_back(u); c.translate(0, H / 2 - 290); c.scale(k, k)
            c.drawRoundRect(skia.Rect.MakeXYWH(-560, -135, 1120, 270), 135, 135, paint(ORANGE, a))
            draw_text(c, res, "COMMENT IT", 0, 68, 190, "cond", (250, 246, 238), a, 0.06, "center")
        c.restore()


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    T_LAND = W(1, "check"); T_OUT = E(1) - 0.3
    film.add(Headline("WALL FIRST?", 0, -2960, 330, -1.5, ORANGE, t_out=T_OUT))
    film.add(Plan(0, -900, 1.32, -1.5, -1, "hook", z=9))
    film.add(CheckStamp(0, -870, 2150, 720, -7, T_LAND))
    cuts = [(len(film.items), E(1) + 0.05)]

    # L02: the wall goes round, materials safe inside, boundary clear
    Y2 = 4300
    film.add(Plan(0, Y2, 1.0, -1, L(2) - 0.15, "wall", t_wall=W(2, "wall") - 0.1, t_mat=W(2, "materials") - 0.08, t_bound=W(2, "boundary") - 0.1))
    film.add(Tag("MATERIALS INSIDE", 0, Y2 - 1420, 160, -1.5, W(2, "materials") + 0.05, rgb=DARKT, t_out=W(2, "boundary") - 0.3))
    film.add(Tag("BOUNDARY CLEAR", 0, Y2 - 1420, 160, -1.5, W(2, "boundary") + 0.1, rgb=ORANGE))
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: truck and excavator still get in through the gate
    Y3 = 9300
    film.add(Plan(0, Y3, 1.0, 0, L(3) - 0.15, "drive", t_truck=W(3, "still") - 0.05, t_dig=W(3, "get") + 0.25, t_gate=W(3, "wide") - 0.05))
    film.add(Tag("TRUCKS", -560, Y3 + 560, 100, 0, W(3, "trucks") - 0.05, rgb=DARKT, t_out=W(3, "still")))
    film.add(Tag("MACHINES", 540, Y3 + 560, 100, 0, W(3, "machines") - 0.05, rgb=DARKT, t_out=W(3, "still") + 0.1))
    film.add(Tag("WIDE ENOUGH GATE", 0, Y3 - 1420, 160, -1.5, W(3, "wide"), rgb=ORANGE))
    cuts.append((len(film.items), E(3) + 0.1))

    # L04: corners on site match the sketch, before the wall goes up
    Y4 = 14300
    film.add(SiteSketch(0, Y4 - 830, 1500, 1000, 1.2, L(4) - 0.15))
    w4 = W(4, "marked")
    film.add(Pegs(0, Y4 + 500, 1900, 1350, -0.8, L(4) - 0.05, W(4, "boundary") - 0.1, [w4 + 0.22 * i for i in range(4)], W(4, "wall") - 0.05))
    film.add(Tag("CHECK, THEN BUILD", 0, Y4 - 1660, 150, -1.5, W(4, "before") - 0.05, rgb=ORANGE))
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: ask the engineer: plot and schedule
    Y5 = 19300
    film.add(RoleCard(0, Y5 - 800, 1800, 620, -1, L(5) - 0.15, "ASK YOUR", "ENGINEER", "WHAT SUITS YOUR PLOT?"))
    film.add(Plan(-530, Y5 + 330, 0.5, -1.5, W(5, "suits") + 0.05, "small"))
    film.add(Schedule(530, Y5 + 330, 1000, 1100, 1.5, W(5, "your", 2) - 0.08, watermark=False))
    cuts.append((len(film.items), E(5) + 0.1))

    # L06: comment card
    YS = Y5 + 5200
    film.add(Bubble(0, YS, 1900, 1250, L(6) - 0.3, W(6, "comment") - 0.05))
    fade_groups(film, cuts)

    shot(0.0, 0, -1240, 1.0, rad=4400, st=0.3)
    shot(T_LAND + 0.3, 0, -1240, 1.01, rad=4400, st=0.3)
    shot(E(1) + 0.12, 0, -1230, 1.02, rad=4400, st=0.3)
    shot(L(2) + 0.35, 0, Y2 - 170, 1.4, rad=3000, st=0.35)
    shot(E(2) + 0.05, 0, Y2 - 160, 1.43, rad=3000, st=0.35)
    shot(L(3) + 0.35, 0, Y3 - 170, 1.4, rad=3000, st=0.35)
    shot(E(3) + 0.05, 0, Y3 - 160, 1.43, rad=3000, st=0.35)
    shot(L(4) + 0.35, 0, Y4 - 190, 1.25, rad=3400, st=0.35)
    shot(E(4) + 0.05, 0, Y4 - 180, 1.27, rad=3400, st=0.35)
    shot(L(5) + 0.35, 0, Y5 - 800, 1.5, rad=3000, st=0.35)
    shot(W(5, "what") - 0.05, 0, Y5 - 790, 1.52, rad=3000, st=0.35)
    shot(W(5, "suits") + 0.2, 0, Y5 - 130, 1.42, rad=3400, st=0.35)
    shot(E(5) + 0.05, 0, Y5 - 120, 1.44, rad=3400, st=0.35)
    shot(L(6) + 0.35, 0, YS - 20, 1.3, rad=2800, st=0.45)
    shot(E(6) + 0.1, 0, YS - 20, 1.34, rad=2800, st=0.45)
    shot(doc.duration, 0, YS - 750, 0.62, rad=9000, st=0.25)
    return film
