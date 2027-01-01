"""R232 · Paper Trail · Paid in cash? Get it written. Board style. One slam: the orange plate on "where's".
The cash is plain paper with a band: no currency design, no emblem, no amount. The slip has blank lines only.
No legal limit on cash is shown or implied."""
from s7_kit import *

NOTE = (190, 194, 212)


def cash(c, a, s=1.0, n=7):
    """A banded stack of plain note-shaped papers, seen from the front. Blank on purpose."""
    c.save(); c.scale(s, s); shadow(c, -430, -190, 860, 400, a, 34, 26, 14)
    for k in range(n): y = 190 - k * 17; box(c, -430 + (k % 2) * 8, y - 380, 860, 380, NOTE if k % 2 else (206, 209, 224), ((92, 96, 120), 6), a, 12)
    y = 190 - (n - 1) * 17 - 380; box(c, 60, y - 6, 170, 392 + (n - 1) * 17, (236, 226, 200), (DARK, 9), a, 6); c.restore()


def envelope(c, res, a, label, w=760, h=470):
    shadow(c, -w / 2, -h / 2, w, h, a, 28, 24, 10); box(c, -w / 2, -h / 2, w, h, (226, 204, 164), (DARK, 10), a, 10); poly(c, [(-w / 2, -h / 2), (0, h * .08), (w / 2, -h / 2)], (212, 188, 146), (DARK, 9), a); title(c, res, label, 0, h * .40, 130, a, (60, 44, 30), "cond", "center", .05, w - 60)


def slip(c, res, a, t, td=1e9, ta=1e9, tf=1e9, w=1900, h=1500, sig=None, head="PAYMENT SLIP", fill=None):
    """Blank payment slip, centred: date, amount, what it was for, two signatures."""
    L_, R = -w / 2 + 110, w / 2 - 110; k = w / 1900; title(c, res, head, L_, -h / 2 + 190 * k, 170 * k, a, mw=w * .62); title(c, res, "(SAMPLE)", R, -h / 2 + 185 * k, 88 * k, a, RED, "cond", "right", .06); c.drawLine(L_, -h / 2 + 250 * k, R, -h / 2 + 250 * k, paint(INK, a, stroke=9 * k)); ts = (td, ta, tf, 1e9)
    for i, n in enumerate(("DATE", "AMOUNT", "FOR WHAT")):
        y = -h / 2 + (480 + i * 270) * k; u = eo(t, ts[i] - .12, .3); now = ts[i] - .12 <= t < ts[i + 1] - .12 or (i == 2 and t >= tf - .12)
        if u > 0 and now: box(c, L_ - 40, y - 165 * k, (R - L_ + 80) * u, 235 * k, (252, 214, 190), None, a)
        title(c, res, n, L_, y, 140 * k, a, ORANGE if u > .3 and now else INK, "cond", "left", .05); blank(c, L_ + 560 * k, R, y + 12 * k, a)
    y = h / 2 - 235 * k
    for j, (n, x) in enumerate((("YOU SIGN", L_), ("THEY SIGN", 60 * k))):
        x1 = x + (R - L_) * .46; blank(c, x, x1, y, a); title(c, res, n, x, y + 95 * k, 84 * k, a, SUB, "cond", "left", .05)
        if sig: scribble(c, x + 50 * k, y - 14 * k, 560 * k, 130 * k, 71 + j * 5, a, ramp(t, sig[j], .45), NAVY, 14 * k)
    sample(c, res, h, a, w)


def build_film(doc):
    L, E, W = doc.L, doc.E, Wt; film = new_film(doc); shot = shooter(film); cuts = []; add = film.add
    cut = lambda i: cuts.append((len(film.items), E(i) + .1))
    TS = W(1, "where") + .02; T_OUT = E(1) - .05
    add(Headline("NO SLIP,", 0, -2960, 280, -1.5, ORANGE, t_out=T_OUT)); add(Headline("NO PROOF.", 60, -2520, 250, 1.2, DARKT, t_out=T_OUT))
    def s1():
        add(Art(-120, -40, 0, 0, -5, -1, lambda c, res, t, a: cash(c, a, 2.6, 9), fill=None, z=12)); to = W(1, "okay")
        def bub(c, res, t, a): bubble(c, a, 1300, 640, 1); title(c, res, "\"OKAY\"", 0, 110, 380, a, INK, "marker", "center", 0, 1120)
        add(Art(560, -1560, 1300, 640, 2, to - .15, bub, fill=None, z=20))
        def ghost(c, res, t, a): dashbox(c, -1560, -1960, 1180, 820, (236, 222, 196), 16, .9 * a); title(c, res, "SLIP?", -970, -1480, 260, .9 * a, (236, 222, 196), "cond", "center", .06)
        add(Ghost(-1, ghost, z=11)); add(Art(0, -700, 2500, 620, -6, TS - .55, plate("WHERE'S THE PROOF?", 400, 2500), land=TS, z=40, deco=None)); cuts.append((len(film.items), E(1) + .12))
    def s2(Y):
        ts, tf, tb = W(2, "small"), W(2, "forget"), W(2, "both")
        P = ((-700, "SAND"), (0, "REPAIRS"), (700, "TRANSPORT"))
        for i, (x, n) in enumerate(P):
            add(Art(x, Y - 840, 0, 0, (-3, 1, 3)[i], L(2) - .15 + .05 * i, (lambda n, g: lambda c, res, t, a: (dashbox(c, -330, -215, 660, 430, (200, 188, 164), 11, a), envelope(c, res, a * (1 - .88 * eo(t, tf - .1 + .1 * g, .4)), n, 660, 430)))(n, i), fill=None, snd="pop" if i == 0 else None))
        def diary(head, gap, seed):
            def f(c, res, t, a):
                title(c, res, head, 0, -470, 180, a, INK, "cond", "center", .05); c.drawLine(-440, -400, 440, -400, paint(INK, a, stroke=9))
                for k in range(4):
                    y = -210 + k * 210; c.drawLine(-440, y + 30, 440, y + 30, paint((90, 130, 190), .55 * a, stroke=6)); f_ = eo(t, tb - .1 + .1 * k, .4) if k in gap else 0; scribble(c, -400, y, (700, 560, 640, 500)[k], 90, seed + k, a * (1 - f_), 1, NAVY, 11)
                    if f_ > 0: box(c, -450, y - 130, 900, 150, None, None, a); dashbox(c, -430, y - 125, 860, 145, ORANGE, 12, a * f_); title(c, res, "?", 0, y + 5, 170, a * f_, ORANGE, "cond", "center")
                sample(c, res, 1260, a, 980)
            return f
        add(Art(-580, Y + 380, 1060, 1260, -1, L(2) - .05, diary("YOUR DIARY", (1, 2), 21), fill="white", deco=None)); add(Art(580, Y + 380, 1060, 1260, 1, L(2) + .02, diary("THEIR DIARY", (0, 2), 31), fill="white", snd=None, deco=None)); sfx(film, "slide", tf - .1, .7); sfx(film, "tab", tb - .05, 1); cut(2)
    def s3(Y):
        td, ta, tf = W(3, "date"), W(3, "amount"), W(3, "what"); tw = W(3, "write")
        add(Art(-40, Y + 10, 2120, 1720, -1, L(3) - .15, lambda c, res, t, a: slip(c, res, a, t, td, ta, tf, 2120, 1720)))
        def pen(c, res, t, a):
            k = 2120 / 1900; ys = [-860 + (480 + i * 270) * k for i in range(3)]; q = (td, ta, tf); i = 2 if t > tf - .25 else 1 if t > ta - .25 else 0; y0 = ys[max(0, i - 1)]; u = ease_in_out(ramp(t, q[i] - .25, .25)); x = -250 + 640 * ramp(t, q[i], .5) if t > q[i] else -250; c.translate(x, y0 + (ys[i] - y0) * u - 6 + 8 * math.sin(t * 30) * (1 if 0 < t - q[i] < .5 else 0)); pen_art(c, a, 1.15)
        add(Art(0, Y + 10, 0, 0, 0, tw - .1, pen, fill=None, z=30, snd=None)); [sfx(film, "pencil", x, .8, dur=.5) for x in (td, ta, tf)]; cut(3)
    def s4(Y):
        tb, ts, tk = W(4, "both"), W(4, "sign"), W(4, "copy"); te = W(4, "each"); sig = (ts - .15, ts + .2)
        mv = lambda s: (lambda t: (s * 585 * ease_in_out(ramp(t, te - .15, .5)), 0))
        def one(tag):
            def f(c, res, t, a):
                k = 1 - .44 * ease_in_out(ramp(t, te - .15, .5)); c.scale(k, k); shadow(c, -950, -880, 1900, 1760, a, 30, 26, 6); paper_fill(c, res, rect(-950, -880, 1900, 1760), a); slip(c, res, a, t, h=1760, sig=sig)
            return f
        add(Art(0, Y - 80, 0, 0, 1.4, L(4) - .15, one(1), fill=None, z=11, move=mv(1))); add(Art(0, Y - 80, 0, 0, -1, L(4) - .15, one(0), fill=None, z=14, move=mv(-1), snd=None)); sfx(film, "pencil", sig[0], .9, dur=.45); sfx(film, "pencil", sig[1], .9, dur=.45); sfx(film, "slide", te - .15, .9)
        add(Tag("YOUR COPY", -585, Y + 500, 210, -1.5, te + .15)); add(Tag("THEIR COPY", 585, Y + 500, 210, 1.5, te + .3, rgb=DARKT)); cut(4)
    def s5(Y):
        tb, tr = W(5, "bank"), W(5, "record"); tk = W(5, "keeps")
        def bk(c, res, t, a):
            box(c, -720, 360, 1440, 70, CONC, (DARK, 10), a); o = (DARK, 11); w_ = (232, 226, 214); poly(c, [(-520, -330), (0, -620), (520, -330)], w_, o, a); box(c, -560, -335, 1120, 80, CONC, o, a)
            for x in (-450, -190, 70, 330): box(c, x, -255, 120, 480, w_, o, a); [c.drawLine(x + 35 + k * 25, -235, x + 35 + k * 25, 205, paint((180, 172, 156), a, stroke=8)) for k in range(3)]
            box(c, -560, 225, 1120, 70, CONC, o, a); box(c, -620, 295, 1240, 66, CONC, o, a); title(c, res, "BANK", 0, -385, 130, a, INK, "cond", "center", .08)
        add(Art(390, Y - 610, 0, 0, 0, L(5) - .15, lambda c, res, t, a: (c.scale(.85, .85), bk(c, res, t, a)), fill=None, z=11))
        def ph(c, res, t, a):
            def scr(c2): title(c2, res, "PAY", 0, -140, 190, a, INK, "cond", "center", .05); c2.drawLine(-190, -50, 190, -50, paint(INK, a, stroke=9)); u = eo(t, tb - .1, .3); box(c2, -200, 40, 400, 170, ORANGE if u > .2 else GREY, None, a, 40); tick(c2, 0, 128, 110, u, CREAMT, 28, a)
            (c.scale(.9, .9), phone_art(c, a, 560, 1080, scr))
        add(Art(-780, Y - 690, 0, 0, -4, L(5) - .05, ph, fill=None, z=16, snd=None))
        def rec(c, res, t, a):
            title(c, res, "BANK RECORD", -960, -400, 160, a); title(c, res, "(SAMPLE)", 960, -405, 84, a, RED, "cond", "right", .06); c.drawLine(-960, -340, 960, -340, paint(INK, a, stroke=9))
            for j, (n, x) in enumerate((("DATE", -960), ("PAID TO", -380), ("AMOUNT", 430))): title(c, res, n, x, -215, 100, a, SUB, "cond", "left", .05)
            for k in range(4):
                y = -60 + k * 140; u = eo(t, tk - .1 + .16 * k, .3); c.drawLine(-960, y + 48, 960, y + 48, paint(GREY, .5 * a, stroke=5))
                if u > 0: [c.drawLine(x, y, x + w * u, y, paint(NAVY if k < 3 else ORANGE, .8 * a, stroke=26)) for x, w in ((-960, 380), (-380, 620 - 60 * k), (430, 300))]; tick(c, 890, y - 4, 74, u, GREEN, 18, a)
            sample(c, res, 1080, a, 2100)
        add(Art(0, Y + 560, 2180, 1120, .6, L(5) + .05, rec, fill="white", deco=None, snd=None)); [sfx(film, "tick", tk - .1 + .16 * k, .6) for k in range(4)]; cut(5)
    s1()
    for i, (f, Y) in enumerate(((s2, 4300), (s3, 9200), (s4, 14200), (s5, 19200))): f(Y); hold(shot, L(i + 2) + .38, E(i + 2) + .05, Y)
    hook_shots(shot, TS, T_OUT); save_card(film, shot, doc, 24400, "BEFORE YOUR", "NEXT PAYMENT", 185, 180); fade_groups(film, cuts); return film
