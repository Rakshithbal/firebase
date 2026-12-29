"""R165 · Quote Decoded · "Wastage" in your quote. Board style. One slam: the ASK HOW MUCH stamp on "trick".
No percentages or quantities: blank lines and unlabelled stacks only."""
from s6_kit import *

ROWS = [("TILES", None), ("STEEL", None), ("SAND", None), ("WASTAGE", "ADDED")]


def bars_art(c, a, L_, n=5, x=0, y=0, cut=0.0, off=ORANGE, piece=230):
    """n ribbed bars, L_ long, from x; cut>0 separates the end piece by that much."""
    for k in range(n):
        yy = y + k * 62
        for x0, x1, rgb in ((x, x + L_ - piece, STEEL), (x + L_ - piece + cut, x + L_ + cut, off if cut > 0 else STEEL)):
            c.drawLine(x0, yy, x1, yy, paint(DARK, a, stroke=46)); c.drawLine(x0, yy, x1, yy, paint(rgb, a, stroke=32))
            q = x0 + 10
            while q < x1 - 14: c.drawLine(q, yy - 13, q + 16, yy + 13, paint((40, 44, 50), .55 * a, stroke=6)); q += 34


def sand_heap(c, a, w=900, h=330, spill=0.0, seed=4):
    p = skia.Path(); p.moveTo(-w / 2, 0); p.cubicTo(-w * .3, -h * .3, -w * .15, -h, 0, -h); p.cubicTo(w * .15, -h, w * .3, -h * .3, w / 2, 0); p.close()
    c.drawPath(p, paint((222, 188, 128), a)); c.save(); c.clipPath(p, True); r = np.random.default_rng(seed)
    for _ in range(420): c.drawCircle(r.uniform(-w / 2, w / 2), r.uniform(-h, 0), r.uniform(3, 6), paint((150, 112, 62), .6 * a))
    c.restore(); c.drawPath(p, paint(DARK, a, stroke=9))
    if spill > 0:
        r = np.random.default_rng(seed + 1)
        for _ in range(90):
            q = r.uniform(0, 1) ** .7; c.drawCircle(w / 2 + 20 + q * 380 * spill, -r.uniform(0, 1) * 70 * (1 - q) - 6, r.uniform(8, 15), paint(ORANGE, a * min(1, spill * 2)))


def cut_tile(c, a, s, u, v=2):
    """Tile with one corner strip cut off; u moves the offcut away."""
    c.save(); c.clipRect(rect(-s / 2 - 60, -s / 2 - 60, s * .70 + 60, s + 160)); tile_art(c, a, s, v); c.restore()
    c.drawLine(s * .2, -s / 2, s * .2, s / 2, paint(DARK, a, stroke=9))
    c.save(); c.translate(70 * u + 20 * u, 60 * u); c.rotate(9 * u); c.clipRect(rect(s * .2, -s / 2 - 20, s * .3 + 40, s + 60)); tile_art(c, a, s, v)
    if u > 0: c.drawRect(rect(s * .2, -s / 2, s * .3, s), paint(ORANGE, .72 * a * u))
    c.drawLine(s * .2, -s / 2, s * .2, s / 2, paint(DARK, a, stroke=9)); c.restore()


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt
    film = new_film(doc); shot = shooter(film)
    TS = W(1, "trick") - .02; T_OUT = TS + 0.12
    film.add(Headline("WASTAGE:", 0, -2960, 280, -1.5, ORANGE, t_out=T_OUT)); film.add(Headline("HOW MUCH?", 60, -2520, 240, 1.2, DARKT, t_out=T_OUT))
    film.add(Art(0, -760, 2150, 2100, -1, -1, quote_fn(ROWS, 2150, 2100, xd=80), k=1.32))
    film.add(PenMark("ellipse", -140, -392, 2620, 420, t_in=W(1, "wastage") - .05, dur=.6, width=30, seed=3, rgb=ORANGE))
    film.add(SlamStamp("ASK HOW MUCH", 100, 120, 380, -6, TS, rgb=RED))
    cuts = [(len(film.items), E(1) + 0.12)]

    # L02: three real losses
    Y = 4300; tt, ts, tn = W(2, "tiles"), W(2, "steel"), W(2, "sand")
    def ptile(c, res, t, a):
        u = eo(t, W(2, "cut") - .05, .4); c.save(); c.translate(-420, 10); cut_tile(c, a, 540, u); c.restore()
        draw_text(c, res, "TILES", 330, -20, 130, "label", INK, a, .03); draw_text(c, res, "GET CUT", 330, 110, 88, "mono", SUB, a)
    def psteel(c, res, t, a):
        g = .4 + .6 * eo(t, ts - .1, .3); bars_art(c, a * g, 1050, 5, -960, -120, 130 * eo(t, W(2, "offcuts") - .3, .4))
        draw_text(c, res, "STEEL", 330, -20, 130, "label", INK, a * g, .03); draw_text(c, res, "LEAVES ENDS", 330, 110, 88, "mono", SUB, a * g)
    def psand(c, res, t, a):
        g = .4 + .6 * eo(t, tn - .3, .3); c.save(); c.translate(-560, 190); sand_heap(c, a * g, 800, 340, eo(t, W(2, "lost") - .3, .6)); c.restore()
        draw_text(c, res, "SAND", 330, -20, 130, "label", INK, a * g, .03); draw_text(c, res, "GETS LOST", 330, 110, 88, "mono", SUB, a * g)
    for i, (fn, r) in enumerate(((ptile, -1), (psteel, .8), (psand, -.7))): film.add(Art(0, Y - 780 + i * 810, 2150, 740, r, L(2) - .12 + i * .1, fn, deco=None))
    sfx(film, "slide", W(2, "cut"), .8); sfx(film, "slide", W(2, "offcuts") - .3, .8); sfx(film, "slide", W(2, "lost") - .3, .8)
    cuts.append((len(film.items), E(2) + 0.1))

    # L03: how much, and on which material
    Y = 9200; tm, tw = W(3, "much"), W(3, "which")
    def tab(c, res, t, a):
        draw_text(c, res, "WASTAGE", -960, -740, 170, "label", INK, a, .03); draw_text(c, res, "(SAMPLE)", 960, -745, 90, "cond", RED, .9 * a, .06, "right")
        u, v = eo(t, tm - .15), eo(t, tw - .1)
        box(c, -1000, -640, 960, 190, DARK, None, a * (.45 + .55 * v)); box(c, 0, -640, 1000, 190, ORANGE if u > 0 else DARK, None, a)
        draw_text(c, res, "WHICH MATERIAL?", -520, -510, 98, "cond", (250, 246, 238), a, .05, "center"); draw_text(c, res, "HOW MUCH?", 500, -510, 98, "cond", (250, 246, 238), a, .05, "center")
        for i, n in enumerate(("TILES", "STEEL", "SAND")):
            y = -240 + i * 390; g = .45 + .55 * eo(t, tw - .1 + i * .16, .3)
            c.save(); c.translate(-830, y + 10)
            if i == 0: cut_tile(c, a * g, 230, .5)
            elif i == 1: c.scale(.42, .42); bars_art(c, a * g, 560, 5, -330, -130, 60, piece=150)
            else: c.translate(0, 100); c.scale(.42, .55); sand_heap(c, a * g, 640, 330, .5)
            c.restore()
            draw_text(c, res, n, -590, y + 45, 125, "label", INK, a * g, .02); blank(c, 180, 820, y + 60, a)
            if u > 0: dashbox(c, 120, y - 90, 780, 210, ORANGE, 11, a * u)
            c.drawLine(-1000, y + 195, 1000, y + 195, paint(GREY, .5 * a, stroke=5))
    film.add(Art(0, Y + 40, 2200, 2060, -.8, L(3) - .15, tab)); sfx(film, "tab", tw, .7)
    cuts.append((len(film.items), E(3) + 0.1))

    # L04: inside the quantity, or added on top, never both
    Y = 14200; ti, ta, tb = W(4, "inside"), W(4, "added"), W(4, "both")
    def stacks(c, res, t, a):
        yb = 660
        def tiles(x, n, y, rgb, al):
            for k in range(n): box(c, x - 225, y - (k + 1) * 72, 450, 62, rgb, (DARK, 7), al, 6)
        for i, (x, lab, l2, tt_) in enumerate(((-690, "INSIDE", "THE QUANTITY", ti), (0, "ADDED", "ON TOP", ta), (690, "BOTH", "COUNTED TWICE", tb))):
            g = a * (.35 + .65 * eo(t, tt_ - .15, .3)); base = 10
            c.drawLine(x - 290, yb, x + 290, yb, paint(INK, g, stroke=14))
            tiles(x, base - (0 if i == 1 else 2), yb, (214, 200, 180), g)
            if i != 1: tiles(x, 2, yb - 8 * 72, ORANGE, g)
            if i != 0:
                d = 160 * (1 - eo(t, tt_, .4)); tiles(x, 2, yb - 10 * 72 - 26 - d, ORANGE, g * min(1, eo(t, tt_ - .1, .2) + .001))
            draw_text(c, res, lab, x, yb + 140, 118, "label", INK, g, .02, "center"); draw_text(c, res, l2, x, yb + 235, 70, "mono", SUB, g, 0, "center")
            if i < 2: tick(c, x, -560, 190, eo(t, tt_ + .3, .3), GREEN, 40, a)
        cross(c, 690, -60, 620, eo(t, tb - .05, .35), RED, 50, a)
        draw_text(c, res, "WASTAGE", -960, -770, 130, "label", ORANGE, a, .03)
        draw_text(c, res, "COUNT IT ONCE", 960, -770, 100, "label", INK, a * eo(t, W(4, "shouldnt") - .1, .3), .03, "right")
    film.add(Art(0, Y + 60, 2200, 2060, .8, L(4) - .15, stacks))
    sfx(film, "pop", ta, .8); sfx(film, "tick", ti + .3, .8); sfx(film, "tick", ta + .3, .8); sfx(film, "pencil", tb, .9, dur=.4)
    cuts.append((len(film.items), E(4) + 0.1))

    # L05: engineer checks, and who keeps the leftovers
    Y = 19200; tl = W(5, "leftovers")
    film.add(RoleCard(0, Y - 740, 2100, 740, -1, L(5) - .15, "YOUR", "ENGINEER", "DOES THIS LOOK RIGHT?"))
    def crate(c, res, t, a):
        for i, (dx, r) in enumerate(((-560, -14), (-200, 8), (120, -5))):
            c.save(); c.translate(dx, -190); c.rotate(r); tile_art(c, a, 420, (2, 0, 1)[i]); c.restore()
        c.save(); c.translate(460, 60); c.rotate(-62); bars_art(c, a, 760, 4, 0, -80, 0); c.restore()
        shadow(c, -900, 20, 1800, 560, a); box(c, -900, 20, 1800, 560, (190, 148, 98), (DARK, 12), a)
        for k in range(3): box(c, -900, 20 + k * 190, 1800, 170, (204, 162, 110), ((120, 84, 52), 7), a)
        for x in (-860, 780): box(c, x, 0, 80, 600, (168, 126, 80), ((110, 76, 46), 7), a)
        draw_text(c, res, "LEFTOVERS", 0, 370, 230, "cond", DARK, a, .06, "center")
    film.add(Art(0, Y + 500, 1900, 1300, 0, L(5) + .25, crate, fill=None))
    film.add(Tag("WHO KEEPS THESE?", 0, Y - 285, 165, -2, W(5, "who") - .1))
    cuts.append((len(film.items), E(5) + 0.1))
    hook_shots(shot, TS, T_OUT)
    for i, Y in enumerate((4300, 9200, 14200, 19200)): hold(shot, L(i + 2) + .38, E(i + 2) + .05, Y)
    save_card(film, shot, doc, 24400, "BEFORE YOU", "SIGN A QUOTE", 180, 165)
    fade_groups(film, cuts)
    return film
