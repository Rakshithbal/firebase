"""R228 · Quote Decoded · What counts as one electrical point? Board style. One slam: the orange plate on "what's".
Real things are drawn (fan, lamp, switch, wire, pipe, box). Totals are blank: no counts and no rates. No wiring diagram."""
from s7_kit import *


def dot(c, x, y, r, a=1.0, u=1.0, rgb=ORANGE):
    if u > 0: c.drawCircle(x, y, r * u, paint(rgb, a)); c.drawCircle(x, y, r * u, paint(CREAMT, a, stroke=r * .16)); c.drawCircle(x, y, r * .28 * u, paint(CREAMT, a))


def miniplan(c, a, w, h, rgb=NAVY, sw=18, res=None, names=False):
    """Simple home plan, centred: hall, kitchen, bath, two bedrooms, with door gaps."""
    X, Y = -w / 2, -h / 2; p = paint(rgb, a, stroke=sw); p.setStrokeCap(skia.Paint.kButt_Cap); L_ = lambda x0, y0, x1, y1: c.drawLine(X + x0 * w, Y + y0 * h, X + x1 * w, Y + y1 * h, p)
    for q in ((0, 0, 1, 0), (1, 0, 1, 1), (0, 1, .18, 1), (.36, 1, 1, 1), (0, 0, 0, 1), (.5, 0, .5, .12), (.5, .28, .5, .62), (.5, .78, .5, 1), (0, .42, .16, .42), (.30, .42, .5, .42), (.5, .5, 1, .5), (.28, 0, .28, .42)): L_(*q)
    if names:
        for n, x, y in (("BEDROOM", .75, .17), ("BEDROOM", .75, .68), ("KITCHEN", .14, .14), ("BATH", .39, .14), ("HALL", .25, .60)): title(c, res, n, X + x * w, Y + y * h, w * .040, .9 * a, rgb, "label", "center", .02)


PTS = (("fan", .75, .29), ("fan", .75, .82), ("fan", .22, .74), ("light", .14, .28), ("light", .39, .28), ("light", .60, .40), ("light", .90, .60), ("light", .40, .92), ("sw", .545, .12), ("sw", .545, .62), ("sw", .045, .36), ("sw", .46, .36), ("sw", .045, .95))


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt; film = new_film(doc); shot = shooter(film); cuts = []; add = film.add
    cut = lambda i: cuts.append((len(film.items), E(i) + .1))
    TS = W(1, "what") + .02; T_OUT = E(1) - .1
    add(Headline("WHAT'S", 0, -2960, 280, -1.5, ORANGE, t_out=T_OUT)); add(Headline("ONE POINT?", 60, -2520, 240, 1.2, DARKT, t_out=T_OUT))
    def s1():
        def ceil(c, res, t, a):
            shadow(c, -1680, -1500, 3360, 2250, a); box(c, -1680, -1500, 3360, 2250, (222, 230, 226), None, a); box(c, -1680, -1500, 3360, 170, CONC, (DARK, 12), a)
            c.save(); c.translate(-700, -1330); fan(c, a, 1.35, t * 5); c.restore(); c.save(); c.translate(430, -1330); bulb(c, a, 1.25); c.restore()
            c.save(); c.translate(1180, -330); switch(c, a, 1.35, 2, 0); c.restore(); box(c, -1680, 590, 3360, 160, (150, 120, 92), (DARK, 10), a); box(c, -1680, -1500, 3360, 2250, None, (DARK, 14), a)
        add(Art(0, -640, 3360, 2250, -1, -1, ceil, fill=None, z=11))
        def rate(c, res, t, a):
            u = eo(t, W(1, "charges") - .1, .4); box(c, -740, -60, 1480 * u, 230, (252, 214, 190), None, a); title(c, res, "QUOTE", -710, -130, 100, a, SUB); title(c, res, "(SAMPLE)", 710, -130, 78, a, RED, "cond", "right", .06); title(c, res, "PRICE PER POINT", -710, 105, 150, a, mw=900); blank(c, 250, 710, 115, a)
        add(Art(-560, 260, 1620, 480, -3, -1, rate, z=14)); add(Art(60, -560, 2300, 620, -6, TS - .55, plate("WHAT'S IN IT?", 440, 2300), land=TS, z=40, deco=None)); cuts.append((len(film.items), E(1) + .12))
    def s2(Y):
        tf, tl, ts = W(2, "fan"), W(2, "light"), W(2, "switch")
        def room(c, res, t, a):
            c.save(); c.clipRect(rect(-1150, -1150, 2300, 2300)); box(c, -1150, -1150, 2300, 2300, (222, 230, 226), None, a); box(c, -1150, -1150, 2300, 150, CONC, (DARK, 10), a); box(c, -1150, 870, 2300, 280, (176, 140, 106), (DARK, 10), a)
            for k in range(-4, 5): c.drawLine(k * 290, 870, k * 360, 1150, paint((120, 90, 62), a, stroke=6))
            g = .25 + .75 * eo(t, tl - .1, .3); c.save(); c.translate(-510, -1000); fan(c, a, 1.0, min(0, t - tf) * 0 + max(0, t - tf + .1) * 7); c.restore(); c.save(); c.translate(470, -1000); bulb(c, a, 1.05, eo(t, tl - .1, .25)); c.restore()
            box(c, 380, 350, 620, 520, WOOD, (DARK, 11), a); [box(c, 420, 400 + k * 230, 540, 190, (176, 124, 78), (DARK, 7), a) for k in range(2)]; c.save(); c.translate(-560, 400); switch(c, a, 1.35, 2, 0 if t < tl else 1); c.restore(); c.restore(); box(c, -1150, -1150, 2300, 2300, None, (DARK, 12), a)
            dot(c, -510, -250, 84, a, eo(t, tf, .25)); dot(c, 470, -215, 84, a, eo(t, tl, .25))
            if t > tf: title(c, res, "A POINT", -510, -20, 150, a * eo(t, tf, .3), INK, "cond", "center", .05)
            if t > tl: title(c, res, "A POINT", 470, 10, 150, a * eo(t, tl, .3), INK, "cond", "center", .05)
            u = eo(t, ts - .1, .25)
            if u > 0: dashbox(c, -860, 120, 600, 560, RED, 18, a * u); title(c, res, "?", -120, 560, 480, a * u, RED, "cond", "center")
        add(Art(0, Y + 30, 2300, 2300, 0, L(2) - .15, room, fill=None)); [sfx(film, "tab", x, 1) for x in (tf, tl, ts)]; cut(2)
    def s3(Y):
        td, ts, tt = W(3, "differently"), W(3, "same"), W(3, "totals")
        def side(kinds, letter, t0):
            def f(c, res, t, a):
                title(c, res, "ELECTRICIAN " + letter, 0, -820, 130, a, INK, "cond", "center", .04, 1000); c.save(); c.translate(0, -240); miniplan(c, a, 920, 1000, NAVY, 15, res); k = 0
                for (kd, x, y) in PTS:
                    if kd in kinds: dot(c, (x - .5) * 920, (y - .5) * 1000, 46, a, eo(t, t0 + .1 * k, .2)); k += 1
                c.restore(); u = eo(t, tt - .1, .3); box(c, -480, 400, 960 * u, 260, (252, 214, 190), None, a); title(c, res, "TOTAL", -440, 590, 170, a * (.35 + .65 * u), INK, "cond", "left", .04); blank(c, 10, 440, 590, a); sample(c, res, 1900, a, 1080)
            return f
        add(Art(-585, Y - 60, 1100, 1950, -1, L(3) - .15, side(("fan", "light"), "A", W(3, "electrician")), deco=None)); add(Art(585, Y - 60, 1100, 1950, 1, L(3) - .05, side(("fan", "light", "sw"), "B", W(3, "count") + .1), deco=None))
        add(NotEqual(0, Y + 470, 330, W(3, "different", 1) - .05)); add(Tag("SAME HOUSE", 0, Y + 960, 190, 0, ts - .05, rgb=DARKT)); cut(3)
    def s4(Y):
        w = [W(4, x) for x in ("wire", "pipe", "box", "switch", "fixing")]
        def wire(c, res, t, a):
            for k, col in enumerate(((196, 50, 40), (40, 90, 170), (60, 130, 70))):
                for r in (210, 180, 150): c.drawOval(rect(-r - 20 + k * 20, -r * .8 - 60 + k * 62, 2 * r, r * 1.5), paint(DARK, a, stroke=30)); c.drawOval(rect(-r - 20 + k * 20, -r * .8 - 60 + k * 62, 2 * r, r * 1.5), paint(col, a, stroke=19))
        def pipe(c, res, t, a):
            for p_ in (((-260, 200), (-260, -40), (-140, -160), (270, -160)), ((-120, 220), (-120, 60), (-20, -20), (270, -20))):
                p = skia.Path(); p.moveTo(*p_[0]); p.lineTo(*p_[1]); p.quadTo(p_[1][0], p_[2][1], *p_[2]); p.lineTo(*p_[3]); c.drawPath(p, paint(DARK, a, stroke=84)); c.drawPath(p, paint((236, 236, 230), a, stroke=64)); c.drawPath(p, paint((255, 255, 255), a, stroke=16))
        def bx(c, res, t, a):
            box(c, -240, -190, 480, 380, (150, 158, 166), (DARK, 12), a, 14); box(c, -190, -140, 380, 280, (92, 100, 110), (DARK, 9), a, 8)
            for x in (-205, 205): c.drawCircle(x, 0, 20, paint((226, 190, 90), a)); c.drawCircle(x, 0, 20, paint(DARK, a, stroke=7))
            for x in (-90, 90): c.drawCircle(x, -30, 42, paint((60, 66, 74), a)); c.drawCircle(x, -30, 42, paint(DARK, a, stroke=7))
        def sw(c, res, t, a): switch(c, a, 1.25, 2, 0)
        def fx(c, res, t, a):
            c.save(); c.rotate(38 + 8 * math.sin(t * 6)); box(c, -46, -330, 92, 250, (196, 66, 50), (DARK, 10), a, 34); c.drawLine(0, -80, 0, 160, paint(DARK, a, stroke=34)); c.drawLine(0, -80, 0, 160, paint((200, 206, 212), a, stroke=18)); c.restore()
            for x, y in ((90, 140), (210, 60), (200, 200)): c.drawCircle(x, y, 44, paint((200, 206, 212), a)); c.drawCircle(x, y, 44, paint(DARK, a, stroke=8)); c.drawLine(x - 24, y, x + 24, y, paint(DARK, a, stroke=9)); c.drawLine(x, y - 24, x, y + 24, paint(DARK, a, stroke=9))
        def hd(c, res, t, a):
            title(c, res, "ONE POINT INCLUDES", -1020, 30, 190, a, mw=1400); title(c, res, "(SAMPLE)", 1020, 20, 84, a, RED, "cond", "right", .06)
        add(Art(0, Y - 990, 2240, 330, -.6, L(4) - .15, hd)); P = ((-770, -250), (0, -250), (770, -250), (-390, 690), (390, 690))
        for i, (n, f) in enumerate((("WIRE", wire), ("PIPE", pipe), ("BOX", bx), ("SWITCH", sw), ("FIXING", fx))):
            x, y = P[i]; add(Art(x, Y + y + 40, 720, 880, (-1, .6, 1, .8, -1)[i], L(4) - .1, card(f, n, 720, 880, w[i] - .1, 140), snd=None, deco=None)); sfx(film, "tab", w[i] - .1, 1)
            add(Ghost(w[i] - .02, (lambda x, y, tw: lambda c, res, t, a: (c.drawCircle(x + 270, y - 300, 84, paint(ORANGE, a)), title(c, res, "?", x + 270, y - 238, 170, a, CREAMT, "cond", "center")))(x, Y + y, w[i]), z=30, d=.15))
        cut(4)
    def s5(Y):
        tm, tc = W(5, "mark"), W(5, "count")
        def pl(c, res, t, a):
            title(c, res, "YOUR PLAN", -1000, -945, 150, a); title(c, res, "(SAMPLE)", 1000, -965, 84, a, RED, "cond", "right", .06); c.save(); c.translate(0, -110); miniplan(c, a, 1900, 1500, NAVY, 24, res, True)
            for k, (kd, x, y) in enumerate(PTS):
                u = eo(t, tm - .05 + .085 * k, .2); X, Y_ = (x - .5) * 1900, (y - .5) * 1500; v = ramp(t, tc + .075 * k, .2)
                if 0 < v < 1: c.drawCircle(X, Y_, 64 + 60 * v, paint(ORANGE, (1 - v) * a, stroke=16))
                dot(c, X, Y_, 58, a, u)
                if v > .5: tick(c, X + 8, Y_ - 6, 96, eo(t, tc + .075 * k + .1, .2), GREEN, 24, a)
            c.restore(); ic = ((-800, "FAN"), (-130, "LIGHT"), (560, "SWITCH")); title(c, res, "COUNT TOGETHER", -960, 870, 170, a * (.3 + .7 * eo(t, tc - .1, .3)), ORANGE, "cond", "left", .05); blank(c, 130, 960, 870, a); sample(c, res, 2200, a, 2200)
        add(Art(0, Y + 10, 2260, 2240, -.6, L(5) - .15, pl, fill="white", deco=None)); sfx(film, "pencil", tm, .8, dur=1.0); sfx(film, "tick", tc, .8); sfx(film, "tick", tc + .4, .7); cut(5)
    s1()
    for i, (f, Y) in enumerate(((s2, 4300), (s3, 9200), (s4, 14200), (s5, 19200))): f(Y); hold(shot, L(i + 2) + .38, E(i + 2) + .05, Y)
    hook_shots(shot, TS, T_OUT); save_card(film, shot, doc, 24400, "BEFORE YOU", "COMPARE ELECTRICIANS", 180, 115); fade_groups(film, cuts); return film
