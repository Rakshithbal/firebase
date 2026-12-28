"""Shared art for the R106-R111 board reels: papers with free-form contents, material icons, plans, taps, signatures.
Placeholder documents only: no real names, brands, rates, quantities or amounts."""
import math
from qd_kit import *
from engine import ease_out_back, clamp

BLUE = (46, 104, 168)
DRAW = (30, 60, 120)
YEL = (246, 206, 46)
STEEL = (92, 98, 108)
WOOD = (150, 104, 62)


def T(c, res, s, x, y, size, font="label", rgb=INK, a=1.0, align="left", track=0.02, maxw=None, reveal=None):
    if maxw:
        w = text_width(res, s, size, font, track)
        if w > maxw:
            size *= maxw / w
    return draw_text(c, res, s, x, y, size, font, rgb, a, track, align, reveal)


def pth(pts, close=False):
    p = skia.Path(); p.moveTo(*pts[0])
    for q in pts[1:]:
        p.lineTo(*q)
    if close:
        p.close()
    return p


def ln(c, pts, rgb, wd, a=1.0, u=1.0, dash=None, close=False):
    pp = paint(rgb, a, stroke=wd); pp.setStrokeJoin(skia.Paint.kRound_Join); pp.setStrokeCap(skia.Paint.kRound_Cap)
    if dash:
        pp.setPathEffect(skia.DashPathEffect.Make(list(dash), 0)); pp.setStrokeCap(skia.Paint.kButt_Cap)
    if u > 0:
        c.drawPath(partial_path(pth(pts, close), u), pp)


def box(c, x0, y0, x1, y1, rgb, a=1.0, stroke=None, r=0):
    c.drawRoundRect(skia.Rect.MakeLTRB(x0, y0, x1, y1), r, r, paint(rgb, a, stroke=stroke))


def grow(t, t0, d=0.45):
    return ease_out_cubic(ramp(t, t0, d))


# ------------------------------------------------------------------ icons (about +-100 units)
def bag(c, a=1.0, rgb=(176, 168, 152)):
    box(c, -72, -96, 72, 96, rgb, a, r=16); box(c, -72, -96, 72, 96, DARK, a, 7, 16)
    c.drawLine(-66, -72, 66, -72, paint(DARK, 0.7 * a, stroke=5))
    box(c, -50, -30, 50, 44, (238, 232, 218), a, r=6); c.drawLine(-32, 0, 32, 0, paint(DARK, 0.7 * a, stroke=8)); c.drawLine(-32, 22, 12, 22, paint(DARK, 0.5 * a, stroke=6))


def bars(c, a=1.0):
    for k in range(4):
        y = -66 + k * 44
        c.drawLine(-100, y + 24, 100, y - 24, paint(DARK, a, stroke=27)); c.drawLine(-97, y + 23, 97, y - 23, paint(STEEL, a, stroke=17))
        for j in range(9):
            x = -84 + j * 21; yy = y - x * 0.24
            c.drawLine(x - 5, yy + 9, x + 5, yy - 9, paint(DARK, 0.8 * a, stroke=4))


def bricks(c, a=1.0):
    for r in range(4):
        y = -88 + r * 46; off = 0 if r % 2 else -34
        c.save(); c.clipRect(skia.Rect.MakeLTRB(-100, y, 100, y + 40))
        for k in range(5):
            box(c, -100 + off + k * 70, y, -36 + off + k * 70, y + 40, (176, 92, 66), a, r=4)
        c.restore()


def sand(c, a=1.0):
    p = skia.Path(); p.moveTo(-112, 84); p.quadTo(-40, -110, 6, -84); p.quadTo(60, -60, 112, 84); p.close()
    c.drawPath(p, paint((206, 170, 110), a)); c.drawPath(p, paint(DARK, a, stroke=7))
    for k in range(16):
        x = -62 + (k * 47) % 126; y = 66 - (k * 29) % 84
        c.drawCircle(x * (0.6 + 0.4 * (y + 40) / 110), y, 5, paint((140, 104, 56), a))


def tile_ic(c, a=1.0, chip=False):
    for i in range(2):
        for j in range(2):
            box(c, -94 + i * 98, -94 + j * 98, -4 + i * 98, -4 + j * 98, (206, 214, 214), a, r=4)
            box(c, -94 + i * 98, -94 + j * 98, -4 + i * 98, -4 + j * 98, DARK, a, 6, 4)


def wire(c, a=1.0):
    for r in (88, 68, 48):
        c.drawCircle(0, 0, r, paint((168, 40, 34), a, stroke=16)); c.drawCircle(0, 0, r - 8, paint(DARK, 0.5 * a, stroke=3))
    ln(c, [(88, 0), (104, 50), (96, 98)], (168, 40, 34), 16, a)


def paint_ic(c, a=1.0):
    c.drawArc(skia.Rect.MakeLTRB(-66, -118, 66, 14), 180, 180, False, paint(DARK, a, stroke=7))
    p = pth([(-80, -50), (80, -50), (66, 96), (-66, 96)], True); c.drawPath(p, paint((226, 226, 220), a)); c.drawPath(p, paint(DARK, a, stroke=7))
    c.drawOval(skia.Rect.MakeLTRB(-80, -70, 80, -30), paint((96, 140, 150), a)); c.drawOval(skia.Rect.MakeLTRB(-80, -70, 80, -30), paint(DARK, a, stroke=7))
    box(c, 22, -50, 48, 30, (96, 140, 150), a, r=12)


def tap(c, a=1.0, rgb=(176, 184, 192), style="A", drip=0.0):
    """Side view of a wall tap (about +-100). Style A: cross handle, square spout. Style B: lever handle, curved spout."""
    ink = paint(DARK, a, stroke=7)
    def part(p):
        c.drawPath(p, paint(rgb, a)); c.drawPath(p, ink)
    r = skia.Path(); r.addRect(skia.Rect.MakeLTRB(-108, -52, -84, 52)); part(r)
    if style == "A":
        part(pth([(-84, -24), (92, -24), (92, 62), (50, 62), (50, 20), (-84, 20)], True))
        r = skia.Path(); r.addRect(skia.Rect.MakeLTRB(-24, -58, 4, -24)); part(r)
        r = skia.Path(); r.addRoundRect(skia.Rect.MakeLTRB(-66, -84, 46, -58), 12, 12); part(r)
        dx, dy = 71, 62
    else:
        p = skia.Path(); p.moveTo(-84, -20); p.lineTo(10, -20); p.quadTo(96, -20, 96, 66); p.lineTo(58, 66); p.quadTo(58, 18, 6, 18); p.lineTo(-84, 18); p.close(); part(p)
        r = skia.Path(); r.addRoundRect(skia.Rect.MakeLTRB(-40, -50, 6, -20), 8, 8); part(r)
        part(pth([(-34, -50), (0, -50), (84, -92), (78, -108), (-34, -70)], True))
        dx, dy = 77, 66
    if drip > 0:
        for k in range(2):
            f = (drip + k * 0.5) % 1.0
            y = dy + 14 + 90 * f
            c.drawCircle(dx, y, 9, paint(BLUE, a * (1 - 0.5 * f))); c.drawPath(pth([(dx - 7, y - 4), (dx, y - 24), (dx + 7, y - 4)], True), paint(BLUE, a * (1 - 0.5 * f)))


def bulb(c, a=1.0, on=0.0):
    if on > 0:
        c.drawCircle(0, -20, 150, paint(YEL, 0.35 * on * a, blur=40))
    c.drawCircle(0, -24, 66, paint((250, 226, 120) if on > 0.5 else (214, 214, 208), a)); c.drawCircle(0, -24, 66, paint(DARK, a, stroke=7))
    box(c, -30, 40, 30, 92, STEEL, a, r=8); box(c, -30, 40, 30, 92, DARK, a, 7, 8)


def bolt(c, a=1.0, rgb=(52, 36, 22)):
    c.drawPath(pth([(22, -110), (-58, 14), (-8, 14), (-24, 110), (58, -22), (8, -22)], True), paint(rgb, a))


ICON = dict(bag=bag, bars=bars, bricks=bricks, sand=sand, tile=tile_ic, wire=wire, paint=paint_ic, tap=tap, bulb=bulb, bolt=bolt)


def icon(c, name, x, y, s=1.0, a=1.0, **k):
    c.save(); c.translate(x, y); c.scale(s, s); ICON[name](c, a, **k); c.restore()


# ------------------------------------------------------------------ bigger drawings
def house_plan(c, res, a, W, H, u=1.0, hot=None, hot_u=0.0, extra=None, extra_u=0.0, names=True):
    """A small floor plan (4 rooms, doors, windows) in a W x H box centred on the origin. No sizes.
    hot='wall': one inner wall washed orange. extra='window'|'wall': a change drawn in orange."""
    c.save(); c.scale(W / 1000, H / 700)
    wl = lambda pts, k=1.0: ln(c, pts, DRAW, 22, a, clamp(u * 1.5 - k * 0.5 + 0.0) if u < 1 else 1)
    wl([(-480, -330), (480, -330), (480, 330), (110, 330)], 0); wl([(-10, 330), (-480, 330), (-480, -330)], 0)
    wl([(40, -330), (40, -120)], .5); wl([(40, 0), (40, 80), (480, 80)], .5); wl([(-480, 40), (-200, 40)], .5); wl([(-90, 40), (40, 40)], .5)
    if u > 0.6:
        k = min(1, (u - 0.6) / 0.4) * a
        for (x, y, st, ex, ey) in ((-10, 330, 180, -10, 210), (40, -120, 90, -80, -120), (-200, 40, 0, -200, 150)):
            c.drawLine(x, y, ex, ey, paint(DRAW, 0.8 * k, stroke=7))
        for (x0, y0, x1, y1) in ((-380, -330, -220, -330), (180, -330, 340, -330), (480, 150, 480, 270)):
            c.drawLine(x0, y0, x1, y1, paint((226, 234, 242), k, stroke=24)); c.drawLine(x0, y0, x1, y1, paint(DRAW, k, stroke=6))
            if y0 == y1:
                c.drawLine(x0, y0 - 11, x0, y0 + 11, paint(DRAW, k, stroke=8)); c.drawLine(x1, y0 - 11, x1, y0 + 11, paint(DRAW, k, stroke=8))
        if names:
            c.save(); c.scale(1, (W / 1000) / (H / 700))
            f = (H / 700) / (W / 1000)
            for nm, x, y in (("BEDROOM", -225, -130), ("KITCHEN", 270, -130), ("HALL", -225, 215), ("BATH", 270, 225)):
                T(c, res, nm, x, y * f, 46, "label", DRAW, 0.85 * k, "center", 0.05)
            c.restore()
    if hot and hot_u > 0:
        ln(c, [(-480, -330), (-480, 330)], ORANGE, 40, 0.95 * a, hot_u)
    if extra and extra_u > 0:
        if extra == "window":
            ln(c, [(480, -210), (480, -30)], ORANGE, 40, a, extra_u)
        else:
            ln(c, [(-345, 40), (-345, 330)], ORANGE, 32, a, extra_u)
    c.restore()


def sheet_blue(c, W, H, a):
    c.drawRect(skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H), paint((206, 222, 236), 0.5 * a))


def sign(c, x, y, w, u, a=1.0, seed=1, rgb=(26, 40, 110)):
    """Handwritten signature squiggle (not a readable name), drawn on 0..u."""
    if u <= 0:
        return
    p = skia.Path(); p.moveTo(x, y)
    n = 9
    for k in range(n):
        x0 = x + w * (k + 0.5) / n; x1 = x + w * (k + 1) / n
        h = (95, 40, 70, 30, 60, 26, 48, 22, 18)[(k + seed) % n] * min(1, w / 520)
        p.cubicTo(x0 - w * 0.02, y - h * 1.5, x0 + w * 0.05, y - h * 1.2, x0, y + (12 if k % 3 else 46)); p.quadTo(x0 + w * 0.02, y + 6, x1, y - 6)
    pp = paint(rgb, 0.95 * a, stroke=13); pp.setStrokeCap(skia.Paint.kRound_Cap); pp.setStrokeJoin(skia.Paint.kRound_Join)
    c.drawPath(partial_path(p, u), pp)


def pen(c, x, y, a=1.0, rot=0, s=1.0):
    """Pen with its nib at (x, y)."""
    c.save(); c.translate(x, y); c.rotate(-52 + rot); c.scale(s, s)
    c.drawRoundRect(skia.Rect.MakeXYWH(70, 12, 560, 60), 30, 30, paint((0, 0, 0), 0.35 * a, blur=14))
    c.drawPath(pth([(0, 0), (90, -30), (90, 30)], True), paint((198, 176, 110), a))
    box(c, 84, -34, 600, 34, (28, 42, 92), a, r=24); box(c, 380, -36, 402, 36, (198, 176, 110), a); box(c, 420, -48, 580, -34, (198, 176, 110), a, r=6)
    c.restore()


def tape_measure(c, x, y, L, a=1.0, h=110):
    c.drawRect(skia.Rect.MakeXYWH(x + 6, y + 16, L, h), paint((0, 0, 0), 0.35 * a, blur=10))
    box(c, x, y, x + L, y + h, (242, 200, 40), a); box(c, x, y, x + L, y + h, (150, 116, 20), a, 5)
    k, xx = 0, x + 24
    while xx < x + L - 8:
        c.drawLine(xx, y, xx, y + h * (0.62 if k % 10 == 0 else 0.42 if k % 5 == 0 else 0.25), paint((30, 26, 20), 0.9 * a, stroke=7 if k % 10 == 0 else 4)); xx += 28; k += 1


def brick_wall(c, a, x0, y0, x1, y1, bw=120, bh=50):
    c.save(); c.clipRect(skia.Rect.MakeLTRB(x0, y0, x1, y1)); box(c, x0, y0, x1, y1, (206, 190, 170), a)
    r, y = 0, y1
    while y > y0 - bh:
        xx = x0 - (bw / 2 if r % 2 else 0)
        while xx < x1:
            box(c, xx + 4, y - bh + 4, xx + bw - 4, y - 4, (176, 104, 78) if (int(xx) + r * 7) % 5 else (156, 88, 64), a, r=3); xx += bw
        y -= bh; r += 1
    c.restore()


def magnifier(c, res, x, y, r, a, inner=None):
    c.save(); c.translate(x, y)
    c.save(); c.rotate(48)
    box(c, r + 6, -34, r + 420, 34, WOOD, a, r=30); box(c, r + 6, -34, r + 420, 34, DARK, a, 8, 30); c.restore()
    c.drawCircle(14, 34, r, paint((0, 0, 0), 0.3 * a, blur=22))
    if inner:
        p = skia.Path(); p.addCircle(0, 0, r); c.save(); c.clipPath(p, True); inner(c); c.restore()
    c.drawCircle(0, 0, r, paint((190, 220, 240), 0.14 * a)); c.drawCircle(0, 0, r, paint(DARK, a, stroke=34)); c.drawCircle(0, 0, r, paint((180, 180, 186), a, stroke=14))
    c.restore()


def head(c, res, W, H, a, title, size=170, y=None, x=None, note="SAMPLE  ·  FOR ILLUSTRATION  ·  NOT A REAL DOCUMENT", nsize=62):
    """Title + red SAMPLE line + a double rule at the top of a sheet; returns the y under the rule."""
    L = -W / 2 + 130 if x is None else x; y = -H / 2 + 250 if y is None else y
    T(c, res, title, L, y, size, "label", INK, a, maxw=W - 260)
    T(c, res, note, L, y + 100, nsize, "cond", RED, 0.9 * a, track=0.06, maxw=W - 260)
    c.drawLine(L, y + 145, -L, y + 145, paint(INK, 0.8 * a, stroke=8)); c.drawLine(L, y + 164, -L, y + 164, paint(INK, 0.5 * a, stroke=3))
    return y + 164


def greek(c, x0, x1, y, a, n=2, gap=70, wd=18, seed=3):
    rng = np.random.default_rng(seed)
    for k in range(n):
        c.drawLine(x0, y + k * gap, x0 + (x1 - x0) * rng.uniform(0.6, 0.98), y + k * gap, paint(GREY, 0.5 * a, stroke=wd))


# ------------------------------------------------------------------ items
class Paper(Sheet):
    """A sheet whose contents are drawn by fn(c, res, t, a, W, H) in local coords. pre=True: on the desk from frame 0.
    t_land: slides up from below and slams at that time (the hook slam). snd: extra cues [(type, t, gain, {})]."""

    def __init__(self, x, y, w, h, rot, t_in, fn, z=None, t_land=None, pre=False, tapes=True, tint=None, snd=(), pin=False):
        super().__init__(x, y, w, h, rot, -1 if pre else t_in, z, watermark=False)
        self.fn, self.t_land, self.pre, self.tapes, self.tint, self.snd, self.pin = fn, t_land, pre, tapes, tint, list(snd), pin

    def cues(self):
        if self.t_land is not None:
            return [("paper_slide", self.t_in, 1.0, {}), ("slam", self.t_land, 1.0, {})] + self.snd
        return ([] if self.pre else [("pop", self.t_in, 0.8, {})]) + self.snd

    def shakes(self):
        return [(self.t_land, 26, 0.4)] if self.t_land is not None else []

    def pose(self, t):
        if self.pre:
            return 0.0, 1.0, 1.0, 0.0
        if self.t_land is None:
            return super().pose(t)
        u = ramp(t, self.t_in, self.t_land - self.t_in); e = min(1.0, u ** 1.6) if u < 1 else 1.0
        return 3900 * (1 - e), 1.0, ramp(t, self.t_in, 0.05), 0.25 * (1 - e)

    def contents(self, c, res, t, a):
        W, H = self.w, self.h
        if self.tint:
            c.drawRect(skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H), paint(self.tint[0], self.tint[1] * a))
        self.fn(c, res, t, a, W, H)
        if self.pin:
            draw_pin(c, 0, -H / 2 + 60, r=40, a=a)
        elif self.tapes:
            tape(c, 0, -H / 2 + 6, min(520, W * 0.3), 110, -3, a)


class Art(Item):
    """An object on the desk drawn by fn(c, res, t, a); drops in at t_in (anim='drop'), fades in ('fade') or is just there ('none')."""
    z = 40

    def __init__(self, x, y, t_in, fn, z=None, anim="drop", rot=0, snd=()):
        super().__init__(t_in, None, z)
        self.x, self.y, self.fn, self.anim, self.rot, self.snd = x, y, fn, anim, rot, list(snd)

    def cues(self):
        return self.snd

    def draw(self, c, res, t):
        s, a, lift = drop_anim(t, self.t_in, 0.4) if self.anim == "drop" else (1, ramp(t, self.t_in, 0.25), 0) if self.anim == "fade" else (1, 1, 0)
        if a <= 0:
            return
        c.save(); c.translate(self.x, self.y); c.rotate(self.rot); c.scale(s, s); self.fn(c, res, t, a); c.restore()


def role(x, y, t_in, l2, sub, glyph, W=2100, H=640, rot=-1.5, z=13):
    """Kraft card naming a role with an object glyph (no person)."""
    def fn(c, res, t, a, W, H):
        glyph(c, res, a, -W / 2 + 310, 10)
        T(c, res, "YOUR", -W / 2 + 610, -95, 120, "cond", (52, 36, 22), 0.92 * a, track=0.06)
        T(c, res, l2, -W / 2 + 610, 70, 175, "cond", (52, 36, 22), 0.95 * a, track=0.05, maxw=W - 720)
        T(c, res, sub, -W / 2 + 610, 195, 74, "mono", (70, 50, 32), 0.9 * a, maxw=W - 720)
    return Paper(x, y, W, H, rot, t_in, fn, z=z, tapes=False, pin=True, tint=((176, 136, 86), 0.62))


def g_ruler(c, res, a, x, y):
    """Set square + pencil."""
    c.save(); c.translate(x, y); ink = paint((52, 36, 22), 0.9 * a, stroke=20); ink.setStrokeJoin(skia.Paint.kRound_Join)
    c.drawPath(pth([(-170, 170), (170, 170), (-170, -190)], True), ink); c.drawPath(pth([(-105, 110), (30, 110), (-105, -35)], True), paint((52, 36, 22), 0.9 * a, stroke=14))
    c.save(); c.translate(90, -40); c.rotate(-50); box(c, -150, -26, 130, 26, (52, 36, 22), 0.9 * a); c.drawPath(pth([(-150, -26), (-215, 0), (-150, 26)], True), paint((52, 36, 22), 0.9 * a)); c.restore()
    c.restore()


def quote_fn(rows, det_hot=None, title="QUOTATION", top=0.0):
    """Big readable SAMPLE quote: rows of (icon, item, detail, blank?). det_hot(c, res, t, a, i, x0, y, x1) draws marks on a detail."""
    def fn(c, res, t, a, W, H):
        y0 = head(c, res, W, H, a, title, 190)
        n = len(rows); step = (H / 2 - 70 - y0) / n
        for i, (ic, item, det) in enumerate(rows):
            y = y0 + step * (i + 0.5)
            if ic:
                icon(c, ic, -W / 2 + 250, y, min(1.35, step / 260), a)
            T(c, res, item, -W / 2 + 430, y + 42, 120, "label", INK, a)
            xd = W * 0.06
            if det_hot:
                det_hot(c, res, t, a, i, xd, y + 42, W / 2 - 130)
            T(c, res, det, xd, y + 42, 122, "mono", INK, 0.95 * a, track=0, maxw=W / 2 - 130 - xd)
            if i < n - 1:
                c.drawLine(-W / 2 + 130, y + step / 2, W / 2 - 130, y + step / 2, paint(GREY, 0.45 * a, stroke=4))
    return fn


def save_card(film, W, L, E, YS, lines, n=6):
    film.add(Sticky(0, YS, 1700, -2, L(n) - 0.35, lines))
    film.add(Bookmark(690, YS - 900, 180, 470, W(n, "save") + 0.05))


def cam_save(shot, doc, L, E, YS, n=6):
    shot(L(n) + 0.35, 0, YS - 100, 1.25, rad=2600, st=0.45)
    shot(E(n) + 0.1, 0, YS - 100, 1.3, rad=2600, st=0.45)
    shot(doc.duration, 0, YS - 750, 0.62, rad=9000, st=0.25)


def cam_hook(shot, L, E):
    shot(0.0, 0, -1240, 1.0, rad=4600, st=0.25)
    shot(E(1) + 0.18, 0, -1225, 1.02, rad=4600, st=0.25)


def hold(shot, L, E, n, y, z=1.5, rad=3400):
    shot(L(n) + 0.35, 0, y, z, rad=rad, st=0.3)
    shot(E(n) + 0.05, 0, y + 10, z * 1.02, rad=rad, st=0.3)
