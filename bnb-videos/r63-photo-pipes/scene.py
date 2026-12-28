"""R63 · Site Check · "Photograph the pipes before the plaster". cinematic-film engine (Skia), document-board look
(cork desk for the hook, dark desk after), built on R52. One slam: the phone lands on "phone".
Illustrated photos only: no brands, no numbers (the tape shows ticks, no figures)."""
import math
from qd_kit import *
from engine import ease_out_back

BLUE = (46, 104, 168)          # water pipe
COND = (70, 70, 74)            # wire conduit
PHONE = (28, 26, 30)


def wall_art(c, res, a, W, H, pu=1.0, cu=1.0):
    """Raw brick wall (before plaster) filling a W x H box centred on the origin, with chased pipes and conduits.
    pu / cu: how far the pipes / conduits are drawn (0..1). World layout in a 1000 x 800 unit wall, scaled to the box."""
    c.save(); c.clipRect(skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H))
    c.drawRect(skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H), paint((168, 120, 96), a))
    sx, sy = W / 1000, H / 800
    c.save(); c.scale(sx, sy)
    mort = paint((206, 190, 170), 0.85 * a, stroke=6)
    for r in range(0, 21):
        y = -400 + r * 40
        c.drawLine(-500, y, 500, y, mort)
        off = 0 if r % 2 else 45
        for k in range(-6, 7):
            x = k * 90 + off
            c.drawLine(x, y, x, y + 40, mort)
    for k in range(18):                 # a few darker bricks for texture
        x = -470 + (k * 137) % 940; y = -390 + (k * 211) % 760
        c.drawRect(skia.Rect.MakeXYWH(x, y - (y + 400) % 40, 84, 34), paint((140, 96, 76), 0.35 * a))
    # chased grooves (lighter cement) under pipes and conduits
    def run(pts, rgb, wd, u):
        p = skia.Path(); p.moveTo(*pts[0])
        for q in pts[1:]:
            p.lineTo(*q)
        g = paint((198, 188, 176), 0.9 * a, stroke=wd + 26); g.setStrokeJoin(skia.Paint.kRound_Join)
        c.drawPath(partial_path(p, u), g)
        pp = paint(rgb, a, stroke=wd); pp.setStrokeJoin(skia.Paint.kRound_Join); pp.setStrokeCap(skia.Paint.kRound_Cap)
        c.drawPath(partial_path(p, u), pp)
    # water pipe: in from the left, up, elbow, across to a tee, down to a tap point
    if pu > 0:
        run([(-520, 250), (-160, 250), (-160, -120), (260, -120), (260, 120)], BLUE, 30, pu)
        run([(260, -120), (520, -120)], BLUE, 30, max(0, pu * 1.6 - 0.6))
        if pu > 0.55:
            k = min(1, (pu - 0.55) / 0.3)
            for (x, y) in ((-160, 250), (-160, -120), (260, -120)):      # fittings at the turns and the join
                c.drawCircle(x, y, 26 * k, paint((34, 78, 130), a))
            c.drawCircle(260, 120, 22 * k, paint((200, 200, 204), a)); c.drawCircle(260, 120, 22 * k, paint((40, 40, 44), a, stroke=5))
    # wire conduits: from the ceiling down to a switch box, and one across
    if cu > 0:
        run([(-330, -420), (-330, 60)], COND, 18, cu)
        run([(-330, -280), (110, -280), (110, -420)], COND, 18, max(0, cu * 1.4 - 0.4))
        if cu > 0.8:
            k = min(1, (cu - 0.8) / 0.2)
            r = skia.Rect.MakeXYWH(-385, 60, 110, 130)
            c.drawRect(r, paint((90, 90, 96), a * k)); c.drawRect(r, paint((40, 40, 44), a * k, stroke=6))
    c.restore(); c.restore()


class Phone(Item):
    """A phone (screen = camera view of the raw wall) that slides up from below and lands on the slam word."""
    z = 30

    def __init__(self, x, y, w, h, rot, t_in, t_land):
        super().__init__(t_in)
        self.x, self.y, self.w, self.h, self.rot, self.t_land = x, y, w, h, rot, t_land

    def bounds(self, res):
        r = max(self.w, self.h) + 600
        return skia.Rect.MakeLTRB(self.x - r, self.y - r, self.x + r, self.y + r + 4000)

    def cues(self):
        return [("paper_slide", self.t_in, 0.8, {}), ("slam", self.t_land, 1.0, {}), ("shutter", self.t_land + 0.35, 1.0, {})]

    def shakes(self):
        return [(self.t_land, 26, 0.4)]

    def draw(self, c, res, t):
        u = ramp(t, self.t_in, self.t_land - self.t_in)
        e = min(1.0, u ** 1.6)
        dy = 3900 * (1 - e)
        a = ramp(t, self.t_in, 0.05)
        if a <= 0:
            return
        W, H = self.w, self.h
        c.save(); c.translate(self.x, self.y + dy); c.rotate(self.rot)
        body = skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H)
        c.drawRoundRect(body.makeOffset(30, 60), 150, 150, paint((0, 0, 0), 0.55 * a, blur=40))
        c.drawRoundRect(body, 150, 150, paint(PHONE, a))
        c.drawRoundRect(body, 150, 150, paint((90, 88, 96), a, stroke=14))
        scr = skia.Rect.MakeXYWH(-W / 2 + 60, -H / 2 + 200, W - 120, H - 520)
        c.save(); c.translate(scr.centerX(), scr.centerY())
        wall_art(c, res, a, scr.width(), scr.height(), 1.0, 1.0)
        c.restore()
        # viewfinder corner brackets + grid
        g = paint((255, 255, 255), 0.55 * a, stroke=5)
        for k in (1, 2):
            c.drawLine(scr.left() + scr.width() * k / 3, scr.top(), scr.left() + scr.width() * k / 3, scr.bottom(), g)
            c.drawLine(scr.left(), scr.top() + scr.height() * k / 3, scr.right(), scr.top() + scr.height() * k / 3, g)
        br = paint((255, 255, 255), 0.95 * a, stroke=16)
        L_, T_, R_, B_ = scr.left() + 50, scr.top() + 50, scr.right() - 50, scr.bottom() - 50
        for (x, y, dx, dy2) in ((L_, T_, 1, 1), (R_, T_, -1, 1), (L_, B_, 1, -1), (R_, B_, -1, -1)):
            c.drawLine(x, y, x + 150 * dx, y, br); c.drawLine(x, y, x, y + 150 * dy2, br)
        # flash after landing (the photo is taken)
        fl = ramp(t, self.t_land + 0.3, 0.06) * (1 - ramp(t, self.t_land + 0.36, 0.35))
        if fl > 0:
            c.drawRect(scr, paint((255, 255, 255), 0.85 * fl * a))
        c.drawCircle(0, H / 2 - 160, 95, paint((246, 244, 240), a)); c.drawCircle(0, H / 2 - 160, 118, paint((246, 244, 240), a, stroke=10))
        c.drawRoundRect(skia.Rect.MakeXYWH(-120, -H / 2 + 80, 240, 50), 25, 25, paint((10, 10, 12), a))
        c.restore()


class WallPhoto(Sheet):
    """A printed photo (white border) of the raw wall. view=(cx, cy, zoom) in the 1000x800 wall units picks a close-up.
    t_p / t_c: when the pipes / conduits draw on (None = already there). tape_t: a tape measure laid across the photo."""

    def __init__(self, x, y, w, h, rot, t_in, z=None, view=(0, 0, 1.0), t_p=None, t_c=None, note=None, tape_t=None):
        super().__init__(x, y, w, h, rot, t_in, z, watermark=False)
        self.view, self.t_p, self.t_c, self.note, self.tape_t = view, t_p, t_c, note, tape_t

    def cues(self):
        out = [("pop", self.t_in, 0.8, {}), ("shutter", self.t_in + 0.05, 0.7, {})]
        if self.tape_t is not None:
            out.append(("tape", self.tape_t, 1.0, {}))
        return out

    def photo_rect(self):
        W, H = self.w, self.h
        return skia.Rect.MakeXYWH(-W / 2 + 70, -H / 2 + 70, W - 140, H - 140 - (230 if self.note else 0))

    def contents(self, c, res, t, a):
        r = self.photo_rect()
        pu = 1.0 if self.t_p is None else ease_out_cubic(ramp(t, self.t_p, 0.9))
        cu = 1.0 if self.t_c is None else ease_out_cubic(ramp(t, self.t_c, 0.8))
        cx, cy, zm = self.view
        c.save(); c.clipRect(r); c.translate(r.centerX(), r.centerY())
        c.scale(zm, zm); c.translate(-cx * r.width() / 1000, -cy * r.height() / 800)
        wall_art(c, res, a, r.width(), r.height(), pu, cu)
        c.restore()
        c.drawRect(r, paint((0, 0, 0), 0.25 * a, stroke=4))
        if self.tape_t is not None:
            u = ease_out_cubic(ramp(t, self.tape_t, 0.45))
            if u > 0:
                ty = r.bottom() - r.height() * 0.2
                tw = r.width() * 1.04 * u
                c.save(); c.translate(r.left() - 20, ty); c.rotate(-4)
                c.drawRect(skia.Rect.MakeXYWH(10, 22, tw, 150), paint((0, 0, 0), 0.35 * a, blur=12))
                c.drawRect(skia.Rect.MakeXYWH(0, 0, tw, 150), paint((242, 200, 40), a))
                c.drawRect(skia.Rect.MakeXYWH(0, 0, tw, 150), paint((150, 116, 20), a, stroke=5))
                k = 0; x = 30
                while x < tw - 10:
                    ln = 95 if k % 10 == 0 else (65 if k % 5 == 0 else 38)
                    c.drawLine(x, 0, x, ln, paint((30, 26, 20), 0.9 * a, stroke=8 if k % 10 == 0 else 5))
                    x += 34; k += 1
                c.restore()
        if self.note:
            draw_text(c, res, self.note, 0, self.h / 2 - 95, 120, "marker", (40, 36, 40), 0.9 * a, 0.01, "center")


class Folder(Item):
    """A kraft folder with room tabs that pop up one by one, and photo prints peeking out."""
    z = 14

    def __init__(self, x, y, w, h, rot, t_in, tabs):
        super().__init__(t_in)
        self.x, self.y, self.w, self.h, self.rot, self.tabs = x, y, w, h, rot, tabs

    def bounds(self, res):
        r = max(self.w, self.h) + 600
        return skia.Rect.MakeLTRB(self.x - r, self.y - r, self.x + r, self.y + r)

    def cues(self):
        return [("pop", self.t_in, 0.9, {})] + [("tab", tt, 0.8, {}) for _, tt in self.tabs]

    def draw(self, c, res, t):
        s, a, lift = drop_anim(t, self.t_in, 0.45)
        if a <= 0:
            return
        W, H = self.w, self.h
        c.save(); c.translate(self.x, self.y); c.rotate(self.rot + 3 * lift); c.scale(s, s)
        back = skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H)
        c.drawRect(back.makeOffset(24, 50 + 60 * lift), paint((0, 0, 0), 0.55 * a, blur=30))
        # tabs on the back flap
        n = len(self.tabs); tw = (W - 100) / n
        for i, (lab, tt) in enumerate(self.tabs):
            u = ease_out_back(ramp(t, tt, 0.3)) if t >= tt else 0
            if u <= 0:
                continue
            x0 = -W / 2 + 50 + i * tw
            rr = skia.Rect.MakeXYWH(x0 + 10, -H / 2 - 420 * u, tw - 20, 470)
            c.drawRoundRect(rr, 24, 24, paint((200, 164, 118), a))
            c.drawRoundRect(rr, 24, 24, paint((120, 92, 60), a, stroke=5))
            draw_text(c, res, lab, x0 + tw / 2, -H / 2 - 420 * u + 120, 86, "label", DARK, a * min(1, u), 0.03, "center")
        c.drawRect(back, paint((196, 160, 112), a))
        # photos peeking out
        for i, (dx, rt) in enumerate(((-420, -6), (60, 4), (480, -3))):
            c.save(); c.translate(dx, -H / 2 + 230); c.rotate(rt)
            pr = skia.Rect.MakeXYWH(-330, -260, 660, 520)
            c.drawRect(pr, paint((246, 242, 234), a))
            c.save(); c.translate(0, -20); wall_art(c, res, a, 600, 440, 1.0, 1.0); c.restore()
            c.restore()
        front = skia.Rect.MakeXYWH(-W / 2, -H / 2 + 260, W, H - 260)
        c.drawRect(front.makeOffset(0, -14), paint((0, 0, 0), 0.25 * a, blur=14))
        c.drawRect(front, paint((214, 180, 132), a))
        c.drawRect(front, paint((140, 108, 70), a, stroke=6))
        draw_text(c, res, "SITE PHOTOS", 0, front.top() + 420, 190, "cond", DARK, 0.9 * a, 0.06, "center")
        draw_text(c, res, "BEFORE PLASTER", 0, front.top() + 600, 110, "mono", (90, 70, 50), 0.9 * a, 0.04, "center")
        c.restore()


class Drill(Item):
    """Flat power-drill glyph (body, grip, bit) that slides in from the right at t_in."""
    z = 40

    def __init__(self, x, y, s, t_in):
        super().__init__(t_in)
        self.x, self.y, self.s = x, y, s

    def cues(self):
        return [("slide", self.t_in, 0.7, {})]

    def draw(self, c, res, t):
        u = ease_out_cubic(ramp(t, self.t_in, 0.45))
        if u <= 0:
            return
        c.save(); c.translate(self.x + 900 * (1 - u), self.y); c.scale(self.s, self.s)
        ink = paint(DARK, u, stroke=10)
        c.drawRoundRect(skia.Rect.MakeXYWH(-40, 40, 640, 290).makeOffset(20, 40), 60, 60, paint((0, 0, 0), 0.4 * u, blur=20))
        body = skia.Rect.MakeXYWH(-40, 40, 640, 240)
        c.drawRoundRect(body, 70, 70, paint((60, 64, 70), u)); c.drawRoundRect(body, 70, 70, ink)
        grip = skia.Path(); grip.moveTo(380, 270); grip.lineTo(520, 270); grip.lineTo(560, 640); grip.lineTo(400, 640); grip.close()
        c.drawPath(grip, paint((60, 64, 70), u)); c.drawPath(grip, ink)
        c.drawRect(skia.Rect.MakeXYWH(330, 620, 300, 110), paint((40, 42, 46), u))
        c.drawRect(skia.Rect.MakeXYWH(-160, 110, 120, 100), paint((150, 150, 156), u)); c.drawRect(skia.Rect.MakeXYWH(-160, 110, 120, 100), ink)
        c.drawLine(-160, 160, -460, 160, paint((170, 170, 176), u, stroke=26))
        c.restore()


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    T_LAND = W(1, "phone"); T_OUT = T_LAND + 0.1
    film.add(Headline("PHOTO BEFORE", 0, -2960, 280, -1.5, ORANGE, t_out=T_OUT))
    film.add(Headline("PLASTER.", 110, -2530, 230, 1.2, DARKT, t_out=T_OUT))
    film.add(WallPhoto(-60, -560, 2700, 2050, -4, -1, z=9))          # raw wall already on the desk (nothing empty at 0 s)
    film.add(Phone(560, -430, 1250, 2300, 5, T_LAND - 0.6, T_LAND))
    cuts = [(len(film.items), E(1) + 0.05)]

    # L02: every wall with pipes and conduits
    Y2 = 4300
    film.add(WallPhoto(0, Y2, 2000, 1900, -1.5, L(2) - 0.15, z=12, t_p=W(2, "pipes") - 0.1, t_c=W(2, "conduits") - 0.1,
                       note="KITCHEN · WALL A"))
    film.add(Tag("EVERY WALL", 0, Y2 - 1260, 190, -2, W(2, "every") - 0.05, rgb=ORANGE))
    film.add(Tag("PIPES", -560, Y2 + 400, 105, 0, W(2, "pipes") + 0.35, rgb=BLUE))
    film.add(Tag("CONDUITS", -110, Y2 - 610, 105, 0, W(2, "conduits") + 0.35, rgb=COND))
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: whole wall, then close where pipes turn or join
    Y3 = 9300
    film.add(WallPhoto(-40, Y3 - 760, 1800, 1350, -1.5, L(3) - 0.15, z=12))
    film.add(Tag("WHOLE WALL", -480, Y3 - 1390, 110, -2, W(3, "whole") - 0.05, rgb=DARKT))
    film.add(WallPhoto(40, Y3 + 760, 1800, 1350, 1.5, W(3, "close") - 0.2, z=13, view=(50, -120, 2.0)))
    film.add(Tag("CLOSE UP", 520, Y3 + 130, 110, 2, W(3, "close") + 0.1, rgb=DARKT))
    film.add(PenMark("ellipse", 40 - 697, Y3 + 760 - 18, 470, 470, t_in=W(3, "turn") - 0.1, dur=0.5, width=26, seed=5, rgb=ORANGE))
    film.add(PenMark("ellipse", 40 + 697, Y3 + 760 + 18, 470, 470, t_in=W(3, "join") - 0.05, dur=0.45, width=26, seed=8, rgb=ORANGE))
    cuts.append((len(film.items), E(3) + 0.1))

    # L04: keep a tape in the frame
    Y4 = 14300
    film.add(WallPhoto(0, Y4, 2000, 1900, 1.5, L(4) - 0.15, z=12, view=(0, 0, 1.3), tape_t=W(4, "tape") - 0.05))
    film.add(Tag("TAPE IN THE FRAME", 0, Y4 - 1260, 170, -2, W(4, "frame") - 0.1, rgb=ORANGE))
    film.add(PenMark("ellipse", -402, Y4 + 554, 440, 360, t_in=W(4, "where") - 0.1, dur=0.5, width=26, seed=4, rgb=(252, 248, 240)))   # where the tape meets the pipe
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: one folder, room by room; a drill will thank you
    Y5 = 19300
    tabs = [("KITCHEN", W(5, "room") - 0.05), ("BATH", W(5, "by") - 0.05), ("BEDROOM", W(5, "room", 1) - 0.05),
            ("HALL", W(5, "room", 1) + 0.2)]
    film.add(Folder(0, Y5 - 300, 2300, 1700, -1, L(5) - 0.15, tabs))
    film.add(Drill(560, Y5 + 480, 0.95, W(5, "drill") - 0.25))
    film.add(Tag("CHECK BEFORE YOU DRILL", -420, Y5 + 820, 120, -2, W(5, "drill") + 0.05, rgb=ORANGE))
    cuts.append((len(film.items), E(5) + 0.1))

    # L06: save card
    YS = Y5 + 5200
    film.add(Sticky(0, YS, 1700, -2, L(6) - 0.35, [("SAVE THIS", -260, 215), ("BEFORE", 20, 190), ("PLASTERING", 270, 175)]))
    film.add(Bookmark(690, YS - 900, 180, 470, W(6, "save") + 0.05))
    fade_groups(film, cuts)

    shot(0.0, 0, -1240, 1.0, rad=4400, st=0.3)
    shot(T_LAND + 0.3, 0, -1240, 1.01, rad=4400, st=0.3)
    shot(T_OUT + 0.62, 0, -1220, 1.02, rad=4400, st=0.3)
    shot(L(2) + 0.45, 0, Y2 - 200, 1.5, rad=3000, st=0.35)
    shot(E(2) + 0.05, 0, Y2 - 190, 1.53, rad=3000, st=0.35)
    shot(L(3) + 0.35, 0, Y3 - 820, 1.6, rad=3000, st=0.35)              # whole wall fills the frame first
    shot(W(3, "close") - 0.45, 0, Y3 - 810, 1.62, rad=3000, st=0.35)
    shot(W(3, "close") + 0.2, 0, Y3 - 57, 1.25, rad=3600, st=0.35)
    shot(E(3) + 0.05, 0, Y3 - 50, 1.27, rad=3600, st=0.35)
    shot(L(4) + 0.35, 0, Y4 - 200, 1.5, rad=3000, st=0.35)
    shot(E(4) + 0.05, 0, Y4 - 190, 1.53, rad=3000, st=0.35)
    shot(L(5) + 0.35, 0, Y5 - 240, 1.3, rad=3400, st=0.35)
    shot(E(5) + 0.05, 0, Y5 - 230, 1.33, rad=3400, st=0.35)
    shot(L(6) + 0.35, 0, YS - 100, 1.25, rad=2600, st=0.45)
    shot(E(6) + 0.1, 0, YS - 100, 1.3, rad=2600, st=0.45)
    shot(doc.duration, 0, YS - 750, 0.62, rad=9000, st=0.25)
    return film
