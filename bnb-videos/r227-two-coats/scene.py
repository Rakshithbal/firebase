"""R227 · Quote Decoded · "Two coats of paint." Is that all? Board style. One slam: the orange plate on "what's".
The steps are drawn as one wall peeled back layer by layer. No product names: the product column is blank."""
from s7_kit import *

COAT = (86, 142, 148); PLAST = (168, 158, 144); PUT = (222, 214, 200); SMOOTH = (238, 233, 224); PRIM = (252, 252, 250)
STEPS = ("CLEANING", "PUTTY", "SANDING", "PRIMER", "COLOUR")


def strips(c, a, x, y, w, h, u, t=0.0):
    """Wall sample: each coat starts one strip further right, so every layer stays visible. u[i] 0..1 = how far step i is done."""
    k = w / 5; c.save(); c.clipRect(rect(x, y, w, h)); box(c, x, y, w, h, PLAST, None, a); speck(c, x, y, w, h, 260, (132, 122, 108), .7 * a, 2, 3, 9)
    d = 1 - u[0]
    if d > 0: speck(c, x + w * u[0], y, w * d, h, 190, (112, 92, 70), .85 * a, 5, 8, 22)
    for i, rgb in ((1, PUT), (2, SMOOTH), (3, PRIM), (4, COAT)):
        if u[i] <= 0: continue
        xi = x + k * i; ww = (w - k * i) * u[i]; box(c, xi, y, ww, h, rgb, None, a); c.drawLine(xi, y, xi, y + h, paint(DARK, .55 * a, stroke=8))
        if i == 1:
            c.save(); c.clipRect(rect(xi, y, min(ww, k), h)); rng = np.random.default_rng(8)
            for _ in range(26): X, Y_ = xi + rng.uniform(-40, k), y + rng.uniform(0, h); c.drawArc(rect(X, Y_, 240, 130), 190, 110, False, paint((186, 176, 158), .8 * a, stroke=9))
            c.restore()
        if i == 2:
            c.save(); c.clipRect(rect(xi, y, min(ww, k), h)); [c.drawLine(xi, yy, xi + k, yy - 60, paint((206, 200, 188), .6 * a, stroke=4)) for yy in np.arange(y, y + h + 80, 46)]; c.restore()
        if i == 4: [c.drawRect(rect(xi, yy, ww, 26), paint((112, 168, 172), .5 * a)) for yy in np.arange(y + 20, y + h, 120)]
    c.restore(); box(c, x, y, w, h, None, (DARK, 11), a)


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt; film = new_film(doc); shot = shooter(film); cuts = []; add = film.add
    cut = lambda i: cuts.append((len(film.items), E(i) + .1))
    TS = W(1, "what") + .02; T_OUT = E(1) - .1
    add(Headline("WHAT COMES", 0, -2960, 270, -1.5, ORANGE, t_out=T_OUT)); add(Headline("BEFORE?", 60, -2520, 240, 1.2, DARKT, t_out=T_OUT))
    def s1():
        def wall(c, res, t, a):
            box(c, -1600, -1050, 3200, 2100, PRIM, None, a); rng = np.random.default_rng(3)
            for k in range(7): box(c, -1600 + k * 457, -1050, 463, 2100 if k < 5 else 2100 - 500 * (k - 4), COAT if k % 2 else (92, 150, 156), None, a)
            box(c, -1600, -1050, 3200, 2100, None, (DARK, 14), a)
        add(Art(0, -900, 3200, 2100, -1.5, -1, wall, fill=None, z=11))
        def ql(c, res, t, a):
            title(c, res, "QUOTE", -800, -170, 110, a, SUB); title(c, res, "(SAMPLE)", 800, -170, 84, a, RED, "cond", "right", .06); title(c, res, "TWO COATS OF PAINT", -800, 80, 210, a, mw=1600); blank(c, -800, 800, 210, a)
        add(Art(-560, -1420, 1850, 640, -3, -1, ql, z=14))
        def rl(c, res, t, a): c.translate(0, 110 * math.sin(t * 2.6)); roller(c, a, 1.75, COAT)
        add(Art(1090, -560, 0, 0, 0, -1, rl, fill=None, z=16)); add(Art(-250, -430, 2450, 620, -6, TS - .55, plate("WHAT'S UNDER IT?", 430, 2450), land=TS, z=40, deco=None))
        cuts.append((len(film.items), E(1) + .12))
    def s2(Y):
        w = [W(2, x) for x in ("cleaning", "putty", "sanding", "primer")]; tb = W(2, "before")
        def wall(c, res, t, a):
            u = [ease_in_out(ramp(t, x - .1, .5)) for x in w] + [1.0]
            strips(c, a, -1080, -620, 2160, 1240, u, t)
            for i, n in enumerate(STEPS):
                on = eo(t, w[i] - .1, .3) if i < 4 else 1; title(c, res, n, -864 + i * 432, 800, 150, a * (.35 + .65 * on), INK, "cond", "center", .02, 400)
            x0, x1 = -1060, 620; v = eo(t, tb - .1, .5)
            if v > 0: arrow(c, x0, -740, x0 + (x1 - x0) * v, -740, ORANGE, 24, 1, a); title(c, res, "BEFORE THE COLOUR", x0, -820, 170, a * v, ORANGE, "cond", "left", .05)
            tools = (lambda: broom(c, a, .78), lambda: putty_knife(c, a, .8), lambda: sand_block(c, a, .85), lambda: brush(c, a, .8, PRIM))
            for i in range(4):
                p = ramp(t, w[i] - .25, .25); q = 1 - ramp(t, (w[i + 1] if i < 3 else E(2) + 9) - .2, .25)
                if p > 0 and q > 0:
                    c.saveLayerAlpha(None, int(255 * min(p, q) * a)); c.translate(-864 + i * 432 + 36 * math.sin(t * 9), 130 + 60 * math.sin(t * 6)); c.rotate(-10); tools[i](); c.restore()
        add(Art(0, Y + 20, 2300, 2060, 0, L(2) - .15, wall)); [sfx(film, "slide", x - .1, .7) for x in w]; cut(2)
    def s3(Y):
        ts, tc = W(3, "skipped"), W(3, "charged")
        def q(c, res, t, a):
            title(c, res, "QUOTE", -960, -850, 170, a); title(c, res, "(SAMPLE)", 960, -855, 88, a, RED, "cond", "right", .06); c.drawLine(-960, -785, 960, -785, paint(INK, a, stroke=9))
            for i, n in enumerate(("CLEANING", "PUTTY", "SANDING", "PRIMER")):
                y = -570 + i * 265; dashbox(c, -960, y - 145, 1920, 205, (150, 140, 124), 8, a); title(c, res, n, -910, y + 5, 125, .55 * a); u = ease_in_out(ramp(t, ts - .1 + .08 * i, .22))
                if u > 0: c.drawLine(-940, y - 35, -940 + 900 * u, y - 55, paint(RED, a, stroke=22))
            box(c, -990, 470, 1980, 260, (206, 226, 226), None, a); title(c, res, "TWO COATS OF PAINT", -960, 640, 150, a, mw=1400); sample(c, res, 2160, a, 2100)
        add(Art(-20, Y + 20, 2150, 2160, -1, L(3) - .15, q)); add(Tag("SKIPPED?", 560, Y - 720, 210, 4, ts - .05, rgb=RED))
        def bill(c, res, t, a): c.scale(1.05, 1.05); bill_art(c, res, a, 900, 1080, "EXTRA", 3); box(c, -390, 210, 780, 170, ORANGE, None, a); title(c, res, "CHARGED LATER", 0, 338, 140, a, CREAMT, "cond", "center", .04, 720)
        add(Art(660, Y + 420, 950, 1130, 4, tc - .12, bill, fill=None, z=30)); cut(3)
    def s4(Y):
        te, tn = W(4, "every"), W(4, "name")
        def q(c, res, t, a):
            title(c, res, "QUOTE", -1000, -880, 180, a); title(c, res, "(SAMPLE)", 1000, -885, 88, a, RED, "cond", "right", .06); c.drawLine(-1000, -810, 1000, -810, paint(INK, a, stroke=9)); u = eo(t, tn - .15, .4)
            if u > 0: box(c, 30, -780, 1000, 1560 * u, (252, 214, 190), None, a)
            title(c, res, "STEP", -1000, -660, 110, a, SUB, "cond", "left", .06); title(c, res, "PRODUCT NAME", 80, -660, 120, a * (.4 + .6 * u), ORANGE if u > .3 else SUB, "cond", "left", .06)
            for i, n in enumerate(STEPS):
                y = -420 + i * 270; r = eo(t, te - .1 + .13 * i, .3); title(c, res, n, -820, y, 135, a * (.3 + .7 * r)); box(c, -1000, y - 112, 120, 120, None, (DARK, 9), a, 10); tick(c, -945, y - 50, 110, r, GREEN, 24, a); blank(c, 80, 980, y + 10, a); c.drawLine(-1000, y + 88, 1000, y + 88, paint(GREY, .5 * a, stroke=4))
            sample(c, res, 2160, a, 2200)
        add(Art(0, Y - 20, 2240, 2160, -.8, L(4) - .15, q)); [sfx(film, "tick", te - .1 + .13 * i, .6) for i in range(5)]
        for x, lab, rgb, d in ((560, "", PUT, 0), (900, "", COAT, .12)):
            add(Art(x, Y + 1180, 0, 0, 0, tn - .1 + d, (lambda lab, rgb: lambda c, res, t, a: (tin(c, res, a, .82, lab, rgb), c.drawLine(-120, -150, 120, -150, paint(INK, .8 * a, stroke=8))))(lab, rgb), fill=None, z=30))
        cut(4)
    def s5(Y):
        tc, tt, tm = W(5, "cover"), W(5, "touch"), W(5, "marks")
        def room(c, res, t, a):
            c.save(); c.clipRect(rect(-1150, -1150, 2300, 2300)); box(c, -1150, -1150, 2300, 1400, COAT, None, a); box(c, -1150, 190, 2300, 90, CREAMT, (DARK, 8), a); box(c, -1150, 280, 2300, 870, (226, 216, 200), None, a)
            for k in range(-9, 10): c.drawLine(k * 200, 280, k * 430, 1150, paint((170, 156, 134), a, stroke=7))
            for y in (370, 500, 680, 920): c.drawLine(-1150, y, 1150, y, paint((170, 156, 134), a, stroke=7))
            box(c, 420, -760, 560, 620, GLASS, (DARK, 12), a); box(c, 390, -140, 620, 46, CREAMT, (DARK, 9), a); c.drawLine(700, -760, 700, -140, paint(DARK, a, stroke=10))
            u = ease_in_out(ramp(t, tc - .2, .7))                       # the sheet slides over the floor
            if u > 0:
                X = -1150 + 2150 * u; p = skia.Path(); p.moveTo(-1150, 330); p.lineTo(X - 130, 330); p.quadTo(X - 60, 500, X - 30, 700); p.quadTo(X + 40, 900, X + 60, 1100); p.lineTo(-1150, 1100); p.close()
                c.drawPath(p, paint((244, 236, 214), a)); c.drawPath(p, paint(DARK, .8 * a, stroke=9)); c.save(); c.clipPath(p, True)
                for k in range(6): c.drawLine(-1000 + k * 380, 340, -1120 + k * 430, 1100, paint((206, 194, 164), a, stroke=12))
                speck(c, -900, 420, 1500, 600, 16, COAT, a, 12, 10, 30); c.restore()
            rng = np.random.default_rng(6); v = ramp(t, tt - .05, 1.1)
            for k, (mx, my) in enumerate(((-820, -560), (-560, -280), (-250, -640))):
                f = 1 - ramp(v, .25 + .22 * k, .2)
                if f > 0: [c.drawLine(mx + d, my + d * .4, mx + 130 + d * .6, my - 46 + d * .7, paint((52, 64, 66), f * .85 * a, stroke=13)) for d in (0, 34, 70)]
            c.restore(); box(c, -1150, -1150, 2300, 2300, None, (DARK, 12), a)
        add(Art(0, Y + 10, 2300, 2300, 0, L(5) - .15, room, fill=None)); sfx(film, "slide", tc - .2, 1)
        add(Art(330, Y + 760, 0, 0, 0, tc + .25, lambda c, res, t, a: tin(c, res, a, .85, "", COAT), fill=None, z=20))
        def br(c, res, t, a):
            v = ramp(t, tt - .05, 1.1); P = ((-820, -560), (-560, -280), (-250, -640)); k = min(2, int(v * 3)); f = min(1, v * 3 - k); x0, y0 = P[max(0, k - 1)] if k else P[0]; x1, y1 = P[k]; g = ease_in_out(min(1, f * 2)); c.translate(x0 + (x1 - x0) * g + 90 + 30 * math.sin(t * 16), y0 + (y1 - y0) * g); c.rotate(24); brush(c, a, .8, COAT)
        add(Art(0, Y + 10, 0, 0, 0, tt - .25, br, fill=None, z=32)); add(Tag("COVER THE FLOOR", -330, Y + 880, 190, -1, tc + .1)); add(Tag("TOUCH UP THE MARKS", -330, Y - 90, 180, 1, tt, rgb=DARKT)); cut(5)
    s1()
    for i, (f, Y) in enumerate(((s2, 4300), (s3, 9200), (s4, 14200), (s5, 19200))): f(Y); hold(shot, L(i + 2) + .38, E(i + 2) + .05, Y)
    hook_shots(shot, TS, T_OUT); save_card(film, shot, doc, 24400, "BEFORE YOU SAY", "YES TO A PAINTER", 170, 150); fade_groups(film, cuts); return film
