"""R169 · Paper Trail · The seller isn't the owner? Board style. One slam: PAUSE on "pause".
Legal topic: nothing on screen goes past the approved script. No names, dates, seals or amounts."""
from s6_kit import *

FOOT = "SAMPLE FOR ILLUSTRATION · NOT A REAL DOCUMENT"


def key_glyph(c, a, s=1.0):
    c.save(); c.scale(s, s); p = paint((52, 36, 22), .9 * a, stroke=40); c.drawCircle(-150, 0, 95, p); c.drawLine(-55, 0, 230, 0, p); c.drawLine(150, 0, 150, 90, p); c.drawLine(225, 0, 225, 110, p); c.restore()


def role(word, sub, glyph, W=1080, H=880, hot=False):
    def fn(c, res, t, a):
        c.save(); c.translate(0, -H * .20)
        if glyph == "key": key_glyph(c, a, .95)
        else: c.translate(-60, 190); pen_art(c, a, .5)
        c.restore(); draw_text(c, res, word, 0, H * .27, 230, "cond", INK, a, .05, "center"); draw_text(c, res, sub, 0, H * .39, 66, "mono", SUB, a, 0, "center")
    return fn


def poa(W, H, extra=None, small=False):
    rows = ["OWNER", "SIGNS FOR OWNER", "PLOT"]
    def fn(c, res, t, a):
        L_, R, T = -W / 2 + 120, W / 2 - 120, -H / 2
        draw_text(c, res, "POWER OF ATTORNEY", L_, T + 250, 140 if W > 2150 else 122, "label", INK, a, .02); draw_text(c, res, "(SAMPLE)", R, T + 245, 84, "cond", RED, .9 * a, .06, "right")
        c.drawLine(L_, T + 310, R, T + 310, paint(INK, .85 * a, stroke=9))
        for k, n in enumerate(rows): y = T + 490 + k * 200; draw_text(c, res, n, L_, y, 92, "label", INK, a, .02); blank(c, 130, R, y + 10, a)
        if extra: extra(c, res, t, a)
        draw_text(c, res, FOOT, 0, H / 2 - 55, 46, "mono", (100, 88, 76), a, .02, "center")
    return fn


def plot_fn(c, res, t, a):
    g = [(-1000, -300), (700, -380), (900, 250), (-860, 330)]
    poly(c, g, (206, 220, 186), (INK, 14), a)
    for x, y in g: c.drawCircle(x, y, 34, paint(DARK, a)); c.drawCircle(x, y, 17, paint((246, 242, 234), a))
    draw_text(c, res, "PLOT", -40, 60, 300, "cond", INK, a, .08, "center")
    for k in range(6): c.save(); c.translate(-700 + k * 260, 210 - 20 * (k % 2)); [c.drawLine(0, 0, dx, -60, paint((92, 128, 70), a, stroke=9)) for dx in (-24, 0, 24)]; c.restore()


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt; film = new_film(doc); shot = shooter(film)
    TS = W(1, "pause") - .02; T_OUT = TS + .12
    film.add(Headline("WHO CAN", 0, -2960, 270, -1.5, DARKT, t_out=T_OUT)); film.add(Headline("SIGN?", 60, -2520, 280, 1.2, ORANGE, t_out=T_OUT))
    film.add(Art(0, -1560, 2300, 900, -.8, -1, plot_fn, k=1.25, z=10))
    film.add(Art(-800, -200, 1200, 1100, -2, -1, role("SELLER", "WANTS TO SIGN", "pen", 1200, 1100), fill="kraft", k=1.15, z=13, deco="pin"))
    film.add(Art(800, -200, 1200, 1100, 2, -1, role("OWNER", "WHOSE PLOT IT IS", "key", 1200, 1100), fill="kraft", k=1.15, z=13, deco="pin"))
    film.add(NotEqual(0, -330, 430, W(1, "isnt") - .05)); 
    def pause(c, res, t, a):
        c.drawRect(rect(-1000, -260, 2000, 520), paint(ORANGE, a)); c.drawRect(rect(-960, -220, 1920, 440), paint((250, 246, 238), a, stroke=10))
        draw_text(c, res, "PAUSE HERE", 0, 135, 390, "cond", (250, 246, 238), a, .05, "center")
    film.add(Art(0, -870, 2000, 520, -5, TS - .55, pause, land=TS, z=99, deco=None))
    cuts = [(len(film.items), E(1) + .12)]

    # L02: may be signing for the owner, through this paper
    Y = 4300; tf, tp = W(2, "signing"), W(2, "power")
    film.add(Art(-650, Y - 740, 960, 780, -1.5, L(2) - .15, role("SELLER", "MAY BE SIGNING", "pen", 960, 780), fill="kraft", deco="pin"))
    film.add(Art(650, Y - 740, 960, 780, 1.5, L(2) - .08, role("OWNER", "WHOSE PLOT IT IS", "key", 960, 780), fill="kraft", deco="pin"))
    def forr(c, res, t, a, Y=Y):
        u = eo(t, tf - .1, .4); c.save(); c.translate(0, Y - 760); arrow(c, -140, 0, 140, 0, ORANGE, 30, u, a); c.restore()
        if u > 0: draw_text(c, res, "FOR", 0, Y - 900, 130, "cond", ORANGE, a * u, .05, "center")
    film.add(Ghost(tf - .1, forr, z=22)); film.add(Art(0, Y + 520, 2200, 1280, .6, tf + .35, poa(2200, 1280)))
    cuts.append((len(film.items), E(2) + .1))

    # L03: genuine is possible; two questions for the paper
    Y = 9200; tg, ta, tv = W(3, "genuine"), W(3, "allow"), W(3, "valid")
    film.add(Art(0, Y - 560, 2200, 1200, -.7, L(3) - .15, poa(2200, 1200)))
    film.add(Tag("CAN BE GENUINE", 420, Y - 60, 150, -4, tg - .1, rgb=GREEN))
    def q(word1, word2, t0):
        def fn(c, res, t, a):
            g = .4 + .6 * eo(t, t0 - .2, .3); box(c, -470, -380, 200, 200, None, (ORANGE, 16), a * g, 14); draw_text(c, res, "?", -370, -215, 200, "cond", ORANGE, a * g, 0, "center")
            draw_text(c, res, word1, -470, 60, 190, "cond", INK, a * g, .04); draw_text(c, res, word2, -470, 270, 190, "cond", INK, a * g, .04)
        return fn
    film.add(Art(-570, Y + 700, 1080, 960, -1.2, tg + .35, q("ALLOWS", "THIS SALE?", ta), deco="pin")); film.add(Art(570, Y + 700, 1080, 960, 1.2, tg + .5, q("STILL", "VALID?", tv), deco="pin"))
    sfx(film, "tab", ta - .1, .7); sfx(film, "tab", tv - .1, .7); cuts.append((len(film.items), E(3) + .1))

    # L04: the original paper, and a call to the owner
    Y = 14200; to, tk = W(4, "original"), W(4, "speak")
    def stack(c, res, t, a):
        c.save(); c.translate(190, 40); c.rotate(1.5); box(c, -960, -560, 1920, 1120, (206, 206, 204), ((150, 150, 148), 6), a); c.translate(890, 60); c.rotate(-90); draw_text(c, res, "PHOTOCOPY", 0, 20, 100, "cond", (96, 96, 94), a, .08, "center"); c.restore()
    film.add(Art(40, Y - 610, 2000, 1160, 1, L(4) - .15, stack, fill=None, z=11))
    film.add(Art(-110, Y - 540, 2050, 1160, -1.2, L(4) - .05, poa(2050, 1160), z=12)); film.add(Tag("THE ORIGINAL", 380, Y - 120, 165, -3, to - .08))
    def call(c, res, t, a):
        def view(cc):
            cc.save(); cc.translate(0, 0); cc.rotate(0); cc.restore()
        c.save(); c.rotate(-90); phone_art(c, a, 900, 1900); c.restore()
        c.save(); c.translate(-430, 0); g = (62, 140, 84); c.drawCircle(0, 0, 215, paint(g, a)); p = paint((250, 247, 240), a, stroke=60); c.rotate(-45)
        pth = skia.Path(); pth.moveTo(-115, -28); pth.quadTo(0, 78, 115, -28); c.drawPath(pth, p); box(c, -160, -70, 84, 74, (250, 247, 240), None, a, 18); box(c, 76, -70, 84, 74, (250, 247, 240), None, a, 18); c.restore()
        draw_text(c, res, "OWNER", -100, 0, 250, "cond", INK, a, .05); draw_text(c, res, "TALK YOURSELF,", -100, 120, 78, "mono", SUB, a); draw_text(c, res, "IF YOU CAN", -100, 215, 78, "mono", SUB, a)
        for k in range(3):
            v = (t * 1.1 + k / 3) % 1; c.drawCircle(-430, 0, 225 + 90 * v, paint(g, .5 * a * (1 - v), stroke=12))
    film.add(Art(0, Y + 700, 1900, 900, 0, to + .4, call, fill=None, z=14)); cuts.append((len(film.items), E(4) + .1))

    # L05: the advocate first, the money waits
    Y = 19200; tc, tm = W(5, "check"), W(5, "before")
    film.add(Advocate(0, Y - 700, 2150, 860, -1, L(5) - .15, sub="LET THEM CHECK IT FIRST"))
    def money(c, res, t, a):
        i = (DARK, 11); c.save(); c.translate(-520, 60)
        for k in range(3): box(c, -400 + k * 24, 150 - k * 130, 800, 120, (186, 204, 170), i, a, 10); box(c, -80 + k * 24, 150 - k * 130, 160, 120, (222, 190, 120), (DARK, 7), a)
        c.restore(); draw_text(c, res, "MONEY", -510, -250, 190, "cond", INK, a, .06, "center")
        u = eo(t, tm - .1, .45); x = 90
        c.save(); c.translate(x, 0); box(c, -40, -120, 80, 480, (70, 74, 80), i, a, 10)
        c.save(); c.translate(0, -60); c.rotate(-34 * (1 - u)); box(c, 0, -55, 900, 110, (250, 246, 238), i, a, 14); c.save(); c.clipRect(rect(5, -50, 890, 100))
        for k in range(6): poly(c, [(60 + k * 170, -55), (145 + k * 170, -55), (95 + k * 170, 55), (10 + k * 170, 55)], ORANGE, None, a)
        c.restore(); c.restore(); c.drawCircle(0, -60, 46, paint(DARK, a)); c.restore()
        if u > .5: draw_text(c, res, "WAITS", 590, 250, 230, "cond", ORANGE, a * (u - .5) * 2, .06, "center")
    film.add(Art(0, Y + 560, 2150, 1080, .8, L(5) + .1, money)); sfx(film, "slide", tm - .1, .9); cuts.append((len(film.items), E(5) + .1))
    hook_shots(shot, TS, T_OUT)
    for i, Y in enumerate((4300, 9200, 14200, 19200)): hold(shot, L(i + 2) + .38, E(i + 2) + .05, Y)
    save_card(film, shot, doc, 24400, "BEFORE YOU", "BUY A PLOT", 190, 185); fade_groups(film, cuts); return film
