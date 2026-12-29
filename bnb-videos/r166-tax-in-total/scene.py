"""R166 · Quote Decoded · Is tax inside that total? Board style. One slam: the big tax question on "tax".
Nothing about tax beyond the script: no rates, no tax names, no amounts. Totals are blank lines."""
from s6_kit import *


def qmini(letter, small=None, W_=1500, H=2100, rows=("CEMENT", "STEEL", "TILES", "LABOUR"), extra=None):
    """A narrow sample quote: letter, rows with blanks, TOTAL with a blank line and optional small words under it."""
    def fn(c, res, t, a):
        L_, R = -W_ / 2 + 100, W_ / 2 - 100
        nar = W_ < 1300; xb = 170 if nar else 60
        draw_text(c, res, "QUOTE " + letter, L_, -H / 2 + 290, 150 if nar else 190, "label", INK, a, .02); draw_text(c, res, "" if nar else "(SAMPLE)", R, -H / 2 + 285, 84, "cond", RED, .9 * a, .06, "right")
        c.drawLine(L_, -H / 2 + 350, R, -H / 2 + 350, paint(INK, .85 * a, stroke=9))
        for i, r in enumerate(rows):
            y = -H / 2 + 560 + i * 230; draw_text(c, res, r, L_, y, 100, "label", INK, a, .02); blank(c, xb, R, y + 8, a)
        y = H / 2 - 420; c.drawLine(L_, y - 170, R, y - 170, paint(INK, .8 * a, stroke=10)); draw_text(c, res, "TOTAL", L_, y, 160, "label", INK, a, .03); blank(c, xb, R, y + 12, a)
        if small: draw_text(c, res, small, L_, y + 130, 62, "mono", INK, a)
        if extra: extra(c, res, t, a, L_, R, y)
        draw_text(c, res, "SAMPLE · NOT A REAL DOCUMENT", 0, H / 2 - 60, 54, "mono", (100, 88, 76), a, .02, "center")
    return fn


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    TS = W(1, "tax") + .02; T_OUT = E(1) - .1
    film.add(Headline("TAX IN", 0, -2960, 280, -1.5, ORANGE, t_out=T_OUT)); film.add(Headline("OR OUT?", 60, -2520, 240, 1.2, DARKT, t_out=T_OUT))
    film.add(Art(-870, -800, 1500, 2100, -2, -1, qmini("A"), k=1.1)); film.add(Art(870, -760, 1500, 2100, 2, -1, qmini("B"), k=1.1))
    film.add(PenMark("ellipse", -855, -118, 1500, 330, t_in=W(1, "same") - .1, dur=.45, width=24, seed=3, rgb=GREEN)); film.add(PenMark("ellipse", 845, -78, 1500, 330, t_in=W(1, "total") - .1, dur=.4, width=24, seed=6, rgb=GREEN))
    def ask(c, res, t, a):
        c.drawRect(rect(-1150, -310, 2300, 620), paint(ORANGE, a)); c.drawRect(rect(-1105, -265, 2210, 530), paint((250, 246, 238), a, stroke=10))
        draw_text(c, res, "TAX INSIDE?", 0, 165, 460, "cond", (250, 246, 238), a, .05, "center")
    film.add(Art(0, -980, 2300, 620, -6, TS - .55, ask, land=TS, z=40, deco=None))
    cuts = [(len(film.items), E(1) + 0.12)]

    # L02: the small words, under a magnifier
    Y = 4300; ti, te = W(2, "inclusive"), W(2, "taxes")
    def foot(letter, words, tw, sx):
        def fn(c, res, t, a):
            draw_text(c, res, "QUOTE " + letter, -970, -250, 110, "label", SUB, a, .03); draw_text(c, res, "(SAMPLE)", 970, -255, 76, "cond", RED, .9 * a, .06, "right")
            draw_text(c, res, "TOTAL", -970, 20, 200, "label", INK, a, .03); blank(c, -180, 970, 32, a); draw_text(c, res, words, -970, 165, 62, "mono", INK, a)
            u = eo(t, tw - .25, .45)
            if u > 0:
                c.save(); c.translate(sx + 700 * (1 - u), 90 + 260 * (1 - u)); c.scale(.8 + .2 * u, .8 + .2 * u)
                def inner(c2):
                    w_ = text_width(res, words, 100, "mono"); sz = min(180, 100 * 740 / w_)
                    c2.drawRect(rect(-420, -sz * .75, 840, sz * 1.15), paint(ORANGE, .92 * a)); draw_text(c2, res, words, 0, sz * .16, sz, "mono", (250, 246, 238), a, 0, "center")
                lens(c, a * min(1, u * 3), 420, inner, 8); c.restore()
        return fn
    film.add(Art(0, Y - 680, 2200, 900, -1, L(2) - .15, foot("A", "INCLUSIVE", ti, 330))); film.add(Art(0, Y + 440, 2200, 900, 1, L(2) - .02, foot("B", "TAXES EXTRA", te, 330)))
    sfx(film, "slide", ti - .25, .9); sfx(film, "slide", te - .25, .9)
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: nothing written: ask
    Y = 9200; tn, tk = W(3, "nothing"), W(3, "ask")
    def empty(c, res, t, a, L_, R, y):
        u = eo(t, tn - .1, .35); dashbox(c, L_ - 20, y + 60, R - L_ + 40, 190, ORANGE, 14, a * max(.25, u))
        if u > 0: draw_text(c, res, "?", 0, y + 232, 210, "cond", ORANGE, a * u, 0, "center")
    film.add(Art(-160, Y + 20, 1750, 2060, -1, L(3) - .15, qmini("C", None, 1750, 2060, ("CEMENT", "STEEL", "TILES"), empty)))
    def bub(c, res, t, a):
        p = skia.Path(); p.addRoundRect(rect(-560, -330, 1120, 560), 120, 120); q = skia.Path(); q.moveTo(-330, 200); q.lineTo(-460, 480); q.lineTo(-90, 210); q.close()
        for s in (p, q): z = skia.Path(s); z.offset(14, 34); c.drawPath(z, paint((0, 0, 0), .45 * a, blur=26))
        c.drawPath(q, paint((250, 246, 238), a)); c.drawPath(p, paint((250, 246, 238), a))
        draw_text(c, res, "IS TAX", 0, -70, 200, "marker", INK, a, 0, "center"); draw_text(c, res, "INSIDE THIS?", 0, 130, 150, "marker", INK, a, 0, "center")
    film.add(Art(560, Y - 40, 1120, 800, 3, tk - .12, bub, fill=None, z=30))
    film.add(Tag("DON'T ASSUME", 420, Y - 960, 165, -3, W(3, "dont") - .08, rgb=RED, ))
    cuts.append((len(film.items), E(3) + 0.1))

    # L04: totals with everything in, then compare
    Y = 14200; tt, tc = W(4, "total"), W(4, "compare")
    def allin(c, res, t, a, L_, R, y):
        u = eo(t, tt + .1, .5)
        if u > 0: box(c, L_ - 10, y + 60, (R - L_ + 20) * u, 170, ORANGE, None, a); c.save(); c.clipRect(rect(L_ - 10, y + 60, (R - L_ + 20) * u, 170)); draw_text(c, res, "EVERYTHING IN", 0, y + 185, 120, "cond", (250, 246, 238), a, .05, "center"); c.restore()
    for x, l, r in ((-590, "A", -1), (590, "B", 1)): film.add(Art(x, Y - 230, 1080, 1800, r, L(4) - .15, qmini(l, None, 1080, 1800, ("CEMENT", "STEEL", "TILES"), allin)))
    def cmpr(c, res, t, a):
        c.save(); c.translate(0, Y + 960); u = eo(t, tc - .15, .4)
        arrow(c, -40, 0, -40 - 900 * u, 0, (250, 246, 238), 26, 1, a); arrow(c, 40, 0, 40 + 900 * u, 0, (250, 246, 238), 26, 1, a); c.restore()
    film.add(Ghost(tc - .2, cmpr)); film.add(Tag("NOW COMPARE", 0, Y + 860, 170, 0, tc - .1, rgb=DARKT)); sfx(film, "slide", tt + .1, .8)
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: a proper bill; if unclear, your CA
    Y = 19200; tb, tx, tca = W(5, "bill"), W(5, "tax"), W(5, "ask", 1)
    def bill(c, res, t, a):
        draw_text(c, res, "BILL", -960, -330, 230, "label", INK, a, .03); draw_text(c, res, "(SAMPLE)", 960, -340, 96, "cond", RED, .9 * a, .06, "right"); c.drawLine(-960, -270, 960, -270, paint(INK, a, stroke=9))
        for i, n in enumerate(("FOR", "TAX", "TOTAL")):
            y = -60 + i * 250; u = eo(t, tx - .15, .35) if i == 1 else 0
            if u > 0: box(c, -1000, y - 145, 2000 * u, 215, (252, 214, 190), None, a)
            draw_text(c, res, n, -960, y, 130, "label", ORANGE if u > .3 else INK, a, .03); blank(c, -250, 960, y + 10, a)
            if u > .3: draw_text(c, res, "?", 860, y + 35, 220, "cond", ORANGE, a * u, 0, "center")
    film.add(Art(0, Y - 580, 2200, 1160, -1, L(5) - .15, bill))
    def ca(c, res, t, a):
        c.save(); c.translate(-690, 0); box(c, -210, -260, 420, 520, (60, 64, 70), (DARK, 12), a, 40); box(c, -160, -210, 320, 120, (188, 204, 188), (DARK, 8), a, 10)
        for r in range(3):
            for k in range(3): box(c, -160 + k * 113, -50 + r * 95, 92, 74, (232, 226, 214), None, a, 12)
        c.restore(); draw_text(c, res, "YOUR CA", -330, 40, 270, "cond", (52, 36, 22), a, .06); draw_text(c, res, "ASK IF IT ISN'T CLEAR", -325, 180, 84, "mono", (70, 50, 32), a)
    film.add(Art(0, Y + 660, 2100, 780, 1, W(5, "if") + .1, ca, fill="kraft", deco="pin"))
    cuts.append((len(film.items), E(5) + 0.1))
    hook_shots(shot, TS, T_OUT)
    for i, Y in enumerate((4300, 9200, 14200)): hold(shot, L(i + 2) + .38, E(i + 2) + .05, Y)
    shot(L(5) + .38, 0, 18590, 1.55, rad=2600, st=.35); shot(W(5, "if") - .25, 0, 18600, 1.57, rad=2600, st=.35); hold(shot, W(5, "if") + .4, E(5) + .05, 19200)
    save_card(film, shot, doc, 24400, "BEFORE YOU", "COMPARE QUOTES", 180, 148)
    fade_groups(film, cuts)
    return film
