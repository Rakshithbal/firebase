"""R226 · Quote Decoded · Who brings the mixer? Board style. One slam: the orange plate on "who".
Four site machines are drawn; every quote and list is blank where a name or an amount would be."""
from s7_kit import *


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt; film = new_film(doc); shot = shooter(film)
    TS = W(1, "who") + .02; T_OUT = E(1) - .1
    film.add(Headline("WHOSE", 0, -2960, 290, -1.5, ORANGE, t_out=T_OUT)); film.add(Headline("TOOLS?", 60, -2520, 250, 1.2, DARKT, t_out=T_OUT))
    def q(c, res, t, a):
        title(c, res, "QUOTE", -800, -640, 200, a); title(c, res, "(SAMPLE)", 800, -645, 92, a, RED, "cond", "right", .06); c.drawLine(-800, -570, 800, -570, paint(INK, a, stroke=9))
        u = eo(t, W(1, "labour") - .1, .4); box(c, -830, -460, 1660 * u, 250, (252, 214, 190), None, a)
        title(c, res, "LABOUR ONLY", -790, -280, 190, a); blank(c, -790, 800, -90, a); blank(c, -790, 800, 100, a); blank(c, -790, 800, 290, a)
    film.add(Art(-780, -1150, 1900, 1700, -4, -1, q)); film.add(Art(290, 560, 0, 0, 0, -1, lambda c, res, t, a: mixer(c, a, 1.7, t * .8), fill=None, z=20))
    film.add(Art(-150, -560, 2350, 620, -6, TS - .55, plate("WHO BRINGS IT?", 430, 2350), land=TS, z=40, deco=None)); cuts = [(len(film.items), E(1) + .12)]

    # L02: four machines
    Y = 4300; M = (("MIXER", "mixer", lambda c, res, t, a: (c.translate(-25, 330), mixer(c, a, .66, t * .9))), ("VIBRATOR", "vibrator", lambda c, res, t, a: (c.translate(10, -10), vibrator(c, a, .92, math.sin(t * 40) or .1))),
                   ("TILE CUTTER", "tile", lambda c, res, t, a: (c.translate(0, 20), tile_cutter(c, a, 1.0, .5 + .45 * math.sin((t - W(2, "tile")) * 2)))), ("PUMP", "pump", lambda c, res, t, a: (c.translate(-20, 50), pump(c, a, .95, ramp(t, W(2, "pump"), .4)))))
    for i, (n, w, f) in enumerate(M):
        film.add(Art((-575, 575)[i % 2], Y + (-590, 620)[i // 2], 1090, 1130, (-1, 1, .8, -.8)[i], L(2) - .15 + .05 * i, card(f, n, 1090, 1130, W(2, w) - .1), snd="pop" if i == 0 else None)); sfx(film, "tab", W(2, w) - .1, .9)
    cuts.append((len(film.items), E(2) + .1))

    # L03: not written, so the rent may come to you
    Y = 9200; tw, trn, ty = W(3, "whose"), W(3, "rent"), W(3, "you")
    def line(c, res, t, a):
        title(c, res, "QUOTE", -970, -250, 120, a, SUB); title(c, res, "(SAMPLE)", 970, -250, 80, a, RED, "cond", "right", .06); title(c, res, "LABOUR ONLY", -970, -40, 170, a)
        title(c, res, "MACHINES", -970, 230, 170, a); blank(c, 60, 970, 240, a); u = eo(t, tw - .1, .3)
        dashbox(c, 60, 70, 910, 210, RED, 12, a * u); title(c, res, "WHOSE?", 515, 240, 190, a * u, RED, "cond", "center", .06)
    film.add(Art(0, Y - 680, 2200, 900, -1, L(3) - .15, line))
    film.add(Art(-590, Y + 560, 1020, 1150, -1, L(3) + .05, card(lambda c, res, t, a: (c.translate(-25, 330), mixer(c, a, .62, t * .8)), "MIXER RENT", 1020, 1150), snd=None))
    film.add(Art(620, Y + 560, 1000, 1150, 1, L(3) + .1, card(lambda c, res, t, a: (c.translate(0, 340), house(c, a, 1.05)), "YOU PAY?", 1000, 1150, trn - .2), fill="kraft", snd=None))
    def go(c, res, t, a, Y=Y):
        u = eo(t, trn - .05, .5)
        if u > 0: arrow(c, -250, Y + 620, 320, Y + 620, ORANGE, 60, u, a)
    film.add(Ghost(trn - .05, go, z=30, snd="slide")); cuts.append((len(film.items), E(3) + .1))

    # L04: it stops in the middle of the work
    Y = 14200; ts, tm, tr = W(4, "stops"), W(4, "middle"), W(4, "repairs")
    def site(c, res, t, a):
        c.save(); c.clipRect(rect(-1150, -1180, 2300, 2360)); box(c, -1150, -1180, 2300, 1900, (214, 224, 228), None, a)
        brick_wall(c, -1010, -560, 900, 1260, a, 90, 190, n=8.0); box(c, -1010, -130, 90, 850, CONC, (DARK, 9), a); box(c, -200, -130, 90, 850, CONC, (DARK, 9), a)
        for xx in (-1002, -978, -192, -158):
            for d in (0, 34): c.drawLine(xx + d, -130, xx + d, -420, paint((112, 84, 70), a, stroke=11))
        soil(c, -1150, 700, 2300, 480, a, (168, 130, 92), 5, 18)
        p = skia.Path(); p.moveTo(-760, 880); p.quadTo(-520, 560, -300, 880); p.close(); c.drawPath(p, paint((206, 178, 132), a)); c.drawPath(p, paint(DARK, .8 * a, stroke=8))
        k = min(t, ts); c.save(); c.translate(400, 850); mixer(c, a, 1.2, k * .9 - .0); c.restore(); u = eo(t, ts, .25)
        if u > 0:
            for i in range(3): xx = -180 + i * 62; p = skia.Path(); p.moveTo(xx, 110); p.cubicTo(xx - 60, 10, xx + 70, -60, xx, -150 - 30 * i); c.drawPath(partial_path(p, eo(t, ts + .1 * i, .7)), paint((96, 92, 92), .65 * a, stroke=26))
        c.restore()
    film.add(Art(0, Y + 30, 2300, 2360, 0, L(4) - .15, site, deco=None)); film.add(Tag("STOPPED", 480, Y - 1060, 250, -3, ts - .05, rgb=RED))
    def rep(c, res, t, a, Y=Y):
        u = eo(t, tr - .15, .3); c.save(); c.translate(-640, Y - 700); c.scale(u, u); c.drawCircle(0, 0, 330, paint(ORANGE, a)); c.save(); c.translate(-90, 0); c.rotate(28); spanner(c, a, .62); c.restore(); title(c, res, "?", 130, 150, 420, a, CREAMT, "cond", "center"); c.restore()
    film.add(Ghost(tr - .15, rep, z=30, d=.1, snd="pop")); cuts.append((len(film.items), E(4) + .1))

    # L05: the tool list, three questions
    Y = 19200; cols = (("BRINGS", W(5, "brings"), -230), ("RUNS", W(5, "runs"), 290), ("REPAIRS", W(5, "repairs"), 810))
    def lst(c, res, t, a):
        title(c, res, "LIST OF TOOLS", -1040, -830, 200, a); title(c, res, "(SAMPLE)", 1040, -840, 88, a, RED, "cond", "right", .06); c.drawLine(-1040, -770, 1040, -770, paint(INK, a, stroke=9))
        title(c, res, "WHO", -1040, -590, 130, a, SUB, "cond", "left", .05); nx = [w for _, w, _ in cols] + [1e9]
        for k, (n, w, x) in enumerate(cols):
            u = eo(t, w - .12, .3)
            if u > 0: box(c, x - 235, -740, 470, 1590 * u, (252, 214, 190) if t < nx[k + 1] - .12 or k == 2 else (238, 230, 216), None, a)
            title(c, res, n, x, -590, 150, a * (.35 + .65 * u), ORANGE if u > .3 else INK, "cond", "center", .05, 440)
        ic = (lambda: (c.translate(0, 105), mixer(c, a, .25)), lambda: vibrator(c, a, .34), lambda: (c.translate(0, 10), tile_cutter(c, a, .36, .5)), lambda: pump(c, a, .34, 1))
        for i in range(4):
            y = -390 + i * 340; c.drawLine(-1040, y + 165, 1040, y + 165, paint(GREY, .6 * a, stroke=5)); c.save(); c.translate(-800, y); ic[i](); c.restore()
            for n, w, x in cols: blank(c, x - 190, x + 190, y + 90, a); scribble(c, x - 150, y + 75, 300, 90, 11 + cols.index((n, w, x)), a, ramp(t, w + .05 + .07 * i, .3))
    film.add(Art(0, Y - 20, 2280, 2080, -.6, L(5) - .15, lst))
    for n, w, x in cols: sfx(film, "pencil", w, .8, dur=.4)
    cuts.append((len(film.items), E(5) + .1)); hook_shots(shot, TS, T_OUT)
    for i, Y in enumerate((4300, 9200, 14200, 19200)): hold(shot, L(i + 2) + .38, E(i + 2) + .05, Y)
    save_card(film, shot, doc, 24400, "BEFORE YOU SIGN", "A LABOUR QUOTE", 165, 160); fade_groups(film, cuts); return film
