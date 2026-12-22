"""R33 · Paper Trail · "3 sale-deed red flags". cinematic-film engine (Skia), document-board look (cork desk), built on the
R04 / R31 / R32 reels.

One continuous camera over a desk of SAMPLE papers, top to bottom:
  hook (3 RED FLAGS headline over a plot sketch; the SALE DEED slides up and lands on "deed": the film's one slam)
  -> flag 1: deed measurements vs the plot and the other papers -> flag 2: survey number on the deed vs the khata and the
  conversion order -> flag 3: a gap in the chain of earlier deeds -> any one = STOP AND ASK -> every paper to YOUR ADVOCATE
  first -> bookmark note -> logo end card.
Placeholder values only (SAMPLE, X / Y, OWNER A / B): no emblem, office, real name, survey number, size or amount.
"""
import json
import math
import pathlib

import numpy as np
import skia
from engine import (Film, Item, PenMark, draw_label, draw_pin, draw_text, drop_anim, ease_out_cubic, paint,
                    paper_fill, partial_path, ramp, rot_point, text_width, INK, LOOKS)

HERE = pathlib.Path(__file__).resolve().parent
TIM = json.loads((HERE / "timing_michael.json").read_text())
RED = (168, 26, 22)
ORANGE = (239, 75, 6)          # BNB orange #EF4B06: one idea per beat
GREEN = (28, 112, 58)
GREY = (150, 140, 124)
SUB = (96, 86, 74)
KRAFT = (214, 182, 142)
DARK = (52, 40, 32)
S = 1080 / 3840.0


def _norm(w):
    return "".join(ch for ch in w.lower() if ch.isalpha())


def Wt(line, word, nth=0):
    """Start time of `word` (prefix match) in line `line` (1-based), from the word timings."""
    ws = TIM["lines"][line - 1]["words"]
    cu = TIM.get("cue", {}).get(f"L{line:02d}", {}).get(word)  # Hindi build: English cue word -> Hindi word
    if cu:
        st = lambda x: x.replace("\u0964", "").replace(",", "").replace("?", "")
        hs = [w for w in ws if st(w["w"]) == st(cu[0])]
        return hs[min(cu[1] if len(cu) > 1 else 0, len(hs) - 1)]["s"]
    hits = [w for w in ws if _norm(w["w"]).startswith(_norm(word))]
    if len(hits) <= nth:
        raise ValueError(f"{word!r} not in line {line}")
    return hits[nth]["s"]


def tape(c, x, y, w, h, rot, a):
    c.save(); c.translate(x, y); c.rotate(rot)
    c.drawRect(skia.Rect.MakeXYWH(-w / 2 + 4, -h / 2 + 8, w, h), paint((0, 0, 0), 0.18 * a, blur=8))
    c.drawRect(skia.Rect.MakeXYWH(-w / 2, -h / 2, w, h), paint((226, 214, 178), 0.78 * a))
    c.restore()


def hand_icon(c, x, y, scale, facing, a, rgb=KRAFT):
    """Flat hand glyph (sleeve, palm, four fingers, thumb), pointing right (facing=1) or left (-1). No face, no skin tone."""
    c.save(); c.translate(x, y); c.scale(facing * scale, scale)
    ink = paint(DARK, 0.92 * a, stroke=12)
    c.drawRoundRect(skia.Rect.MakeLTRB(-330, -118, -140, 118).makeOffset(14, 24), 18, 18, paint((0, 0, 0), 0.4 * a, blur=20))
    c.drawRoundRect(skia.Rect.MakeLTRB(-330, -118, -140, 118), 18, 18, paint(DARK, 0.95 * a))
    for fy, ln in ((-78, 205), (-26, 230), (26, 220), (78, 185)):
        r = skia.Rect.MakeLTRB(40, fy - 24, 40 + ln, fy + 24)
        c.drawRoundRect(r, 24, 24, paint(rgb, 0.98 * a)); c.drawRoundRect(r, 24, 24, ink)
    palm = skia.Rect.MakeLTRB(-160, -108, 110, 108)
    c.drawRoundRect(palm, 70, 70, paint(rgb, 0.98 * a)); c.drawRoundRect(palm, 70, 70, ink)
    c.save(); c.translate(-10, -100); c.rotate(-38)
    th = skia.Rect.MakeLTRB(-10, -26, 170, 26)
    c.drawRoundRect(th, 26, 26, paint(rgb, 0.98 * a)); c.drawRoundRect(th, 26, 26, ink)
    c.restore()
    c.restore()


class Sheet(Item):
    """Paper sheet that drops onto the desk; subclasses draw contents in local coords (origin = centre)."""
    z = 12

    def __init__(self, x, y, w, h, rot, t_in, z=None, watermark=True):
        super().__init__(t_in, None, z)
        self.x, self.y, self.w, self.h, self.rot, self.wm = x, y, w, h, rot, watermark

    def bounds(self, res):
        r = max(self.w, self.h) * 0.8 + 300
        return skia.Rect.MakeLTRB(self.x - r, self.y - r - 4000, self.x + r, self.y + r + 4000)

    def cues(self):
        return [("pop", self.t_in, 0.8, {})]

    def world(self, lx, ly):
        return rot_point(self.x, self.y, lx, ly, self.rot)

    def pose(self, t):
        s, a, lift = drop_anim(t, self.t_in, 0.45)
        return 0.0, s, a, lift

    def draw(self, c, res, t):
        dy, s, a, lift = self.pose(t)
        if a <= 0:
            return
        W, H = self.w, self.h
        c.save(); c.translate(self.x, self.y + dy); c.rotate(self.rot + 3 * lift); c.scale(s, s)
        off = 18 + 70 * lift
        c.drawRect(skia.Rect.MakeXYWH(-W / 2 + off * 0.4, -H / 2 + off, W, H), paint((0, 0, 0), 0.55 * a, blur=22 + 50 * lift))
        rect = skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H)
        paper_fill(c, res, rect, a, 1.0)
        self.contents(c, res, t, a)
        if self.wm:
            c.save(); c.clipRect(rect); c.rotate(-32)
            tw = text_width(res, "SAMPLE", W * 0.34, "cond", 0.08)
            draw_text(c, res, "SAMPLE", -tw / 2, W * 0.12, W * 0.34, "cond", RED, 0.10 * a, 0.08)
            c.restore()
        c.restore()

    def contents(self, c, res, t, a):
        pass


def field(c, res, a, L, R, y, label, value, vsize=84):
    """Label above a ruled box with a typed placeholder value; y = value baseline."""
    draw_text(c, res, label, L, y - 112, 58, "label", (70, 62, 54), a, 0.04)
    c.drawRect(skia.Rect.MakeLTRB(L, y - 82, R, y + 40), paint((120, 110, 96), 0.5 * a, stroke=4))
    if value:
        draw_text(c, res, value, L + 30, y + 10, vsize, "mono", INK, 0.92 * a, 0.0)


def blank(c, x0, x1, y, a):
    c.drawLine(x0, y, x1, y, paint(INK, 0.7 * a, stroke=6))


def measure_value(c, res, a, x, y, size):
    """'E-W ____ x N-S ____' with drawn blanks (no numbers)."""
    cw = size * 0.62
    draw_text(c, res, "E-W", x, y, size, "mono", INK, 0.92 * a)
    blank(c, x + 3.4 * cw, x + 7.6 * cw, y + 6, a)
    draw_text(c, res, "x", x + 8.4 * cw, y, size, "mono", INK, 0.92 * a)
    draw_text(c, res, "N-S", x + 10.0 * cw, y, size, "mono", INK, 0.92 * a)
    blank(c, x + 13.4 * cw, x + 17.6 * cw, y + 6, a)


def ink_stamp(c, res, x, y, r, rot, a, text="SAMPLE"):
    c.save(); c.translate(x, y); c.rotate(rot)
    c.saveLayerAlpha(None, int(200 * a))
    c.drawCircle(0, 0, r, paint(RED, 1, stroke=14)); c.drawCircle(0, 0, r * 0.8, paint(RED, 1, stroke=6))
    tw = text_width(res, text, r * 0.62, "cond", 0.06)
    draw_text(c, res, text, -tw / 2, r * 0.22, r * 0.62, "cond", RED, 1, 0.06)
    wp = skia.Paint(); wp.setBlendMode(skia.BlendMode.kDstOut)
    c.drawImageRect(res.wear(), skia.Rect.MakeXYWH(-r, -r, 2 * r, 2 * r), skia.SamplingOptions(), wp)
    c.restore(); c.restore()


class Record(Sheet):
    """Generic sample record: a title, a red (SAMPLE) box, a sub line, ruled fields (label + value or a blank) and a SAMPLE
    stamp. slide=True: it slides up from below at t_in and lands at t_land (the hook slam)."""
    L_, R_ = -800, 800

    def __init__(self, x, y, w, h, rot, t_in, title, sub, fields, t_land=None, z=None, size=200):
        super().__init__(x, y, w, h, rot, t_in, z)
        self.title, self.sub, self.fields, self.t_land, self.size = title, sub, fields, t_land, size
        self.L_ = -w / 2 + 150
        top = -h / 2
        self.FY = [top + 820 + i * 330 for i in range(len(fields))]

    def cues(self):
        if self.t_land is None:
            return super().cues()
        return [("paper_slide", self.t_in, 1.0, {}), ("slam", self.t_land, 1.0, {})]

    def shakes(self):
        return [(self.t_land, 26, 0.4)] if self.t_land is not None else []

    def pose(self, t):
        if self.t_land is None:
            return super().pose(t)
        u = ramp(t, self.t_in, self.t_land - self.t_in)
        e = min(1.0, u ** 1.6) if u < 1 else 1.0
        return 3900 * (1 - e), 1.0, ramp(t, self.t_in, 0.05), 0.25 * (1 - e)

    def contents(self, c, res, t, a):
        L, R, H = self.L_, self.w / 2 - 150, self.h
        top = -H / 2
        tape(c, 0, top + 10, 520, 120, -3, a)
        draw_text(c, res, self.title, L, top + 320, self.size, "label", INK, a, 0.02)
        draw_text(c, res, "(SAMPLE)", L, top + 430, 90, "cond", RED, 0.85 * a, 0.06)
        draw_text(c, res, self.sub, L, top + 530, 46, "mono", SUB, a, 0.03)
        c.drawLine(L, top + 580, R, top + 580, paint(INK, 0.8 * a, stroke=8))
        c.drawLine(L, top + 605, R, top + 605, paint(INK, 0.5 * a, stroke=3))
        for (lab, val), fy in zip(self.fields, self.FY):
            field(c, res, a, L, R, fy, lab, val)
            if not val:
                pp = paint((120, 110, 96), 0.7 * a, stroke=5); pp.setPathEffect(skia.DashPathEffect.Make([26, 18], 0))
                c.drawLine(L + 30, fy + 10, L + 700, fy + 10, pp)
        yy = self.FY[-1] + 260
        for k, ln in enumerate((0.9, 0.62)):
            c.drawLine(L, yy + k * 80, L + (R - L) * ln, yy + k * 80, paint(GREY, 0.5 * a, stroke=22))
        ink_stamp(c, res, R - 260, H / 2 - 330, 170, -12, a)
        draw_text(c, res, "FOR ILLUSTRATION ONLY  ·  NOT A REAL RECORD", 0, H / 2 - 90, 44, "mono", (110, 98, 86), a, 0.03, "center")


class PlotSketch(Sheet):
    """Kraft-ish sketch of a plot: boundary, a road edge, YOUR PLOT. Present from frame 0."""

    def pose(self, t):
        return 0.0, 1.0, 1.0, 0.0

    def cues(self):
        return []

    def contents(self, c, res, t, a):
        W, H = self.w, self.h
        draw_pin(c, 0, -H / 2 + 70, r=40, a=a)
        r = skia.Rect.MakeLTRB(-W / 2 + 220, -H / 2 + 260, W / 2 - 220, H / 2 - 420)
        pp = paint(INK, 0.85 * a, stroke=12); pp.setPathEffect(skia.DashPathEffect.Make([60, 30], 0))
        c.drawRect(r, pp)
        c.drawLine(-W / 2 + 120, H / 2 - 300, W / 2 - 120, H / 2 - 300, paint(INK, 0.8 * a, stroke=10))
        draw_text(c, res, "ROAD", 0, H / 2 - 190, 70, "mono", SUB, a, 0.1, "center")
        draw_text(c, res, "YOUR PLOT", 0, 40, 190, "marker", INK, 0.9 * a, 0.02, "center")


class HouseIcon(Item):
    """Line house glyph (walls, roof, door) drawn on at t_in."""
    z = 30

    def __init__(self, x, y, s, t_in):
        super().__init__(t_in)
        self.x, self.y, self.s = x, y, s

    def cues(self):
        return [("pencil", self.t_in, 0.6, {"dur": 0.4})]

    def draw(self, c, res, t):
        u = ease_out_cubic(ramp(t, self.t_in, 0.45))
        if u <= 0:
            return
        s = self.s
        p = skia.Path(); p.moveTo(-1.0 * s, 0); p.lineTo(-1.0 * s, -1.1 * s); p.lineTo(0, -1.9 * s); p.lineTo(1.0 * s, -1.1 * s)
        p.lineTo(1.0 * s, 0); p.close(); p.moveTo(-0.25 * s, 0); p.lineTo(-0.25 * s, -0.6 * s); p.lineTo(0.25 * s, -0.6 * s); p.lineTo(0.25 * s, 0)
        pp = paint(INK, 0.9, stroke=s * 0.09); pp.setStrokeJoin(skia.Paint.kRound_Join); pp.setStrokeCap(skia.Paint.kRound_Cap)
        c.save(); c.translate(self.x, self.y); c.drawPath(partial_path(p, u), pp); c.restore()


class TapeStrip(Item):
    """A strip of red tape across slips ("stuck"), slapped on at t_in."""
    z = 40

    def __init__(self, x, y, w, h, rot, t_in):
        super().__init__(t_in)
        self.x, self.y, self.w, self.h, self.rot = x, y, w, h, rot

    def cues(self):
        return [("pop", self.t_in, 0.8, {})]

    def draw(self, c, res, t):
        u = ease_out_cubic(ramp(t, self.t_in, 0.25))
        if u <= 0:
            return
        c.save(); c.translate(self.x, self.y); c.rotate(self.rot)
        w = self.w * u
        c.drawRect(skia.Rect.MakeXYWH(-self.w / 2 + 10, -self.h / 2 + 18, w, self.h), paint((0, 0, 0), 0.25, blur=10))
        c.drawRect(skia.Rect.MakeXYWH(-self.w / 2, -self.h / 2, w, self.h), paint((176, 40, 30), 0.88))
        c.restore()


class DeedCard(Sheet):
    """Small deed in the chain: a title and FROM -> TO placeholder names. missing=True draws an empty dashed slot with ?."""

    def __init__(self, x, y, w, h, rot, t_in, title, frm, to, z=None, missing=False, hot=None):
        super().__init__(x, y, w, h, rot, t_in, z, watermark=not missing)
        self.title, self.frm, self.to, self.missing, self.hot = title, frm, to, missing, hot

    def draw(self, c, res, t):
        if not self.missing:
            return super().draw(c, res, t)
        s, a, lift = drop_anim(t, self.t_in, 0.45)
        if a <= 0:
            return
        W, H = self.w, self.h
        c.save(); c.translate(self.x, self.y); c.rotate(self.rot)
        pp = paint((236, 226, 206), 0.85 * a, stroke=12); pp.setPathEffect(skia.DashPathEffect.Make([50, 30], 0))
        c.drawRect(skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H), pp)
        draw_text(c, res, "?", 0, 160, 520, "cond", (236, 226, 206), 0.9 * a, 0.0, "center")
        draw_text(c, res, "MISSING", 0, H / 2 - 120, 90, "cond", (236, 226, 206), 0.85 * a, 0.1, "center")
        c.restore()

    def contents(self, c, res, t, a):
        W, H = self.w, self.h
        L = -W / 2 + 90
        tape(c, 0, -H / 2 + 10, 300, 90, -4, a)
        draw_text(c, res, self.title, L, -H / 2 + 230, 104, "label", INK, a, 0.02)
        draw_text(c, res, "SAMPLE", L, -H / 2 + 320, 54, "cond", RED, 0.85 * a, 0.08)
        c.drawLine(L, -H / 2 + 370, W / 2 - 90, -H / 2 + 370, paint(INK, 0.7 * a, stroke=6))
        for k, (lab, val) in enumerate((("FROM", self.frm), ("TO", self.to))):
            y = -H / 2 + 520 + k * 260
            draw_text(c, res, lab, L, y, 50, "label", (70, 62, 54), a, 0.06)
            draw_text(c, res, val, L, y + 100, 76, "mono", INK, 0.95 * a)
        for k in range(3):
            c.drawLine(L, H / 2 - 260 + k * 70, L + (W - 180) * (0.9 - 0.2 * k), H / 2 - 260 + k * 70, paint(GREY, 0.5 * a, stroke=16))

    def name_pos(self, k):
        return self.world(-self.w / 2 + 90 + 260, -self.h / 2 + 520 + k * 260 + 70)


class RedFlag(Item):
    """A numbered red flag on a pin, planted at t_in."""
    z = 60

    def __init__(self, x, y, s, num, t_in):
        super().__init__(t_in)
        self.x, self.y, self.s, self.num = x, y, s, num

    def cues(self):
        return [("pop", self.t_in, 0.9, {})]

    def draw(self, c, res, t):
        u = ease_out_cubic(ramp(t, self.t_in, 0.3))
        if u <= 0:
            return
        s = self.s
        c.save(); c.translate(self.x, self.y); c.scale(0.6 + 0.4 * u, 0.6 + 0.4 * u)
        c.drawLine(10, 20, 10, -1.0 * s, paint((0, 0, 0), 0.35 * u, stroke=s * 0.07, blur=8))
        c.drawLine(0, 0, 0, -1.05 * s, paint((60, 52, 44), u, stroke=s * 0.06))
        p = skia.Path(); p.moveTo(0, -1.05 * s); p.lineTo(0.85 * s, -0.83 * s); p.lineTo(0, -0.6 * s); p.close()
        c.drawPath(p, paint(RED, 0.95 * u))
        c.drawCircle(0.3 * s, -0.83 * s, 0.13 * s, paint((246, 238, 222), u))
        draw_text(c, res, self.num, 0.3 * s, -0.83 * s + 0.09 * s, 0.24 * s, "cond", RED, u, 0.0, "center")
        c.drawCircle(0, 0, 0.07 * s, paint((60, 52, 44), u))
        c.restore()


class Agreement(Sheet):
    """Generic AGREEMENT FOR SALE page; its rows sit at the same world height as the e-khata fields."""
    L_ = -620

    def __init__(self, x, y, w, h, rot, t_in, rows_world, z=None, labels=None):
        super().__init__(x, y, w, h, rot, t_in, z)
        self.rows = [yy - y for yy in rows_world]
        self.labels = labels or (("SELLER :", "SAMPLE OWNER"), ("PROPERTY :", "SAMPLE SITE, SAMPLE AREA"), ("MEASUREMENTS :", None))

    def row_y(self, i):
        return self.rows[i]

    def contents(self, c, res, t, a):
        W, H = self.w, self.h
        L, R = self.L_, W / 2 - 110
        draw_pin(c, 0, -H / 2 + 70, r=40, a=a)
        draw_text(c, res, "AGREEMENT", 0, -H / 2 + 270, 120, "serif", INK, a, 0.04, "center")
        draw_text(c, res, "FOR SALE", 0, -H / 2 + 400, 120, "serif", INK, a, 0.04, "center")
        draw_text(c, res, "SAMPLE PAGE  ·  FOR ILLUSTRATION ONLY", 0, -H / 2 + 480, 44, "mono", (110, 98, 86), a, 0.04, "center")
        c.drawLine(L, -H / 2 + 520, R, -H / 2 + 520, paint(INK, 0.6 * a, stroke=4))
        for i, (lab, val) in enumerate(self.labels):
            y = self.row_y(i)
            draw_text(c, res, lab, L, y - 95, 56, "label", INK, a, 0.03)
            if val:
                draw_text(c, res, val, L, y + 10, 72, "mono", INK, 0.95 * a)
            else:
                blank(c, L, L + 760, y + 16, a)
        rng = np.random.default_rng(5)
        for i in range(5):
            yy = self.row_y(len(self.labels) - 1) + 200 + i * 100
            c.drawLine(L, yy, L + (R - L) * rng.uniform(0.6, 0.98), yy, paint(GREY, 0.5 * a, stroke=20))
        ys = H / 2 - 180
        for k, lab in enumerate(("SELLER", "BUYER")):
            x0 = L + k * 640
            c.drawLine(x0, ys, x0 + 480, ys, paint(INK, 0.6 * a, stroke=4))
            draw_text(c, res, lab, x0, ys + 62, 44, "mono", (110, 98, 86), a, 0.04)


class Slip(Sheet):
    """Torn paper slip for the name comparison: small header, a field label and a typed value; optional hand icon."""

    def __init__(self, x, y, w, h, rot, t_in, header, label, value, hand=False, z=None):
        super().__init__(x, y, w, h, rot, t_in, z, watermark=False)
        self.header, self.label, self.value, self.hand = header, label, value, hand

    def contents(self, c, res, t, a):
        W, H = self.w, self.h
        L = -W / 2 + (560 if self.hand else 130)
        tape(c, -W / 2 + 140, -H / 2 + 10, 280, 90, -10, a)
        tape(c, W / 2 - 140, -H / 2 + 10, 280, 90, 9, a)
        if self.hand:
            hand_icon(c, -W / 2 + 250, 40, 0.95, 1, a)
        draw_text(c, res, self.header, L, -H / 2 + 175, 54, "mono", SUB, a, 0.05)
        draw_text(c, res, self.label, L, -H / 2 + 320, 96, "label", INK, a, 0.02)
        r = skia.Rect.MakeLTRB(L - 10, -H / 2 + 390, W / 2 - 110, H / 2 - 90)
        c.drawRect(r, paint((120, 110, 96), 0.5 * a, stroke=5))
        draw_text(c, res, self.value, L + 30, H / 2 - 150, 132, "mono", INK, 0.95 * a)

    def value_pos(self, res_w=None):
        L = -self.w / 2 + (560 if self.hand else 130)
        return L + 30, self.h / 2 - 150


class NotEqual(Item):
    """Big hand-drawn orange 'not equal' sign: two bars, then the slash."""
    z = 55

    def __init__(self, x, y, size, t_in):
        super().__init__(t_in)
        self.x, self.y, self.s = x, y, size

    def cues(self):
        return [("pencil", self.t_in, 0.8, {"dur": 0.5})]

    def draw(self, c, res, t):
        s = self.s
        pp = paint(ORANGE, 0.97, stroke=s * 0.16); pp.setStrokeCap(skia.Paint.kRound_Cap)
        c.save(); c.translate(self.x, self.y)
        for k, dy in enumerate((-0.2, 0.2)):
            u = ease_out_cubic(ramp(t, self.t_in + 0.12 * k, 0.18))
            if u > 0:
                c.drawLine(-0.5 * s, dy * s, -0.5 * s + s * u, dy * s, pp)
        u = ease_out_cubic(ramp(t, self.t_in + 0.3, 0.2))
        if u > 0:
            c.drawLine(0.25 * s, -0.55 * s, 0.25 * s - 0.5 * s * u, -0.55 * s + 1.1 * s * u, pp)
        c.restore()


class Advocate(Item):
    """Kraft card: YOUR ADVOCATE with a balance-scale glyph and a small briefcase (no person, no face, no emblem)."""
    z = 13

    def __init__(self, x, y, w, h, rot, t_in, sub="CHECKS THE COPY FIRST"):
        super().__init__(t_in)
        self.x, self.y, self.w, self.h, self.rot, self.sub = x, y, w, h, rot, sub

    def bounds(self, res):
        r = max(self.w, self.h) + 200
        return skia.Rect.MakeLTRB(self.x - r, self.y - r, self.x + r, self.y + r)

    def cues(self):
        return [("pop", self.t_in, 0.8, {})]

    def draw(self, c, res, t):
        s, a, lift = drop_anim(t, self.t_in, 0.45)
        if a <= 0:
            return
        W, H = self.w, self.h
        c.save(); c.translate(self.x, self.y); c.rotate(self.rot + 3 * lift); c.scale(s, s)
        r = skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H)
        c.drawRect(r.makeOffset(16, 30 + 60 * lift), paint((0, 0, 0), 0.5 * a, blur=24))
        paper_fill(c, res, r, a)
        c.drawRect(r, paint((176, 136, 86), 0.62 * a))
        draw_pin(c, -W / 2 + 80, -H / 2 + 80, r=38, rgb=(40, 80, 140), a=a)
        gx, gy, k = -W / 2 + 330, 40, 1.15
        ink = paint((52, 36, 22), 0.9 * a, stroke=22); ink.setStrokeCap(skia.Paint.kRound_Cap)
        c.drawLine(gx, gy - 200 * k, gx, gy + 190 * k, ink)
        c.drawLine(gx - 190 * k, gy - 150 * k, gx + 190 * k, gy - 150 * k, ink)
        c.drawLine(gx - 120 * k, gy + 190 * k, gx + 120 * k, gy + 190 * k, ink)
        thin = paint((52, 36, 22), 0.9 * a, stroke=9)
        for sx in (-1, 1):
            px = gx + sx * 175 * k
            c.drawLine(px, gy - 150 * k, px - 80 * k, gy + 20 * k, thin)
            c.drawLine(px, gy - 150 * k, px + 80 * k, gy + 20 * k, thin)
            p = skia.Path(); p.moveTo(px - 100 * k, gy + 20 * k); p.quadTo(px, gy + 110 * k, px + 100 * k, gy + 20 * k); p.close()
            c.drawPath(p, paint((52, 36, 22), 0.9 * a))
        c.drawCircle(gx, gy - 215 * k, 26, paint((52, 36, 22), 0.9 * a))
        # briefcase, bottom right
        bx, by = W / 2 - 250, H / 2 - 200
        c.drawRoundRect(skia.Rect.MakeLTRB(bx - 60, by - 120, bx + 60, by - 60), 20, 20, paint((52, 36, 22), 0.9 * a, stroke=16))
        c.drawRoundRect(skia.Rect.MakeLTRB(bx - 150, by - 75, bx + 150, by + 110), 22, 22, paint((52, 36, 22), 0.9 * a))
        c.drawLine(bx - 150, by, bx + 150, by, paint((176, 136, 86), 0.9 * a, stroke=8))
        tx = -W / 2 + 640
        draw_text(c, res, "YOUR", tx, -90, 150, "cond", (52, 36, 22), 0.92 * a, 0.06)
        draw_text(c, res, "ADVOCATE", tx, 80, 150, "cond", (52, 36, 22), 0.92 * a, 0.06)
        draw_text(c, res, self.sub, tx, 200, 56, "mono", (70, 50, 32), 0.85 * a, 0.04)
        c.restore()


class Envelope(Item):
    """Plain paper envelope 'TOKEN' (no amount). xf(t) moves it (the hook handover); held by a hand icon if hand=True."""
    z = 13

    def __init__(self, x, y, w, h, rot, t_in, xf=None, hand=0.0, drop=True, t_out=None):
        super().__init__(t_in, t_out)
        self.x, self.y, self.w, self.h, self.rot, self.xf, self.hand, self.drop = x, y, w, h, rot, xf, hand, drop

    def cues(self):
        return [("pop", self.t_in, 0.7, {})] if self.drop and self.t_in >= 0 else []

    def draw(self, c, res, t):
        s, a, lift = drop_anim(t, self.t_in, 0.45) if self.drop else (1.0, 1.0, 0.0)
        a *= self.fade(t)
        if a <= 0:
            return
        W, H = self.w, self.h
        x = self.xf(t) if self.xf else self.x
        if self.hand:
            hand_icon(c, x - W / 2 - 170 * self.hand, self.y + 30, self.hand, 1, a)
        c.save(); c.translate(x, self.y); c.rotate(self.rot + 3 * lift); c.scale(s, s)
        r = skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H)
        c.drawRect(r.makeOffset(16, 30 + 60 * lift), paint((0, 0, 0), 0.5 * a, blur=24))
        paper_fill(c, res, r, a)
        c.drawRect(r, paint((214, 196, 160), 0.55 * a))
        fl = skia.Path(); fl.moveTo(-W / 2, -H / 2); fl.lineTo(0, -H / 2 + H * 0.55); fl.lineTo(W / 2, -H / 2)
        c.drawPath(fl, paint((120, 100, 70), 0.6 * a, stroke=8))
        draw_text(c, res, "TOKEN", 0, H / 2 - 70, H * 0.3, "cond", (60, 44, 30), 0.9 * a, 0.1, "center")
        c.restore()


class Hand(Item):
    """A static open hand icon (the receiving hand in the hook)."""
    z = 12

    def __init__(self, x, y, scale, facing, t_in=-1, t_out=None):
        super().__init__(t_in, t_out)
        self.x, self.y, self.s, self.f = x, y, scale, facing

    def draw(self, c, res, t):
        hand_icon(c, self.x, self.y, self.s, self.f, self.fade(t))


class Headline(Item):
    """Colour-bar headline present from frame 0 (no animation, no sound)."""
    z = 80

    def __init__(self, text, x, y, size, rot, rgb, t_out=None):
        super().__init__(-1, t_out, None, False)
        self.text, self.x, self.y, self.size, self.rot, self.rgb = text, x, y, size, rot, rgb

    def draw(self, c, res, t):
        a = self.fade(t)
        if a > 0:
            draw_label(c, res, self.text, self.x, self.y, a, self.size, self.rot, 1.0, rgb=self.rgb)


class IndexCard(Item):
    """White ruled index card with typed lines (the on-screen disclaimer)."""
    z = 15

    def __init__(self, x, y, w, h, rot, t_in, lines, size=104):
        super().__init__(t_in)
        self.x, self.y, self.w, self.h, self.rot, self.lines, self.size = x, y, w, h, rot, lines, size

    def bounds(self, res):
        r = max(self.w, self.h) + 200
        return skia.Rect.MakeLTRB(self.x - r, self.y - r, self.x + r, self.y + r)

    def cues(self):
        return [("pop", self.t_in, 0.7, {})]

    def draw(self, c, res, t):
        s, a, lift = drop_anim(t, self.t_in, 0.45)
        if a <= 0:
            return
        W, H = self.w, self.h
        c.save(); c.translate(self.x, self.y); c.rotate(self.rot + 3 * lift); c.scale(s, s)
        r = skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H)
        c.drawRect(r.makeOffset(16, 30 + 60 * lift), paint((0, 0, 0), 0.5 * a, blur=24))
        paper_fill(c, res, r, a)
        c.drawRect(r, paint((255, 255, 255), 0.35 * a))
        c.drawLine(-W / 2, -H / 2 + 170, W / 2, -H / 2 + 170, paint(RED, 0.55 * a, stroke=5))
        for k in range(1, 6):
            yy = -H / 2 + 170 + k * 150
            if yy < H / 2 - 40:
                c.drawLine(-W / 2, yy, W / 2, yy, paint((90, 130, 190), 0.35 * a, stroke=3))
        tape(c, -W / 2 + 120, -H / 2 + 10, 300, 100, -12, a)
        tape(c, W / 2 - 120, -H / 2 + 10, 300, 100, 10, a)
        draw_text(c, res, "PLEASE NOTE", -W / 2 + 120, -H / 2 + 130, 64, "label", SUB, a, 0.08)
        for i, ln in enumerate(self.lines):
            reveal = len(ln) * ramp(t, self.t_in + 0.35 + 0.55 * i, 0.55)
            draw_text(c, res, ln, -W / 2 + 120, -H / 2 + 300 + i * 150, self.size, "mono", INK, 0.95 * a, 0.0, "left", reveal)
        c.restore()


class Sticky(Item):
    z = 14

    def __init__(self, x, y, size, rot, t_in, lines):
        super().__init__(t_in)
        self.x, self.y, self.size, self.rot, self.lines = x, y, size, rot, lines

    def cues(self):
        return [("pop", self.t_in, 0.7, {})]

    def draw(self, c, res, t):
        s, a, lift = drop_anim(t, self.t_in, 0.4)
        if a <= 0:
            return
        S_ = self.size
        c.save(); c.translate(self.x, self.y); c.rotate(self.rot + 4 * lift); c.scale(s, s)
        c.drawRect(skia.Rect.MakeXYWH(-S_ / 2 + 14, -S_ / 2 + 30 + 60 * lift, S_, S_), paint((0, 0, 0), 0.5 * a, blur=26))
        r = skia.Rect.MakeXYWH(-S_ / 2, -S_ / 2, S_, S_)
        paper_fill(c, res, r, a)
        c.drawRect(r, paint((246, 214, 92), 0.82 * a))
        c.drawRect(skia.Rect.MakeXYWH(-S_ / 2, -S_ / 2, S_, S_ * 0.12), paint((222, 186, 70), 0.5 * a))
        for txt, yy, size in self.lines:
            draw_text(c, res, txt, 0, yy, size, "marker", (30, 28, 34), 0.92 * a, 0.01, "center")
        c.restore()


class Bookmark(Item):
    """Orange ribbon bookmark (generic save glyph) that slides down over the top edge of the note."""
    z = 30

    def __init__(self, x, y_top, w, h, t_in):
        super().__init__(t_in)
        self.x, self.y0, self.w, self.h = x, y_top, w, h

    def cues(self):
        return [("bookmark", self.t_in + 0.1, 1.0, {})]

    def draw(self, c, res, t):
        u = ease_out_cubic(ramp(t, self.t_in, 0.4))
        if u <= 0:
            return
        W, H = self.w, self.h * (0.25 + 0.75 * u)
        x0, y0 = self.x - W / 2, self.y0
        p = skia.Path(); p.moveTo(x0, y0); p.lineTo(x0 + W, y0); p.lineTo(x0 + W, y0 + H); p.lineTo(x0 + W / 2, y0 + H - W * 0.42)
        p.lineTo(x0, y0 + H); p.close()
        sh = skia.Path(p); sh.offset(14, 26)
        c.drawPath(sh, paint((0, 0, 0), 0.45 * min(1, u * 2), blur=16))
        c.drawPath(p, paint(ORANGE, min(1, u * 2)))
        c.drawRect(skia.Rect.MakeXYWH(x0, y0, W, 40), paint((0, 0, 0), 0.18 * u))


class Tick(Item):
    """Hand-drawn check mark in green ink, drawn on at t_in."""
    z = 55

    def __init__(self, x, y, size, t_in, rgb=GREEN, width=30):
        super().__init__(t_in)
        self.x, self.y, self.size, self.rgb, self.wd = x, y, size, rgb, width
        s = size
        p = skia.Path(); p.moveTo(-0.5 * s, 0.02 * s); p.lineTo(-0.12 * s, 0.4 * s); p.quadTo(0.1 * s, -0.1 * s, 0.6 * s, -0.5 * s)
        self.p = p

    def cues(self):
        return [("tick", self.t_in, 0.8, {})]

    def draw(self, c, res, t):
        u = ease_out_cubic(ramp(t, self.t_in, 0.28))
        if u <= 0:
            return
        c.save(); c.translate(self.x, self.y)
        pp = paint(self.rgb, 0.92, stroke=self.wd); pp.setStrokeCap(skia.Paint.kRound_Cap); pp.setStrokeJoin(skia.Paint.kRound_Join)
        c.drawPath(partial_path(self.p, u), pp)
        c.restore()


class Tag(Item):
    """Colour-bar label (draw_label) that wipes in at t_in."""
    z = 75

    def __init__(self, text, x, y, size, rot, t_in, rgb=ORANGE, t_out=None):
        super().__init__(t_in, t_out)
        self.text, self.x, self.y, self.size, self.rot, self.rgb = text, x, y, size, rot, rgb

    def cues(self):
        return [("slide", self.t_in, 0.6, {})]

    def draw(self, c, res, t):
        u = ramp(t, self.t_in, 0.4)
        if u <= 0:
            return
        draw_label(c, res, self.text, self.x, self.y, self.fade(t), self.size, self.rot, u, rgb=self.rgb)


def fade_after(item, g, dur=0.5):
    """Fade a whole item out from time g (drawn through an alpha layer while fading), then stop drawing it."""
    draw0, vis0 = item.draw, item.visible

    def draw(c, res, t):
        a = 1 - ramp(t, g, dur)
        if a <= 0:
            return
        if a >= 1:
            return draw0(c, res, t)
        c.saveLayerAlpha(None, int(255 * a)); draw0(c, res, t); c.restore()
    item.draw = draw
    item.visible = lambda t: vis0(t) and t < g + dur


def build_film(doc):
    L, E = doc.L, doc.E
    W = Wt
    look = dict(LOOKS["wall"]); look["board"] = "cork.png"; look["vignette"] = 0.55; look["dim"] = (8, 5, 3)
    film = Film(doc.duration, fps=30, look=look)
    film.fade_in, film.fade_out = 0.0, 0.0
    DARKT = (34, 28, 24)

    # ---- L01 hook: 3 RED FLAGS / IN A SALE DEED over a plot sketch; the SALE DEED slides up, lands on "deed" (the slam)
    T_LAND = W(1, "deed")
    T_SLIDE = T_LAND - 0.55
    T_HOOK_OUT = W(1, "check") - 0.2
    film.add(Headline("3 RED FLAGS", 0, -2960, 300, -1.5, ORANGE, t_out=T_HOOK_OUT))
    film.add(Headline("IN A SALE DEED", 110, -2530, 230, 1.2, DARKT, t_out=T_HOOK_OUT))
    ps = film.add(PlotSketch(0, -500, 2300, 1900, 1.5, -1, z=10, watermark=False)); fade_after(ps, T_HOOK_OUT, 0.3)
    sd = film.add(Record(0, 0, 1900, 2600, -1.0, T_SLIDE, "SALE DEED", "SELLER TO BUYER  ·  SAMPLE FORMAT",
                         (("MEASUREMENTS", None), ("SURVEY NO.", "X"), ("EARLIER DEEDS", None)), t_land=T_LAND))
    film.cue("paper_slide", max(0.0, T_SLIDE), 1.0)
    film.add(PenMark("underline", 0, 1240, 1200, 26, t_in=W(1, "sign") - 0.05, dur=0.45, width=22, rot=-1, seed=7, rgb=ORANGE))
    n_hook = len(film.items)

    # ---- L02 flag 1: measurements vs the plot on the ground and the other papers
    Y2 = 3900
    film.add(Slip(0, Y2 - 650, 2600, 760, -1.2, L(2) - 0.15, "ON THE SALE DEED", "MEASUREMENTS", "E-W ____  x  N-S ____", z=12))
    film.add(PlotSketch(-700, Y2 + 700, 1500, 1250, 2, W(2, "ground") - 0.3, z=12, watermark=False))
    film.add(Sheet(820, Y2 + 700, 1100, 1250, -3, W(2, "papers") - 0.3, z=12))
    film.add(NotEqual(0, Y2 + 30, 300, W(2, "match") - 0.05))
    film.add(RedFlag(1050, Y2 - 900, 520, "1", W(2, "one") + 0.05))
    n_l02 = len(film.items)

    # ---- L03 flag 2: survey number on the deed vs the khata or the conversion order
    Y3 = 7700
    film.add(Record(-1250, Y3, 1150, 1650, -2, L(3) - 0.1, "SALE DEED", "SAMPLE", (("SURVEY NO.", "X"),), z=12, size=110))
    film.add(Record(0, Y3, 1150, 1650, 1.5, W(3, "khata") - 0.25, "KHATA", "SAMPLE", (("SURVEY NO.", "Y"),), z=12, size=110))
    film.add(Record(1250, Y3, 1150, 1650, -1, W(3, "conversion") - 0.25, "CONVERSION", "SAMPLE", (("SURVEY NO.", "Y"),), z=12, size=110))
    film.add(NotEqual(-625, Y3 + 980, 260, W(3, "different") - 0.05))
    film.add(RedFlag(-1550, Y3 - 650, 480, "2", W(3, "two") + 0.05))
    n_l03 = len(film.items)

    # ---- L04 flag 3: gaps in the chain, earlier deeds missing
    Y4 = 11300
    film.add(DeedCard(-1250, Y4, 1050, 1500, -2, L(4) - 0.15, "EARLIER DEED", "OWNER A", "OWNER B", z=12))
    film.add(DeedCard(0, Y4, 1050, 1500, 1.5, W(4, "missing") - 0.1, "", "", "", z=12, missing=True))
    film.add(DeedCard(1250, Y4, 1050, 1500, -1, L(4) - 0.05, "SALE DEED", "SELLER", "YOU", z=12))
    film.add(Tag("GAP IN THE CHAIN", 0, Y4 - 1050, 150, -2, W(4, "gaps") - 0.02, rgb=DARKT))
    film.add(RedFlag(1550, Y4 - 600, 480, "3", W(4, "three") + 0.05))
    n_l04 = len(film.items)

    # ---- L05 any one of these: stop and ask
    Y5 = 14600
    for i in range(3):
        film.add(RedFlag(-900 + i * 900, Y5 + 250, 620, str(i + 1), W(5, "any") - 0.1 + 0.15 * i))
    film.add(Tag("ANY ONE = STOP AND ASK", 0, Y5 + 650, 160, -2, W(5, "stop") - 0.05, rgb=ORANGE))
    n_l05 = len(film.items)

    # ---- L06 the deed and every related paper to your advocate first
    Y6 = 17700
    for k in range(3):
        film.add(Sheet(-760 + k * 60, Y6 - 900 + k * 40, 1100, 1300, -6 + 4 * k, W(6, "deed") - 0.25 + 0.12 * k, z=12 + k))
    film.add(PenMark("arrow", 60, Y6 - 650, 640, 120, t_in=W(6, "advocate") - 0.35, dur=0.4, width=22, rot=20, seed=81, rgb=(236, 226, 206)))
    film.add(Advocate(500, Y6 + 150, 1900, 820, -2, W(6, "advocate") - 0.2, sub="SEES EVERY PAPER FIRST"))
    film.add(Tag("FIRST", 300, Y6 + 800, 190, -2, W(6, "first") - 0.05, rgb=ORANGE))
    n_l06 = len(film.items)

    # ---- L07 save it (bookmark)
    film.add(Sticky(0, 20700, 1700, -2, L(7) - 0.35, [("SAVE THIS", -260, 215), ("BEFORE YOU", 20, 180), ("SIGN", 270, 200)]))
    film.add(Bookmark(690, 20700 - 850 - 50, 180, 470, W(7, "save") + 0.05))

    for lo, hi, g in ((0, n_hook, L(2) - 0.1), (n_hook, n_l02, E(2) + 0.1), (n_l02, n_l03, E(3) + 0.1), (n_l03, n_l04, E(4) + 0.1),
                      (n_l04, n_l05, E(5) + 0.1), (n_l05, n_l06, E(6) + 0.1)):
        for it in film.items[lo:hi]:
            if getattr(it, "t_out", None) is not None and it.t_out < g:
                continue
            fade_after(it, g)

    def shot(t, x, y, z, rad=None, st=0.5, rot=0.0):
        film.cam(t, x, y + 175 / (z * S), z, rot)
        film.focus(t, x, y, rad or 1700 / z, st)

    shot(0.0, 0, -1240, 1.05, rad=4200, st=0.3)
    shot(T_LAND + 0.3, 0, -1240, 1.06, rad=4200, st=0.3)
    shot(W(1, "check") + 0.25, 0, -150, 1.1, rad=3600, st=0.35)
    shot(E(1) + 0.1, 0, -120, 1.11, rad=3600, st=0.35)
    shot(L(2) + 0.35, 0, Y2 + 50, 1.02, rad=3800, st=0.35)
    shot(E(2) + 0.05, 0, Y2 + 100, 1.04, rad=3800, st=0.35, rot=0.3)
    shot(L(3) + 0.35, 0, Y3 + 50, 0.92, rad=4000, st=0.35)
    shot(E(3) + 0.05, 0, Y3 + 100, 0.93, rad=4000, st=0.35, rot=-0.3)
    shot(L(4) + 0.35, 0, Y4 + 50, 0.92, rad=4000, st=0.35)
    shot(E(4) + 0.05, 0, Y4 + 100, 0.93, rad=4000, st=0.35, rot=0.3)
    shot(L(5) + 0.3, 0, Y5 + 150, 1.15, rad=3000, st=0.4)
    shot(E(5) + 0.05, 0, Y5 + 200, 1.18, rad=3000, st=0.4)
    shot(L(6) + 0.35, 0, Y6 - 300, 1.12, rad=2800, st=0.4)
    shot(E(6) + 0.05, 0, Y6 - 250, 1.14, rad=2800, st=0.4)
    shot(L(7) + 0.35, 0, 20600, 1.25, rad=2600, st=0.45)
    shot(E(7) + 0.1, 0, 20600, 1.3, rad=2600, st=0.45)
    shot(doc.duration, 0, 19950, 0.62, rad=9000, st=0.25)
    return film
