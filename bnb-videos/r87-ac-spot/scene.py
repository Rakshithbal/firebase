"""R87 · Plot to Plan · "Planning an AC? Decide where it goes now". cinematic-film engine (Skia), document-board look
(cork desk for the hook, dark desk after). One slam: the indoor AC lands on the wall on "one".
Illustrated prints only: no brands, no sizes, no distances, no ratings."""
import math
from board_bits import *


def bedroom_art(c, res, t, a, r, t_spot):
    """Front view of a painted bedroom wall: window, bed, lamp and a dashed empty spot up high."""
    W, H = r.width(), r.height()
    c.drawRect(r, grad(-H / 2, H / 2, (226, 218, 198), (206, 194, 170), a))
    c.drawRect(R(-W / 2, -H / 2, W, 90), paint((248, 244, 234), a)); c.drawLine(-W / 2, -H / 2 + 90, W / 2, -H / 2 + 90, paint((170, 158, 136), a, stroke=7))
    fl = H / 2 - 190
    c.drawRect(R(-W / 2, fl, W, 190), paint((176, 140, 104), a)); c.drawRect(R(-W / 2, fl - 50, W, 50), paint((244, 240, 230), a))
    c.drawLine(-W / 2, fl, W / 2, fl, paint(OUT, 0.6 * a, stroke=6))
    # window with curtains, left
    w = R(-W / 2 + 190, -H / 2 + 330, 620, 760)
    box(c, w, SKY, a, 0, 22, (250, 246, 238)); c.drawLine(w.centerX(), w.top(), w.centerX(), w.bottom(), paint((250, 246, 238), a, stroke=22))
    c.drawLine(w.left(), w.centerY(), w.right(), w.centerY(), paint((250, 246, 238), a, stroke=18))
    for s in (-1, 1):
        x0 = w.centerX() + s * 390
        cu = R(x0 - 120, w.top() - 70, 240, 920); c.drawRect(cu, paint((120, 142, 160), a))
        for k in range(4):
            c.drawLine(cu.left() + 30 + k * 60, cu.top(), cu.left() + 30 + k * 60, cu.bottom(), paint((90, 110, 128), a, stroke=8))
    c.drawLine(w.left() - 220, w.top() - 80, w.right() + 220, w.top() - 80, paint((92, 74, 58), a, stroke=22))
    # bed seen from its foot, right
    bx = W / 2 - 860
    box(c, R(bx - 560, fl - 640, 1120, 520), (140, 98, 64), a, 40, 9)
    for s in (-1, 1):
        box(c, R(bx + s * 260 - 210, fl - 470, 420, 190), (250, 246, 238), a, 60, 7)
    box(c, R(bx - 600, fl - 330, 1200, 270), (108, 138, 146), a, 40, 9); c.drawRect(R(bx - 596, fl - 330, 1192, 70), paint((246, 240, 228), 0.95 * a))
    box(c, R(bx - 580, fl - 70, 90, 80), (92, 62, 40), a, 6, 6); box(c, R(bx + 490, fl - 70, 90, 80), (92, 62, 40), a, 6, 6)
    # empty spot
    u = 1.0
    sp = R(bx - 540, -H / 2 + 250, 1080, 340)
    c.drawRoundRect(sp, 60, 60, paint((255, 255, 255), 0.35 * a * u)); dashed(c, sp, (110, 92, 72), a * u, 14, 60)
    draw_text(c, res, "?", bx, -H / 2 + 520, 280, "cond", (110, 92, 72), 0.9 * a, 0, "center")


def section_art(c, res, t, a, r, tp, th, td):
    """Section through the outside wall: room on the left, open air on the right. The power point sits on the side wall beyond."""
    W, H = r.width(), r.height(); x0, x1 = r.left(), r.right(); y0, y1 = r.top(), r.bottom()
    wl, wr = 130, 370; ct, fl = y0 + 170, y1 - 240
    c.drawRect(r, grad(y0, y1, SKY, (222, 234, 238), a))
    c.drawRect(skia.Rect.MakeLTRB(x0, ct, wl, fl), grad(ct, fl, (240, 232, 214), (224, 212, 188), a))
    c.drawRect(skia.Rect.MakeLTRB(x0, fl - 46, wl, fl), paint((248, 244, 234), a))
    # bed for scale
    box(c, R(x0 - 60, fl - 420, 60, 420), (140, 98, 64), a, 10, 8); box(c, R(x0, fl - 230, 560, 150), (108, 138, 146), a, 30, 8)
    box(c, R(x0 + 10, fl - 290, 220, 80), (250, 246, 238), a, 36, 7); box(c, R(x0 + 500, fl - 90, 50, 90), (92, 62, 40), a, 4, 6)
    # ground outside, slab, sunshade, floor
    c.drawRect(skia.Rect.MakeLTRB(wr, fl + 60, x1, y1), paint((150, 118, 84), a)); c.drawLine(wr, fl + 60, x1, fl + 60, paint(OUT, a, stroke=9))
    for s in (skia.Rect.MakeLTRB(x0 - 20, y0 - 20, wr, ct), skia.Rect.MakeLTRB(x0 - 20, fl, wl, y1 + 20), skia.Rect.MakeLTRB(wr, ct + 60, wr + 330, ct + 120)):
        c.drawRect(s, paint((186, 182, 174), a)); hatch(c, s, 0.7 * a); c.drawRect(s, paint(OUT, a, stroke=9))
    wall = skia.Rect.MakeLTRB(wl, ct, wr, y1 + 20)
    bricks(c, wall, a, 120, 66); c.drawRect(wall, paint(OUT, a, stroke=10))
    # the AC that may come later (side view, dashed)
    ay = ct + 180
    p = skia.Path(); p.moveTo(wl - 6, ay); p.lineTo(wl - 200, ay); p.quadTo(wl - 260, ay + 30, wl - 258, ay + 190); p.quadTo(wl - 250, ay + 290, wl - 160, ay + 300); p.lineTo(wl - 6, ay + 300); p.close()
    c.drawPath(p, paint((255, 255, 255), 0.75 * a)); dp = paint((70, 74, 82), a, stroke=11); dp.setPathEffect(skia.DashPathEffect.Make([38, 22], 0)); c.drawPath(p, dp)
    draw_text(c, res, "AC", wl - 128, ay + 160, 96, "cond", (70, 74, 82), a, 0.04, "center"); draw_text(c, res, "LATER", wl - 128, ay + 235, 62, "cond", (70, 74, 82), a, 0.04, "center")
    # 1 power point on the side wall
    u = ease_out_cubic(ramp(t, tp, 0.5)); sx, sy = -520, ay + 150
    pipe(c, [(sx, ct), (sx, sy)], COND, 24, a, u)
    k = ease_out_back(ramp(t, tp + 0.25, 0.3))
    if k > 0:
        c.save(); c.translate(sx, sy); c.scale(k, k); socket(c, 0, 0, 155, a); c.restore()
    # 2 sleeve through the wall, sloping down to the outside
    u = ease_out_cubic(ramp(t, th, 0.45)); hy = ay + 250; sl = 46
    if u > 0:
        xe = wl - 26 + (wr - wl + 62) * u; ye = hy + sl * u
        q = lambda d: [(wl - 26, hy - d), (xe, ye - d), (xe, ye + d), (wl - 26, hy + d)]
        poly(c, q(62), (236, 238, 240), a, 9); poly(c, q(38), (54, 50, 50), a, 0)
    # 3 drain: hose through the sleeve, then a pipe down the outside wall to a gully
    u = ramp(t, td, 0.9); dx = wr + 130
    if u > 0:
        pipe(c, [(wl - 60, hy - 16), (wl + 20, hy + 2), (wr + 20, hy + sl + 4), (dx, hy + sl + 30), (dx, fl + 40)], (228, 232, 236), 44, a, ease_in_out(u))
        for yy in (hy + 420, hy + 900):
            if u > 0.8: c.drawLine(wr, yy, dx + 40, yy, paint((60, 58, 60), a, stroke=18))
    g = R(dx - 130, fl + 30, 260, 70); box(c, g, (120, 118, 116), a, 8, 8)
    for i in range(6): c.drawLine(g.left() + 30 + i * 40, g.top() + 8, g.left() + 30 + i * 40, g.bottom() - 8, paint(OUT, a, stroke=12))
    if t > td + 0.7:
        for i in range(3):
            f = ((t - td - 0.7) * 0.75 + i / 3) % 1; drop(c, dx, hy + sl + 170 + f * (fl - hy - 260), 26, a, BLUE)
    draw_text(c, res, "INSIDE", x0 + 330, fl + 150, 96, "label", (62, 56, 50), 0.9 * a, 0.1, "center")
    draw_text(c, res, "OUTSIDE", (wr + x1) / 2, fl + 205, 84, "label", (250, 244, 232), 0.95 * a, 0.1, "center")


def balcony_art(c, res, t, a, r, tu):
    """Back wall of a balcony: glass door, the pipe hole, copper pipes, and the outdoor unit standing on the floor."""
    W, H = r.width(), r.height(); x0, x1, y0, y1 = r.left(), r.right(), r.top(), r.bottom(); fl = y1 - 430
    c.drawRect(r, grad(y0, fl, (214, 196, 164), (198, 178, 144), a))
    c.drawRect(R(x0, y0, W, 120), paint((176, 172, 166), a)); c.drawLine(x0, y0 + 120, x1, y0 + 120, paint(OUT, a, stroke=8))
    # floor tiles in perspective
    c.drawRect(skia.Rect.MakeLTRB(x0, fl, x1, y1), paint((168, 152, 138), a))
    for k in range(-9, 10):
        c.drawLine(k * 150, fl, k * 330, y1, paint((132, 118, 106), a, stroke=7))
    for yy in (90, 220, 400):
        c.drawLine(x0, fl + yy, x1, fl + yy, paint((132, 118, 106), a, stroke=7))
    c.drawRect(R(x0, fl - 40, W, 40), paint((238, 230, 214), a)); c.drawLine(x0, fl, x1, fl, paint(OUT, a, stroke=8))
    # glass door
    d = R(x0 + 110, y0 + 330, 640, fl - y0 - 330); box(c, d, (122, 88, 60), a, 0, 9)
    for i in range(2):
        g = R(d.left() + 40 + i * 290, d.top() + 40, 270, d.height() - 110); box(c, g, (176, 204, 216), a, 0, 7)
        c.drawLine(g.left() + 40, g.top() + 330, g.left() + 190, g.top() + 90, paint((255, 255, 255), 0.6 * a, stroke=16))
    c.drawLine(d.centerX() + 34, d.centerY() + 60, d.centerX() + 34, d.centerY() + 170, paint((226, 222, 212), a, stroke=22))
    # sleeve and copper pipes down to the unit
    ux, uy = 420, fl - 330
    hx, hy = ux + 200, y0 + 430
    c.drawCircle(hx, hy, 74, paint((240, 240, 238), a)); c.drawCircle(hx, hy, 74, paint(OUT, a, stroke=8)); c.drawCircle(hx, hy, 50, paint((52, 48, 48), a))
    u = ease_in_out(ramp(t, tu + 0.1, 0.7))
    pipe(c, [(hx - 16, hy), (hx - 16, uy - 180)], (190, 112, 62), 24, a, u); pipe(c, [(hx + 26, hy), (hx + 26, uy - 180)], (52, 52, 56), 40, a, u)
    # outdoor unit
    k = 0.35 + 0.65 * ease_out_cubic(ramp(t, tu - 0.25, 0.35))
    b = a * k
    c.save(); c.translate(ux, uy)
    c.drawRect(R(-440, 300, 900, 60), paint((0, 0, 0), 0.28 * b, blur=22))
    for s in (-1, 1): box(c, R(s * 300 - 80, 262, 160, 66), (70, 70, 74), b, 8, 7)
    bd = R(-470, -290, 940, 560); c.drawRoundRect(bd, 30, 30, grad(-290, 270, (250, 250, 248), (212, 214, 214), b)); c.drawRoundRect(bd, 30, 30, paint(OUT, b, stroke=11))
    c.drawLine(210, -286, 210, 266, paint((150, 150, 150), b, stroke=7))
    for i in range(7): c.drawLine(265, -200 + i * 44, 415, -200 + i * 44, paint((130, 132, 134), b, stroke=10))
    c.drawCircle(-125, -10, 236, paint((66, 70, 74), b)); c.save(); c.translate(-125, -10); c.rotate((t * 150) % 360)
    for i in range(3):
        c.rotate(120); q = skia.Path(); q.moveTo(0, 0); q.cubicTo(60, -60, 90, -190, 10, -214); q.cubicTo(-60, -200, -60, -90, 0, 0); c.drawPath(q, paint((168, 174, 178), b))
    c.restore(); c.drawCircle(-125, -10, 40, paint((210, 212, 212), b))
    for rr in (100, 150, 200, 236): c.drawCircle(-125, -10, rr, paint((222, 224, 224), b, stroke=7))
    for i in range(8):
        th = i * math.pi / 4; c.drawLine(-125 + 40 * math.cos(th), -10 + 40 * math.sin(th), -125 + 236 * math.cos(th), -10 + 236 * math.sin(th), paint((222, 224, 224), b, stroke=7))
    c.restore()


def spanner(c, a):
    """Open-end spanner lying along x (jaws at the left)."""
    box(c, R(-40, -34, 560, 68), (176, 180, 186), a, 20, 8)
    p = skia.Path(); p.addCircle(-90, 0, 105); q = skia.Path(); q.addRect(R(-230, -44, 170, 88)); p = skia.Op(p, q, skia.PathOp.kDifference_PathOp)
    c.drawPath(p, paint((176, 180, 186), a)); c.drawPath(p, paint(OUT, a, stroke=8))


def hand_art(c, res, t, a):
    c.save(); c.translate(-220, 10); c.rotate(-6); spanner(c, a); c.restore()
    hand_icon(c, 330, 0, 1.5, -1, a)


def ac_mark(c, u, a, flip):
    """Orange AC mark on an outside wall, with a short arrow showing the pipe going out."""
    if u <= 0: return
    k = ease_out_back(u)
    c.save(); c.scale(flip * k, k)
    c.drawRoundRect(R(24, -150, 92, 300), 18, 18, paint(ORANGE, a)); c.drawRoundRect(R(24, -150, 92, 300), 18, 18, paint((120, 34, 0), a, stroke=7))
    pp = paint(ORANGE, a, stroke=20); c.drawLine(30, 80, -130, 80, pp); c.drawLine(-130, 80, -88, 46, pp); c.drawLine(-130, 80, -88, 114, pp)
    c.restore()


def plan_marks(c, res, t, a, r, t1, t2):
    c.drawRect(r, paint((250, 247, 240), a)); k = min(r.width() / 2060, r.height() / 1330); c.scale(k, k)
    plan_art(c, res, a)
    for x, y, f, tt in ((-856, -330, 1, t1), (856, -330, -1, t2)):
        c.save(); c.translate(x, y); ac_mark(c, ramp(t, tt, 0.3), a, f); c.restore()


def raw_wall(c, res, t, a, r, ts, tp, plaster=None, k=1.0):
    """Unplastered brick wall with a chalk AC outline, a capped sleeve and a wired point."""
    bricks(c, r, a, 170, 74); y0, y1 = r.top(), r.bottom()
    b = R(-470, y0 + 150, 940, 300); dashed(c, b, (252, 250, 244), 0.95 * a, 14, 40)
    draw_text(c, res, "AC HERE", 0, b.centerY() + 52, 150, "marker", (252, 250, 244), 0.95 * a, 0.02, "center")
    u = ease_out_back(ramp(t, ts, 0.35)); sx, sy = -330, b.bottom() + 190
    if u > 0:
        c.save(); c.translate(sx, sy); c.scale(u, u)
        c.drawCircle(0, 0, 128, paint((206, 198, 186), a)); c.drawCircle(0, 0, 100, paint((246, 246, 244), a)); c.drawCircle(0, 0, 100, paint(OUT, a, stroke=9))
        c.drawCircle(0, 0, 70, paint(ORANGE, a)); c.drawCircle(0, 0, 70, paint((120, 34, 0), a, stroke=7)); c.drawLine(-34, 0, 34, 0, paint((255, 240, 230), a, stroke=16))
        c.restore()
    u = ease_out_cubic(ramp(t, tp, 0.4)); px = 660
    if u > 0:
        g = paint((206, 198, 186), a, stroke=66); g.setStrokeCap(skia.Paint.kButt_Cap); c.drawLine(px, y0, px, y0 + (sy - y0) * u, g)
        pipe(c, [(px, y0), (px, sy)], COND, 26, a, u)
        k2 = ease_out_back(ramp(t, tp + 0.2, 0.3))
        if k2 > 0:
            c.save(); c.translate(px, sy); c.scale(k2, k2); c.drawRect(R(-190, -140, 380, 280), paint((206, 198, 186), a)); socket(c, 0, 0, 160, a); c.restore()


def trowel(c, res, t, a):
    """Plastering trowel with a little mortar on the blade, tip to the left."""
    poly(c, [(-520, 0), (-60, -210), (20, 0), (-60, 210)], (196, 200, 206), a, 11)
    p = skia.Path(); p.moveTo(-400, 8); p.cubicTo(-300, -110, -150, -150, -90, -100); p.cubicTo(-40, -20, -70, 100, -130, 120); p.cubicTo(-240, 130, -350, 60, -400, 8)
    c.drawPath(p, paint((150, 146, 140), a)); c.drawPath(p, paint((110, 106, 100), a, stroke=7))
    c.drawLine(10, 0, 160, 0, paint((60, 60, 64), a, stroke=52)); c.drawLine(10, 0, 160, 0, paint((170, 174, 180), a, stroke=32))
    box(c, R(150, -58, 400, 116), (150, 96, 54), a, 50, 9); c.drawLine(210, -22, 480, -22, paint((206, 150, 100), a, stroke=12))


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    T_LAND = W(1, "one"); T_OUT = T_LAND + 0.1
    film.add(Headline("PLAN THE", 0, -2960, 250, -1.5, DARKT, t_out=T_OUT))
    film.add(Headline("AC SPOT.", 40, -2560, 330, 1.2, ORANGE, t_out=T_OUT))
    film.add(Print(0, -470, 2940, 2300, -2.5, -1, lambda c, r_, t, a, r: bedroom_art(c, r_, t, a, r, 0), z=9))
    # dashed spot centre in the print (local): x = w/2 - 860, y = -h/2 + 420
    lx, ly = (2940 - 120) / 2 - 860, -(2300 - 120) / 2 + 420
    sx, sy = rot_point(0, -470, lx, ly, -2.5)
    film.add(Cut(sx, sy, 1160, 420, -2.5, T_LAND - 0.45, lambda c, r_, t, a: ac_indoor(c, a, 1120, 380), mode="slam", t_land=T_LAND))
    cuts = [(len(film.items), E(1) + 0.05)]

    # L02: section: power point, pipe hole, drain
    Y2 = 4300
    tp, th, td = W(2, "power") - 0.1, W(2, "pipe") + 0.05, W(2, "drain") - 0.05
    film.add(Print(0, Y2 + 175, 2080, 2150, -1, L(2) - 0.15, lambda c, r_, t, a, r: section_art(c, r_, t, a, r, tp, th, td), z=12))
    film.add(Tag("READY FOR AN AC", 0, Y2 - 1200, 180, -1.5, L(2) + 0.25, rgb=ORANGE))
    film.add(Tag("POWER POINT", -560, Y2 + 10, 100, 0, tp + 0.4, rgb=DARKT))
    film.add(Tag("PIPE HOLE", 700, Y2 - 330, 100, 0, th + 0.35, rgb=DARKT))
    film.add(Tag("DRAIN", 760, Y2 + 420, 100, 0, td + 0.5, rgb=BLUE))
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: outdoor unit on the balcony, within reach
    Y3 = 9300
    film.add(Print(0, Y3 + 175, 2080, 2150, 1, L(3) - 0.15, lambda c, r_, t, a, r: balcony_art(c, r_, t, a, r, W(3, "outdoor")), z=12))
    film.add(Tag("OUTDOOR UNIT", 215, Y3 - 60, 100, 0, W(3, "outdoor") + 0.35, rgb=DARKT))
    film.add(Cut(820, Y3 + 870, 1400, 520, -14, W(3, "someone") - 0.05, hand_art, mode="right", z=40, scale=0.86, snd=("slide", 0.8)))
    film.add(Tag("EASY TO REACH", 0, Y3 - 1200, 190, -1.5, W(3, "someone") + 0.1, rgb=ORANGE))
    cuts.append((len(film.items), E(3) + 0.1))

    # L04: mark the plan, then sleeve + point on the raw wall
    Y4 = 14300
    film.add(Print(0, Y4 - 700, 2100, 1420, -1, L(4) - 0.15, lambda c, r_, t, a, r: plan_marks(c, r_, t, a, r, W(4, "each") - 0.05, W(4, "bedroom") + 0.1), z=12))
    ts, tq = W(4, "sleeve") - 0.1, W(4, "point") - 0.15
    film.add(Print(0, Y4 + 740, 2100, 1300, 1, W(4, "leave") - 0.3, lambda c, r_, t, a, r: raw_wall(c, r_, t, a, r, ts, tq), z=13))
    film.add(Tag("SLEEVE", -330 - 10, Y4 + 1160, 100, 0, ts + 0.3, rgb=DARKT))
    film.add(Tag("POINT", 660 - 10, Y4 + 1160, 100, 0, tq + 0.3, rgb=DARKT))
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: electrician + plumber, before the plaster
    Y5 = 19300
    film.add(Print(0, Y5 - 480, 2140, 1300, -1, L(5) - 0.15, lambda c, r_, t, a, r: raw_wall(c, r_, t, a, r, -9, -9), z=12))
    film.add(Role(-535, Y5 + 800, 1000, 1000, -1.5, L(5) - 0.05, "YOUR", "ELECTRICIAN", glyph_plug, W(5, "electrician") + 0.1))
    film.add(Role(535, Y5 + 810, 1000, 1000, 1.5, L(5) + 0.15, "YOUR", "PLUMBER", glyph_tap, W(5, "plumber") + 0.1))
    film.add(Tag("BEFORE PLASTER", 0, Y5 - 1390, 190, -1.5, W(5, "before") - 0.05, rgb=ORANGE))
    film.add(Cut(690, Y5 - 130, 1100, 460, -24, W(5, "walls") - 0.15, trowel, mode="right", z=40, snd=("slide", 0.8)))
    cuts.append((len(film.items), E(5) + 0.1))

    YS = Y5 + 5200
    save_card(film, shot, doc, YS, [("SAVE THIS", -260, 215), ("BEFORE THE", 20, 180), ("WIRING STARTS", 270, 160)], L(6), W(6, "save"))
    fade_groups(film, cuts)

    shot(0.0, 0, -1240, 1.0, rad=4400, st=0.3)
    shot(T_LAND + 0.3, 0, -1240, 1.01, rad=4400, st=0.3)
    shot(T_OUT + 0.62, 0, -1220, 1.02, rad=4400, st=0.3)
    shot(L(2) + 0.45, 0, Y2, 1.5, rad=3000, st=0.35)
    shot(E(2) + 0.05, 0, Y2 + 10, 1.52, rad=3000, st=0.35)
    shot(L(3) + 0.35, 0, Y3, 1.5, rad=3000, st=0.35)
    shot(E(3) + 0.05, 0, Y3 + 10, 1.52, rad=3000, st=0.35)
    shot(L(4) + 0.35, 0, Y4 - 680, 1.5, rad=3000, st=0.35)
    shot(W(4, "leave") - 0.35, 0, Y4 - 670, 1.52, rad=3000, st=0.35)
    shot(W(4, "leave") + 0.3, 0, Y4 - 10, 1.28, rad=3600, st=0.35)
    shot(E(4) + 0.05, 0, Y4, 1.3, rad=3600, st=0.35)
    shot(L(5) + 0.35, 0, Y5 - 10, 1.28, rad=3600, st=0.35)
    shot(E(5) + 0.05, 0, Y5, 1.3, rad=3600, st=0.35)
    shot(L(6) + 0.35, 0, YS - 100, 1.25, rad=2600, st=0.45)
    shot(E(6) + 0.1, 0, YS - 100, 1.3, rad=2600, st=0.45)
    shot(doc.duration, 0, YS - 750, 0.62, rad=9000, st=0.25)
    return film
