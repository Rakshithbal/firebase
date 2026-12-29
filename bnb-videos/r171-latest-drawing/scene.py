"""R171 · Paper Trail · Which drawing is your site using? Board style. One slam: the newest print lands on "latest".
No dimensions, dates or names on any drawing: blank lines only."""
from s6_kit import *

WHT = (236, 242, 250); OLDX, NEWX = -.10, .22


def plan(c, res, a, w, h, wx, rgb=WHT, hot=None, ghost=None, sw=30, names=True):
    """House plan inside w x h, centred. wx: x of the wall that moved, as a share of w. hot: colour of that wall."""
    x0, y0 = -w / 2, -h / 2; p = paint(rgb, a, stroke=sw); p.setStrokeCap(skia.Paint.kButt_Cap)
    X = wx * w; ym = .06 * h
    for x1, y1, x2, y2 in ((x0, y0, -.12 * w, y0), (.06 * w, y0, .5 * w, y0), (.5 * w, y0, .5 * w, h / 2), (.5 * w, h / 2, -.05 * w, h / 2), (-.27 * w, h / 2, x0, h / 2), (x0, h / 2, x0, y0), (x0, ym, -.28 * w, ym), (-.10 * w, ym, .5 * w, ym)):
        e = sw / 2; c.drawLine(x1 - (e if x1 < x2 else -e if x1 > x2 else 0), y1 - (e if y1 < y2 else -e if y1 > y2 else 0), x2 + (e if x2 > x1 else -e if x2 < x1 else 0), y2 + (e if y2 > y1 else -e if y2 < y1 else 0), p)
    if ghost is not None: dash(c, ghost * w, y0, ghost * w, ym, rgb, sw * .5, .75 * a, 40, 28)
    c.drawLine(X, y0, X, ym, paint(hot or rgb, a, stroke=sw * (1.35 if hot else 1)))
    thin = paint(rgb, .8 * a, stroke=sw * .28); c.drawLine(-.27 * w, h / 2, -.27 * w, h / 2 - .22 * w, thin); c.drawArc(rect(-.49 * w, h / 2 - .22 * w, .44 * w, .44 * w), 270, 90, False, thin)
    if names:
        s = w * .062
        draw_text(c, res, "LIVING", .22 * w, .32 * h, s * 1.15, "label", rgb, a, .04, "center")
        K = min(X, w * ghost) if ghost is not None else X
        draw_text(c, res, "KITCHEN", (K + x0) / 2, -.20 * h, s * min(1, (K - x0) / w / .42), "label", rgb, a, .02, "center"); draw_text(c, res, "ROOM", (X + .5 * w) / 2, -.20 * h, s * min(1, (.5 * w - X) / w / .30), "label", rgb, a, .02, "center")


def sheet(w, h, wx, tag, hot=None, ghost=None, date=False, wxf=None, hotf=None, rgb=WHT, col=None):
    def fn(c, res, t, a):
        box(c, -w / 2 + 50, -h / 2 + 50, w - 100, h - 100, None, (rgb, 7), a)
        bh = 230; m = 420 if h > 1300 else 230; c.save(); c.translate(0, -bh / 2 + 10); plan(c, res, a, w - m, h - bh - m, wxf(t) if wxf else wx, rgb, hotf(t) if hotf else hot, ghost); c.restore()
        y = h / 2 - 50 - bh; c.drawLine(-w / 2 + 50, y, w / 2 - 50, y, paint(rgb, a, stroke=7))
        draw_text(c, res, tag, -w / 2 + 110, y + 155, 130, "cond", col or rgb, a, .05); draw_text(c, res, "DATE", .02 * w, y + 150, 96, "label", rgb, a, .02)
        c.drawLine(.02 * w + 320, y + 160, w / 2 - 110, y + 160, paint(rgb, a, stroke=8))
        if date:
            u = eo(t, date, .4)
            if u > 0: dashbox(c, .02 * w - 40, y + 28, w * .48 - 50, bh - 56, ORANGE, 14, a * u)
    return fn


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt; film = new_film(doc); shot = shooter(film)
    TS = W(1, "latest") + .02; T_OUT = TS + .12
    film.add(Headline("LATEST", 0, -2960, 290, -1.5, ORANGE, t_out=T_OUT)); film.add(Headline("DRAWING ONLY.", 60, -2520, 235, 1.2, DARKT, t_out=T_OUT))
    film.add(Art(-420, -900, 1900, 2000, -5, -1, sheet(1900, 2000, OLDX, "PRINT A"), fill="bp", k=1.15, z=11)); film.add(Art(520, -620, 1900, 2000, 4, -1, sheet(1900, 2000, .06, "PRINT B"), fill="bp", k=1.15, z=12))
    film.add(Art(0, -680, 1950, 2050, -1.5, TS - .55, sheet(1950, 2050, NEWX, "LATEST", ORANGE, OLDX, col=ORANGE), fill="bp", land=TS, k=1.2, z=40))
    cuts = [(len(film.items), E(1) + .12)]

    # L02: the wall moves in the plan, the old print stays on site
    Y = 4300; tc, to, ts = W(2, "change"), W(2, "old"), W(2, "stays")
    wx = lambda t: OLDX + (NEWX - OLDX) * ease_in_out(ramp(t, tc - .25, .55))
    film.add(Art(0, Y - 560, 1700, 1180, -.8, L(2) - .15, sheet(1700, 1180, 0, "NEW PLAN", ghost=OLDX, wxf=wx, hotf=lambda t: ORANGE), fill="bp", z=13)); sfx(film, "slide", tc - .25, .9)
    def site(c, res, t, a):
        shadow(c, -1080, -540, 2160, 1080, a); brick_wall(c, -1080, -540, 2160, 1080, a, 90, 216); box(c, -1080, -540, 2160, 1080, None, (DARK, 12), a)
        box(c, 440, 250, 600, 230, DARKT, None, a); draw_text(c, res, "ON SITE", 740, 425, 170, "cond", (250, 246, 238), a, .06, "center")
    film.add(Art(0, Y + 680, 2160, 1080, 0, to - .35, site, fill=None, z=12))
    film.add(Art(-340, Y + 670, 1420, 940, -2.5, to - .1, sheet(1420, 940, OLDX, "OLD PRINT"), fill="bp", z=14)); cuts.append((len(film.items), E(2) + .1))

    # L03: the wall goes up on the old line
    Y = 9200; tw, tu = W(3, "wall"), W(3, "used")
    def elev(c, res, t, a):
        yb = 900
        soil(c, -1100, yb + 110, 2200, 160, a); box(c, -1100, yb, 2200, 120, CONC, (DARK, 10), a)
        box(c, -1100, -700, 130, 1600, (200, 190, 174), (DARK, 10), a); box(c, 970, -700, 130, 1600, (200, 190, 174), (DARK, 10), a); box(c, -1100, -820, 2200, 130, CONC, (DARK, 10), a)
        n = 17 * ease_in_out(ramp(t, tw, 1.3)); brick_wall(c, -560, -690, 330, 1590, a, 93.5, 165, n=n)
        if n > 16.9: box(c, -560, -690, 330, 1590, None, (DARK, 9), a)
        u = eo(t, tu - .4, .4)
        dashbox(c, 330, -690, 330, 1590, ORANGE, 15, a); arrow(c, -170, 100, 270, 100, ORANGE, 26, u, a)
        draw_text(c, res, "OLD", -395, -900, 150, "cond", INK, a, .05, "center"); draw_text(c, res, "NEW", 495, -900, 150, "cond", ORANGE, a, .05, "center")
        if u > 0:
            c.save(); c.translate(495, 100); c.rotate(-90); draw_text(c, res, "SHOULD BE HERE", 0, 45, 170, "cond", ORANGE, a * u, .05, "center"); c.restore()
    film.add(Art(0, Y + 40, 2300, 2360, 0, L(3) - .15, elev, deco=None)); sfx(film, "slide", tw, .9); sfx(film, "slide", tw + .6, .7); cuts.append((len(film.items), E(3) + .1))

    # L04: a date on every drawing, old ones taken away
    Y = 14200; td, tk = W(4, "date"), W(4, "take")
    mv = lambda s: (lambda t: (s * 3200 * ramp(t, tk + .15, .7) ** 2, -500 * ramp(t, tk + .15, .7) ** 2))
    for s, x, y, r in ((-1, -330, -330, -7), (1, 330, -210, 6)): film.add(Art(x, Y + y, 1550, 1650, r, L(4) - .15, sheet(1550, 1650, OLDX, "OLD", date=td), fill="bp", z=11, move=mv(s)))
    film.add(Art(0, Y + 160, 1700, 1850, -.6, L(4) - .02, sheet(1700, 1850, NEWX, "LATEST", None, None, date=td - .1, col=ORANGE), fill="bp", z=14))
    sfx(film, "marker", td - .1, .8, dur=.4); sfx(film, "whoosh", tk + .2, .7); cuts.append((len(film.items), E(4) + .1))

    # L05: same set in two places
    Y = 19200; t1, t2 = W(5, "site"), W(5, "same")
    for x, t0, tag in ((-590, L(5) - .15, "ON SITE"), (590, t2 - .2, "WITH YOU")):
        for k in (2, 1): film.add(Art(x + 26 * k, Y - 220 - 30 * k, 1060, 1450, 1.2 * k, t0, lambda c, res, t, a: box(c, -500, -695, 1000, 1390, None, (WHT, 6), a), fill="bp", z=11, deco=None, snd=None))
        film.add(Art(x, Y - 180, 1060, 1450, 0, t0, sheet(1060, 1450, NEWX, "SET", None, None), fill="bp", z=13)); film.add(Tag(tag, x, Y + 790, 190, -2 if x < 0 else 2, (t1 if x < 0 else W(5, "with", 0)) - .1, rgb=DARKT))
    def slot(c, res, t, a, Y=Y):
        g = a * (1 - eo(t, t2 - .1, .3)); dashbox(c, 90, Y - 890, 1000, 1420, (150, 160, 176), 10, g); draw_text(c, res, "?", 590, Y - 60, 420, "cond", (150, 160, 176), g, 0, "center")
    film.add(Ghost(L(5) - .1, slot, z=9))
    def eq(c, res, t, a, Y=Y):
        u = eo(t, t2 + .1, .3); c.drawCircle(0, Y - 180, 190 * u, paint(ORANGE, a)); [c.drawLine(-95 * u, Y - 180 + d, 95 * u, Y - 180 + d, paint((250, 246, 238), a, stroke=40)) for d in (-42, 42)]
    film.add(Ghost(t2 + .1, eq, z=30, d=.1, snd="pop")); cuts.append((len(film.items), E(5) + .1))
    hook_shots(shot, TS, T_OUT)
    for i, Y in enumerate((4300, 9200, 14200, 19200)): hold(shot, L(i + 2) + .38, E(i + 2) + .05, Y)
    save_card(film, shot, doc, 24400, "FOR YOUR NEXT", "SITE VISIT", 165, 190); fade_groups(film, cuts); return film
