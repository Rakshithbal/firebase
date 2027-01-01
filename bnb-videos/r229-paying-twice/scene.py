"""R229 · Quote Decoded · Are you paying for it twice? Board style. One slam: the orange plate on "twice".
The same waterproof layer is drawn under both quote lines. Calm wording: the repeat may be an honest mistake."""
from s7_kit import *

PROOF = (52, 74, 96); TILE = (150, 190, 198); BED = (196, 182, 160)


def bath_section(c, a, w, h, proof=0.0, hot=None, peel=True):
    """Bathroom corner cut open: wall and floor in section, waterproof layer between the concrete and the tiles. Centred, w x h."""
    X, Y = -w / 2, -h / 2; c.save(); c.clipRect(rect(X, Y, w, h)); box(c, X, Y, w, h, (232, 238, 238), None, a); T = w * .11
    fy = Y + h * .74                                                         # top of the slab
    brick_wall(c, X, Y, T * 1.2, fy - Y, a, 90, 190); box(c, X, fy, w, h * .26, CONC, (DARK, 9), a); speck(c, X, fy + 12, w, h * .24, 70, (128, 126, 120), .8 * a, 4, 6, 16)
    px = X + T * 1.2; t1, t2, t3 = 34, 54, 46; col = hot or PROOF
    box(c, px, Y, t1, fy - Y, col if proof > 0 else (206, 202, 194), None, a * (1 if proof <= 0 else max(.35, proof))); box(c, px, fy - t1, w, t1, col if proof > 0 else (206, 202, 194), None, a * (1 if proof <= 0 else max(.35, proof)))
    box(c, px + t1, Y, t2, fy - Y - t1, BED, None, a); box(c, px + t1, fy - t1 - t2, w, t2, BED, None, a)
    xw = px + t1 + t2; yw = fy - t1 - t2; n = max(3, int((yw - Y) / 190))
    for k in range(n + 1): box(c, xw, yw - t3 - (k + 1) * 190, t3, 182, TILE, (DARK, 7), a, 4)
    k = 0; x = xw
    while x < X + w: box(c, x, yw - t3, 222, t3, TILE, (DARK, 7), a, 4); x += 230
    for k in range(1, 5): c.drawLine(xw + t3, yw - t3 - k * 190, X + w, yw - t3 - k * 190, paint((196, 212, 214), a, stroke=6))
    for k in range(1, 9): c.drawLine(xw + t3 + k * 230, Y, xw + t3 + k * 230, yw - t3, paint((196, 212, 214), a, stroke=6))
    c.restore(); return xw + t3, yw - t3


def shower(c, x, y, a, s=1.0, t=0.0):
    """Shower arm from the left wall with falling water."""
    c.save(); c.translate(x, y); c.scale(s, s); p = skia.Path(); p.moveTo(0, 0); p.quadTo(250, -60, 290, 60); c.drawPath(p, paint(DARK, a, stroke=40)); c.drawPath(p, paint((196, 202, 208), a, stroke=24)); poly(c, [(200, 60), (380, 60), (420, 120), (160, 120)], (196, 202, 208), (DARK, 9), a)
    for k in range(6):
        for j in range(5): yy = 140 + ((j * 130 + t * 700 + k * 60) % 640); c.drawLine(190 + k * 40, yy, 184 + k * 42, yy + 64, paint(WATER, .8 * a, stroke=11))
    c.restore()


def bucket(c, a, s=1.0):
    """Mixing bucket of waterproof coating with a brush, base at the origin."""
    c.save(); c.scale(s, s); c.save(); c.translate(70, -330); c.rotate(-160); c.restore(); c.save(); c.translate(60, -260); c.rotate(14); brush(c, a, .8, PROOF); c.restore()
    poly(c, [(-210, -380), (210, -380), (160, 0), (-160, 0)], (206, 210, 214), (DARK, 11), a); c.drawOval(rect(-210, -430, 420, 100), paint(PROOF, a)); c.drawOval(rect(-210, -430, 420, 100), paint(DARK, a, stroke=10)); c.drawArc(rect(-210, -560, 420, 400), 180, 180, False, paint((120, 124, 130), a, stroke=12)); c.restore()


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt; film = new_film(doc); shot = shooter(film); cuts = []; add = film.add
    cut = lambda i: cuts.append((len(film.items), E(i) + .1))
    TS = W(1, "twice") + .02; T_OUT = TS + .12
    add(Headline("FIND", 0, -2960, 290, -1.5, ORANGE, t_out=T_OUT)); add(Headline("THE REPEAT.", 60, -2520, 240, 1.2, DARKT, t_out=T_OUT))
    def qline(c, res, a, a_txt, b_txt, y, L_, R, sz=130, hot=0.0, rgb=(206, 226, 226)):
        if hot > 0: box(c, L_ - 30, y - sz * 1.15, (R - L_ + 60) * hot, sz * (2.7 if b_txt else 1.6), rgb, None, a)
        title(c, res, a_txt, L_, y, sz, a, mw=R - L_)
        if b_txt: title(c, res, b_txt, L_, y + sz * 1.15, sz, a, mw=R - L_)
    def s1():
        def q(c, res, t, a):
            title(c, res, "QUOTE", -900, -880, 190, a); title(c, res, "(SAMPLE)", 900, -885, 92, a, RED, "cond", "right", .06); c.drawLine(-900, -810, 900, -810, paint(INK, a, stroke=9)); u, v = eo(t, W(1, "two") - .1, .3), eo(t, W(1, "two") + .1, .3)
            rows = (("DOORS", None), ("BATHROOM TILING,", "WITH WATERPROOFING"), ("PAINT", None), ("WATERPROOFING,", "ALL BATHROOMS")); y = -620
            for i, (p_, q_) in enumerate(rows):
                hot = {1: u, 3: v}.get(i, 0); qline(c, res, a, p_, q_, y, -900, 900, 125, hot); 
                if not q_: blank(c, 100, 900, y + 8, a)
                y += 420 if q_ else 260
            sample(c, res, 2200, a, 1800)
        add(Art(-160, -760, 2050, 2200, -2, -1, q)); add(Art(1230, 420, 0, 0, 0, -1, lambda c, res, t, a: bucket(c, a, 1.6), fill=None, z=16)); add(Art(1180, -980, 0, 0, 9, -1, lambda c, res, t, a: tile_art(c, a, 720, 1), fill=None, z=11))
        add(Art(40, -560, 2350, 620, -6, TS - .55, plate("PAYING TWICE?", 440, 2350), land=TS, z=40, deco=None)); cuts.append((len(film.items), E(1) + .12))
    def s2(Y):
        tb, tw = W(2, "bathroom"), W(2, "waterproofing")
        def ln(c, res, t, a): title(c, res, "QUOTE", -960, -170, 100, a, SUB); title(c, res, "(SAMPLE)", 960, -170, 78, a, RED, "cond", "right", .06); u = eo(t, tw - .15, .4); box(c, -990, 62, 1500 * u, 180, (252, 214, 190), None, a); title(c, res, "BATHROOM TILING,", -960, 10, 150, a); title(c, res, "WITH WATERPROOFING", -960, 200, 150, a, mw=1440)
        add(Art(0, Y - 840, 2180, 620, -.8, L(2) - .15, ln))
        def sec(c, res, t, a):
            u = eo(t, tw - .15, .4); x, y = bath_section(c, a, 2200, 1560, 1 if u > .02 else 0, ORANGE if u > .02 else None); c.save(); c.clipRect(rect(-1100, -780, 2200, 780 + y)); shower(c, x, -470, a, 1.1, t); c.restore(); box(c, -1100, -780, 2200, 1560, None, (DARK, 12), a)
            title(c, res, "TILES", 560, 150, 170, a, INK, "cond", "center", .05); arrow(c, 560, 180, 560, 255, INK, 16, 1, a)
            if u > 0: box(c, -560, 520, 1560, 210, (250, 246, 238), None, a * u); title(c, res, "WATERPROOF LAYER UNDER THEM", 220, 680, 160, a * u, ORANGE, "cond", "center", .04, 1460); arrow(c, 220, 515, 220, 420, ORANGE, 22, u, a)
        add(Art(0, Y + 360, 2200, 1560, 0, L(2) - .05, sec, deco=None)); cut(2)
    def s3(Y):
        tl, tw, ts = W(3, "lower"), W(3, "waterproofing"), W(3, "same")
        def la(c, res, t, a): title(c, res, "QUOTE", -960, -115, 90, a, SUB); title(c, res, "(SAMPLE)", 960, -115, 74, a, RED, "cond", "right", .06); title(c, res, "BATHROOM TILING, WITH WATERPROOFING", -960, 90, 130, a, mw=1920)
        def lb(c, res, t, a): u = eo(t, tw - .1, .4); box(c, -990, -95, 1980 * u, 200, (252, 214, 190), None, a); title(c, res, "WATERPROOFING, ALL BATHROOMS", -960, 55, 150, a, mw=1920)
        add(Art(0, Y - 950, 2180, 420, -.7, L(3) - .15, la)); add(Art(0, Y - 380, 2180, 330, .7, L(3) - .05, lambda c, res, t, a: lb(c, res, t, a * (.25 + .75 * eo(t, tl - .1, .3))), snd=None, z=20)); sfx(film, "pop", tl - .1, .8)
        def sec(c, res, t, a):
            u = eo(t, ts - .25, .3); bath_section(c, a, 2200, 1120, 1, ORANGE); box(c, -1100, -560, 2200, 1120, None, (DARK, 12), a)
        add(Art(0, Y + 620, 2200, 1120, 0, L(3) + .05, sec, deco=None, snd=None))
        def both(c, res, t, a):
            u = eo(t, tw + .25, .5)
            if u > 0:
                for x, y0 in ((-700, Y - 770), (650, Y - 210)):
                    y1 = Y + 852; c.drawLine(x, y0, x, y0 + (y1 - y0) * u, paint(DARK, a, stroke=46)); arrow(c, x, y0, x, y1, ORANGE, 28, u, a)
        add(Ghost(tw + .25, both, z=18, snd="slide")); add(Tag("SAME JOB?", 0, Y + 130, 250, -2, ts - .1, rgb=DARKT)); cut(3)
    def s4(Y):
        th, tf, ta = W(4, "honest"), W(4, "fight"), W(4, "ask")
        def tbl(c, res, t, a):
            box(c, -1150, 460, 2300, 690, (120, 80, 50), (DARK, 12), a); [c.drawLine(-1150, 600 + k * 130, 1150, 590 + k * 135, paint((88, 56, 34), .8 * a, stroke=8)) for k in range(4)]
        add(Art(0, Y, 0, 0, 0, L(4) - .15, tbl, fill=None, z=9, snd=None))
        def q(c, res, t, a):
            title(c, res, "QUOTE", -640, -640, 150, a); title(c, res, "(SAMPLE)", 640, -645, 80, a, RED, "cond", "right", .06); c.drawLine(-640, -580, 640, -580, paint(INK, a, stroke=8))
            for i, y in enumerate((-400, -200, 0, 200, 400)):
                if i in (1, 3): box(c, -670, y - 115, 1340, 165, (252, 214, 190), None, a); title(c, res, ("TILING, WITH WATERPROOFING", "WATERPROOFING")[i == 3], -640, y, 92, a, mw=1260)
                else: c.drawLine(-640, y - 20, -240, y - 20, paint(GREY, .7 * a, stroke=26)); blank(c, 200, 640, y, a)
            sample(c, res, 1560, a, 1400)
        add(Art(-380, Y + 80, 1480, 1560, -3, L(4) - .12, q, deco=None))
        for x, s_ in ((610, 1.35), (970, 1.35)): add(Art(x, Y + 880, 0, 0, 0, L(4) - .08, lambda c, res, t, a: (chai(c, a, 1.35), steam(c, 0, -480, t, a)), fill=None, z=15, snd=None))
        def bub(c, res, t, a): bubble(c, a, 1500, 560, -1); title(c, res, "IS THIS INSIDE", 0, -40, 185, a, INK, "marker", "center", 0, 1340); title(c, res, "THAT LINE?", 0, 160, 185, a, INK, "marker", "center", 0, 1340)
        add(Art(330, Y - 780, 1500, 560, 1.5, tf - .2, bub, fill=None, z=30)); add(Tag("JUST ASK", 690, Y - 60, 230, -3, ta - .12)); cut(4)
    def s5(Y):
        tr, tt, tp = W(5, "room"), W(5, "type"), W(5, "repeats")
        def col(head, groups, t0):
            def f(c, res, t, a):
                g = .35 + .65 * eo(t, t0 - .15, .3); title(c, res, head, 0, -850, 190, a * g, INK, "cond", "center", .05); c.drawLine(-480, -780, 480, -780, paint(INK, a * g, stroke=9)); y = -610
                for name, items, ic in groups:
                    box(c, -490, y - 105, 980, 145, (226, 222, 212), None, a); title(c, res, name, -460, y, 110, a * g, INK, "label", "left", .01, 880); y += 165
                    for it, rep in items:
                        u = eo(t, tp - .1, .3) if rep else 0
                        if u > 0: box(c, -490, y - 100, 980 * u, 140, ORANGE, None, a)
                        title(c, res, it, -400, y, 104, a * g, CREAMT if u > .5 else INK, "cond", "left", .04, 860); c.drawCircle(-445, y - 36, 15, paint(CREAMT if u > .5 else INK, a * g)); y += 150
                    y += 70
                sample(c, res, 2060, a, 1050)
            return f
        add(Art(-580, Y, 1090, 2060, -.8, L(5) - .15, col("BY ROOM", (("BATHROOM", (("TILING", 0), ("WATERPROOFING", 1), ("WATERPROOFING", 1)), 0), ("KITCHEN", (("TILING", 0),), 0), ("HALL", (("PAINT", 0),), 0)), tr), deco=None))
        add(Art(580, Y, 1090, 2060, .8, L(5) - .05, col("BY WORK", (("TILING", (("BATHROOM", 0), ("KITCHEN", 0)), 0), ("WATERPROOFING", (("BATHROOM", 1), ("BATHROOM", 1)), 0), ("PAINT", (("HALL", 0),), 0)), tt), deco=None, snd=None))
        sfx(film, "slide", tr - .15, .7); sfx(film, "slide", tt - .15, .7); sfx(film, "marker", tp - .1, .9); cut(5)
    s1()
    for i, (f, Y) in enumerate(((s2, 4300), (s3, 9200), (s4, 14200), (s5, 19200))): f(Y); hold(shot, L(i + 2) + .38, E(i + 2) + .05, Y)
    hook_shots(shot, TS, T_OUT); save_card(film, shot, doc, 24400, "BEFORE YOU", "SIGN A QUOTE", 185, 185); fade_groups(film, cuts); return film
