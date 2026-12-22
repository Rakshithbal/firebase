"""R06 · Ask BNB · "My contractor wants an advance: how much is fair?". cinematic-film engine (Skia),
document-board look (cork desk), built on the R04 e-khata reel (R04/R12 untouched).

One continuous camera over a cork board, top to bottom:
  hook (an ASK BNB question card with a blank AMOUNT box, crossed out on "number"; NOT A NUMBER. is on screen from
  frame 0 and the orange A PURPOSE. slams on "number": the film's one slam)
  -> ASK FIRST checklist -> Q1 WHAT DOES IT COVER? (three tags tick) -> Q2 HOW IS IT ADJUSTED? (later bill slip,
  "less: advance adjusted", dashes for amounts) -> Q3 IF WORK STOPS? (unused money returns arrow)
  -> IN WRITING · ON RECORD · RECEIPT (three icons tick) -> calm card -> ASK BNB sticky with a comment bubble
  -> logo end card (render.py).
No amounts, percentages, names, bank or app logos, faces. Hands are flat icons. Orange #EF4B06: one idea per scene.
Beats land on the spoken word via Wt(line, word): the word times in timing_michael.json.
"""
import json
import math
import pathlib

import numpy as np
import skia
from engine import (Film, Item, PenMark, draw_label, draw_pin, draw_text, drop_anim, ease_out_back, ease_out_cubic,
                    paint, paper_fill, partial_path, ramp, rot_point, text_width, INK, LOOKS)

HERE = pathlib.Path(__file__).resolve().parent
TIM = json.loads((HERE / "timing_michael.json").read_text())
RED = (168, 26, 22)
ORANGE = (239, 75, 6)          # BNB orange #EF4B06: one idea per scene
GREEN = (28, 112, 58)
GREY = (150, 140, 124)
SUB = (96, 86, 74)
KRAFT = (214, 182, 142)
DARK = (52, 40, 32)
BAR = (34, 28, 24)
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


def badge(c, res, x, y, r, num, a, rgb=ORANGE):
    """Round question-number badge (Q numbers 1-3 are the only numerals in the film)."""
    c.drawCircle(x + 10, y + 18, r, paint((0, 0, 0), 0.35 * a, blur=14))
    c.drawCircle(x, y, r, paint(rgb, a))
    draw_text(c, res, num, x, y + r * 0.42, r * 1.25, "cond", (250, 246, 238), a, 0.0, "center")


class Sheet(Item):
    """Paper sheet that drops onto the desk; `fn(c, res, t, a, sheet)` draws contents in local coords (origin = centre).
    t_in < 0: already pinned at frame 0 (no drop, no sound)."""
    z = 12

    def __init__(self, x, y, w, h, rot, t_in, fn=None, z=None, watermark=False, tint=None):
        super().__init__(t_in, None, z)
        self.x, self.y, self.w, self.h, self.rot, self.wm, self.fn, self.tint = x, y, w, h, rot, watermark, fn, tint

    def bounds(self, res):
        r = max(self.w, self.h) * 0.8 + 300
        return skia.Rect.MakeLTRB(self.x - r, self.y - r, self.x + r, self.y + r)

    def cues(self):
        if self.t_in < 0:
            return []
        out = [("pop", self.t_in, 0.8, {})]
        if getattr(self, "pin", False):
            out.append(("pin", self.t_in + 0.3, 0.8, {}))
        return out

    def world(self, lx, ly):
        return rot_point(self.x, self.y, lx, ly, self.rot)

    def draw(self, c, res, t):
        s, a, lift = drop_anim(t, self.t_in, 0.45) if self.t_in >= 0 else (1.0, 1.0, 0.0)
        if a <= 0:
            return
        W, H = self.w, self.h
        c.save(); c.translate(self.x, self.y); c.rotate(self.rot + 3 * lift); c.scale(s, s)
        off = 18 + 70 * lift
        c.drawRect(skia.Rect.MakeXYWH(-W / 2 + off * 0.4, -H / 2 + off, W, H), paint((0, 0, 0), 0.55 * a, blur=22 + 50 * lift))
        rect = skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H)
        paper_fill(c, res, rect, a, 1.0)
        if self.tint:
            c.drawRect(rect, paint(self.tint[:3], self.tint[3] * a))
        if self.fn:
            self.fn(c, res, t, a, self)
        if self.wm:
            c.save(); c.clipRect(rect); c.rotate(-30)
            tw = text_width(res, "SAMPLE", W * 0.3, "cond", 0.08)
            draw_text(c, res, "SAMPLE", -tw / 2, W * 0.1, W * 0.3, "cond", RED, 0.09 * a, 0.08)
            c.restore()
        c.restore()


class SlamLabel(Item):
    """The film's one slam: a colour-bar label that drops from large onto the board with a shake."""
    z = 82

    def __init__(self, text, x, y, size, rot, t_in, rgb=ORANGE):
        super().__init__(t_in)
        self.text, self.x, self.y, self.size, self.rot, self.rgb = text, x, y, size, rot, rgb

    def cues(self):
        return [("slam", self.t_in, 1.0, {})]

    def shakes(self):
        return [(self.t_in + 0.12, 26, 0.4)]

    def draw(self, c, res, t):
        u = ramp(t, self.t_in - 0.12, 0.12)
        if u <= 0:
            return
        k = 1.0 + 0.9 * (1 - u) ** 2
        c.save(); c.translate(self.x, self.y + self.size * 0.6); c.scale(k, k); c.translate(-self.x, -self.y - self.size * 0.6)
        draw_label(c, res, self.text, self.x, self.y, min(1.0, u * 1.6), self.size, self.rot, 1.0, rgb=self.rgb)
        c.restore()


class Headline(Item):
    """Colour-bar headline present from frame 0 (no animation, no sound)."""
    z = 80

    def __init__(self, text, x, y, size, rot, rgb):
        super().__init__(-1, None, None, False)
        self.text, self.x, self.y, self.size, self.rot, self.rgb = text, x, y, size, rot, rgb

    def draw(self, c, res, t):
        draw_label(c, res, self.text, self.x, self.y, 1.0, self.size, self.rot, 1.0, rgb=self.rgb)


class Tag(Item):
    """Colour-bar label (draw_label) that wipes in at t_in."""
    z = 75

    def __init__(self, text, x, y, size, rot, t_in, rgb=BAR):
        super().__init__(t_in)
        self.text, self.x, self.y, self.size, self.rot, self.rgb = text, x, y, size, rot, rgb

    def cues(self):
        return [("slide", self.t_in, 0.6, {})]

    def draw(self, c, res, t):
        u = ramp(t, self.t_in, 0.4)
        if u > 0:
            draw_label(c, res, self.text, self.x, self.y, 1.0, self.size, self.rot, u, rgb=self.rgb)


class Tick(Item):
    """Hand-drawn check mark, drawn on at t_in."""
    z = 60

    def __init__(self, x, y, size, t_in, rgb=GREEN, width=30):
        super().__init__(t_in)
        self.x, self.y, self.rgb, self.wd = x, y, rgb, width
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


class Glyph(Item):
    """Free-standing vector glyph drawn by fn(c, res, t, a) at (x, y); optional fade/scale-in at t_in."""
    z = 30

    def __init__(self, x, y, t_in, fn, pop=False, cue=None, z=None, r=900):
        super().__init__(t_in, None, z)
        self.x, self.y, self.fn, self.pop, self.cue, self.r = x, y, fn, pop, cue, r

    def bounds(self, res):
        return skia.Rect.MakeLTRB(self.x - self.r, self.y - self.r, self.x + self.r, self.y + self.r)

    def cues(self):
        return [(self.cue, self.t_in, 0.9, {})] if self.cue and self.t_in >= 0 else []

    def draw(self, c, res, t):
        if self.t_in < 0:
            a, k = 1.0, 1.0
        else:
            u = ramp(t, self.t_in, 0.35)
            if u <= 0:
                return
            a = min(1.0, u * 2.5)
            k = ease_out_back(u) if self.pop else 1.0
        c.save(); c.translate(self.x, self.y); c.scale(k, k)
        self.fn(c, res, t, a)
        c.restore()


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
        for k in range(1, 7):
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

    def bounds(self, res):
        r = self.size + 300
        return skia.Rect.MakeLTRB(self.x - r, self.y - r, self.x + r, self.y + r)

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
        for txt, yy, size, font in self.lines:
            draw_text(c, res, txt, 0, yy, size, font, (30, 28, 34), 0.92 * a, 0.02, "center")
        c.restore()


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


# ------------------------------------------------------------------ contents
def question_card(c, res, t, a, sh):
    """ASK BNB question card (hook): pinned, marker question, a blank AMOUNT box."""
    W, H = sh.w, sh.h
    L, R = -W / 2 + 170, W / 2 - 170
    draw_pin(c, 0, -H / 2 + 80, r=44, a=a)
    draw_label(c, res, "ASK BNB", L + 300, -H / 2 + 150, a, 120, -1.5, 1.0, rgb=BAR)
    draw_text(c, res, "A READER ASKS", R, -H / 2 + 250, 54, "mono", SUB, a, 0.05, "right")
    for i, ln in enumerate(("My contractor wants", "an advance.", "How much is fair?")):
        draw_text(c, res, ln, L, -H / 2 + 600 + i * 250, 215, "hand", INK, 0.95 * a, 0.0)
    y0 = H / 2 - 560
    draw_text(c, res, "AMOUNT", L, y0 - 40, 62, "label", (70, 62, 54), a, 0.06)
    c.drawRect(skia.Rect.MakeLTRB(L, y0, R, y0 + 300), paint((120, 110, 96), 0.6 * a, stroke=6))
    pp = paint((120, 110, 96), 0.7 * a, stroke=6); pp.setPathEffect(skia.DashPathEffect.Make([30, 22], 0))
    c.drawLine(L + 60, y0 + 210, R - 60, y0 + 210, pp)
    draw_text(c, res, "SAMPLE QUESTION  ·  FOR ILLUSTRATION", 0, H / 2 - 110, 46, "mono", (110, 98, 86), a, 0.04, "center")


def ask_first(c, res, t, a, sh):
    W, H = sh.w, sh.h
    L = -W / 2 + 180
    draw_pin(c, 0, -H / 2 + 80, r=44, a=a)
    draw_text(c, res, "ASK FIRST", L, -H / 2 + 440, 300, "cond", INK, a, 0.05)
    draw_text(c, res, "WHAT IS THE ADVANCE FOR?", L, -H / 2 + 600, 78, "mono", SUB, a, 0.02)
    c.drawLine(L, -H / 2 + 680, W / 2 - 180, -H / 2 + 680, paint(INK, 0.6 * a, stroke=6))
    for i in range(3):
        y = -H / 2 + 960 + i * 360
        c.drawRect(skia.Rect.MakeXYWH(L, y - 150, 170, 170), paint(INK, 0.75 * a, stroke=10))
        draw_text(c, res, str(i + 1), L + 300, y, 170, "cond", INK, 0.85 * a, 0.0, "center")
        c.drawLine(L + 420, y + 10, W / 2 - 180, y + 10, paint(GREY, 0.7 * a, stroke=8))


def q_header(num, l1, l2):
    def fn(c, res, t, a, sh):
        W, H = sh.w, sh.h
        tape(c, 0, -H / 2 + 10, 460, 110, -2, a)
        badge(c, res, -W / 2 + 330, 0, 190, num, a)
        draw_text(c, res, l1, -W / 2 + 620, -40, 200, "cond", INK, a, 0.04)
        draw_text(c, res, l2, -W / 2 + 620, 190, 200, "cond", INK, a, 0.04)
    return fn


def cover_rows(c, res, t, a, sh):
    W, H = sh.w, sh.h
    for i, y in enumerate(sh.rows):
        c.drawRect(skia.Rect.MakeXYWH(-W / 2 + 180, y - 120, 240, 240), paint(INK, 0.75 * a, stroke=14))
    draw_text(c, res, "THE ADVANCE IS FOR:", -W / 2 + 180, -H / 2 + 170, 70, "mono", SUB, a, 0.03)


def later_bill(c, res, t, a, sh):
    """Generic later running bill: no amounts, dashes in the amount column."""
    W, H = sh.w, sh.h
    L, R = -W / 2 + 150, W / 2 - 150
    tape(c, -W / 2 + 150, -H / 2 + 10, 300, 90, -10, a)
    tape(c, W / 2 - 150, -H / 2 + 10, 300, 90, 9, a)
    draw_text(c, res, "LATER BILL", L, -H / 2 + 300, 170, "label", INK, a, 0.02)
    draw_text(c, res, "SAMPLE FORMAT", R, -H / 2 + 300, 54, "mono", SUB, a, 0.05, "right")
    c.drawLine(L, -H / 2 + 370, R, -H / 2 + 370, paint(INK, 0.8 * a, stroke=8))
    rows = (("WORK DONE THIS STAGE", 0), ("LESS: ADVANCE ADJUSTED", 1), ("BALANCE NOW DUE", 2))
    for lab, i in rows:
        y = sh.rows[i]
        draw_text(c, res, lab, L, y, 84, "mono", INK, 0.95 * a, 0.0)
        for k in range(3):
            c.drawLine(R - 330 + k * 120, y - 26, R - 250 + k * 120, y - 26, paint(INK, 0.85 * a, stroke=10))
        if i == 1:
            c.drawLine(L, y + 70, R, y + 70, paint(GREY, 0.55 * a, stroke=4))
    for k, ln in enumerate((0.8, 0.55)):
        c.drawLine(L, H / 2 - 260 + k * 80, L + (R - L) * ln, H / 2 - 260 + k * 80, paint(GREY, 0.45 * a, stroke=20))


def work_strip(c, res, t, a, sh):
    W, H = sh.w, sh.h
    L, R = -W / 2 + 150, W / 2 - 150
    draw_text(c, res, "WORK", L, -H / 2 + 150, 80, "label", (70, 62, 54), a, 0.06)
    bar = skia.Rect.MakeLTRB(L, -H / 2 + 200, R, H / 2 - 90)
    c.drawRect(bar, paint((120, 110, 96), 0.7 * a, stroke=8))
    fill = 0.46 * ease_out_cubic(ramp(t, sh.t_in + 0.2, 0.9))
    c.drawRect(skia.Rect.MakeLTRB(L + 14, bar.top() + 14, L + 14 + (R - L - 28) * fill, bar.bottom() - 14), paint(GREY, 0.75 * a))
    # hatched "not done" part
    pp = paint((150, 140, 124), 0.35 * a, stroke=6)
    c.save(); c.clipRect(skia.Rect.MakeLTRB(L + 14 + (R - L - 28) * 0.46, bar.top() + 14, R - 14, bar.bottom() - 14))
    for xx in np.arange(L - 200, R + 200, 70):
        c.drawLine(xx, bar.bottom(), xx + 160, bar.top(), pp)
    c.restore()


def envelope(c, res, t, a, W, H, text):
    r = skia.Rect.MakeXYWH(-W / 2, -H / 2, W, H)
    c.drawRect(r.makeOffset(16, 30), paint((0, 0, 0), 0.5 * a, blur=24))
    paper_fill(c, res, r, a)
    c.drawRect(r, paint((214, 196, 160), 0.55 * a))
    fl = skia.Path(); fl.moveTo(-W / 2, -H / 2); fl.lineTo(0, -H / 2 + H * 0.55); fl.lineTo(W / 2, -H / 2)
    c.drawPath(fl, paint((120, 100, 70), 0.6 * a, stroke=8))
    draw_text(c, res, text, 0, H / 2 - 70, H * 0.26, "cond", (60, 44, 30), 0.9 * a, 0.08, "center")


def icon_note(c, res, a):
    """Signed note: page with lines, a signature squiggle and a pen."""
    r = skia.Rect.MakeXYWH(-230, -300, 460, 600)
    c.drawRect(r, paint((252, 250, 244), 0.95 * a)); c.drawRect(r, paint(INK, 0.8 * a, stroke=10))
    for k in range(5):
        c.drawLine(-170, -210 + k * 70, 170 - (k % 2) * 80, -210 + k * 70, paint(GREY, 0.8 * a, stroke=12))
    p = skia.Path(); p.moveTo(-170, 200)
    p.cubicTo(-130, 120, -100, 260, -60, 190); p.cubicTo(-20, 120, 10, 250, 50, 180); p.cubicTo(80, 140, 110, 220, 170, 170)
    sp = paint((30, 50, 120), 0.9 * a, stroke=10); sp.setStrokeCap(skia.Paint.kRound_Cap)
    c.drawPath(p, sp)
    c.drawLine(-170, 240, 170, 240, paint(INK, 0.6 * a, stroke=5))
    c.save(); c.translate(230, 140); c.rotate(35)
    c.drawRoundRect(skia.Rect.MakeXYWH(-24, -190, 48, 300), 20, 20, paint(DARK, 0.95 * a))
    tip = skia.Path(); tip.moveTo(-24, 110); tip.lineTo(24, 110); tip.lineTo(0, 170); tip.close()
    c.drawPath(tip, paint(DARK, 0.95 * a))
    c.restore()


def icon_record(c, res, a):
    """Generic payment record: a plain phone outline with a transaction list (no bank or app logo)."""
    r = skia.Rect.MakeXYWH(-190, -320, 380, 640)
    c.drawRoundRect(r, 50, 50, paint(DARK, 0.95 * a))
    scr = skia.Rect.MakeXYWH(-160, -260, 320, 510)
    c.drawRoundRect(scr, 16, 16, paint((236, 232, 222), a))
    c.drawRoundRect(skia.Rect.MakeXYWH(-50, -296, 100, 14), 7, 7, paint((90, 80, 70), a))
    for k in range(4):
        y = -200 + k * 110
        c.drawCircle(-110, y + 10, 26, paint(GREY, 0.8 * a))
        c.drawLine(-65, y, 90, y, paint(GREY, 0.85 * a, stroke=14))
        c.drawLine(-65, y + 34, 30, y + 34, paint(GREY, 0.55 * a, stroke=10))
    c.drawRoundRect(skia.Rect.MakeXYWH(-140, 225 - 300, 280, 1), 1, 1, paint(GREY, 0))


def icon_receipt(c, res, a):
    """Receipt slip with a zig-zag tear and dashed rows (no amounts)."""
    p = skia.Path(); p.moveTo(-200, -310); p.lineTo(200, -310); p.lineTo(200, 250)
    n = 8
    for i in range(n):
        x1 = 200 - (i + 0.5) * 400 / n; x2 = 200 - (i + 1) * 400 / n
        p.lineTo(x1, 300); p.lineTo(x2, 250)
    p.close()
    c.drawPath(p, paint((252, 250, 244), 0.95 * a)); c.drawPath(p, paint(INK, 0.8 * a, stroke=10))
    c.drawLine(-140, -230, 140, -230, paint(INK, 0.85 * a, stroke=18))
    for k in range(4):
        y = -140 + k * 80
        c.drawLine(-140, y, 40, y, paint(GREY, 0.8 * a, stroke=12))
        c.drawLine(90, y, 140, y, paint(INK, 0.8 * a, stroke=10))
    c.drawLine(-140, 190, 140, 190, paint(INK, 0.6 * a, stroke=5))


def icon_card(icon, label):
    def fn(c, res, t, a, sh):
        W, H = sh.w, sh.h
        draw_pin(c, 0, -H / 2 + 70, r=40, a=a)
        c.save(); c.translate(0, -90); icon(c, res, a); c.restore()
        draw_text(c, res, label, 0, H / 2 - 110, 120, "cond", INK, a, 0.05, "center")
    return fn


def bubble(c, res, t, a):
    """Orange comment bubble with three dots (generic, no app logo)."""
    w, h = 560, 360
    p = skia.Path(); p.addRoundRect(skia.Rect.MakeXYWH(-w / 2, -h / 2, w, h), 110, 110)
    tail = skia.Path(); tail.moveTo(-130, h / 2 - 20); tail.lineTo(-170, h / 2 + 120); tail.lineTo(-20, h / 2 - 20); tail.close()
    sh = skia.Path(p); sh.addPath(tail); sh.offset(14, 26)
    c.drawPath(sh, paint((0, 0, 0), 0.4 * a, blur=18))
    c.drawPath(p, paint(ORANGE, a)); c.drawPath(tail, paint(ORANGE, a))
    for k in (-1, 0, 1):
        c.drawCircle(k * 140, 0, 42, paint((252, 246, 236), a))


# ------------------------------------------------------------------ film
def build_film(doc):
    L, E = doc.L, doc.E
    W = Wt
    look = dict(LOOKS["wall"]); look["board"] = "cork.png"; look["vignette"] = 0.55; look["dim"] = (8, 5, 3)
    film = Film(doc.duration, fps=30, look=look)
    film.fade_in, film.fade_out = 0.0, 0.0
    T_NUM = W(1, "number")

    # ---- scene y centres (world)
    Y1, Y2, Y3, Y4, Y5, Y6, Y7, Y8 = -1300, 2000, 5500, 9000, 12600, 16000, 19300, 22400

    # ---- L01 hook: NOT A NUMBER. from frame 0; ASK BNB question card pinned; AMOUNT crossed out on "number";
    #      orange A PURPOSE. slams on "number" (the one slam)
    n0 = len(film.items)
    film.add(Headline("NOT A NUMBER.", -40, Y1 - 1880, 280, -1.5, BAR))
    qc = film.add(Sheet(0, Y1 + 420, 2750, 2350, 0.8, -1, question_card, z=12))
    y0 = qc.h / 2 - 560
    bx, by = qc.world(0, y0 + 150)
    film.add(PenMark("strike", bx, by, 2250, 160, t_in=T_NUM - 0.12, dur=0.3, width=34, rot=8, seed=3, rgb=RED, z=50))
    film.add(PenMark("strike", bx, by, 2250, 160, t_in=T_NUM + 0.05, dur=0.3, width=34, rot=-8, seed=4, rgb=RED, z=50, sfx=False))
    film.add(SlamLabel("A PURPOSE.", 160, Y1 - 1470, 280, 1.2, T_NUM + 0.12))
    n1 = len(film.items)

    # ---- L02 ASK FIRST checklist pins in
    af = Sheet(0, Y2, 2500, 2050, -0.8, L(2) - 0.15, ask_first); af.pin = True
    film.add(af)
    film.add(PenMark("underline", *af.world(-1250 + 180 + 520, -1025 + 480), 1040, 30, t_in=W(2, "ask") - 0.03, dur=0.4,
                     width=30, rot=-0.8, seed=7, rgb=ORANGE))
    film.add(PenMark("underline", *af.world(-1250 + 180 + 640, -1025 + 630), 1280, 20, t_in=W(2, "advance") - 0.05, dur=0.45,
                     width=14, rot=-0.8, seed=8, rgb=INK))
    n2 = len(film.items)

    # ---- L03 Q1 WHAT DOES IT COVER? three tags tick on their words
    film.add(Sheet(0, Y3 - 1000, 2700, 700, -1.0, L(3) - 0.2, q_header("1", "WHAT DOES", "IT COVER?"), z=13))
    cv = Sheet(0, Y3 + 500, 2500, 1750, 0.8, L(3) + 0.25, cover_rows)
    cv.rows = [-400, 110, 620]
    film.add(cv)
    for i, (txt, word) in enumerate((("MATERIALS", "materials"), ("LABOUR", "labour"), ("GETTING STARTED", "getting"))):
        tw = W(3, word)
        x0, y0w = cv.world(-1250 + 180 + 120, cv.rows[i])
        film.add(Tick(x0 + 20, y0w - 10, 230, tw + 0.05, width=36))
        tx, ty = cv.world(-1250 + 540, cv.rows[i])
        tl = text_width(doc.res(), txt, 200, "cond", 0.06) + 2 * 200 * 0.45
        film.add(Tag(txt, tx + tl / 2, ty - 125, 200, 0.8, tw - 0.04))
    n3 = len(film.items)

    # ---- L04 Q2 HOW IS IT ADJUSTED? later bill: "less: advance adjusted", dashes for amounts
    film.add(Sheet(0, Y4 - 1050, 2700, 700, 1.0, L(4) - 0.2, q_header("2", "HOW IS IT", "ADJUSTED?"), z=13))
    bill = Sheet(0, Y4 + 450, 2500, 1900, -0.8, W(4, "how") - 0.05, later_bill, watermark=True)
    bill.rows = [-280, 70, 420]
    film.add(bill)
    tl = text_width(doc.res(), "LESS: ADVANCE ADJUSTED", 84, "mono")
    hx, hy = bill.world(-1250 + 150 + tl / 2, bill.rows[1] - 28)
    film.add(PenMark("highlight", hx, hy, tl + 40, t_in=W(4, "adjusted") - 0.06, dur=0.4, width=110, rot=-0.8, seed=21, z=40))
    film.add(PenMark("underline", *bill.world(-1250 + 150 + 520, -950 + 325), 1040, 26, t_in=W(4, "later") - 0.05, dur=0.4,
                     width=20, rot=-0.8, seed=22, rgb=RED))
    film.add(PenMark("ellipse", *bill.world(1250 - 150 - 190, bill.rows[2] - 26), 520, 200, t_in=W(4, "bills") - 0.02,
                     dur=0.45, width=14, seed=23, rgb=RED))
    n4 = len(film.items)

    # ---- L05 Q3 IF WORK STOPS? unused money goes back
    film.add(Sheet(0, Y5 - 1100, 2700, 700, -1.0, L(5) - 0.2, q_header("3", "IF WORK", "STOPS?"), z=13))
    ws = film.add(Sheet(0, Y5 - 250, 2500, 560, 0.6, W(5, "if") - 0.1, work_strip))

    def pause(c, res, t, a):
        c.drawCircle(0, 0, 170, paint((252, 248, 240), 0.95 * a))
        c.drawCircle(0, 0, 170, paint(RED, 0.9 * a, stroke=16))
        for sx in (-50, 50):
            c.drawRoundRect(skia.Rect.MakeXYWH(sx - 24, -80, 48, 160), 10, 10, paint(RED, 0.95 * a))
    px, py = ws.world(-1250 + 150 + (2500 - 300) * 0.46, 40)
    film.add(Glyph(px, py, W(5, "stops") - 0.05, pause, pop=True, cue="pop", z=40, r=300))

    def env(c, res, t, a):
        envelope(c, res, t, a, 1050, 640, "UNUSED")
    film.add(Glyph(-640, Y5 + 700, W(5, "what") - 0.1, env, pop=True, cue="pop", z=20, r=800))
    film.add(Glyph(1000, Y5 + 720, -1, lambda c, res, t, a: hand_icon(c, 0, 0, 1.05, -1, a), z=19, r=700))
    film.add(PenMark("arrow", 260, Y5 + 330, 900, 170, t_in=W(5, "money") - 0.05, dur=0.45, width=26, rot=0, seed=31,
                     rgb=INK, z=45))
    film.add(Tag("COMES BACK", 300, Y5 + 1160, 150, -1.5, W(5, "used") - 0.05))
    n5 = len(film.items)

    # ---- L06 IN WRITING · ON RECORD · RECEIPT
    cards = []
    for k, (icon, lab, t_in, word) in enumerate(((icon_note, "IN WRITING", W(6, "answers"), "writing"),
                                                (icon_record, "ON RECORD", W(6, "pay") - 0.05, "record"),
                                                (icon_receipt, "RECEIPT", W(6, "keep") - 0.1, "receipt"))):
        x = (k - 1) * 1020
        cd = film.add(Sheet(x, Y6 + (40 if k == 1 else 0), 900, 1250, (-1.5, 0.8, -0.6)[k], t_in, icon_card(icon, lab)))
        cd.pin = True; cards.append(cd)
        film.add(Tick(x + 330, Y6 - 470, 230, W(6, word) + 0.1))
    n6 = len(film.items)

    # ---- L07 calm card
    film.add(IndexCard(80, Y7, 2500, 1040, 1.0, L(7) - 0.1,
                       ["GENERAL GUIDANCE.", "CONFIRM THE TERMS WITH", "YOUR ENGINEER OR ADVOCATE."], size=110))
    n7 = len(film.items)

    # ---- L08 ASK BNB sticky with a comment bubble
    film.add(Sticky(0, Y8, 1800, -2, L(8) - 0.3, [("ASK BNB", -560, 120, "label"), ("GOT A", -300, 170, "marker"),
                                                   ("QUESTION?", -100, 170, "marker"), ("COMMENT IT.", 140, 190, "marker")]))
    film.add(Glyph(60, Y8 + 560, W(8, "comment") - 0.05, bubble, pop=True, cue="bookmark", z=30, r=500))

    # ---- scene hand-off: a finished scene's items fade out once the camera leaves, so held frames show only
    #      the current scene
    for lo, hi, g in ((n0, n1, E(1) + 0.12), (n1, n2, E(2) + 0.12), (n2, n3, E(3) + 0.12), (n3, n4, E(4) + 0.1),
                      (n4, n5, E(5) + 0.12), (n5, n6, E(6) + 0.1), (n6, n7, E(7) + 0.1)):
        for it in film.items[lo:hi]:
            fade_after(it, g)

    # ---- camera (subjects sit at screen y~785: inside the 230-1340 content band)
    def shot(t, x, y, z, rad=None, st=0.5, rot=0.0):
        film.cam(t, x, y + 175 / (z * S), z, rot)
        film.focus(t, x, y, rad or 1700 / z, st)

    shot(0.0, 0, Y1 - 300, 1.0, rad=4200, st=0.3)
    shot(T_NUM + 0.3, 0, Y1 - 300, 1.03, rad=4200, st=0.3)
    shot(E(1) + 0.05, 0, Y1 - 300, 1.03, rad=4200, st=0.3)
    shot(L(2) + 0.35, 0, Y2, 1.28, st=0.45)
    shot(E(2) + 0.1, 0, Y2, 1.32, st=0.45, rot=0.3)
    shot(L(3) + 0.35, 0, Y3, 1.15, rad=2600, st=0.4)
    shot(E(3) + 0.05, 0, Y3, 1.17, rad=2600, st=0.4, rot=-0.3)
    shot(L(4) + 0.35, 0, Y4, 1.15, rad=2600, st=0.4)
    shot(E(4) + 0.05, 0, Y4, 1.17, rad=2600, st=0.4)
    shot(L(5) + 0.35, 0, Y5, 1.15, rad=2600, st=0.4)
    shot(E(5) + 0.05, 0, Y5, 1.17, rad=2600, st=0.4, rot=0.3)
    shot(L(6) + 0.4, 0, Y6, 1.12, rad=2800, st=0.4)
    shot(E(6) + 0.05, 0, Y6, 1.15, rad=2800, st=0.4)
    shot(L(7) + 0.4, 80, Y7, 1.3, rad=2600, st=0.45)
    shot(E(7) + 0.05, 80, Y7, 1.35, rad=2600, st=0.45, rot=-0.3)
    shot(L(8) + 0.35, 0, Y8, 1.22, rad=2600, st=0.45)
    shot(E(8) + 0.1, 0, Y8, 1.26, rad=2600, st=0.45)
    shot(doc.duration, 0, Y8, 1.0, rad=4000, st=0.3)
    return film
