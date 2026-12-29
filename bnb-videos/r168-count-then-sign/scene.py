"""R168 · Paper Trail · Count it before you sign for it. Board style. One slam: the NOT YET stamp on "yet".
No quantities, names, dates or amounts: blank lines only."""
from s6_kit import *

FOOT = "SAMPLE SLIP FOR ILLUSTRATION · NOT A REAL DOCUMENT"
CAB = (52, 104, 128)


def brick_pile(c, a, x, y, cols, rows, bw=150, bh=70, gap=6, skip=()):
    """Stack of bricks; (x, y) is the bottom left."""
    for r in range(rows):
        for k in range(cols):
            if (r, k) in skip: continue
            sh = 1 - .12 * ((k * 7 + r * 5) % 4) / 3
            box(c, x + k * bw + gap / 2, y - (r + 1) * bh + gap / 2, bw - gap, bh - gap, tuple(v * sh for v in BRICK), ((96, 50, 34), 5), a, 6)


def wheel(c, a, x, y, r):
    c.drawCircle(x, y, r, paint((34, 32, 34), a)); c.drawCircle(x, y, r * .55, paint((176, 180, 186), a)); c.drawCircle(x, y, r * .55, paint(DARK, a, stroke=9)); c.drawCircle(x, y, r * .16, paint(DARK, a))


def truck(c, a):
    """Side view, origin at the road under the middle, about 2900 wide and 1150 high."""
    c.drawOval(rect(-1500, -40, 3000, 110), paint((0, 0, 0), .5 * a, blur=24)); i = (DARK, 12)
    box(c, -1430, -330, 2820, 90, (70, 74, 80), i, a, 8)
    brick_pile(c, a, -1350, -345, 12, 8, 155, 74)
    box(c, -1420, -600, 1930, 260, (206, 150, 60), i, a, 8)
    for k in range(1, 6): c.drawLine(-1420 + k * 322, -600, -1420 + k * 322, -340, paint((120, 80, 26), a, stroke=10))
    poly(c, [(600, -330), (600, -1080), (1090, -1080), (1240, -680), (1400, -620), (1400, -330)], CAB, i, a)
    poly(c, [(690, -1000), (1040, -1000), (1150, -690), (690, -690)], (196, 216, 226), (DARK, 9), a)
    box(c, 1330, -500, 80, 90, (250, 220, 130), (DARK, 7), a, 12); box(c, 700, -560, 120, 30, DARK, None, a, 12)
    for x in (-1080, -760, 1030): wheel(c, a, x, -170, 175)


def slip(W, H, rows, rh=250, y0=560, extra=None, sign=True, size=120):
    def fn(c, res, t, a):
        L_, R = -W / 2 + 120, W / 2 - 120; T = -H / 2
        draw_text(c, res, "DELIVERY SLIP", L_, T + 270, 165, "label", INK, a, .02); draw_text(c, res, "(SAMPLE)", R, T + 265, 90, "cond", RED, .9 * a, .06, "right")
        c.drawLine(L_, T + 330, R, T + 330, paint(INK, .85 * a, stroke=9))
        if extra: extra(c, res, t, a, "under")
        draw_text(c, res, "WHAT WAS SENT", L_, T + 440, 76, "mono", INK, a); draw_text(c, res, "HOW MUCH", W * .12, T + 440, 76, "mono", INK, a)
        for k, n in enumerate(rows):
            y = T + y0 + (k + .4) * rh; draw_text(c, res, n, L_, y, size, "label", INK, a, .02); blank(c, W * .12, R, y + 10, a)
            c.drawLine(L_, y + rh * .32, R, y + rh * .32, paint(GREY, .4 * a, stroke=4))
        if sign:
            y = H / 2 - 190; draw_text(c, res, "SIGN", L_, y, 110, "label", INK, a, .03); c.drawLine(L_ + 380, y + 10, R, y + 10, paint(INK, .85 * a, stroke=8))
        if extra: extra(c, res, t, a, "over")
        draw_text(c, res, FOOT, 0, H / 2 - 55, min(48, (W - 200) / (len(FOOT) * .64)), "mono", (100, 88, 76), a, .02, "center")
    return fn


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt; film = new_film(doc); shot = shooter(film)
    TS = W(1, "yet") - .02; T_OUT = TS + .12
    film.add(Headline("COUNT,", 0, -2960, 290, -1.5, ORANGE, t_out=T_OUT)); film.add(Headline("THEN SIGN.", 60, -2520, 250, 1.2, DARKT, t_out=T_OUT))
    film.add(Art(0, -1090, 2900, 1150, 0, -1, lambda c, res, t, a: truck(c, a), fill=None, k=.92, z=10))
    film.add(Art(-60, 60, 2500, 1500, -1.5, -1, slip(2500, 1500, ["BRICKS", "SAND"], 230, 520), z=14))
    def pen(c, res, t, a):
        u = eo(t, W(1, "sign") - .2, .4); w = 26 * math.sin(t * 5) * (1 - u); c.save(); v = eo(t, TS - .3, .3); c.translate(420 + w + 560 * v, 545 - 70 * (1 - u) + 60 * v); pen_art(c, a, .95); c.restore()
    film.add(Ghost(-1, pen, z=16)); film.add(SlamStamp("NOT YET", 60, 180, 560, -7, TS, rgb=RED))
    cuts = [(len(film.items), E(1) + .12)]

    # L02: read it: what was sent, how much
    Y = 4300; tr, th = W(2, "what"), W(2, "how")
    def hl(c, res, t, a, ph):
        W_, H_ = 2200, 2100; T = -H_ / 2
        if ph == "under":
            u, v = eo(t, tr - .1, .5), eo(t, th - .1, .5)
            c.drawRect(rect(-W_ / 2 + 80, T + 365, 1010, 1160 * u), paint((255, 214, 90), .42 * a)); c.drawRect(rect(W_ * .12 - 50, T + 365, W_ * .38 - 30, 1160 * v), paint(ORANGE, .30 * a))
            if v > 0: dashbox(c, W_ * .12 - 50, T + 365, W_ * .38 - 30, 1160 * v, ORANGE, 11, a)
    film.add(Art(0, Y + 40, 2200, 2100, -.8, L(2) - .15, slip(2200, 2100, ["BRICKS", "SAND", "CEMENT", "STEEL"], 270, 560, hl)))
    sfx(film, "marker", tr - .1, .8, dur=.4); sfx(film, "marker", th - .1, .8, dur=.4); cuts.append((len(film.items), E(2) + .1))

    # L03: count the bricks, measure the sand
    Y = 9200; tc, tms = W(3, "count"), W(3, "measure")
    def cnt(c, res, t, a):
        brick_pile(c, a, -960, 400, 7, 9, 158, 92); c.drawLine(-1010, 405, 260, 405, paint(DARK, a, stroke=16))
        draw_text(c, res, "COUNT", 350, -190, 230, "cond", INK, a, .05)
        n = (t - tc) / .11
        for g in range(3):
            for k in range(5):
                u = min(1, max(0, n - (g * 5 + k))); x, y = 370 + g * 225, 30
                if u <= 0: continue
                if k < 4: c.drawLine(x + k * 42, y, x + k * 42 - 6, y + 210 * u, paint(ORANGE, a, stroke=20))
                else: c.drawLine(x - 28, y + 170, x - 28 + 190 * u, y + 170 - 130 * u, paint(ORANGE, a, stroke=20))
    def mes(c, res, t, a):
        g = .45 + .55 * eo(t, tms - .4, .3); i = (DARK, 12)
        p = skia.Path(); p.moveTo(-900, 40); p.cubicTo(-700, -200, -480, -330, -330, -300); p.cubicTo(-120, -300, 60, -120, 160, 40); p.close()
        c.drawPath(p, paint((222, 188, 128), a * g)); c.save(); c.clipPath(p, True); r = np.random.default_rng(5)
        for _ in range(380): c.drawCircle(r.uniform(-900, 160), r.uniform(-330, 40), r.uniform(3, 6), paint((150, 112, 62), .6 * a * g))
        c.restore(); c.drawPath(p, paint(DARK, a * g, stroke=8))
        box(c, -960, 30, 1180, 300, (206, 150, 60), i, a * g, 8)
        for k in range(1, 4): c.drawLine(-960 + k * 295, 30, -960 + k * 295, 330, paint((120, 80, 26), a * g, stroke=9))
        box(c, -990, 330, 1240, 50, (70, 74, 80), i, a * g, 8)
        tape_measure(c, -770, 170, 930, 0, eo(t, tms - .1, .6), a, 86)
        draw_text(c, res, "MEASURE", 350, 80, 200, "cond", INK, a * g, .05)
    film.add(Art(0, Y - 560, 2200, 1120, -.8, L(3) - .15, cnt, deco=None)); film.add(Art(0, Y + 620, 2200, 1000, .8, L(3) - .02, mes, deco=None))
    sfx(film, "pencil", tc, .9, dur=1.0); sfx(film, "slide", tms - .1, .9); cuts.append((len(film.items), E(3) + .1))

    # L04: short or broken goes on the slip, above the signature
    Y = 14200; ts, tb, tw, tg = W(4, "short"), W(4, "broken"), W(4, "write"), W(4, "sign")
    def notes(c, res, t, a, ph):
        T = -1050
        if ph == "over":
            u, v = eo(t, ts - .05, .45), eo(t, tb - .05, .45)
            for u_, s, y in ((u, "SHORT", T + 640), (v, "BROKEN", T + 910)):
                if u_ > 0:
                    c.save(); c.clipRect(rect(180, y - 170, 900 * u_, 260)); c.rotate(-3, 250, y); draw_text(c, res, s, 250, y - 6, 150, "marker", ORANGE, a); c.restore()
            g = eo(t, tw - .1, .4)
            if g > 0: dashbox(c, -960, T + 1060, 1920, 440, ORANGE, 11, a * g); draw_text(c, res, "WRITE IT HERE FIRST", 0, T + 1320, 150, "cond", ORANGE, a * g, .05, "center")
            q = eo(t, tg - .15, .3)
            if q > 0: draw_text(c, res, "THEN SIGN", 380, 1050 - 215, 110, "mono", SUB, a * q, 0, "center")
    film.add(Art(0, Y + 40, 2200, 2100, .7, L(4) - .15, slip(2200, 2100, ["BRICKS", "TILES"], 270, 560, notes)))
    sfx(film, "pencil", ts - .05, .9, dur=.4); sfx(film, "pencil", tb - .05, .9, dur=.4); sfx(film, "marker", tw - .1, .7, dur=.4); cuts.append((len(film.items), E(4) + .1))

    # L05: photo of the slip, then match it with the bill
    Y = 19200; tp, tm = W(5, "photo"), W(5, "match")
    def mini(c, res, t, a, title, x, w=1020, h=1330):
        c.save(); c.translate(x, 0); shadow(c, -w / 2, -h / 2, w, h, a); box(c, -w / 2, -h / 2, w, h, (248, 244, 236), ((150, 140, 124), 5), a, 6)
        draw_text(c, res, title, -w / 2 + 80, -h / 2 + 190, 150, "label", INK, a, .02); draw_text(c, res, "SAMPLE", w / 2 - 70, -h / 2 + 185, 66, "cond", RED, .9 * a, .06, "right"); c.drawLine(-w / 2 + 80, -h / 2 + 240, w / 2 - 70, -h / 2 + 240, paint(INK, .8 * a, stroke=8))
        for k, n in enumerate(("BRICKS", "SAND", "CEMENT")): y = -h / 2 + 460 + k * 280; draw_text(c, res, n, -w / 2 + 80, y, 96, "label", INK, a, .02); blank(c, 90, w / 2 - 70, y + 10, a)
        c.restore()
    TM = tm - .35
    def photo(c, res, t, a):
        a *= 1 - ramp(t, TM, .25)
        if a <= 0: return
        c.save(); c.translate(0, Y + 30)
        def view(cc): cc.save(); cc.scale(.98, .98); mini(cc, res, t, a, "SLIP", 0); cc.restore()
        phone_art(c, a, 1330, 2150, view)
        for sx in (-1, 1):
            for sy in (-1, 1): x, y = sx * 530, -80 + sy * 720; c.drawLine(x, y, x - sx * 150, y, paint(ORANGE, a, stroke=18)); c.drawLine(x, y, x, y - sy * 150, paint(ORANGE, a, stroke=18))
        f = max(0, 1 - abs(t - tp - .2) / .16); c.drawRect(rect(-625, -945, 1250, 1850), paint((255, 255, 255), .8 * f)); c.restore()
    film.add(Ghost(L(5) - .15, photo, z=14)); sfx(film, "shutter", tp + .15, 1.0)
    def pair(c, res, t, a):
        c.save(); c.translate(0, Y - 220); d = 260 * (1 - eo(t, TM + .1, .4)); mini(c, res, t, a, "SLIP", -560 - d); mini(c, res, t, a, "BILL", 560 + d)
        for k in range(3):
            u = eo(t, tm + .15 + k * .22, .3); y = -665 + 440 + k * 280; tick(c, 0, y + 10, 170, u, ORANGE, 38, a)
        c.restore(); g = eo(t, W(5, "bill") - .1, .3)
        if g > 0:
            c.save(); c.translate(0, Y + 860); box(c, -830, -170, 1660, 300, DARKT, None, a * g); draw_text(c, res, "DO THEY MATCH?", 0, 70, 220, "cond", (250, 246, 238), a * g, .05, "center"); c.restore()
    film.add(Ghost(TM + .1, pair, z=15, snd="paper_slide"))
    for k in range(3): sfx(film, "tick", tm + .2 + k * .22, .7)
    cuts.append((len(film.items), E(5) + .1))
    hook_shots(shot, TS, T_OUT)
    for i, Y in enumerate((4300, 9200, 14200, 19200)): hold(shot, L(i + 2) + .38, E(i + 2) + .05, Y)
    save_card(film, shot, doc, 24400, "FOR YOUR", "NEXT DELIVERY", 190, 160); fade_groups(film, cuts); return film
