"""R230 · Quote Decoded · How long is your quote good for? Board style. One slam: the orange plate on "still".
No dates, prices or directions of change are shown: the calendar has blank squares, the arrows point both ways."""
from s7_kit import *


def calendar(c, res, a, w=900, h=1000, hot=0.0, turn=0.0, label="LAST DATE"):
    """Wall calendar with blank squares, centred. hot: the last square lights up. turn: that page flips away upward."""
    shadow(c, -w / 2, -h / 2, w, h, a, 34, 30, 20); box(c, -w / 2, -h / 2, w, h, (252, 250, 244), (DARK, 11), a, 20)
    def page(al, hh):
        cw = (w - 120) / 6; ch = (h - 420) / 4
        for r in range(4):
            for k in range(6):
                last = r == 3 and k == 3
                if r == 3 and k > 3: continue
                x, y = -w / 2 + 60 + k * cw, -h / 2 + 300 + r * ch; box(c, x + 9, y + 9, cw - 18, ch - 18, (232, 228, 218), ((170, 160, 144), 5), al, 10)
                if last and hh > 0: box(c, x + 2, y + 2, cw - 4, ch - 4, ORANGE, (DARK, 8), al * hh, 12)
    page(a * (1 - turn), hot)
    if turn > 0:
        page(a * turn, 0); k = 1 - turn
        if k > .02: c.save(); c.translate(0, -h / 2 + 230); c.scale(1, max(.04, k)); box(c, -w / 2 + 12, 0, w - 24, h - 260, (240, 234, 220), (DARK, 9), a); c.drawRect(rect(-w / 2 + 12, (h - 260) * .7, w - 24, (h - 260) * .3), paint((0, 0, 0), .10 * a)); c.restore()
    box(c, -w / 2, -h / 2, w, 230, (196, 66, 50), (DARK, 11), a, 20); title(c, res, label, 0, -h / 2 + 170, 150, a, CREAMT, "cond", "center", .05, w - 160)
    for x in (-w * .3, w * .3): box(c, x - 22, -h / 2 - 60, 44, 120, (200, 206, 212), (DARK, 8), a, 20)


def half_house(c, a, s=1.0, u=.5):
    """House being built, ground line at the origin: ground floor done in brick, the floor above dashed."""
    c.save(); c.scale(s, s); o = (DARK, 11); soil(c, -1000, 40, 2000, 190, a, (168, 130, 92), 5, 16); box(c, -900, -30, 1800, 80, CONC, o, a)
    brick_wall(c, -800, -560, 1600, 530, a, 76, 170); [box(c, x, -560, 90, 530, CONC, o, a) for x in (-800, -45, 710)]; box(c, -860, -640, 1720, 90, CONC, o, a)
    box(c, -560, -420, 300, 240, (214, 224, 228), o, a); box(c, 250, -440, 260, 410, (214, 224, 228), o, a)
    for x in (-800, -45, 710):
        for d in (18, 46, 74): c.drawLine(x + d, -640, x + d, -860, paint((112, 84, 70), a, stroke=12))
    dashbox(c, -800, -1160, 1600, 510, (120, 116, 110), 10, a); dashbox(c, -860, -1240, 1720, 80, (120, 116, 110), 10, a); dashbox(c, -560, -1020, 300, 240, (120, 116, 110), 8, a); dashbox(c, 250, -1020, 300, 240, (120, 116, 110), 8, a); c.restore()


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt; film = new_film(doc); shot = shooter(film); cuts = []; add = film.add
    cut = lambda i: cuts.append((len(film.items), E(i) + .1))
    TS = W(1, "still") + .02; T_OUT = E(1) - .05
    add(Headline("CHECK THE", 0, -2960, 270, -1.5, DARKT, t_out=T_OUT)); add(Headline("LAST DATE.", 60, -2540, 270, 1.2, ORANGE, t_out=T_OUT))
    def s1():
        def q(c, res, t, a):
            title(c, res, "QUOTE", -740, -840, 180, a); title(c, res, "(SAMPLE)", 740, -845, 88, a, RED, "cond", "right", .06); c.drawLine(-740, -775, 740, -775, paint(INK, a, stroke=9))
            for i, n in enumerate(("CEMENT", "STEEL", "BRICKS", "LABOUR")): title(c, res, n, -740, -560 + i * 230, 110, a); blank(c, -50, 740, -550 + i * 230, a)
            c.drawLine(-740, 290, 740, 290, paint(INK, a, stroke=9)); title(c, res, "TOTAL", -740, 480, 160, a); blank(c, -50, 740, 490, a); title(c, res, "VALID UNTIL ________", -740, 690, 58, a, INK, "mono"); sample(c, res, 1960, a, 1500, 880)
            u = ramp(t, W(1, "yes") - .05, .35); tick(c, 420, 420, 480, u, GREEN, 60, .92 * a)
        add(Art(-620, -700, 1700, 2000, -3, -1, q, deco=None)); add(Art(1010, -860, 0, 0, 4, -1, lambda c, res, t, a: calendar(c, res, a, 1160, 1240), fill=None, z=14)); sfx(film, "tick", W(1, "yes") - .05, 1)
        add(Art(1050, 570, 0, 0, -4, -1, lambda c, res, t, a: (c.translate(0, 200), cement_bag(c, res, a, 1.2)), fill=None, z=15))
        add(Art(60, -640, 2300, 620, -6, TS - .55, plate("STILL GOOD?", 460, 2300), land=TS, z=40, deco=None)); cuts.append((len(film.items), E(1) + .12))
    def s2(Y):
        td, ts, tb = W(2, "date"), W(2, "small"), W(2, "bottom")
        def q(c, res, t, a):
            title(c, res, "QUOTE", -860, -900, 180, a); title(c, res, "(SAMPLE)", 860, -905, 88, a, RED, "cond", "right", .06); c.drawLine(-860, -835, 860, -835, paint(INK, a, stroke=9))
            for i, n in enumerate(("CEMENT", "STEEL", "BRICKS", "LABOUR", "TOTAL")): title(c, res, n, -860, -640 + i * 250, 130 if i == 4 else 110, a); blank(c, -50, 860, -630 + i * 250, a)
            u = eo(t, tb - .1, .3)
            if u > 0: box(c, -880, 640, 1200 * u, 130, (252, 214, 190), None, a)
            title(c, res, "THIS QUOTE IS VALID UNTIL ________", -860, 725, 54, a, INK, "mono")
            for k in range(2): c.drawLine(-860, 815 + k * 46, 340 - 260 * k, 815 + k * 46, paint(GREY, .8 * a, stroke=12))
            title(c, res, "SAMPLE · NOT A REAL DOCUMENT", 0, 1010, 48, a, (100, 88, 76), "mono", "center")
        add(Art(-60, Y + 20, 2000, 2140, -.8, L(2) - .15, q))
        def ln(c, res, t, a):
            u = ease_in_out(ramp(t, td - .3, .9)); v = eo(t, L(2) + .2, .3); x, y = 440 - 90 * u, -500 + 1090 * u; c.translate(x, y)
            def inner(c2):
                if u > .8: box(c2, -460, -100, 920, 230, ORANGE, None, a); title(c2, res, "VALID UNTIL", 30, -115, 150, a, INK, "mono", "center", 0, 530); c2.drawLine(-280, 60, 280, 60, paint(CREAMT, a, stroke=16))
                else: c2.translate(-60, -60 - 500 * (u % .4)); [(c2.drawLine(-400, k * 170, 330, k * 170, paint(INK, .75 * a, stroke=12)), box(c2, -400, k * 170 - 90, 260, 50, (150, 140, 124), None, a)) for k in range(-2, 7)]
            lens(c, a * v, 400, inner, 36)
        add(Art(0, Y, 0, 0, 0, L(2) + .15, ln, fill=None, z=30, snd="slide")); sfx(film, "slide", td - .2, .8); cut(2)
    def s3(Y):
        td, tc, ts, tm, tv = W(3, "date"), W(3, "change"), W(3, "steel"), W(3, "cement"), W(3, "move")
        add(Art(-610, Y - 500, 0, 0, -2, L(3) - .15, lambda c, res, t, a: calendar(c, res, a, 1010, 1120, 1, ease_in_out(ramp(t, td + .1, .6))), fill=None)); sfx(film, "slide", td + .1, .9)
        def pr(c, res, t, a):
            u = eo(t, tc - .1, .3); title(c, res, "QUOTE", -430, -400, 90, a, SUB); title(c, res, "(SAMPLE)", 430, -400, 72, a, RED, "cond", "right", .06); title(c, res, "PRICE", 0, -150, 210, a, INK, "cond", "center", .05); blank(c, -380, 380, -20, a * (1 - .5 * u))
            if u > 0: dashbox(c, -400, 70, 800, 370, RED, 14, a * u); title(c, res, "CAN CHANGE", 0, 320, 190, a * u, RED, "cond", "center", .04, 720)
        add(Art(620, Y - 560, 1020, 1060, 2, L(3) - .05, pr))
        for x, n, t0, f in ((-590, "STEEL", ts, lambda c, res, a: (c.translate(-170, -30), steel_bundle(c, a, 1, 580))), (590, "CEMENT", tm, lambda c, res, a: (c.translate(-130, 210), cement_bag(c, res, a, .86)))):
            def g(c, res, t, a, f=f, t0=t0):
                u = eo(t, t0 - .1, .3); c.save(); f(c, res, a * (.25 + .75 * u)); c.restore()
                if u > 0: updown(c, 365, -20, .82, a * u, max(0, t - tv + .2))
            add(Art(x, Y + 640, 1080, 760, 1 if x > 0 else -1, L(3) + .02, g, fill="paper", deco=None, snd=None)); sfx(film, "tab", t0 - .1, 1)
        cut(3)
    def s4(Y):
        tw, tp, th = W(4, "what"), W(4, "prices"), W(4, "halfway")
        def site(c, res, t, a):
            box(c, -1150, -1150, 2300, 2300, (214, 224, 228), None, a); c.save(); c.translate(0, 820); half_house(c, a, 1.08); c.restore(); box(c, -1150, 1040, 2300, 110, (168, 130, 92), None, a); u = eo(t, th - .1, .4)
            if u > 0: c.drawLine(-1100, 128, -1100 + 2200 * u, 128, paint(ORANGE, a, stroke=30)); box(c, -380, 30, 760 * u, 200, ORANGE, None, a); title(c, res, "HALFWAY", 0, 195, 180, a * u, CREAMT, "cond", "center", .06) if u > .8 else None
            box(c, -1150, -1150, 2300, 2300, None, (DARK, 12), a)
        add(Art(0, Y + 20, 2300, 2300, 0, L(4) - .15, site, fill=None))
        def tg(c, res, t, a):
            p = skia.Path(); p.moveTo(-620, 0); p.lineTo(-430, -230); p.lineTo(620, -230); p.lineTo(620, 230); p.lineTo(-430, 230); p.close(); z = skia.Path(p); z.offset(12, 30); c.drawPath(z, paint((0, 0, 0), .45 * a, blur=24)); c.drawPath(p, paint((248, 242, 228), a)); c.drawPath(p, paint(DARK, a, stroke=11)); c.drawCircle(-440, 0, 40, paint((214, 224, 228), a)); c.drawCircle(-440, 0, 40, paint(DARK, a, stroke=9))
            title(c, res, "PRICE", -360, 78, 230, a, INK, "cond", "left", .05); updown(c, 390, 0, .95, a, t, INK)
        add(Art(-150, Y - 850, 0, 0, -3, tp - .15, tg, fill=None, z=30)); add(Ghost(tp + .15, lambda c, res, t, a: title(c, res, "?", 800, Y - 640, 620, a, RED, "cond", "center"), z=31)); cut(4)
    def s5(Y):
        tw, ta, tn = W(5, "written"), W(5, "agreement"), W(5, "phone")
        def ag(c, res, t, a):
            title(c, res, "AGREEMENT", -620, -790, 170, a, mw=900); title(c, res, "(SAMPLE)", 640, -800, 84, a, RED, "cond", "right", .06); c.drawLine(-640, -725, 640, -725, paint(INK, a, stroke=9))
            for k in range(3): c.drawLine(-640, -590 + k * 100, 640 - 220 * (k == 2), -590 + k * 100, paint(GREY, .7 * a, stroke=20))
            u = eo(t, tw - .15, .4); box(c, -680, -250, 1360, 640 * u, (252, 214, 190), None, a); title(c, res, "IF PRICES CHANGE:", -630, -90, 140, a * (.3 + .7 * u), ORANGE, "cond", "left", .04)
            for k in range(3): y = 80 + k * 125; blank(c, -630, 630, y + 12, a); scribble(c, -610, y, (1180, 1100, 620)[k], 80, 40 + k, a, ramp(t, tw - .05 + .3 * k, .35), NAVY, 10)
            title(c, res, "SIGNED", -630, 690, 90, a, SUB, "cond", "left", .05); blank(c, -380, 20, 700, a); blank(c, 160, 630, 700, a); sample(c, res, 1900, a, 1400, 870)
        add(Art(-400, Y, 1480, 1900, -1, L(5) - .15, ag)); sfx(film, "pencil", tw, .9, dur=.9)
        def ph(c, res, t, a):
            def scr(c2):
                for y, s_ in ((-360, 1), (-120, -1)): box(c2, -230 if s_ > 0 else -90, y, 320, 170, CREAMT if s_ > 0 else (196, 222, 196), ((170, 160, 144), 5), a, 50); [c2.drawLine((-190 if s_ > 0 else -50), y + 62 + k * 46, (40 if s_ > 0 else 170) - 50 * k, y + 62 + k * 46, paint(GREY, a, stroke=15)) for k in range(2)]
            phone_art(c, a, 620, 1180, scr); u = eo(t, tn - .05, .35); cross(c, 0, 20, 520, u, RED, 60, .92 * a)
        add(Art(790, Y + 140, 0, 0, 5, L(5) + .05, ph, fill=None, z=14, snd=None)); add(Tag("NOT ONLY HERE", 640, Y + 840, 160, 2, tn - .05, rgb=RED)); cut(5)
    s1()
    for i, (f, Y) in enumerate(((s2, 4300), (s3, 9200), (s4, 14200), (s5, 19200))): f(Y); hold(shot, L(i + 2) + .38, E(i + 2) + .05, Y)
    hook_shots(shot, TS, T_OUT); save_card(film, shot, doc, 24400, "BEFORE YOU", "SAY YES", 195, 200); fade_groups(film, cuts); return film
