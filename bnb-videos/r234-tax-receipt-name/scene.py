"""R234 · Paper Trail · Whose name is on the tax receipt? Board style. One slam: the sample receipt lands on "receipt".
Names are unreadable pen scribbles. No emblem, no office name, no amount, no year. The receipt never counts as proof of ownership."""
from s7_kit import *


def plot(c, a, w, h, sky=True):
    """Open plot with four boundary stones, a little grass and a tree line. Centred."""
    X, Y = -w / 2, -h / 2; c.save(); c.clipRect(rect(X, Y, w, h)); box(c, X, Y, w, h, (206, 224, 230), None, a); rng = np.random.default_rng(9); hy = Y + h * .34
    for k in range(13): cx = X + k * w / 12; r = rng.uniform(.06, .10) * w; c.drawCircle(cx, hy - r * .2, r, paint((132, 160, 120), a))
    box(c, X, hy, w, h, (150, 176, 120), None, a); q = [(X + w * .27, hy + h * .10), (X + w * .73, hy + h * .10), (X + w * .93, hy + h * .55), (X + w * .07, hy + h * .55)]; poly(c, q, (196, 158, 112), (DARK, 10), a)
    c.save(); p = skia.Path(); p.moveTo(*q[0]); [p.lineTo(*z) for z in q[1:]]; p.close(); c.clipPath(p, True); speck(c, X, hy, w, h * .6, 110, (150, 112, 74), .8 * a, 3, 5, 14); c.restore()
    for (x, y) in q: box(c, x - w * .018, y - h * .085, w * .036, h * .10, (240, 236, 226), (DARK, 8), a, 8); box(c, x - w * .018, y - h * .085, w * .036, h * .035, (196, 66, 50), (DARK, 6), a, 6)
    for _ in range(40):
        x, y = X + rng.uniform(0, w), hy + rng.uniform(.58, .66) * h; c.drawLine(x, y, x - 10, y - 46, paint((84, 120, 70), a, stroke=8)); c.drawLine(x, y, x + 14, y - 40, paint((84, 120, 70), a, stroke=8))
    c.restore(); box(c, X, Y, w, h, None, (DARK, 12), a)


def receipt(c, res, a, t, w=1700, h=1500, hot=None, seed=3, rows=("NAME", "PROPERTY", "PAID FOR", "AMOUNT"), name=True):
    """Plain sample receipt: blank lines, one unreadable name."""
    L_, R = -w / 2 + 110, w / 2 - 110; k = min(w / 1700, h / 1280); title(c, res, "PROPERTY TAX", L_, -h / 2 + 200 * k, 160 * k, a, mw=w * .62); title(c, res, "RECEIPT", L_, -h / 2 + 330 * k, 110 * k, a, SUB); title(c, res, "(SAMPLE)", R, -h / 2 + 195 * k, 88 * k, a, RED, "cond", "right", .06); c.drawLine(L_, -h / 2 + 390 * k, R, -h / 2 + 390 * k, paint(INK, a, stroke=9 * k)); g = (h - 640 * k) / len(rows)
    for i, n in enumerate(rows):
        y = -h / 2 + 390 * k + (i + .72) * g; u = eo(t, hot, .35) if hot is not None and i == 0 else 0
        if u > 0: box(c, L_ - 40, y - 155 * k, (R - L_ + 80) * u, 225 * k, (252, 214, 190), None, a)
        title(c, res, n, L_, y, 120 * k, a, ORANGE if u > .3 else INK, "cond", "left", .05); blank(c, L_ + 520 * k, R, y + 12 * k, a)
        if i == 0 and name: scribble(c, L_ + 600 * k, y - 4, 640 * k, 130 * k, seed, a, 1, NAVY, 14 * k)
    sample(c, res, h, a, w)


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt; film = new_film(doc); shot = shooter(film); cuts = []; add = film.add
    cut = lambda i: cuts.append((len(film.items), E(i) + .1))
    TS = W(1, "receipt") - .25; T_OUT = E(1) - .05
    add(Headline("MATCH", 0, -2960, 290, -1.5, ORANGE, t_out=T_OUT)); add(Headline("THE NAMES.", 60, -2520, 250, 1.2, DARKT, t_out=T_OUT))
    def s1():
        add(Art(0, -720, 3200, 2500, -1.5, -1, lambda c, res, t, a: plot(c, a, 3200, 2500), fill=None, z=11)); add(Tag("PLOT FOR SALE", -620, -1830, 230, -3, -1, rgb=DARKT))
        add(Art(60, -560, 1900, 1680, -4, TS - .55, lambda c, res, t, a: receipt(c, res, a, t, 1900, 1680), land=TS, z=40)); cuts.append((len(film.items), E(1) + .12))
    def s2(Y):
        tn, tp = W(2, "name"), W(2, "person"); ts = W(2, "selling")
        add(Art(0, Y - 560, 2160, 1260, -.8, L(2) - .15, lambda c, res, t, a: receipt(c, res, a, t, 2160, 1260, tn - .1, 3, ("NAME", "PROPERTY"))))
        def sel(c, res, t, a):
            u = eo(t, tp - .1, .35); g = a * (.3 + .7 * u); c.save(); c.translate(-780, 90); c.scale(.42, .42); plot(c, g, 900, 900); c.restore(); title(c, res, "SELLER", -470, -140, 150, g, (52, 36, 22), "cond", "left", .06); title(c, res, "NAME", -470, 130, 120, g, ORANGE if u > .3 else (52, 36, 22), "cond", "left", .05); blank(c, -190, 940, 142, g); title(c, res, "?", 380, 120, 260, g, RED, "cond", "center")
        add(Art(0, Y + 690, 2160, 760, .8, L(2) + .02, sel, fill="kraft", deco="pin", snd=None)); sfx(film, "tab", tp - .1, 1)
        def link(c, res, t, a):
            u = eo(t, ts - .1, .4)
            if u > 0: c.drawLine(820, Y - 190, 820, Y - 190 + 620 * u, paint(DARK, a, stroke=52)); arrow(c, 820, Y - 190, 820, Y + 470, ORANGE, 32, u, a, True)
        add(Ghost(ts - .1, link, z=30, snd="slide")); cut(2)
    def s3(Y):
        tm, ta, ts = W(3, "match"), W(3, "ask"), W(3, "simple")
        def nm(lab, seed):
            return lambda c, res, t, a: (title(c, res, lab, -950, -140, 105, a, SUB, "cond", "left", .06), title(c, res, "(SAMPLE)", 950, -145, 76, a, RED, "cond", "right", .06), blank(c, -950, 950, 170, a), scribble(c, -860, 150, 1400 if seed == 3 else 1180, 150, seed, a, 1, NAVY if seed == 3 else (90, 40, 30), 17))
        add(Art(0, Y - 820, 2160, 560, -.8, L(3) - .15, nm("NAME ON THE RECEIPT", 3))); add(Art(0, Y - 60, 2160, 560, .8, L(3) - .05, nm("NAME OF THE SELLER", 14), snd=None)); add(NotEqual(640, Y - 440, 330, tm - .2))
        def bub(c, res, t, a): bubble(c, a, 1000, 520, -1); title(c, res, "WHY?", 0, 110, 330, a, INK, "marker", "center", 0, 860)
        add(Art(-560, Y + 600, 1000, 520, -2, ta - .15, bub, fill=None, z=30)); add(Tag("MAY BE SIMPLE", 600, Y + 520, 200, 2, ts - .1, rgb=GREEN))
        cut(3)
    def s4(Y):
        tt, tu, tl = W(4, "tax"), W(4, "unpaid"), W(4, "become")
        def sh(c, res, t, a):
            title(c, res, "PROPERTY TAX", -960, -420, 160, a); title(c, res, "(SAMPLE)", 960, -425, 84, a, RED, "cond", "right", .06); c.drawLine(-960, -360, 960, -360, paint(INK, a, stroke=9))
            for k in range(4):
                x = -735 + k * 490; bad = k == 2; u = eo(t, tu - .15, .3) if bad else 0; box(c, x - 205, -280, 410, 660, (250, 247, 240), (DARK, 9), a, 8)
                for j in range(3): c.drawLine(x - 150, -190 + j * 90, x + 150 - 40 * j, -190 + j * 90, paint(GREY, .7 * a, stroke=18))
                if not bad: tick(c, x, 130, 190, 1, GREEN, 36, a); title(c, res, "PAID", x, 330, 110, a, GREEN, "cond", "center", .05)
                else:
                    title(c, res, "?", x, 210, 320, a * (1 - u), GREY, "cond", "center")
                    if u > 0: box(c, x - 205, -280, 410, 660, ORANGE, (DARK, 9), a * u, 8); title(c, res, "!", x, 130, 430, a * u, CREAMT, "cond", "center"); title(c, res, "UNPAID?", x, 330, 130, a * u, CREAMT, "cond", "center", .04, 380)
            sample(c, res, 1120, a, 2100)
        add(Art(0, Y - 560, 2200, 1160, -.7, L(4) - .15, sh, deco=None))
        add(Art(0, Y + 690, 2100, 900, .6, L(4) + .02, lambda c, res, t, a: plot(c, a, 2100, 900), fill=None, snd=None))
        def go(c, res, t, a):
            u = eo(t, tl - .1, .5)
            if u > 0: c.drawLine(246, Y - 110, 246, Y - 110 + 800 * u, paint(DARK, a, stroke=58)); arrow(c, 246, Y - 110, 246, Y + 740, ORANGE, 38, u, a)
        add(Ghost(tl - .1, go, z=30, snd="slide")); add(Tag("YOUR PLOT LATER", -420, Y + 850, 190, -1, tl + .1, rgb=DARKT)); cut(4)
    def s5(Y):
        tr, to, ts, ta = W(5, "tax"), W(5, "ownership"), W(5, "show"), W(5, "advocate")
        add(Art(-330, Y - 520, 1500, 1280, -2, L(5) - .15, lambda c, res, t, a: receipt(c, res, a, t, 1500, 1280, None, 3, ("NAME", "PROPERTY"))))
        add(Tag("NOT PROOF ALONE", -330, Y - 330, 205, -5, W(5, "prove") - .05, rgb=RED))
        for k, (x, y, r) in enumerate(((640, -720, 4), (720, -540, 7), (560, -420, -3))):
            add(Art(x, Y + y, 760, 940, r, L(5) - .1 + .05 * k, lambda c, res, t, a: ([c.drawLine(-290, -300 + j * 105, 290 - 90 * (j % 3), -300 + j * 105, paint(GREY, .75 * a, stroke=22)) for j in range(6)], sample(c, res, 940, a, 760)), z=11, deco=None, snd="pop" if k == 0 else None))
        add(Advocate(0, Y + 740, 2100, 760, .8, L(5) + .05, "SHOW ALL THE PAPERS")); cu = lambda c, res, t, a: arrow(c, 800, Y + 60, 800, Y + 400, ORANGE, 46, eo(t, ts + .05, .4), a) if t > ts + .05 else None
        add(Ghost(ts + .05, cu, z=30, snd="slide")); cut(5)
    s1()
    for i, (f, Y) in enumerate(((s2, 4300), (s3, 9200), (s4, 14200), (s5, 19200))): f(Y); hold(shot, L(i + 2) + .38, E(i + 2) + .05, Y)
    hook_shots(shot, TS, T_OUT); save_card(film, shot, doc, 24400, "BEFORE YOU PAY", "AN ADVANCE", 170, 195); fade_groups(film, cuts); return film
